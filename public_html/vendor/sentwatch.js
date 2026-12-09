/* 📡 Sent – watching the game (Mark, 1 Dec 2026) – LIVE 1 Dec 2026 (tested on ?beta=1 – Mark: "a lot better")
   "When I approve one load of mining or core samples, there needs to be a way to check the game data. I'm expecting the
   delay is the game side but it makes the Logistics Hub look like it's not working properly."
   After an approval in ⛏ Mining or 🧪 Core samples, the Hub keeps a list of what was sent and keeps checking the game
   by itself – gently, at 20 s, 40 s, 1, 1½, 2, 3, 4 and 5 minutes – ticking each one off as it shows up in the game.
   While waiting, the sent rows are held back from the lists, so they can't be sent twice.
   If something still isn't showing after 5 minutes it says so, with the transaction link to look at.
   Used by vendor/mining.js and vendor/coresample.js through window.YICSENT. */
(function () {
  'use strict';
  const K = () => window.YICDOCK;
  const STEPS = [20, 40, 60, 90, 120, 180, 240, 300]; // seconds after sending
  const FAST = [10, 20, 30, 45, 60, 90, 120, 180, 240, 300], FASTB = true; // first look at 10 s (Mark, 2 Dec – LIVE 2 Dec 2026)
  const jobs = []; // { kind, at, hsh, items: [{ key, label, seen }], test, n, next, t, state: 'wait'|'done'|'late', busy }
  const clock = (ms) => new Date(ms).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  const redraw = () => { try { K().render(); } catch (e) { } };

  // fresh game data for the whole Hub (same as pressing ↻ Check the game again), resolves when it has arrived
  function freshGame() {
    return new Promise((ok) => {
      const k = K(), before = k.D(), hb = document.getElementById('dk-hrc') || document.getElementById('dk-recheck');
      const quiet = !!(hb && !hb.disabled && window.YICrefreshNow && /[?&]beta=1\b/.test(location.search)); // QUIETRC (?beta=1): data is updated in place, so wait for the button to come back instead
      if (hb && !hb.disabled) hb.click(); else { const rf = document.getElementById('rf'); if (rf) rf.click(); }
      let n = 0; const t = setInterval(() => { n++; const h = document.getElementById('dk-hrc'); if ((quiet ? n > 1 && !(h && h.disabled) : (k.D() && k.D() !== before)) || n > 40) { clearInterval(t); k.S.dataAt = Date.now(); setTimeout(ok, 600); } }, 500);
    });
  }

  function plan(j) {
    clearTimeout(j.t);
    const left = (j.steps || (FASTB ? FAST : STEPS)).filter((s) => j.at + s * 1000 > Date.now());
    if (!left.length) { j.state = 'late'; j.next = 0; redraw(); return; }
    j.next = j.at + left[0] * 1000;
    j.t = setTimeout(() => check(j), j.next - Date.now());
  }
  async function check(j) {
    if (j.busy || j.state !== 'wait') return;
    j.busy = true; j.n++; redraw();
    try {
      const seen = await j.test();
      j.items.forEach((it) => { if (seen.has(it.key)) it.seen = true; });
    } catch (e) { /* try again at the next step */ }
    j.busy = false;
    if (j.items.every((it) => it.seen)) { j.state = 'done'; clearTimeout(j.t); j.doneAt = Date.now(); redraw(); return; }
    plan(j); redraw();
  }

  // kind: 'mine' | 'core'; items: [{ key, label }]; test: async () => Set of keys now seen in the game
  function watch(kind, items, test, hsh, steps) {
    for (let i = jobs.length - 1; i >= 0; i--) if (jobs[i].kind === kind && jobs[i].state !== 'wait') jobs.splice(i, 1);
    const j = { kind, steps, at: Date.now(), hsh: hsh || '', items: items.map((x) => ({ key: x.key, label: x.label, seen: false })), test, n: 0, state: 'wait' };
    jobs.unshift(j); plan(j); redraw();
  }
  // keys sent but not seen in the game yet – held back from the lists so they aren't offered (and sent) twice.
  // After 5 minutes ('late') they're let go again, so a failed one can be sent again.
  function pending(kind) {
    const s = new Set();
    jobs.forEach((j) => { if (j.kind === kind && j.state === 'wait') j.items.forEach((it) => { if (!it.seen) s.add(it.key); }); });
    return s;
  }
  function card(kind) {
    const k = K(), esc = k.esc;
    const my = jobs.filter((j) => j.kind === kind);
    if (!my.length) return '';
    return my.map((j, i) => {
      const n = j.items.length, got = j.items.filter((it) => it.seen).length;
      const col = j.state === 'done' ? '#3fd68a' : j.state === 'late' ? '#ffb020' : '#8fe3ff';
      const tx = j.hsh ? ` · <a href="https://voyager.online/tx/${esc(j.hsh)}" target="_blank" rel="noopener noreferrer" style="color:var(--cyan)">transaction ${esc(String(j.hsh).slice(0, 10))}…</a>` : '';
      const head = j.state === 'done' ? `✓ All ${n} showing in the game` :
        j.state === 'late' ? `⚠ ${n - got} of ${n} still not showing after 5 minutes` :
        `📡 Sent – waiting for the game to show it (${got} of ${n} so far)`;
      const foot = j.state === 'done' ? `Sent ${clock(j.at)} · all seen by ${clock(j.doneAt)}${tx}` :
        j.state === 'late' ? `The game may just be slow, or the transaction may have failed – open the transaction link to see. You can also press ↻ Check the game again.${tx}` :
        `Sent ${clock(j.at)} · ${j.busy ? 'checking the game now…' : 'checked ' + j.n + ' time' + (j.n === 1 ? '' : 's') + ', next check about ' + clock(j.next)}${tx}. These are held back from the list below until they show up, so they can’t be sent twice.`;
      return `<div class="card" style="border:1px solid ${col}88;background:${col}10"><div style="display:flex;justify-content:space-between;gap:8px;align-items:center"><h2 style="margin:0;color:${col}">${head}</h2>` +
        `<span style="display:flex;gap:6px">${j.state === 'wait' && !j.busy ? `<button type="button" class="dk-shipbtn" data-swnow="${kind}_${i}" style="cursor:pointer">↻ Check now</button>` : ''}${j.state !== 'wait' ? `<button type="button" class="dk-shipbtn" data-swx="${kind}_${i}" style="cursor:pointer" title="Close">✕</button>` : ''}</span></div>` +
        `<div style="margin:8px 0">${j.items.map((it) => `<div class="src" style="margin:2px 0">${it.seen ? '<span style="color:#3fd68a">✓</span>' : j.state === 'late' ? '<span style="color:#ffb020">✗</span>' : '⏳'} ${esc(it.label)}${it.seen ? ' – in the game' : j.state === 'late' ? ' – not showing' : ''}</div>`).join('')}</div>` +
        `<div class="hint">${foot}</div></div>`;
    }).join('');
  }
  // the module calls this after setting host.innerHTML, so the card's buttons work
  function wire(host, kind) {
    const my = () => jobs.filter((j) => j.kind === kind);
    host.querySelectorAll('[data-swnow^="' + kind + '_"]').forEach((b) => b.addEventListener('click', () => { const j = my()[+b.dataset.swnow.split('_')[1]]; if (j) { clearTimeout(j.t); check(j); } }));
    host.querySelectorAll('[data-swx^="' + kind + '_"]').forEach((b) => b.addEventListener('click', () => { const j = my()[+b.dataset.swx.split('_')[1]]; if (j) { jobs.splice(jobs.indexOf(j), 1); redraw(); } }));
  }
  // 🛌 crews just given work (Mark, 1 Dec 21:32 – E6009 crew resting on a second approval): the game's data can take a
  // few minutes to show a crew as busy, so the Hub remembers when each crew it sent is busy until, and uses whichever is
  // later – the game's time or this one – for planning and feeding. Kept until that time has passed.
  const till = {};
  function busyUntil(crewId, t) { if (t > (till[crewId] || 0)) till[crewId] = t; wrap(); }
  function wrap() {
    const k = K(); if (!k || k.__swWrap) return;
    const orig = k.crewReady;
    k.crewReady = (c) => Math.max(orig(c), (c && till[c.id]) || 0);
    k.__swWrap = true;
  }
  // 🚚 deliveries (Load a ship, Fuel a ship, Fuel a fleet – test on ?beta=1, 2 Dec 2026): take a snapshot of the
  // delivery ids BEFORE sending, then watch for a new delivery from each origin to each destination in the approval.
  async function snap() {
    const d = K().D() || {};
    try {
      const j = await fetch('deliveries.php?wallet=' + encodeURIComponent(d.wallet || '') + '&t=' + Date.now(), { cache: 'no-store' }).then((r) => r.json());
      return new Set([].concat(j.pending || [], j.transit || [], j.done || []).map((r) => r[0]));
    } catch (e) { return null; }
  }
  function watchDeliveries(kind, cs, before, hsh) {
    const k = K(), d = k.D() || {};
    const num = (x) => Number(BigInt(x));
    const pairs = [];
    cs.forEach((c) => {
      if (!c || !c.calldata || c.calldata[0] !== k.short('SendDelivery')) return;
      const v = c.calldata.slice(2).map(num), n = v[3], to = v[4 + 2 * n + 1];
      pairs.push({ from: v[1], to });
    });
    if (!pairs.length || !before) return;
    const nmOf = (id) => { const b = k.allB().find((x) => x.id === id); if (b) return k.nm(b); const s = (d.ships || []).find((x) => x.id === id); return s ? s.name : '#' + id; };
    const key = (p, i) => 'd' + i + '_' + p.from + '_' + p.to;
    watch(kind, pairs.map((p, i) => ({ key: key(p, i), label: 'Delivery ' + nmOf(p.from) + ' → ' + nmOf(p.to) })), async () => {
      await freshGame();
      const j = await fetch('deliveries.php?wallet=' + encodeURIComponent(d.wallet || '') + '&t=' + Date.now(), { cache: 'no-store' }).then((r) => r.json());
      const fresh = [].concat(j.pending || [], j.transit || [], j.done || []).filter((r) => !before.has(r[0]));
      const seen = new Set(), used = new Set();
      pairs.forEach((p, i) => { const r = fresh.find((x) => !used.has(x[0]) && x[3] && x[4] && x[3][1] === p.from && x[4][1] === p.to); if (r) { used.add(r[0]); seen.add(key(p, i)); } });
      try { await k.loadDeliveries(); } catch (e) { }
      return seen;
    }, hsh);
  }
  // ⏳ hold the Approve button (Mark, 2 Dec 19:23 – Finish all, test): 'wait' while the last approval isn't all showing
  // in the game yet, 'late' if it still isn't after 5 minutes (button released, with a note), else ''.
  function state(kind) {
    const j = jobs.find((x) => x.kind === kind);
    if (!j) return { s: '' };
    return { s: j.state === 'wait' ? 'wait' : j.state === 'late' ? 'late' : '', got: j.items.filter((it) => it.seen).length, n: j.items.length, hsh: j.hsh };
  }
  window.YICSENT = { watch, pending, card, wire, freshGame, busyUntil, snap, watchDeliveries, state };
})();
