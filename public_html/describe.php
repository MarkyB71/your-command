<?php
// Building descriptions (Logistics Hub ✍, TEST ?beta=1 only – Mark, 30 Nov 2026).
// The game keeps a building's description as an "annotation" on the building's first event:
//   1. the text goes to Influence's server to get its hash   (POST /v2/annotations/hash)
//   2. the player's wallet sends AnnotateEvent with that hash  (done in the browser – vendor/describe.js)
//   3. the text is then saved on Influence's server          (POST /v2/annotations)
// This file only does the look-ups and steps 1 and 3 for the page. Nothing is kept on our server.
//   GET  describe.php?b=12,34          -> first event (tx hash + log index) and current description of each building
//   POST describe.php {a:'hash', content}
//   POST describe.php {a:'save', annotation, crewId, transactionHash, logIndex, contentHash, callerCrew}
require __DIR__ . '/_api.php';

const MAXLEN = 750; // influence-client lib/utils.js maxAnnotationLength

// ---- same fair-use limit as api.php ----
$ip = $_SERVER['REMOTE_ADDR'] ?? 'unknown';
$rf = $CACHE . '/rl_' . sha1($ip) . '.json';
$now = time();
$hits = is_file($rf) ? (json_decode(file_get_contents($rf), true) ?: []) : [];
$hits = array_values(array_filter($hits, fn($t) => is_int($t) && $t > $now - RATE_WINDOW));
if (count($hits) >= RATE_MAX) { header('Retry-After: ' . RATE_WINDOW); fail(429, 'Too many look-ups from your connection. Please wait a few minutes and try again.'); }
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
if (($in['a'] ?? '') === 'save') {
  $body = [
    'annotation' => annotation($in['annotation']['content'] ?? ''),
    'crewId' => (int)($in['crewId'] ?? 0),
    'transactionHash' => (string)($in['transactionHash'] ?? ''),
    'logIndex' => (int)($in['logIndex'] ?? 0),
    'contentHash' => $in['contentHash'] ?? null,
    'callerCrew' => ['id' => (int)($in['crewId'] ?? 0), 'label' => 1],
  ];
  if (!preg_match('/^0x[0-9a-fA-F]{1,64}$/', $body['transactionHash']) || $body['crewId'] <= 0) fail(400, 'Bad request.');
  [$code, $j] = call('POST', '/v2/annotations', $body);
  if ($code < 200 || $code >= 300) fail(502, 'Influence did not save it (answered ' . $code . ': ' . substr(json_encode($j), 0, 200) . ')');
  echo json_encode(['ok' => true, 'res' => $j]);
  exit;
}
fail(400, 'Bad request.');
