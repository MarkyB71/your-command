/* 📤 Unload a fleet – Logistics Hub › Cargo bay – LIVE 14 Dec 2026 (player feedback via Mark; Mark tested on ?beta=1)
   "the reverse of Load a fleet … pick several ships on a rock and unload their cargo into a chosen storage or building in one
   go, approved in one go like the other fleet actions."
   One rock → tick the ships parked there (all with cargo ticked to start with) → pick ONE warehouse / tank farm on that rock
   → everything that fits goes in, ships in tick order. A tank farm only takes fluids; what doesn't fit stays on board.
   Optional: also empty their propellant tanks. One SendDelivery per ship (hold) – origin [6, ship, 2] – plus one per tank
   ([6, ship, 1]) if ticked, all through the hub's own approve (dock.js: S.calls with fromShip, same as Drag & drop). */
(function () {
  'use strict';
  if (!/[?&]dock=1\b/.test(location.search)) return;
  const K = () => window.YICDOCK;
  const PROP = 170;
  const CARGO = { 2: 2, 3: 2, 4: 2 }; // ship types with a cargo hold (Light Transport, Heavy Transport, Shuttle)
  const FU = { rock: '', fl: [], init: '', to: 0, tank: false, off: {}, open: {} }; // off['ship:slot:p'] = keep on board (Mark 14 Dec: drop-down per ship)
  const kgTxt = (kg) => window.YICwt(kg);

  function render(el) {
    const k = K(), S = k.S, D = k.D() || {}, esc = k.esc;
    const g = (p) => k.grams(+p) || 1000, v = (p) => (k.mv()[p] || [1000, 1000])[1];
    const tankU = (s) => Math.floor((s.prop || 0) * 1000);
    const items = (s) => {
      const l = Object.keys(s.cg || {}).map(Number).filter((p) => s.cg[p] > 0).map((p) => ({ p, q: s.cg[p], slot: 2 }));
      if (FU.tank && tankU(s) > 0) l.push({ p: PROP, q: tankU(s), slot: 1 });
      return l;
    };
    const kgOf = (l) => l.reduce((t, x) => t + x.q * g(x.p) / 1000, 0);
    const parked = (D.ships || []).filter((s) => CARGO[s.st] && s.sst === 'd' && s.lot);
    const rocks = k.rocks().filter((r) => parked.some((s) => s.dId === k.astId(r) && items(s).length)).sort();
    let h = `<div class="card"><h2><span class="n">📤</span>Unload a fleet</h2><div class="hint" style="margin:0 0 8px">Empties the cargo of several ships parked on one rock into one warehouse or tank farm there, in one approval.</div>
<style>#dk-ov .fu-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:6px;max-height:300px;overflow:auto;padding-right:4px}#dk-ov .fu-card{display:flex;flex-direction:column;gap:2px;text-align:left;padding:6px 8px;border-radius:8px;border:1px solid #ffb03b55;background:#ffffff08;color:var(--ink);cursor:pointer;font:inherit;position:relative}#dk-ov .fu-card.on{border-color:#ffb03b;box-shadow:0 0 0 1px #ffb03b inset;background:#2a1d08}#dk-ov .fu-card:disabled{opacity:.45;cursor:default}#dk-ov .fu-card img{width:100%;height:46px;object-fit:contain}#dk-ov .fu-card .fu-n{position:absolute;top:4px;right:6px;background:#ffb03b;color:#1a1206;border-radius:10px;padding:0 6px;font-weight:700;font-size:13px}</style>`;
    if (!rocks.length) { S.calls = []; el.innerHTML = h + `<div class="src">None of your ships parked on a rock has anything ${FU.tank ? 'on board' : 'in its hold'}.</div>` + tankBox() + '</div>'; wire(el); return; }
    if (!rocks.includes(FU.rock)) FU.rock = rocks[0];
    const rock = FU.rock, ast = k.astId(rock);
    const sl = parked.filter((s) => s.dId === ast).sort((a, b) => a.name.localeCompare(b.name));
    if (FU.init !== rock) { FU.init = rock; FU.fl = sl.filter((s) => items(s).length).map((s) => s.id); } // all with cargo ticked to start with
    FU.fl = FU.fl.filter((id) => sl.some((s) => s.id === id && items(s).length));
    function tankBox() { return `<label class="src" style="display:flex;gap:6px;align-items:center;margin-top:8px;cursor:pointer"><input type="checkbox" id="fu-tank"${FU.tank ? ' checked' : ''}> Also empty their ⛽ propellant tanks</label>`; }

    // 1 rock
    h += `<div class="src" style="margin-bottom:6px"><b>1 · Rock</b></div>${window.YICPICK.rock({ id: 'fu-rock', list: rocks, sel: rock })}`;
    // 2 ships
    h += `<div class="src" style="margin:12px 0 6px"><b>2 · Ships</b> <span class="src">– ${sl.length} parked here; the number is the order they're unloaded in</span></div>
<div class="row" style="gap:8px;margin-bottom:6px"><button type="button" class="dk-shipbtn" data-fuall="1" style="cursor:pointer">Tick all</button><button type="button" class="dk-shipbtn" data-fuall="0" style="cursor:pointer">Untick all</button></div>
<div class="fu-cards">${sl.map((s) => {
      const l = items(s), i = FU.fl.indexOf(s.id), kg = kgOf(l);
      const tip = l.length ? l.map((x) => k.pname(x.p) + ' ' + k.amt(x.p, x.q) + (x.slot === 1 ? ' (tank)' : '')).join('\n') : 'Nothing to unload';
      return `<button type="button" class="fu-card${i >= 0 ? ' on' : ''}" data-fuship="${s.id}"${l.length ? '' : ' disabled'} title="${esc(tip)}">${i >= 0 ? `<span class="fu-n">${i + 1}</span>` : ''}<img src="shipimg.php?t=${s.st}&g=1" alt="" loading="lazy" onerror="this.style.visibility='hidden'"><b style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(s.name)}</b><span class="src" style="font-size:13px">${l.length ? '📦 ' + kgTxt(kg) + ' · ' + l.length + ' item' + (l.length > 1 ? 's' : '') : 'empty'}</span></button>`;
    }).join('')}</div>` + tankBox();
    const ships = FU.fl.map((id) => sl.find((s) => s.id === id));
    if (!ships.length) { S.calls = []; el.innerHTML = h + '<div class="hint" style="margin-top:10px">Tick at least one ship.</div></div>'; wire(el); return; }

    // 3 where to – one store on the rock
    const st = k.allB().filter((b) => k.isStore(b) && k.rockOf(b) === rock);
    const free = (b) => { const i = k.inv(b) || { mass: 0, volume: 0 }, c = k.capOf(b); return { gm: c[0] - i.mass - (i.reservedMass || 0), vv: c[1] - i.volume - (i.reservedVolume || 0), pc: Math.round(Math.max((i.mass + (i.reservedMass || 0)) / c[0], (i.volume + (i.reservedVolume || 0)) / c[1]) * 100) }; };
    const ref = ships[0];
    const km = (b) => k.kmBetween(k.lotOf(b), ref.lot, ref.dId);
    st.sort((a, b) => (a.Building.buildingType === k.TANK) - (b.Building.buildingType === k.TANK) || (km(a) ?? 1e9) - (km(b) ?? 1e9));
    if (!st.length) { S.calls = []; el.innerHTML = h + `<div class="hint" style="color:var(--amber);margin-top:10px">No warehouse or tank farm on ${esc(rock)}.</div></div>`; wire(el); return; }
    if (!st.some((b) => b.id === FU.to)) FU.to = (st.slice().sort((a, b) => (a.Building.buildingType === k.TANK) - (b.Building.buildingType === k.TANK) || free(b).gm - free(a).gm)[0]).id; // the warehouse with most room
    const to = st.find((b) => b.id === FU.to), isTank = to.Building.buildingType === k.TANK;
    // how full each store would be with everything ticked in it (a tank farm only takes the fluids)
    const load = [].concat(...ships.map((s) => items(s).filter((x) => !FU.off[s.id + ':' + x.slot + ':' + x.p])));
    const aft = (b) => { const l = load.filter((x) => b.Building.buildingType !== k.TANK || k.TANKOK.has(x.p)); return window.YICPICK.storePct(b, l.reduce((t, x) => t + x.q * g(x.p), 0), l.reduce((t, x) => t + x.q * v(x.p), 0)); };
    h += `<div class="src" style="margin:12px 0 6px"><b>3 · Unload into</b></div>${window.YICPICK.store({ id: 'fu-to', list: st, sel: FU.to, after: aft, fits: (b) => aft(b) <= 100 && (b.Building.buildingType !== k.TANK || load.every((x) => k.TANKOK.has(x.p))), info: (b) => [b.Building.buildingType === k.TANK ? 'tank farm' : '', km(b) != null ? k.kmTxt(km(b)) : ''].filter(Boolean).join(' · '), was: `<select id="fu-to">${st.map((b) => { const f = free(b), d = km(b); return `<option value="${b.id}"${b.id === FU.to ? ' selected' : ''}>${esc(k.nm(b))} – ${b.Building.buildingType === k.TANK ? 'tank farm' : 'warehouse'} – ${f.pc}% full${d != null ? ' · ' + k.kmTxt(d) : ''}</option>`; }).join('')}</select>` })}`;

    // plan: ships in tick order, everything that fits
    const room = free(to), cap = k.capOf(to), rows = [], calls = [];
    ships.forEach((s) => {
      const r = { s, kg: 0, stay: 0, why: '', its: [] }, bySlot = { 1: [], 2: [] };
      items(s).forEach((x) => {
        const key = s.id + ':' + x.slot + ':' + x.p, it = { key, x, n: 0, why: '' }; r.its.push(it);
        if (FU.off[key]) { it.why = 'kept on board'; r.kept = (r.kept || 0) + x.q * g(x.p) / 1000; return; }
        if (isTank && !k.TANKOK.has(x.p)) { r.stay += x.q * g(x.p) / 1000; r.why = 'a tank farm only takes fluids'; it.why = 'tank farm takes fluids only'; return; }
        const n = Math.max(0, Math.min(x.q, Math.floor(room.gm / g(x.p)), Math.floor(room.vv / v(x.p))));
        it.n = n; if (n < x.q) it.why = 'no room left';
        if (n > 0) { bySlot[x.slot].push([x.p, n]); room.gm -= n * g(x.p); room.vv -= n * v(x.p); r.kg += n * g(x.p) / 1000; }
        if (n < x.q) { r.stay += (x.q - n) * g(x.p) / 1000; if (!r.why) r.why = 'no room left'; }
      });
      [2, 1].forEach((sl2) => { if (bySlot[sl2].length) calls.push({ from: s.id, fromShip: true, fromSlot: sl2, to: to.id, items: bySlot[sl2] }); });
      rows.push(r);
    });
    const tot = rows.reduce((t, r) => t + r.kg, 0), stay = rows.reduce((t, r) => t + r.stay, 0);
    h += `<table style="margin-top:8px"><thead><tr><th>#</th><th>Ship</th><th class="num">Unloads</th><th>Stays on board</th></tr></thead><tbody>${rows.map((r, i) => `<tr><td>${i + 1}</td><td>${esc(r.s.name)}</td><td class="num"><details data-fuopen="${r.s.id}"${FU.open[r.s.id] ? ' open' : ''}><summary style="cursor:pointer;list-style:revert" title="Untick anything you want to keep on board">${r.kg ? kgTxt(r.kg) : '–'}</summary><div style="text-align:left;margin-top:4px">${r.its.map((it) => `<label class="src" style="display:flex;gap:6px;align-items:center;white-space:nowrap;cursor:pointer;font-size:14px"><input type="checkbox" data-fuoff="${it.key}"${FU.off[it.key] ? '' : ' checked'}>${esc(k.pname(it.x.p))}${it.x.slot === 1 ? ' ⛽' : ''} <span style="margin-left:auto">${FU.off[it.key] ? 'stays' : k.amt(it.x.p, it.n) + (it.n < it.x.q ? ' of ' + k.amt(it.x.p, it.x.q) : '')}</span></label>`).join('')}</div></details></td><td class="src">${[r.kept ? kgTxt(r.kept) + ' – you kept it' : '', r.stay ? kgTxt(r.stay) + ' – ' + esc(r.why) : ''].filter(Boolean).join('<br>') || '–'}</td></tr>`).join('')}</tbody></table>` +
      `<div class="hint" style="margin-top:6px;color:${stay ? 'var(--amber)' : 'var(--green)'}">${stay ? '⚠ ' + kgTxt(stay) + ' can’t go in ' + esc(k.nm(to)) + ' and stays on board – see the list.' : '✓ Everything fits in ' + esc(k.nm(to)) + '.'} ${esc(k.nm(to))}: ${free(to).pc}% → ${Math.round(Math.max((cap[0] - room.gm) / cap[0], (cap[1] - room.vv) / cap[1]) * 100)}% full.</div>`;

    // 4 crew + approve (the hub's own approve – same as Drag & drop)
    S.calls = calls; S.startList = []; S.feed = false; S.feedCalls = []; S.srcRock = rock; S.rock = rock;
    const cl = k.crews(rock), qf = (c) => !!(window.YICPICK.full && c && window.YICPICK.full(c));
    if (!cl.find((c) => c.id === S.mover) || qf(cl.find((c) => c.id === S.mover))) S.mover = ((cl.find((c) => !qf(c))) || cl[0] || {}).id || 0;
    S.moverObj = cl.find((c) => c.id === S.mover);
    h += `<div class="src" style="margin:12px 0 4px"><b>4 · Crew</b></div>` + (cl.length ? window.YICPICK.crew({ id: 'fu-crew', list: cl, sel: S.mover, feed: { rock } }) : `<div class="src" style="color:var(--amber)">No crew on ${esc(rock)} – a crew there has to do it.</div>`);
    S.feedCalls = window.YICPICK.feedCalls('fu-crew'); // 🍽 PICKFEED (LIVE 20 Dec) – fed first in the same approval
    const per = S.bs === 'All' ? calls.length : Math.min(calls.length, S.bs || 30), wait = S.sentAt && Date.now() - S.sentAt < 180000;
    h += (calls.length > per ? `<div class="hint" style="margin-top:8px">${calls.length} deliveries – this approval sends the first ${per}; the rest stay ticked for the next one.</div>` : '') +
      '<div style="margin-top:12px">' + window.YICAPPROVE.html({ id: 'fu-go', label: (S.feedCalls.length ? '🍽 FEED + ' : '') + '📤 APPROVE – UNLOAD ' + ships.length + ' SHIP' + (ships.length > 1 ? 'S' : '') + ' (' + kgTxt(tot) + (calls.length > per ? ', ' + per + ' of ' + calls.length + ' deliveries' : '') + ')', can: k.isOwner() && cl.length && calls.length && !wait, busy: S.busy, wait, waitTxt: 'Just sent – give the game a few minutes to catch up, then press ↻ Check the game again before sending more.', msgId: 'dk-msg', msg: S.msg, msgErr: S.msgErr }) + '</div></div>';
    el.innerHTML = h;
    wire(el);
  }

  function wire(el) {
    const k = K(), again = () => k.render();
    const on = (sel, ev, f) => { const e = el.querySelector(sel); if (e) e.addEventListener(ev, () => f(e)); };
    on('#fu-rock', 'change', (e) => { FU.rock = e.value; FU.to = 0; k.S.msg = ''; again(); });
    on('#fu-tank', 'change', (e) => { FU.tank = e.checked; FU.init = ''; again(); });
    on('#fu-to', 'change', (e) => { FU.to = +e.value; k.S.msg = ''; again(); });
    on('#fu-crew', 'change', (e) => { k.S.mover = +e.value; again(); });
    on('#fu-go', 'click', () => { if (!k.S.busy) k.approve(); });
    el.querySelectorAll('[data-fuoff]').forEach((b) => b.addEventListener('change', () => { if (b.checked) delete FU.off[b.dataset.fuoff]; else FU.off[b.dataset.fuoff] = true; k.S.msg = ''; again(); }));
    el.querySelectorAll('[data-fuopen]').forEach((d) => d.addEventListener('toggle', () => { if (d.open) FU.open[d.dataset.fuopen] = 1; else delete FU.open[d.dataset.fuopen]; }));
    el.querySelectorAll('[data-fuship]').forEach((b) => b.addEventListener('click', () => { const id = +b.dataset.fuship, i = FU.fl.indexOf(id); if (i >= 0) FU.fl.splice(i, 1); else FU.fl.push(id); k.S.msg = ''; again(); }));
    el.querySelectorAll('[data-fuall]').forEach((b) => b.addEventListener('click', () => {
      if (b.dataset.fuall === '0') FU.fl = []; else { FU.init = ''; } // re-tick every ship with cargo
      k.S.msg = ''; again();
    }));
  }

  window.YICFLEETUNLOAD = { render, _test: { FU } };
})();
