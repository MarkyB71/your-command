<?php
// Building descriptions (Logistics Hub ✍, TEST ?beta=1 only – Mark, 30 Nov 2026).
// The game keeps a building's description as an "annotation" on the building's first event:
//   1. the text goes to Influence's server to get its hash   (POST /v2/annotations/hash)
//   2. the player's wallet sends AnnotateEvent with that hash  (done in the browser – vendor/describe.js)
//   3. the text is then saved on Influence's server          (POST /v2/annotations)
// This file only does the look-ups and steps 1 and 3 for the page. Nothing is kept on our server.
//   GET  describe.php?b=12,34          -> first event (tx hash + log index) and current description of each building
//   POST describe.php {a:'hash', content}
//   POST describe.php {a:'challenge', address}  -> Influence's "Login to Influence" message for the wallet to sign
//   POST describe.php {a:'save', address, signature, jobs:[{content, transactionHash, logIndex, crewId}]}
require __DIR__ . '/_api.php';

const MAXLEN = 750; // influence-client lib/utils.js maxAnnotationLength

// ---- fair-use limit: its own count, so writing descriptions doesn't use up the look-ups the rest of the site
// needs (Mark, 30 Nov: a rock of buildings + hash + sign-in + save hit api.php's 30) ----
const DESC_MAX = 120; // calls per visitor per RATE_WINDOW (one call = up to 20 buildings)
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rf = $CACHE . '/rld_' . sha1($ip) . '.json';
$now = time();
$hits = is_file($rf) ? (json_decode(file_get_contents($rf), true) ?: []) : [];
$hits = array_values(array_filter($hits, fn($t) => is_int($t) && $t > $now - RATE_WINDOW));
if (count($hits) >= DESC_MAX) { header('Retry-After: ' . RATE_WINDOW); fail(429, 'Too many look-ups from your connection. Please wait a few minutes and try again.'); }
$hits[] = $now;
@file_put_contents($rf, json_encode($hits), LOCK_EX);

function http_get($url, $token) {
  $ch = curl_init($url);
  curl_setopt_array($ch, [
    CURLOPT_HTTPHEADER => ['Accept: application/json', 'Authorization: Bearer ' . $token],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 30,
  ]);
  $res = curl_exec($ch);
  $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
  curl_close($ch);
  if ($res === false) return [0, null];
  return [$code, json_decode($res, true)];
}
// one call to Influence, with one retry on a stale token
function call($method, $path, $body = null) {
  $t = get_token();
  [$code, $j] = $method === 'GET' ? http_get(API . $path, $t) : http_post(API . $path, $body, $t);
  if ($code === 401) { $t = get_token(true); [$code, $j] = $method === 'GET' ? http_get(API . $path, $t) : http_post(API . $path, $body, $t); }
  return [$code, $j];
}
// POST that keeps Influence's answer as plain text (its errors are not JSON)
function post_raw($url, $body, $token) {
  $ch = curl_init($url);
  curl_setopt_array($ch, [
    CURLOPT_POST => true,
    CURLOPT_POSTFIELDS => json_encode($body),
    CURLOPT_HTTPHEADER => ['Content-Type: application/json', 'Accept: application/json', 'Authorization: Bearer ' . $token],
    CURLOPT_RETURNTRANSFER => true,
    CURLOPT_TIMEOUT => 30,
  ]);
  $res = curl_exec($ch);
  $code = curl_getinfo($ch, CURLINFO_HTTP_CODE);
  curl_close($ch);
  return [$code, $res === false ? '' : (string)$res];
}
function annotation($content) {
  $c = (string)$content;
  if ($c === '' || mb_strlen($c) > MAXLEN) fail(400, 'A description must be 1–' . MAXLEN . ' characters.');
  return ['content' => $c, 'type' => 'EventAnnotation', 'version' => 1];
}

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
  $ids = array_values(array_unique(array_filter(array_map('intval', explode(',', (string)($_GET['b'] ?? ''))), fn($n) => $n > 0)));
  if (!$ids) fail(400, 'No buildings asked for.');
  if (count($ids) > 20) fail(400, 'At most 20 buildings at a time.');
  $out = [];
  foreach ($ids as $id) {
    $packed = '0x' . dechex($id * 65536 + 5); // Entity.packEntity({ label: 5 (building), id })
    [$code, $j] = call('GET', '/v2/entities/' . $packed . '/activity?pageSize=1&order=asc&withAnnotations=true');
    $a = is_array($j) ? ($j[0] ?? (($j['hits'] ?? [])[0] ?? null)) : null;
    if ($code !== 200 || !$a) { $out[$id] = ['err' => 'Influence answered ' . $code]; continue; }
    $ev = $a['event'] ?? [];
    $notes = $a['_virtuals']['eventAnnotations'] ?? [];
    usort($notes, fn($x, $y) => strcmp($y['createdAt'] ?? '', $x['createdAt'] ?? ''));
    $out[$id] = [
      'tx' => $ev['transactionHash'] ?? null,
      'log' => $ev['logIndex'] ?? null,
      'desc' => $notes[0]['content'] ?? '',
      'notes' => array_map(fn($n) => ['crew' => $n['crew'] ?? null, 'content' => $n['content'] ?? '', 'at' => $n['createdAt'] ?? null], $notes),
    ];
  }
  echo json_encode(['buildings' => $out]);
  exit;
}

$in = json_decode(file_get_contents('php://input'), true);
if (!is_array($in)) fail(400, 'Bad request.');
if (($in['a'] ?? '') === 'hash') {
  [$code, $j] = call('POST', '/v2/annotations/hash', ['annotation' => annotation($in['content'] ?? '')]);
  if ($code !== 200 || empty($j['hash'])) fail(502, 'Influence did not give a hash (answered ' . $code . ': ' . substr(json_encode($j), 0, 200) . ')');
  echo json_encode(['hash' => $j['hash']]);
  exit;
}
// Saving the text needs the PLAYER signed in to Influence (influence-server EventAnnotationService.findOrCreate
// checks the AnnotateEvent was sent by the signed-in wallet). The page asks the wallet to sign Influence's own
// "Login to Influence" message (free); we pass it on, use the login for these saves only, and keep nothing.
if (($in['a'] ?? '') === 'challenge') {
  $addr = std_addr($in['address'] ?? '');
  if (!$addr) fail(400, 'Bad wallet address.');
  [$code, $j] = call('GET', '/v2/auth/login/' . $addr);
  if ($code !== 200 || empty($j['message'])) fail(502, 'Influence did not give a sign-in message (answered ' . $code . ')');
  echo json_encode(['message' => $j['message']]);
  exit;
}
if (($in['a'] ?? '') === 'save') {
  $addr = std_addr($in['address'] ?? '');
  $sig = $in['signature'] ?? null;
  if (is_array($sig)) $sig = implode(',', array_map('strval', $sig));
  if (!$addr || !is_string($sig) || !preg_match('/^[0-9a-fA-Fx,]{1,4000}$/', $sig)) fail(400, 'Bad request.');
  $jobs = $in['jobs'] ?? [];
  if (!is_array($jobs) || !$jobs || count($jobs) > 20) fail(400, 'Bad request.');
  [$code, $j] = http_post(API . '/v2/auth/login/' . $addr, ['signature' => $sig, 'typedDataRevision' => '1']);
  if ($code !== 200 || empty($j['token'])) fail(401, 'Influence did not accept the sign-in (answered ' . $code . ': ' . substr((string)($j['error'] ?? ''), 0, 150) . ')');
  $player = $j['token'];
  $out = [];
  foreach ($jobs as $k => $job) {
    $tx = (string)($job['transactionHash'] ?? '');
    $crew = (int)($job['crewId'] ?? 0);
    if (!preg_match('/^0x[0-9a-fA-F]{1,64}$/', $tx) || $crew <= 0) { $out[$k] = ['ok' => false, 'err' => 'Bad request']; continue; }
    // The game matches the transaction hash as text against the EventAnnotated event it stored, which may be written
    // without leading zeros (event data) – so try it as given, then trimmed, then padded to 64 (Mark's test, 30 Nov: 400)
    $h = strtolower(substr($tx, 2));
    $trim = '0x' . (ltrim($h, '0') ?: '0');
    $pad = '0x' . str_pad(ltrim($h, '0'), 64, '0', STR_PAD_LEFT);
    $res = null;
    foreach (array_values(array_unique([$tx, $trim, $pad])) as $try) {
      [$c, $raw] = post_raw(API . '/v2/annotations', [
        'annotation' => annotation($job['content'] ?? ''),
        'transactionHash' => $try,
        'logIndex' => (int)($job['logIndex'] ?? 0),
        'crewId' => $crew,
      ], $player);
      $res = ($c >= 200 && $c < 300) ? ['ok' => true] : ['ok' => false, 'err' => 'Influence answered ' . $c . ($raw !== '' ? ': ' . substr(strip_tags($raw), 0, 200) : '')];
      if ($res['ok'] || stripos($raw, 'not found') === false) break;
    }
    $out[$k] = $res;
  }
  unset($player);
  echo json_encode(['results' => $out]);
  exit;
}
fail(400, 'Bad request.');
