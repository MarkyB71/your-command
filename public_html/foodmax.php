<?php
// 🍽 FOODMAX – how much Food each crew can REALLY take right now (Mark, 20 Dec 2026 – ?beta=1).
// Mark: "so we know they are full". A feed that asks even 1 kg over the game's limit cancels the whole approval (E6030).
// For each feed it asks a public Starknet node to SIMULATE the ResupplyFood action (nothing is sent, nothing signed –
// SKIP_VALIDATE + SKIP_FEE_CHARGE) and searches for the largest amount the game accepts, near the page's own sum.
// The same simulation also stops at what the Food store really holds.
// POST JSON { wallet, feeds: [{ crew, src, slot, give }] } → { at, block, fit: [{ crew, max | null, why }] }
require __DIR__ . '/_api.php';

const DISPATCHER = '0x0422d33a3638dcc4c62e72e1d6942cd31eb643ef596ccac2351e0e21f6cd4bf4'; // same as vendor/dock.js
const SEL_RUN = '0xcaffbd1bd76bd7f24a3fa1d69d1b2588a86d1f9d2359b13f6a84b7e1cbd126';     // run_system
const RESUPPLY = '0x5265737570706c79466f6f64';                                          // 'ResupplyFood'
const WINDOW = 150;   // search this many kg either side of the page's own sum
const MAXFEEDS = 40;

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') fail(405, 'POST only.');
$in = json_decode(file_get_contents('php://input'), true);
$w = std_addr($in['wallet'] ?? '');
if (!$w) fail(400, 'Give a wallet address.');
$feeds = [];
foreach (array_slice((array)($in['feeds'] ?? []), 0, MAXFEEDS) as $f) {
  $c = intval($f['crew'] ?? 0); $s = intval($f['src'] ?? 0); $sl = intval($f['slot'] ?? 2); $g = intval($f['give'] ?? 0);
  if ($c > 0 && $s > 0 && $sl > 0 && $g > 0 && $g < 100000) $feeds[] = ['crew' => $c, 'src' => $s, 'slot' => $sl, 'give' => $g];
}
if (!$feeds) fail(400, 'No feeds to check.');

// fair use – same per-visitor limit as the other look-ups
$rf = $CACHE . '/rlfm_' . sha1($_SERVER['REMOTE_ADDR'] ?? 'unknown') . '.json';
$hits = is_file($rf) ? (json_decode(file_get_contents($rf), true) ?: []) : [];
$hits = array_values(array_filter($hits, fn($t) => is_int($t) && $t > time() - RATE_WINDOW));
if (count($hits) >= RATE_MAX) { header('Retry-After: ' . RATE_WINDOW); fail(429, 'Too many look-ups. Please wait a few minutes.'); }
$hits[] = time();
@file_put_contents($rf, json_encode($hits), LOCK_EX);

// nodes that can simulate (RPC 0.8+). config.php may set STARKNET_RPC to put a preferred node first.
$nodes = ['https://starknet-rpc.publicnode.com', 'https://starknet.drpc.org', 'https://rpc.starknet.lava.build'];
if (defined('STARKNET_RPC') && STARKNET_RPC) array_unshift($nodes, STARKNET_RPC);

function rpc_multi($node, $reqs) { // [key => [method, params]] → [key => decoded json|null]
  $mh = curl_multi_init(); $hs = [];
  foreach ($reqs as $k => [$m, $p]) {
    $ch = curl_init($node);
    curl_setopt_array($ch, [CURLOPT_POST => true, CURLOPT_POSTFIELDS => json_encode(['jsonrpc' => '2.0', 'id' => 1, 'method' => $m, 'params' => $p]),
      CURLOPT_HTTPHEADER => ['Content-Type: application/json'], CURLOPT_RETURNTRANSFER => true, CURLOPT_TIMEOUT => 12]);
    curl_multi_add_handle($mh, $ch); $hs[$k] = $ch;
  }
  do { $st = curl_multi_exec($mh, $run); if ($run) curl_multi_select($mh, 1.0); } while ($run && $st === CURLM_OK);
  $out = [];
  foreach ($hs as $k => $ch) { $b = curl_multi_getcontent($ch); $out[$k] = $b ? json_decode($b, true) : null; curl_multi_remove_handle($mh, $ch); curl_close($ch); }
  curl_multi_close($mh);
  return $out;
}
$hx = fn($n) => '0x' . dechex($n);

// pick a node that answers, pin the block, get the wallet's nonce at that block
$node = null; $block = null; $nonce = null;
foreach ($nodes as $n) {
  $r = rpc_multi($n, ['b' => ['starknet_blockNumber', []]]);
  if (!isset($r['b']['result'])) continue;
  $block = ['block_number' => $r['b']['result']];
  $r2 = rpc_multi($n, ['n' => ['starknet_getNonce', [$block, $w]]]);
  if (!isset($r2['n']['result'])) continue;
  $node = $n; $nonce = $r2['n']['result']; break;
}
if (!$node) fail(502, 'Could not reach a Starknet node just now.');

function sim_req($w, $nonce, $block, $f, $give, $hx) {
  $cd = [RESUPPLY, $hx(6), $hx(5), $hx($f['src']), $hx($f['slot']), $hx($give), $hx(1), $hx($f['crew'])];
  $calldata = array_merge([$hx(1), DISPATCHER, SEL_RUN, $hx(count($cd))], $cd);
  $tx = ['type' => 'INVOKE', 'version' => '0x3', 'sender_address' => $w, 'calldata' => $calldata, 'signature' => [], 'nonce' => $nonce,
    'resource_bounds' => ['l1_gas' => ['max_amount' => '0x0', 'max_price_per_unit' => '0x0'], 'l2_gas' => ['max_amount' => '0x5f5e1000', 'max_price_per_unit' => '0x0'], 'l1_data_gas' => ['max_amount' => '0x5000', 'max_price_per_unit' => '0x0']],
    'tip' => '0x0', 'paymaster_data' => [], 'account_deployment_data' => [], 'nonce_data_availability_mode' => 'L1', 'fee_data_availability_mode' => 'L1'];
  return ['starknet_simulateTransactions', [$block, [$tx], ['SKIP_VALIDATE', 'SKIP_FEE_CHARGE']]];
}
// 'ok' | 'over' (E6030 or not enough Food) | 'other: …' | null (node trouble)
function sim_ans($j) {
  if (!$j || isset($j['error']) || !isset($j['result'][0])) return null;
  $t = $j['result'][0]['transaction_trace']['execute_invocation'] ?? [];
  if (empty($t['revert_reason'])) return 'ok';
  $rr = $t['revert_reason'];
  if (strpos($rr, 'E6030') !== false) return 'over';
  if (preg_match('/insufficient|not enough|E2\d{3}|amount/i', $rr) && !preg_match('/E6009|E4001/', $rr)) return 'over';
  return preg_match('/E\d{4}[^\'"\\\\]*/', $rr, $m) ? 'other: ' . trim($m[0]) : 'other';
}

// binary search for every feed at once: lo = known ok, hi = known over
$st = [];
foreach ($feeds as $i => $f) $st[$i] = ['lo' => max(0, $f['give'] - WINDOW), 'hi' => $f['give'] + WINDOW + 1, 'loOk' => false, 'why' => ''];
// first round: is the bottom of the window ok? is the top over?
$reqs = [];
foreach ($feeds as $i => $f) { if ($st[$i]['lo'] > 0) $reqs["$i:lo"] = sim_req($w, $nonce, $block, $f, $st[$i]['lo'], $hx); $reqs["$i:hi"] = sim_req($w, $nonce, $block, $f, $st[$i]['hi'] - 1, $hx); }
$ans = rpc_multi($node, $reqs);
foreach ($feeds as $i => $f) {
  $a = $st[$i]['lo'] > 0 ? sim_ans($ans["$i:lo"] ?? null) : 'ok';
  $b = sim_ans($ans["$i:hi"] ?? null);
  if ($a === null || $b === null) { $st[$i]['why'] = 'node'; continue; }
  if (strpos($a, 'other') === 0) { $st[$i]['why'] = $a; continue; }
  if ($a === 'over') { $st[$i]['why'] = 'far less than expected'; continue; }
  $st[$i]['loOk'] = true;
  if ($b === 'ok') { $st[$i]['lo'] = $st[$i]['hi'] - 1; $st[$i]['hi'] = $st[$i]['lo'] + 1; } // whole window fits – keep the page's top
}
for ($round = 0; $round < 12; $round++) {
  $reqs = [];
  foreach ($feeds as $i => $f) { $s = $st[$i]; if ($s['loOk'] && $s['hi'] - $s['lo'] > 1) $reqs[$i] = sim_req($w, $nonce, $block, $f, intdiv($s['lo'] + $s['hi'], 2), $hx); }
  if (!$reqs) break;
  $ans = rpc_multi($node, $reqs);
  foreach ($reqs as $i => $_) {
    $m = intdiv($st[$i]['lo'] + $st[$i]['hi'], 2); $a = sim_ans($ans[$i] ?? null);
    if ($a === 'ok') $st[$i]['lo'] = $m; elseif ($a === 'over') $st[$i]['hi'] = $m; else { $st[$i]['loOk'] = false; $st[$i]['why'] = $a ?: 'node'; }
  }
}
$fit = [];
foreach ($feeds as $i => $f) $fit[] = ['crew' => $f['crew'], 'src' => $f['src'], 'max' => $st[$i]['loOk'] ? $st[$i]['lo'] : null, 'why' => $st[$i]['why']];
echo json_encode(['at' => time(), 'block' => $block['block_number'], 'fit' => $fit]);
