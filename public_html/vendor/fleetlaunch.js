/* 🚀 Launch a fleet – Logistics Hub › Cargo bay – LIVE 29 Nov 2026 (Mark)
   From Fristy's 23 Nov batch (B): "Launch Fleet: send all chosen ships into orbit."
   - ships docked on one rock (at a spaceport or landed on a lot), each needs a crew ON BOARD – that crew flies it
   - at a spaceport: spaceport launch (no propellant) or powered launch (uses propellant); landed on a lot: powered only
   One approval: one UndockShip per ship
     run_system('UndockShip', [6, shipId, powered 0/1, 1, crewId])
   Send a fleet to an asteroid / common arrival: not yet – needs the game's flight-path maths. */
(function () {
  'use strict';
  if (!/[?&]dock=1\b/.test(location.search)) return;
  const K = () => window.YICDOCK;
  const FL = { rock: '', fl: [], how: 'port', msg: '', msgErr: false, busy: false, sentAt: 0, cur: null, init: '' };
  let host = null;

  const astName = (id) => { const Y = window.YIC || {}, D = Y.D || {}; const a = (Y.asts || []).find((x) => x.id === id) || (D.owned || []).find((x) => x.id === id); return a ? (a.name || (a.Name && a.Name.name)) : ('Asteroid #' + id); };
  // the crew on board a ship (Location label 6 = ship) – that crew launches it
  // the ship's COMMANDING crew (its controller – Mark, 29 Nov) flies it, and it has to be on board. Ships can also hold empty
  // crews (e.g. #10485 on The Yu Qishan) – never those.
  const crewOn = (shipId) => { const d = K().D() || {}, s = (d.ships || []).find((x) => x.id === shipId); if (!s || !s.crewId) return null; return (d.crewsRaw || []).find((c) => { const l = (c.Location && c.Location.location) || {}; return c.id === s.crewId && l.label === 6 && l.id === shipId && ((c.Crew && c.Crew.roster) || []).length; }) || null; };
  const cmdName = (s) => { const d = K().D() || {}; return (d.crewN || {})[s.crewId] || ('Crew #' + s.crewId); };
  const crewName = (c) => (c && c.Name && c.Name.name) || (c ? 'Crew #' + c.id : '');
  const busyFor = (c) => Math.max(0, ((c && c.Crew && c.Crew.readyAt) || 0) - Date.now() / 1000);
  const onLot = (s) => /^Lot #/.test(s.place || '');

  // ships docked on a rock (not in flight, not in orbit)
  function docked() {
    const d = K().D() || {};
    const pend = SWB() ? SWB().pending('launch') : new Set();
    return (d.ships || []).filter((s) => s.sst === 'd' && s.dId && !pend.has('s' + s.id)).map((s) => ({ s, rock: astName(s.dId), c: crewOn(s.id) }));
  }

  // 📡 shared 'Sent – watching the game' (vendor/sentwatch.js) – LIVE 2 Dec 2026 (tested on ?beta=1)
  const SWB = () => window.YICSENT || null;
  function render(el) {
    const k = K();
    host = el;
    if (!k) { el.innerHTML = ''; return; }
    const esc = k.esc, all = docked();
    let h = (SWB() ? SWB().card('launch') : '') + `<div class="card"><h2><span class="n">🚀</span>Launch a fleet</h2>
<div class="hint" style="margin:0 0 8px">Sends several ships on the same rock up into orbit, in one approval. Each ship needs its commanding crew on board – that crew flies it.</div>
<style>#dk-ov .fl-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}#dk-ov .fl-card{display:flex;flex-direction:column;gap:3px;text-align:left;padding:8px 10px;border-radius:8px;border:1px solid #ffb03b55;background:#ffffff08;color:var(--ink);cursor:pointer;font:inherit;position:relative}#dk-ov .fl-card.on{border-color:#ffb03b;box-shadow:0 0 0 1px #ffb03b inset,0 0 10px #ffb03b55;background:#2a1d08}#dk-ov .fl-card:disabled{opacity:.5;cursor:default}#dk-ov .fl-card .fl-img{width:100%;height:80px;object-fit:contain;background:#000;border-radius:6px;margin-bottom:4px}#dk-ov .fl-card .fl-n{position:absolute;top:6px;right:8px;background:#ffb03b;color:#1a1206;border-radius:10px;padding:0 7px;font-weight:700}</style>`;
    const rocks = [...new Set(all.map((x) => x.rock))].sort();
    if (!rocks.length) { (el.innerHTML = h + '<div class="src">None of your ships is docked on a rock right now.</div></div>'); if (SWB()) SWB().wire(el, 'launch'); return; }
    if (!rocks.includes(FL.rock)) { FL.rock = rocks[0]; FL.fl = []; }
    const rock = FL.rock, sl = all.filter((x) => x.rock === rock).sort((a, b) => a.s.name.localeCompare(b.s.name));
    if (FL.init !== rock) { FL.init = rock; FL.fl = sl.filter((x) => x.c).map((x) => x.s.id); }
    FL.fl = FL.fl.filter((id) => sl.some((x) => x.s.id === id && x.c));
    // 1 rock
    h += `<div class="src" style="margin-bottom:6px"><b>1 · Rock</b></div>${window.YICPICK && window.YICPICK.on ? window.YICPICK.rock({ id: 'fl-rock', list: rocks, sel: rock }) : `<select id="fl-rock">${rocks.map((r) => `<option${r === rock ? ' selected' : ''}>${esc(r)}</option>`).join('')}</select>`}`;
    // 2 ships
    h += `<div class="src" style="margin:12px 0 6px"><b>2 · Ships</b> <span class="src">– tick the ships to launch</span></div>
<div class="row" style="gap:8px;margin-bottom:6px"><button type="button" class="dk-shipbtn" data-flall="1" style="cursor:pointer">Tick all</button><button type="button" class="dk-shipbtn" data-flall="0" style="cursor:pointer">Untick all</button></div>
<div class="fl-cards">${sl.map((x) => { const s = x.s, i = FL.fl.indexOf(s.id), b = busyFor(x.c);
      return `<button type="button" class="fl-card${i >= 0 ? ' on' : ''}" data-flship="${s.id}"${x.c ? '' : ' disabled'}>${i >= 0 ? `<span class="fl-n">✓</span>` : ''}<img src="shipimg.php?t=${s.st}&v=${s.sv || 1}&s=1" alt="" loading="lazy" class="fl-img" data-hide><b>${esc(s.name)}</b><span class="src">${esc(s.type)} · ${esc(s.place || '')}</span><span class="src">${x.c ? '👥 ' + esc(crewName(x.c)) + (b > 0 ? ' <span style="color:var(--amber)">– busy for ' + Math.ceil(b / 60) + ' min</span>' : '') : '<span style="color:var(--amber)">Commanding crew ' + esc(cmdName(s)) + ' not on board</span>'}</span><span class="src">⛽ ${(s.prop || 0).toLocaleString(undefined, { maximumFractionDigits: 1 })} t</span></button>`; }).join('')}</div>`;
    const ships = FL.fl.map((id) => sl.find((x) => x.s.id === id));
    if (!ships.length) { (el.innerHTML = h + '<div class="hint" style="margin-top:10px">Tick at least one ship with its commanding crew on board.</div></div>'); if (SWB()) SWB().wire(el, 'launch'); wire(el); return; }
    // 3 how
    const anyPort = ships.some((x) => !onLot(x.s)), anyLot = ships.some((x) => onLot(x.s));
    h += `<div class="src" style="margin:12px 0 6px"><b>3 · How</b></div>` +
      (anyPort ? `<div class="row" style="gap:8px">${[['port', '🛫 Spaceport launch – no propellant'], ['power', '🔥 Powered launch – uses propellant']].map(([v, t]) => `<button type="button" class="dk-shipbtn${FL.how === v ? ' on' : ''}" data-flhow="${v}" style="cursor:pointer">${t}</button>`).join('')}</div>` : '') +
      (anyLot ? `<div class="hint">Ships landed on a lot always use a powered launch.</div>` : '');
    const L = ships.map((x) => ({ s: x.s, c: x.c, powered: onLot(x.s) || FL.how === 'power' }));
    h += `<table style="margin-top:8px"><thead><tr><th>Ship</th><th>Crew</th><th>Launch</th></tr></thead><tbody>${L.map((x) => `<tr><td>${esc(x.s.name)}</td><td class="src">${esc(crewName(x.c))}</td><td class="src">${x.powered ? '🔥 powered' : '🛫 spaceport'}</td></tr>`).join('')}</tbody></table>`;
    const wait = FL.sentAt && Date.now() - FL.sentAt < 180000;
    const can = k.isOwner() && !FL.busy && !wait && L.length;
    h += (window.YICAPPROVE && window.YICAPPROVE.on) ? '<div style="margin-top:12px">' + window.YICAPPROVE.html({ hold: window.YICAPPROVE.holdFor ? window.YICAPPROVE.holdFor('launch') : '', id: 'fl-go', label: '🚀 Approve – launch ' + L.length + ' ship' + (L.length > 1 ? 's' : ''), can, busy: FL.busy, wait, msgId: 'fl-msg', msg: FL.msg, msgErr: FL.msgErr }) + '</div>' + '</div>' : `<div style="margin-top:12px"><button id="fl-go" class="dkp-rc" style="border-color:var(--amber);color:#ffd28a"${can ? '' : ' disabled'}>🚀 Approve – launch ${L.length} ship${L.length > 1 ? 's' : ''}</button></div>
<div class="hint">${wait ? '<span style="color:var(--amber)">Just sent – wait a moment, then ↻ Check the game again.</span> ' : ''}Nothing is sent until you approve it in your wallet.</div>
<div id="fl-msg" class="hint" style="display:${FL.msg ? 'block' : 'none'};margin-top:8px;padding:10px 12px;border-radius:8px;border:1px solid ${FL.msgErr ? '#ff4d4d88' : '#8fe3ff55'};color:${FL.msgErr ? '#ffb3ae' : 'var(--ink)'}">${FL.msg || ''}</div></div>`;
    el.innerHTML = h; if (SWB()) SWB().wire(el, 'launch');
    FL.cur = { rock, L };
    wire(el);
  }

  function wire(el) {
    const again = () => render(host);
    const rs = el.querySelector('#fl-rock'); if (rs) rs.addEventListener('change', () => { FL.rock = rs.value; FL.fl = []; FL.msg = ''; again(); });
    el.querySelectorAll('[data-flship]').forEach((b) => b.addEventListener('click', () => { const id = +b.dataset.flship, i = FL.fl.indexOf(id); if (i >= 0) FL.fl.splice(i, 1); else FL.fl.push(id); FL.msg = ''; again(); }));
    el.querySelectorAll('[data-flall]').forEach((b) => b.addEventListener('click', () => {
      FL.fl = b.dataset.flall === '0' ? [] : docked().filter((x) => x.rock === FL.rock && x.c).map((x) => x.s.id);
      FL.msg = ''; again();
    }));
    el.querySelectorAll('[data-flhow]').forEach((b) => b.addEventListener('click', () => { FL.how = b.dataset.flhow; again(); }));
    const go = el.querySelector('#fl-go'); if (go) go.addEventListener('click', () => { if (!FL.busy) send(); });
  }

  const say = (html, err) => { FL.msg = html; FL.msgErr = !!err; const e = document.getElementById('fl-msg'); if (e) { e.style.display = 'block'; e.innerHTML = html; e.style.color = err ? '#ffb3ae' : 'var(--ink)'; e.style.borderColor = err ? '#ff4d4d88' : '#8fe3ff55'; } };
  function calls(c) {
    const k = K();
    return c.L.map((x) => {
      const data = [6, x.s.id, x.powered ? 1 : 0, 1, x.c.id];
      return { contract_address: k.DISPATCHER, entry_point: 'run_system', calldata: [k.short('UndockShip'), k.hex(data.length), ...data.map(k.hex)] };
    });
  }
  function checks(c) {
    const k = K(), errs = [];
    if (!k.S.dataAt || Date.now() - k.S.dataAt > 10 * 60000) errs.push('The game data is over 10 minutes old – press ↻ Check the game again first.');
    const now = docked();
    c.L.forEach((x) => {
      const y = now.find((z) => z.s.id === x.s.id);
      if (!y || y.rock !== c.rock) errs.push(x.s.name + ' is no longer docked on ' + c.rock + '.');
      else if (!y.c || y.c.id !== x.c.id) errs.push(x.s.name + ' no longer has ' + crewName(x.c) + ' on board.');
      else if (busyFor(y.c) > 86400) errs.push(crewName(y.c) + ' already has more than 24 hours of jobs queued.');
    });
    return [...new Set(errs)];
  }
  async function send() {
    const k = K(), c = FL.cur;
    if (!k.isOwner() || !c || !c.L.length) return;
    const ws = k.wallets();
    if (!ws.length) return say('No Starknet wallet found in this browser. Open this page in the browser that has your wallet.', true);
    const w = ws[0];
    FL.busy = true; FL.msg = ''; render(host);
    try {
      const a = await k.account(w);
      if (!a) throw new Error('The wallet did not share an address.');
      if (!k.sameAddr(a, k.D().wallet)) throw new Error('That wallet (' + k.esc(a) + ') is not the one this page is showing. Switch account in your wallet and try again.');
      const errs = checks(c);
      if (errs.length) throw new Error('Checked just before sending – nothing was sent:<br>• ' + errs.map(k.esc).join('<br>• '));
      const cs = calls(c);
      say('Waiting for your wallet… check the wallet window and approve (or reject) it there.');
      let res;
      if (typeof w.request === 'function') res = await w.request({ type: 'wallet_addInvokeTransaction', params: { calls: cs } });
      else if (w.account && typeof w.account.execute === 'function') res = await w.account.execute(cs.map((q) => ({ contractAddress: q.contract_address, entrypoint: q.entry_point, calldata: q.calldata })));
      else throw new Error('This wallet cannot send transactions from a web page.');
      const hsh = res && (res.transaction_hash || res.transactionHash);
      FL.sentAt = Date.now(); FL.busy = false;
      if (SWB()) { // 📡 keep checking the game until each ship shows as launched (LIVE 2 Dec 2026)
        const SW = SWB();
        SW.watch('launch', c.L.map((x) => ({ key: 's' + x.s.id, label: x.s.name + ' – up into orbit' })), async () => {
          await SW.freshGame();
          const d = K().D() || {}, seen = new Set();
          c.L.forEach((x) => { const s = (d.ships || []).find((q) => q.id === x.s.id); if (s && s.sst !== 'd') seen.add('s' + x.s.id); });
          return seen;
        }, hsh);
      }
      FL.msg = '✓ Sent to the game. ' + (hsh ? `Transaction <a href="https://voyager.online/tx/${k.esc(hsh)}" target="_blank" rel="noopener noreferrer" style="color:var(--cyan)">${k.esc(String(hsh).slice(0, 10))}…</a>. ` : '') + 'Spaceport launches may wait in the spaceport queue first. Press ↻ Check the game again in a minute to see them in orbit.';
      FL.msgErr = false; FL.fl = []; render(host);
    } catch (e) {
      const t = String((e && e.message) || e || '');
      FL.busy = false; render(host);
      say(/reject|cancel|abort|denied|User/i.test(t) && !/Checked just before/.test(t) ? 'Cancelled in the wallet – nothing was changed.' : 'Not sent: ' + (/^Checked just before/.test(t) ? t : k.esc(t)), true);
    }
  }

  window.YICFLEETLAUNCH = { render };
})();
