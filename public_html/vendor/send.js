/* 📤 Shared send – ONE way for every Logistics Hub tool to send game actions to the player's wallet
   (Mark, 25 Dec 2026: "the better we can bring all aspects of the code in line the better the hub will be").
   Before this, 12 tools each had their own copy and didn't all make the same safety checks. Moved over one tool at a time,
   each on ?beta=1 first. LIVE 25 Dec: 🍽 Galley (crewfeed.js) · Production, Storage and Cargo bay (dock.js approve()) · ⛏ Mining · 🧪 Core samples · ✅ Finish all. LIVE 27 Dec: 🗄 Storage tidy · ⛽ Fuel a fleet · 🚀 Launch a fleet · 🛰 Send a fleet · ⛽ Fuel a ship · 📦 Load a ship / fleet.

   const r = await YICSEND.send({
     build: async () => [calls],           // the game actions, made right before the wallet opens (YICSEND.act(name, data))
     say: (html, err) => {},               // the tool's own message box
     check: (calls) => ['…'],              // optional: the tool's own last checks, plain text – anything returned stops it
     same: () => [['feed:4977', 'Skippys Wright Brothers was fed']],  // optional: what this approval does, one key each –
                                           //   default: the whole approval. The same key can't be sent again for 15 minutes
     kind: 'mine',                         // optional: this tool's name in the 📡 Sent watcher – once that says the last approval
                                           //   never showed in the game (5 minutes), the same things can be sent again
     left: (gone) => {},                   // optional: told what ONCE (below) took out, [{ sys, id, slot }], so the tool's own list matches
     dataAt: () => ms,                     // optional: when the tool's own game data was read, if it isn't using the Hub's
     oldMin: 10,                           // game data older than this many minutes stops it (default 10)
     pickIn: element                       // optional: where to ask which wallet, when the browser has more than one
   });
   → { ok: true, hash, calls } once the wallet has sent it, else { ok: false } – the reason has already been said.

   Every send, in this order: a wallet (🧪 practice mode's stand-in when that's on) → it's the wallet the page is showing →
   build → ONCE: already finished or started somewhere else? (?beta=1) → fresh game data → not the same thing twice → the tool's own checks → the wallet. Nothing is sent if any of them fails. */
(function () {
  'use strict';
  const KEY = 'sk_sent_keys', AGAIN = 15 * 60000;
  const K = () => window.YICDOCK;
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const act = (name, data) => ({ contract_address: K().DISPATCHER, entry_point: 'run_system', calldata: [K().short(name), K().hex(data.length), ...data.map(K().hex)] });

  // 🚚 one delivery, the same for every tool: { from, to, items: [[product, amount]…], crew }. from / to = building ids, or ships with fromShip / ship: true
  // (fromSlot / slot = the ship's inventory: 2 cargo hold, 1 propellant tank)
  const move = (m) => { const at = (ship, id, slot) => (ship ? [6, id, slot || 2] : [5, id, K().SLOT]), it = m.items.map(([p, n]) => [+p, Math.floor(n)]);
    return act('SendDelivery', [...at(m.fromShip, m.from, m.fromSlot), it.length, ...it.flat(), ...at(m.ship, m.to, m.slot), 1, m.crew]); };
  // 🍽 one crew fed from a store: { src, give, crew }
  const feed = (f) => act('ResupplyFood', [5, f.src, K().SLOT, f.give, 1, f.crew]);

  // what went out in the last 15 minutes (this browser only; survives a reload): { key: time }
  function recent() { let o = {}; try { o = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {} Object.keys(o).forEach((x) => { if (!(Date.now() - o[x] < AGAIN)) delete o[x]; }); return o; }
  function remember(keys) { const o = recent(); keys.forEach((x) => { o[x] = Date.now(); }); try { localStorage.setItem(KEY, JSON.stringify(o)); } catch (e) {} }
  // the 📡 Sent watcher (sentwatch.js) gave up on this tool's last approval after 5 minutes: it may have failed, so it can go again
  const late = (kind) => !!(kind && window.YICSENT && window.YICSENT.state(kind).s === 'late');
  const wasSent = (key, kind) => !late(kind) && !!recent()[key];
  const finger = (t) => { let a = 5381, b = 52711; for (let i = 0; i < t.length; i++) { const c = t.charCodeAt(i); a = (a * 33 ^ c) >>> 0; b = (b * 31 + c) >>> 0; } return a.toString(36) + b.toString(36) + t.length.toString(36); };

  function pickWallet(list, el) {
    if (list.length < 2 || !el) return Promise.resolve(list[0]);
    return new Promise((ok) => {
      el.innerHTML = '<span class="src">Pick the wallet to approve with:</span>' + list.map((w, i) => `<button type="button" class="dk-shipbtn" style="cursor:pointer" data-i="${i}">${esc(w.name)}</button>`).join('');
      el.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { el.innerHTML = ''; ok(list[+b.dataset.i]); }));
    });
  }
  class Stop extends Error {} // one of our own checks said no: its text is ready-made HTML
  const halt = (html) => { const e = new Stop(html); e.asIs = true; throw e; }; // a tool's build() can stop with its own message (ready-made HTML)
  // your core samples straight from the game, no cache: rows as samples.php, or null when it can't be read
  const samplesNow = () => fetch('samples.php?core=1&fresh=1&wallet=' + encodeURIComponent(K().D().wallet || ''), { cache: 'no-store' }).then((r) => r.json()).then((j) => (j && !j.error && Array.isArray(j.rows) ? j.rows : null)).catch(() => null);
  const stop = (l) => { const u = [...new Set(l)]; throw new Stop('Checked just before sending – nothing was sent:<br>• ' + u.slice(0, 5).map(esc).join('<br>• ') + (u.length > 5 ? '<br>• …and ' + (u.length - 5) + ' more like these.' : '')); };

  // ♻ ONCE (Mark, 1 Jan 2027, ?beta=1: "can this check be used throughout the whole site"): a job can only be collected once, and one refused
  // action fails the whole approval ("processor not running": Finish all had collected a refinery a minute before the plan page tried to).
  // For every tool: when an approval finishes or starts something, the game data is read again just before the wallet opens.
  // - already finished (in the game, another tab or another tool) → taken out, the rest still goes
  // - a building already working, or a ship already launched → nothing is sent, and it says which
  // What this browser finished itself is remembered for 5 minutes, as the game's data takes a minute or so to show it.
  // Core samples have their own fresh check (samplesNow), and arrivals only the memory: the site's data doesn't say enough.
  const isBeta = () => !!window.__YICBETA || /[?&]beta=1\b/.test(location.search);
  const SLOTS = { ProcessProductsFinish: 'Processors', ExtractResourceFinish: 'Extractors', AssembleShipFinish: 'DryDocks' };
  const FINISH = { ProcessProductsFinish: 1, ExtractResourceFinish: 1, AssembleShipFinish: 1, ConstructionFinish: 1, ReceiveDelivery: 1, ScanSurfaceFinish: 1, ScanResourcesFinish: 1, TransitBetweenFinish: 1 };
  const START = { ProcessProductsStart: 1, ExtractResourceStart: 1, UndockShip: 1 };
  const text = (h) => { const x = BigInt(h).toString(16), y = x.length % 2 ? '0' + x : x; let s = ''; for (let i = 0; i < y.length; i += 2) s += String.fromCharCode(parseInt(y.slice(i, i + 2), 16)); return s; };
  // a call → { sys, id, slot }: what it finishes or starts
  function what(c) {
    const sys = text(c.calldata[0]), n = (i) => Number(BigInt(c.calldata[2 + i])), at = sys === 'ExtractResourceStart' ? 4 : 1;
    return { sys, id: n(at), slot: SLOTS[sys] || sys === 'ProcessProductsStart' || sys === 'ExtractResourceStart' ? n(at + 1) : 0 };
  }
  const bld = (id) => ((K().D() || {}).allB || []).find((b) => b.id === id);
  const part = (b, kind, slot) => ((b && b[kind]) || []).find((q) => (q.slot || 1) === slot);
  // the job's own finish time is in the key, so the building's NEXT job is never taken for this one
  function doneKey(w) {
    const b = bld(w.id), x = SLOTS[w.sys] ? part(b, SLOTS[w.sys], w.slot) : w.sys === 'ConstructionFinish' ? b && b.Building : null;
    return 'once:' + w.sys + ':' + w.id + ':' + w.slot + ':' + ((x && x.finishTime) || 0);
  }
  const justDone = (w) => Date.now() - (recent()[doneKey(w)] || 0) < 5 * 60000;
  function isGone(w) {
    if (justDone(w)) return true;
    const t = Date.now() / 1000, b = bld(w.id);
    if (SLOTS[w.sys]) { const q = part(b, SLOTS[w.sys], w.slot); return !!q && !(q.status === 1 && q.finishTime <= t); }
    if (w.sys === 'ConstructionFinish') return !!b && b.Building.status === 3;
    if (w.sys === 'ReceiveDelivery') { const r = (K().S.delAll || []).find((d) => d[0] === w.id); return !!r && r[1] === 2; }
    if (w.sys === 'ScanSurfaceFinish' || w.sys === 'ScanResourcesFinish') { const a = ((K().D() || {}).owned || []).find((x) => x.id === w.id); return !!a && !!a.Celestial && a.Celestial.scanStatus !== (w.sys === 'ScanSurfaceFinish' ? 1 : 3); }
    return false;
  }
  // why a start can't go any more, or ''. fin = what the same approval finishes first
  function isBusy(w, fin) {
    if (w.sys === 'UndockShip') { const s = ((K().D() || {}).ships || []).find((x) => x.id === w.id); return s && s.sst !== 'd' ? s.name + ' has already been launched.' : ''; }
    const ex = w.sys === 'ExtractResourceStart', b = bld(w.id), q = part(b, ex ? 'Extractors' : 'Processors', w.slot), f = { sys: ex ? 'ExtractResourceFinish' : 'ProcessProductsFinish', id: w.id, slot: w.slot };
    if (!q || q.status === 0 || fin.some((x) => x.sys === f.sys && x.id === f.id && x.slot === f.slot) || justDone(f)) return '';
    return K().nm(b) + (q.finishTime > Date.now() / 1000 ? ' is already working on another job.' : ' has a finished job to collect first.');
  }
  async function once(calls, o) {
    const W = calls.map(what), has = (sys) => W.some((w) => w.sys === sys);
    if (!W.some((w) => FINISH[w.sys] || START[w.sys])) return calls;
    // never keep the player waiting more than 8 seconds: without an answer it goes by what the page has
    await Promise.race([Promise.all([window.YICgameNow ? window.YICgameNow() : 0, has('ReceiveDelivery') ? K().loadDeliveries(true) : 0]).catch(() => {}), new Promise((ok) => setTimeout(ok, 8000))]);
    const gone = W.map((w) => !!FINISH[w.sys] && isGone(w)), out = W.filter((w, i) => gone[i]), fin = W.filter((w, i) => FINISH[w.sys] && !gone[i]);
    const stuck = W.filter((w) => START[w.sys]).map((w) => isBusy(w, fin)).filter(Boolean);
    if (stuck.length) stop(stuck);
    if (!out.length) return calls;
    if (out.length === calls.length) halt((out.length === 1 ? 'That was' : 'Those ' + out.length + ' were') + ' already finished or collected a moment ago – nothing was sent, and nothing needs doing.');
    if (o.left) o.left(out);
    return calls.filter((c, i) => !gone[i]);
  }

  let busy = false;
  async function send(o) {
    const k = K(), say = o.say || (() => {});
    if (!k || !k.D() || !k.D().wallet) { say('Your game data is not loaded yet – try again in a moment.', true); return { ok: false }; }
    if (busy) return { ok: false }; // one approval at a time
    const list = k.wallets();
    if (!list.length) { say('No Starknet wallet found in this browser. Open this page in the browser that has your wallet.', true); return { ok: false }; }
    const w = await pickWallet(list, o.pickIn); // not "busy" yet, so an unanswered question never locks the page
    if (busy) return { ok: false };
    busy = true;
    try {
      if (o.start) o.start();
      say('Waiting for your wallet… check the wallet window and approve (or reject) it there.');
      const a = await k.account(w);
      if (!a) throw new Error('The wallet did not share an address.');
      if (!k.sameAddr(a, k.D().wallet)) throw new Error('That wallet (' + a + ') is not the one this page is showing. Switch account in your wallet and try again.');
      let calls = await o.build();
      if (!calls || !calls.length) throw new Error('Nothing to send.');
      if (isBeta()) calls = await once(calls, o);
      const fins = isBeta() ? calls.map(what).filter((w) => FINISH[w.sys]).map(doneKey) : []; // before the wallet: the game data can change while it's open
      const errs = [], old = o.oldMin || 10, at = o.dataAt ? o.dataAt() : k.S.dataAt;
      if (!at || Date.now() - at > old * 60000) errs.push('The game data is over ' + old + ' minutes old – press ↻ Check the game again first.');
      const was = late(o.kind) ? {} : recent(), keys = o.same ? o.same() : [[finger(JSON.stringify(calls)), 'These exact actions were sent']];
      keys.forEach(([x, t]) => { if (was[x]) errs.push(t + ' ' + Math.max(1, Math.round((Date.now() - was[x]) / 60000)) + ' min ago. The game data can take a few minutes to catch up – press ↻ Check the game again in a minute or two.'); });
      if (errs.length) stop(errs);
      const more = o.check ? await o.check(calls) : [];
      if (more && more.length) stop(more);
      let res;
      if (typeof w.request === 'function') res = await w.request({ type: 'wallet_addInvokeTransaction', params: { calls } });
      else if (w.account && typeof w.account.execute === 'function') res = await w.account.execute(calls.map((c) => ({ contractAddress: c.contract_address, entrypoint: c.entry_point, calldata: c.calldata })));
      else throw new Error('This wallet cannot send transactions from a web page.');
      remember(keys.map((x) => x[0]).concat(fins));
      const hash = (res && (res.transaction_hash || res.transactionHash)) || '';
      return { ok: true, hash, calls };
    } catch (e) {
      const t = String((e && e.message) || e || '');
      if (o.fail) o.fail(e);
      say(e instanceof Stop ? (e.asIs ? '' : 'Not sent: ') + t : /reject|cancel|abort|denied|User/i.test(t) ? 'Cancelled in the wallet – nothing was changed.' : 'Not sent: ' + esc(t), true);
      return { ok: false };
    } finally { busy = false; }
  }
  // the same again for a tool that keeps { busy, msg } in a state object and redraws itself: YICSEND.run(state, draw, { …as send(), sent: (hash) => {} })
  const run = (st, draw, o) => send(Object.assign({ start: () => { st.busy = true; st.msg = ''; draw(); } }, o)).then((r) => { st.busy = false; if (r.ok) o.sent(r.hash); else draw(); return r; });
  // "Transaction 0x1234…" with its link, for the tool's own ✓ Sent line
  const txLink = (h) => (h ? `Transaction <a href="https://voyager.online/tx/${esc(h)}" target="_blank" rel="noopener noreferrer" style="color:var(--cyan)">${esc(String(h).slice(0, 10))}…</a>. ` : '');
  // the "same" key for feeding a crew – the same everywhere, so one tool can't feed a crew another tool has just fed
  const fedKey = (crew) => ['feed:' + crew, ((K().D() || {}).crewN || {})[crew] ? K().D().crewN[crew] + ' was fed' : 'Crew #' + crew + ' was fed'];
  // a tool's message box, kept in its own state: const say = YICSEND.sayer(state, 'its box id'); say(html, isError)
  const sayer = (st, id) => (html, err) => { st.msg = html; st.msgErr = !!err; const e = document.getElementById(id); if (e) { e.style.display = 'block'; e.innerHTML = html; e.style.color = err ? '#ffb3ae' : 'var(--ink)'; e.style.borderColor = err ? '#ff4d4d88' : '#8fe3ff55'; } };
  window.YICSEND = { send, run, act, move, feed, sayer, txLink, fedKey, halt, samplesNow, wasSent };
})();
