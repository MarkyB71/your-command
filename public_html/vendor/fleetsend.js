/* 🛰 Send a fleet – Logistics Hub › Cargo bay – LIVE 29 Nov 2026 (Mark; first real flight The Yu Qishan FOB Jaguar → Jiayuguan worked)
   From Fristy's 23 Nov batch (B): "Send Fleet to an asteroid" + "Common arrival: all ships arrive at the same moment"
   (pick e.g. Saturday 20:00 in your own time).
   - ships IN ORBIT (launch them first – 🚀 Launch a fleet), each with a crew on board (that crew flies it)
   - one destination; either each ship as soon as it can, or all arriving at one time you pick
   - flight path: vendor/travel.js transit() – checked against a real flight (TRCS CMS → Jiayuguan, 29 Nov) to ~1e-14
   One approval: one TransitBetweenStart per ship
     run_system('TransitBetweenStart', [3, from, 3, to, depart, arrive, p, ecc, inc, raan, argp, nu_start, nu_end, 1, crew])
     times = orbit seconds ((unix − 1609459200) × 24); each Fixed = round(|x| × 2^64), sign 0/1 */
(function () {
  'use strict';
  if (!/[?&]dock=1\b/.test(location.search)) return;
  const K = () => window.YICDOCK;
  const Z = 1609459200, AP = 1, LEAD = 10 * 60; // leave 10 real minutes after planning (wallet time)
  const FS = { fl: [], to: 0, mode: 'asap', at: '', msg: '', msgErr: false, busy: false, sentAt: 0, plan: null, planKey: '', working: false };
  // uses X of Y, Z left when it arrives (amber under a quarter of what it set off with)
  const burnTxt = (s, f) => { const has = (s.prop || 0) * 1e6, left = Math.max(0, has - f.burn), low = left < has / 4;
    return `uses ${tTxt(f.burn)} <span class="src">of ${tTxt(has)}</span><br><b style="color:${low ? 'var(--amber)' : 'inherit'}">${low ? '⚠ ' : ''}${tTxt(left)} left on arrival</b>`; };
  let host = null, TR = null, ORB = {};

  const oSec = (unix) => (unix - Z) * 24;
  const unixOf = (os) => Z + os / 24;
  const astName = (id) => { const Y = window.YIC || {}, D = Y.D || {}; if (id === AP) return 'Adalia Prime'; const a = (Y.asts || []).find((x) => x.id === id) || (D.owned || []).find((x) => x.id === id); return a ? (a.name || (a.Name && a.Name.name)) : ('Asteroid #' + id); };
  // the ship's COMMANDING crew (its controller – Mark, 29 Nov) flies it, and it has to be on board. Ships can also hold empty
  // crews (e.g. #10485 on The Yu Qishan) – never those.
  const crewOn = (shipId) => { const d = K().D() || {}, s = (d.ships || []).find((x) => x.id === shipId); if (!s || !s.crewId) return null; return (d.crewsRaw || []).find((c) => { const l = (c.Location && c.Location.location) || {}; return c.id === s.crewId && l.label === 6 && l.id === shipId && ((c.Crew && c.Crew.roster) || []).length; }) || null; };
  const cmdName = (s) => { const d = K().D() || {}; return (d.crewN || {})[s.crewId] || ('Crew #' + s.crewId); };
  const crewName = (c) => (c && c.Name && c.Name.name) || (c ? 'Crew #' + c.id : '');
  const busyFor = (c) => Math.max(0, ((c && c.Crew && c.Crew.readyAt) || 0) - Date.now() / 1000);
  const when = (unix) => new Date(unix * 1000).toLocaleString(undefined, { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const hrs = (s) => { const h = s / 3600; return h < 48 ? (+h.toFixed(1)) + ' h' : (+(h / 24).toFixed(1)) + ' days'; };
  const tTxt = (g) => window.YICwt(g / 1000); // grams in – the site's one weight rule (vendor/numfmt.js)

  const BETA = () => !!window.__YICBETA || /[?&]beta=1\b/.test(location.search);
  function inOrbit() {
    const d = K().D() || {};
    const pend = SWB() ? SWB().pending('send') : new Set();
    return (d.ships || []).filter((s) => s.sst === 'o' && s.dId && !pend.has('s' + s.id) && !(BETA() && window.YICSEND.wasSent(flyKey(s), 'send'))).map((s) => ({ s, rock: astName(s.dId), c: crewOn(s.id) }));
  }
  function dests() {
    const Y = window.YIC || {}, D = Y.D || {}, m = new Map([[AP, 'Adalia Prime']]);
    (D.owned || []).forEach((a) => m.set(a.id, (a.Name && a.Name.name) || ('Asteroid #' + a.id)));
    (Y.asts || []).forEach((a) => { if (!m.has(a.id)) m.set(a.id, a.name); });
    return [...m.entries()].map(([id, name]) => ({ id, name })).sort((a, b) => (a.id === AP ? -1 : b.id === AP ? 1 : a.name.localeCompare(b.name)));
  }
  async function orbits(ids) {
    const need = ids.filter((id) => !ORB[id]);
    if (need.length) { const j = await fetch('orbits.php?ids=' + need.join(',')).then((r) => r.json()).catch(() => ({})); Object.entries((j && j.orbits) || {}).forEach(([id, x]) => { if (x && x.o) ORB[id] = x.o; }); }
    return ids.every((id) => ORB[id]);
  }
  // the LEAST propellant that could make the flight (arriving empty) – only for "has it enough?", never shown as what it uses
  // what a ship needs: grams of propellant for a delta-v (same rocket sums as vendor/travel.js maxDeltaV)
  function needG(T, s, c, dv) {
    const sh = T.SHIPS[s.st]; if (!sh) return Infinity;
    return (sh[1] + (s.useM || 0)) * (Math.exp(dv / veOf(T, s, c)) - 1);
  }
  // ⛽ SENDBURN (25 Dec 2026, Mark: Valkyrie said 1.35 kt, the game burned 3.68 kt): what the flight really burns. The propellant
  // on board is weight too, so a full tank burns more. Checked: 4,000 t at the start → 318.975 t left, the same as the game.
  function burnG(T, s, c, dv) {
    const sh = T.SHIPS[s.st]; if (!sh) return 0;
    return (sh[1] + (s.useM || 0) + (s.prop || 0) * 1e6) * (1 - Math.exp(-dv / veOf(T, s, c)));
  }
  function veOf(T, s, c) {
    const D = K().D() || {}, mates = ((c && c.Crew && c.Crew.roster) || []).map((id) => (D.crewmates || {})[id]).filter(Boolean);
    let bonus = 1; try { bonus = mates.length ? T.exhaustBonus(mates) || 1 : 1; } catch (e) {}
    return T.EXHAUST * bonus * (1 + (T.VARIANT_BONUS[s.sv || 1] || 0));
  }
  const TOFS = (() => { const a = []; for (let h = 1; h <= 360; h++) a.push(h); for (let h = 363; h <= 1200; h += 3) a.push(h); /* hourly like the game */ return a; })();
  // one ship's flight: ASAP = quickest flight time its propellant allows; AT = arrive at A (orbit s), leaving when it costs least
  async function planShip(T, x, to, mode, A) {
    const s = x.s, from = s.dId, have = (s.prop || 0) * 1e6 * 0.995, dep0 = oSec(Math.ceil(Date.now() / 60000) * 60 + LEAD);
    if (from === to) return { x, err: 'already there' };
    const o1 = ORB[from], o2 = ORB[to];
    if (!o1 || !o2) return { x, err: 'no orbit data' };
    const tryOne = async (dep, arr) => { try { const t = await T.transit(o1, o2, dep, arr); if (!t || !isFinite(t.dv)) return null; return Object.assign(t, { dep, arr, need: needG(T, s, x.c, t.dv), burn: burnG(T, s, x.c, t.dv) }); } catch (e) { return null; } };
    if (mode === 'asap') {
      let best = null;
      for (const h of TOFS) { const r = await tryOne(dep0, dep0 + h * 86400); if (r && r.need <= have) return { x, f: r }; if (r && (!best || r.need < best.need)) best = r; }
      return { x, err: 'not enough propellant for any flight', best };
    }
    if (!A || A - dep0 < 86400) return { x, err: 'arrival must be at least 1 hour from now' };
    const span = A - 86400 - dep0, step = Math.max(86400, span / 150);
    let best = null;
    for (let dep = dep0; dep <= A - 86400; dep += step) { const r = await tryOne(Math.round(dep), A); if (r && (!best || r.need < best.need)) best = r; }
    if (best && best.need <= have) return { x, f: best };
    return { x, err: 'not enough propellant to arrive then', best };
  }
  async function makePlan() {
    const T = TR || (TR = await import('./travel.js?v=' + ((window.YIC && window.YIC.VER) || 1)));
    const all = inOrbit(), ships = FS.fl.map((id) => all.find((x) => x.s.id === id)).filter(Boolean);
    if (!ships.length || !FS.to) return null;
    if (!(await orbits([...new Set([FS.to, ...ships.map((x) => x.s.dId)])]))) return { err: 'Could not load the asteroids’ orbits – try again.' };
    const A = FS.mode === 'at' && FS.at ? oSec(new Date(FS.at).getTime() / 1000) : 0;
    const rows = [];
    for (const x of ships) rows.push(await planShip(T, x, FS.to, FS.mode, A));
    return { rows, to: FS.to, at: Date.now() };
  }

  // 📡 shared 'Sent – watching the game' (vendor/sentwatch.js) – LIVE 2 Dec 2026 (tested on ?beta=1)
  const SWB = () => window.YICSENT || null;
  function render(el) {
    const k = K();
    host = el;
    if (!k) { el.innerHTML = ''; return; }
    const esc = k.esc, all = inOrbit(), D = dests();
    let h = (SWB() ? SWB().card('send') : '') + `<div class="card"><h2><span class="n">🛰</span>Send a fleet</h2>
<div class="hint" style="margin:0 0 8px">Flies several ships in orbit to one asteroid, in one approval – each as soon as it can, or all arriving at a time you pick. Each ship needs its commanding crew on board.</div>
<style>#dk-ov .fs-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:8px}#dk-ov .fs-card{display:flex;flex-direction:column;gap:3px;text-align:left;padding:8px 10px;border-radius:8px;border:1px solid #ffb03b55;background:#ffffff08;color:var(--ink);cursor:pointer;font:inherit;position:relative}#dk-ov .fs-card.on{border-color:#ffb03b;box-shadow:0 0 0 1px #ffb03b inset,0 0 10px #ffb03b55;background:#2a1d08}#dk-ov .fs-card:disabled{opacity:.5;cursor:default}#dk-ov .fs-card .fs-img{width:100%;height:80px;object-fit:contain;background:#000;border-radius:6px;margin-bottom:4px}#dk-ov .fs-card .fs-n{position:absolute;top:6px;right:8px;background:#ffb03b;color:#1a1206;border-radius:10px;padding:0 7px;font-weight:700}#dk-ov input[type=datetime-local]{background:#0b0e14;color:var(--ink);border:1px solid #3a4356;border-radius:6px;padding:7px 10px;font:600 1em Rajdhani,sans-serif}</style>`;
    if (!all.length) { (el.innerHTML = h + (BETA() && FS.msg ? `<div class="hint" style="margin-bottom:10px;padding:10px 12px;border-radius:8px;border:1px solid ${FS.msgErr ? '#ff4d4d88' : '#8fe3ff55'}">${FS.msg}</div>` : '') + '<div class="src">None of your ships is in orbit right now. Launch them first with <b>🚀 Launch a fleet</b>.</div></div>'); if (SWB()) SWB().wire(el, 'send'); return; }
    FS.fl = FS.fl.filter((id) => all.some((x) => x.s.id === id && x.c));
    // 1 ships
    h += `<div class="src" style="margin-bottom:6px"><b>1 · Ships in orbit</b> <span class="src">– tick the ships to send</span></div>
<div class="row" style="gap:8px;margin-bottom:6px"><button type="button" class="dk-shipbtn" data-fsall="1" style="cursor:pointer">Tick all</button><button type="button" class="dk-shipbtn" data-fsall="0" style="cursor:pointer">Untick all</button></div>
<div class="fs-cards">${all.sort((a, b) => a.rock.localeCompare(b.rock) || a.s.name.localeCompare(b.s.name)).map((x) => { const s = x.s, on = FS.fl.includes(s.id), b = busyFor(x.c);
      return `<button type="button" class="fs-card${on ? ' on' : ''}" data-fsship="${s.id}"${x.c ? '' : ' disabled'}>${on ? '<span class="fs-n">✓</span>' : ''}<img src="shipimg.php?t=${s.st}&v=${s.sv || 1}&s=1" alt="" loading="lazy" class="fs-img" data-hide><b>${esc(s.name)}</b><span class="src">${esc(s.type)} · orbiting ${esc(x.rock)}</span><span class="src">${x.c ? '👥 ' + esc(crewName(x.c)) + (b > 0 ? ' <span style="color:var(--amber)">– busy for ' + Math.ceil(b / 60) + ' min</span>' : '') : '<span style="color:var(--amber)">Commanding crew ' + esc(cmdName(s)) + ' not on board</span>'}</span><span class="src">⛽ ${tTxt((s.prop || 0) * 1e6)}${s.useM ? ' · 📦 ' + tTxt(s.useM) : ''}</span></button>`; }).join('')}</div>`;
    // 2 destination
    if (!D.some((d) => d.id === FS.to)) FS.to = 0;
    h += `<div class="src" style="margin:12px 0 6px"><b>2 · Fly to</b></div><select id="fs-to"><option value="">– pick an asteroid –</option>${D.map((d) => `<option value="${d.id}"${d.id === FS.to ? ' selected' : ''}>${esc(d.name)}</option>`).join('')}</select>`;
    // 3 when
    h += `<div class="src" style="margin:12px 0 6px"><b>3 · When</b></div><div class="row" style="gap:8px">${[['asap', '⚡ Each as soon as it can'], ['at', '🎯 All arrive at the same time']].map(([v, t]) => `<button type="button" class="dk-shipbtn${FS.mode === v ? ' on' : ''}" data-fsmode="${v}" style="cursor:pointer">${t}</button>`).join('')}</div>` +
      (FS.mode === 'at' ? `<div class="row" style="gap:8px;margin-top:8px;align-items:center"><input type="datetime-local" id="fs-at" value="${esc(FS.at)}"><span class="src">your own time</span></div>` : '');
    const ready = FS.fl.length && FS.to && (FS.mode === 'asap' || FS.at);
    h += `<div style="margin-top:12px"><button id="fs-calc" class="dk-shipbtn" style="cursor:pointer"${ready && !FS.working ? '' : ' disabled'}>${FS.working ? 'Working out the flights…' : '🧮 Work out the flights'}</button></div>`;
    // 4 plan
    const P = FS.plan, key = FS.fl.join(',') + '|' + FS.to + '|' + FS.mode + '|' + FS.at;
    let ok = [];
    if (P && FS.planKey === key) {
      if (P.err) h += `<div class="hint" style="color:var(--amber);margin-top:8px">${esc(P.err)}</div>`;
      else {
        ok = P.rows.filter((r) => r.f);
        h += `<div class="src" style="margin:12px 0 6px"><b>4 · Flights</b> <span class="src">– worked out ${when(P.at / 1000)}</span>${window.YICSTK && ok.length ? window.YICSTK('Fly ' + ok.map((r) => r.x.s.name).slice(0, 4).join(', ') + (ok.length > 4 ? ' and ' + (ok.length - 4) + ' more' : '') + ' to ' + astName(FS.to), astName(FS.to)) : ''}</div>
<table><thead><tr><th>Ship</th><th>From</th><th>Leaves</th><th>Arrives</th><th>Flight</th><th>Propellant</th></tr></thead><tbody>${P.rows.map((r) => { const s = r.x.s;
          if (!r.f) return `<tr><td>${esc(s.name)}</td><td class="src">${esc(r.x.rock)}</td><td colspan="4" style="color:var(--amber)">✗ ${esc(r.err)}${r.best ? ' – needs ' + tTxt(r.best.need) + ', has ' + tTxt((s.prop || 0) * 1e6) : ''}</td></tr>`;
          const f = r.f; return `<tr><td>${esc(s.name)}</td><td class="src">${esc(r.x.rock)}</td><td class="src">${when(unixOf(f.dep))}</td><td>${when(unixOf(f.arr))}</td><td class="num">${hrs((f.arr - f.dep) / 24)}</td><td class="num">${burnTxt(s, f)}</td></tr>`; }).join('')}</tbody></table>`;
        if (ok.some((r) => (r.x.s.prop || 0) * 1e6 - r.f.burn < (r.x.s.prop || 0) * 1e6 / 4)) h += `<div class="hint" style="color:var(--amber);margin-top:8px">⚠ Not much propellant left on arrival. Make sure you can refuel at ${esc(astName(FS.to))}, or use 🎯 with a later arrival to burn less.</div>`;
      }
    } else if (P) h += `<div class="hint" style="margin-top:8px">Something changed – work out the flights again.</div>`;
    const wait = FS.sentAt && Date.now() - FS.sentAt < 180000;
    const fresh = P && FS.planKey === key && Date.now() - P.at < 5 * 60000;
    const can = k.isOwner() && !FS.busy && !wait && ok.length && fresh;
    {
      if (P && FS.planKey === key && !P.err) h += '<div style="margin-top:12px">' + window.YICAPPROVE.html({ hold: window.YICAPPROVE.holdFor('send'), id: 'fs-go', label: '🛰 Approve – fly ' + ok.length + ' ship' + (ok.length === 1 ? '' : 's') + ' to ' + esc(astName(FS.to)), can: can && fresh, busy: FS.busy, wait, pre: (!fresh ? '<span style="color:var(--amber)">Worked out over 5 minutes ago – work it out again.</span> ' : '') + 'Ships leave about 10 minutes after you work it out. ' }) + '</div>';
      h += `<div id="fs-msg" class="hint" style="display:${FS.msg ? 'block' : 'none'};margin-top:10px;padding:10px 12px;border-radius:8px;border:1px solid ${FS.msgErr ? '#ff4d4d88' : '#8fe3ff55'};color:${FS.msgErr ? '#ffb3ae' : 'var(--ink)'}">${FS.msg || ''}</div></div>`;
    }
    el.innerHTML = h; if (SWB()) SWB().wire(el, 'send');
    wire(el);
  }

  function wire(el) {
    const again = () => render(host);
    el.querySelectorAll('[data-fsship]').forEach((b) => b.addEventListener('click', () => { const id = +b.dataset.fsship, i = FS.fl.indexOf(id); if (i >= 0) FS.fl.splice(i, 1); else FS.fl.push(id); FS.msg = ''; again(); }));
    el.querySelectorAll('[data-fsall]').forEach((b) => b.addEventListener('click', () => { FS.fl = b.dataset.fsall === '0' ? [] : inOrbit().filter((x) => x.c).map((x) => x.s.id); FS.msg = ''; again(); }));
    const to = el.querySelector('#fs-to'); if (to) to.addEventListener('change', () => { FS.to = +to.value || 0; FS.msg = ''; again(); });
    el.querySelectorAll('[data-fsmode]').forEach((b) => b.addEventListener('click', () => { FS.mode = b.dataset.fsmode; again(); }));
    const at = el.querySelector('#fs-at'); if (at) at.addEventListener('change', () => { FS.at = at.value; again(); });
    const calc = el.querySelector('#fs-calc'); if (calc) calc.addEventListener('click', async () => {
      FS.working = true; FS.msg = ''; again();
      try { FS.plan = await makePlan(); FS.planKey = FS.fl.join(',') + '|' + FS.to + '|' + FS.mode + '|' + FS.at; } catch (e) { FS.plan = { err: 'Could not work out the flights: ' + ((e && e.message) || e) }; FS.planKey = FS.fl.join(',') + '|' + FS.to + '|' + FS.mode + '|' + FS.at; }
      FS.working = false; again();
    });
    const go = el.querySelector('#fs-go'); if (go) go.addEventListener('click', () => { if (!FS.busy) send(); });
  }

  const say = (html, err) => { FS.msg = html; FS.msgErr = !!err; const e = document.getElementById('fs-msg'); if (e) { e.style.display = 'block'; e.innerHTML = html; e.style.color = err ? '#ffb3ae' : 'var(--ink)'; e.style.borderColor = err ? '#ff4d4d88' : '#8fe3ff55'; } };
  const FX = (v) => [BigInt(Math.round(Math.abs(v) * 2 ** 64)), v < 0 ? 1 : 0];
  function calls(P) {
    return P.rows.filter((r) => r.f).map((r) => {
      const f = r.f, data = [3, r.x.s.dId, 3, P.to, f.dep, f.arr, ...[f.p, f.ecc, f.inc, f.raan, f.argp, f.nu0, f.nu1].flatMap(FX), 1, r.x.c.id];
      return window.YICSEND.act('TransitBetweenStart', data);
    });
  }
  function checks(P) {
    const k = K(), errs = [], now = inOrbit(), nowO = oSec(Date.now() / 1000);
    if (!k.S.dataAt || Date.now() - k.S.dataAt > 10 * 60000) errs.push('The game data is over 10 minutes old – press ↻ Check the game again first.');
    P.rows.filter((r) => r.f).forEach((r) => {
      const y = now.find((z) => z.s.id === r.x.s.id);
      if (!y || y.s.dId !== r.x.s.dId) errs.push(r.x.s.name + ' is no longer in orbit around ' + r.x.rock + '.');
      else if (!y.c || y.c.id !== r.x.c.id) errs.push(r.x.s.name + ' no longer has ' + crewName(r.x.c) + ' on board.');
      if (r.f.dep < nowO + 60 * 24) errs.push(r.x.s.name + "'s departure time has passed – work out the flights again.");
    });
    return [...new Set(errs)];
  }
  // once the wallet has sent it
  function sent(P, hsh) {
    const sentRows = P.rows.filter((r) => r.f);
    FS.sentAt = Date.now(); FS.busy = false; FS.plan = null;
    if (SWB()) { // 📡 keep checking the game until each ship shows as on its way (LIVE 2 Dec 2026)
      const SW = SWB();
      SW.watch('send', sentRows.map((r) => ({ key: 's' + r.x.s.id, label: r.x.s.name + ' – fly to ' + astName(P.to) })), async () => {
        await SW.freshGame();
        const d = K().D() || {}, seen = new Set();
        sentRows.forEach((r) => { const s = (d.ships || []).find((q) => q.id === r.x.s.id); if (s && (s.sst !== 'o' || s.dId !== r.x.s.dId)) seen.add('s' + r.x.s.id); });
        return seen;
      }, hsh);
    }
    FS.msg = '✓ Sent to the game. ' + window.YICSEND.txLink(hsh) + 'When they land, use Finish All Ready Items (or ✅ Finish all) to arrive.';
    FS.msgErr = false; FS.fl = []; render(host);
  }
  // 📤 SHARED SEND (Mark, 27 Dec 2026 – ?beta=1 only): through vendor/send.js like the other Hub tools
  const flyKey = (s) => 'fly:' + s.id + ':' + s.dId;
  function sendShared() {
    const P = FS.plan;
    if (!K().isOwner() || !P || !P.rows) return;
    window.YICSEND.run(FS, () => render(host), {
      kind: 'send', say, build: () => calls(P), check: () => checks(P),
      same: () => P.rows.filter((r) => r.f).map((r) => [flyKey(r.x.s), r.x.s.name + ' was sent']), sent: (hash) => sent(P, hash)
    });
  }
  async function send() {
    if (BETA()) return sendShared();
    const k = K(), P = FS.plan;
    if (!k.isOwner() || !P || !P.rows) return;
    const ws = k.wallets();
    if (!ws.length) return say('No Starknet wallet found in this browser. Open this page in the browser that has your wallet.', true);
    const w = ws[0];
    FS.busy = true; FS.msg = ''; render(host);
    try {
      const a = await k.account(w);
      if (!a) throw new Error('The wallet did not share an address.');
      if (!k.sameAddr(a, k.D().wallet)) throw new Error('That wallet (' + k.esc(a) + ') is not the one this page is showing. Switch account in your wallet and try again.');
      const errs = checks(P);
      if (errs.length) throw new Error('Checked just before sending – nothing was sent:<br>• ' + errs.map(k.esc).join('<br>• '));
      const cs = calls(P);
      say('Waiting for your wallet… check the wallet window and approve (or reject) it there.');
      let res;
      if (typeof w.request === 'function') res = await w.request({ type: 'wallet_addInvokeTransaction', params: { calls: cs } });
      else if (w.account && typeof w.account.execute === 'function') res = await w.account.execute(cs.map((q) => ({ contractAddress: q.contract_address, entrypoint: q.entry_point, calldata: q.calldata })));
      else throw new Error('This wallet cannot send transactions from a web page.');
      const hsh = res && (res.transaction_hash || res.transactionHash);
      sent(P, hsh);
    } catch (e) {
      const t = String((e && e.message) || e || '');
      FS.busy = false; render(host);
      say(/reject|cancel|abort|denied|User/i.test(t) && !/Checked just before/.test(t) ? 'Cancelled in the wallet – nothing was changed.' : 'Not sent: ' + (/^Checked just before/.test(t) ? t : k.esc(t)), true);
    }
  }

  // 🛰 Send it (Mark, 29 Nov): other Hub pages open Send a fleet with the ship ticked and the destination filled in
  const preset = ({ ships, to, toName }) => {
    if (ships) FS.fl = ships.slice();
    if (!to && toName) { const d = dests().find((x) => x.name === toName); to = d ? d.id : 0; }
    if (to) FS.to = +to;
    FS.mode = 'asap'; FS.plan = null; FS.msg = '';
  };
  window.YICFLEETSEND = { render, preset, _test: { calls, FX, oSec } };
})();
