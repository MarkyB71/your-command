/* 🖐 Cargo bay drag & drop – Logistics Hub › Cargo bay – TEST (?beta=1 only), Mark 9 Dec 2026.
   "Can we have drag and drop fuel between ships in the same dock? … even cargo moving around would be cool."
   Pick a rock: your cargo ships parked there are grouped by where they sit (a spaceport, or a lot). Each ship shows its
   ⛽ propellant tank and 📦 cargo hold with level bars. Drag propellant or cargo onto another ship in the same group
   (or click it, then click where it goes); it joins a list at ALL of it, amounts editable. Each ship → ship part is one
   SendDelivery – origin [6, ship, slot] (tank = slot 1, hold = slot 2; SDK 2.8.1 Ship.TYPES, checked 9 Dec), sent through
   the hub's usual approve (dock.js, x.fromShip). A tank only takes Hydrogen Propellant; nothing past 100% full.
   Nothing is kept on our server. */
(function () {
  'use strict';
  if (!/[?&]beta=1\b/.test(location.search)) return;

  const K = () => window.YICDOCK;
  const PROP = 170, TANKSLOT = 1, HOLDSLOT = 2;
  const CARGO = { 2: 2, 3: 2, 4: 2 }; // ship type → cargo slot (Light Transport, Heavy Transport, Shuttle)
  const TANK = { 2: 4e9, 3: 24e9, 4: 2e9 }; // grams of propellant a full tank holds (SDK Ship.TYPES / Inventory 12–14)
  const L = { rock: '', list: [], pick: null, sentAt: 0, err: '' }; // list: { from, fs (from slot), to, ts (to slot), p, q }
  const g = (p) => K().grams(+p), v = (p) => (K().mv()[p] || [1000, 1000])[1];
  const has = (sh, slot, p) => (slot === TANKSLOT ? (p === PROP ? Math.floor((sh.prop || 0) * 1000) : 0) : ((sh.cg || {})[p] || 0));
  const amt = (p, a) => K().amt(p, a);

  function render(m) {
    const k = K(), esc = k.esc, S = k.S, D = k.D() || {};
    const all = (D.ships || []).filter((x) => CARGO[x.st] && x.capM && x.sst === 'd' && x.lot);
    const rockOf = (sh) => (k.rocks().find((r) => k.astId(r) === sh.dId)) || '';
    const rl = [...new Set(all.map(rockOf).filter(Boolean))].sort();
    if (!rl.includes(S.rock)) S.rock = rl[0] || S.rock || '';
    if (L.rock !== S.rock) { L.rock = S.rock; L.list = []; L.pick = null; L.err = ''; }
    if (S.sentAt && S.sentAt !== L.sentAt) { if (L.sentAt) L.list = []; L.sentAt = S.sentAt; }
    const r = S.rock, ast = k.astId(r);
    const ships = all.filter((x) => x.dId === ast).sort((a, b) => a.name.localeCompare(b.name));
    const byId = {}; ships.forEach((x) => { byId[x.id] = x; });
    // groups: ships at the same spaceport / lot (place text + lot) – moves only within a group
    const gk = (sh) => sh.lot + '|' + (sh.place || '');
    const groups = {}; ships.forEach((x) => { (groups[gk(x)] = groups[gk(x)] || []).push(x); });
    L.list = L.list.filter((x) => byId[x.from] && byId[x.to] && gk(byId[x.from]) === gk(byId[x.to]));
    const out = (id, fs, p, skip) => L.list.reduce((t, x) => t + (x !== skip && x.from === id && x.fs === fs && x.p === p ? x.q : 0), 0);
    L.list.forEach((x) => { x.q = Math.max(0, Math.min(x.q, has(byId[x.from], x.fs, x.p) - out(x.from, x.fs, x.p, x))); });
    L.list = L.list.filter((x) => x.q > 0);
    // how full each tank / hold is now and after the listed moves
    const tank = (sh, after) => { let gm = (sh.prop || 0) * 1e6; if (after) L.list.forEach((x) => { if (x.from === sh.id && x.fs === TANKSLOT) gm -= x.q * g(x.p); if (x.to === sh.id && x.ts === TANKSLOT) gm += x.q * g(x.p); }); return gm / TANK[sh.st]; };
    const hold = (sh, after) => {
      let gm = sh.useM, vv = sh.useV;
      if (after) L.list.forEach((x) => { const s2 = x.to === sh.id && x.ts === HOLDSLOT ? 1 : x.from === sh.id && x.fs === HOLDSLOT ? -1 : 0; gm += s2 * x.q * g(x.p); vv += s2 * x.q * v(x.p); });
      return Math.max(gm / sh.capM, vv / sh.capV);
    };
    // FILL (Mark, 9 Dec: "if it's more than the destination can hold, work out how much to send to fill the tank / cargo bay"):
    // room left in a ship's tank or hold for product p, after the moves already listed (skip = the move being changed)
    const room = (sh, slot, p, skip) => {
      let gm = slot === TANKSLOT ? (sh.prop || 0) * 1e6 : sh.useM, vv = slot === TANKSLOT ? 0 : sh.useV;
      L.list.forEach((x) => { if (x === skip) return; const s2 = x.to === sh.id && x.ts === slot ? 1 : x.from === sh.id && x.fs === slot ? -1 : 0; gm += s2 * x.q * g(x.p); vv += s2 * x.q * v(x.p); });
      const byM = Math.floor(((slot === TANKSLOT ? TANK[sh.st] : sh.capM) - gm) / g(p));
      return Math.max(0, slot === TANKSLOT ? byM : Math.min(byM, Math.floor((sh.capV - vv) / v(p))));
    };
    const over = [];
    ships.forEach((sh) => { if (tank(sh, 1) > 1.0001) over.push(sh.name + ' tank'); if (hold(sh, 1) > 1.0001) over.push(sh.name + ' hold'); });

    if (!document.getElementById('sd-css')) {
      const st = document.createElement('style'); st.id = 'sd-css';
      st.textContent = '.sd-bar{position:relative;height:7px;border-radius:4px;background:#0b0f17;border:1px solid #2a3646;overflow:hidden;margin:3px 0 1px}' +
        '.sd-bar i{position:absolute;top:0;bottom:0;left:0}.sd-bar .a{background:#57ff6555}.sd-bar .n{background:var(--c)}' +
        '.sd-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(250px,1fr));gap:10px;align-items:start}' +
        '.sd-ship{border:1px solid #36a7cd66;border-radius:12px;padding:6px 8px 8px;background:linear-gradient(180deg,#0e1622,#0b0f17 90px)}' +
        '.sd-ship>img{width:150px;height:84px;object-fit:contain;display:block;margin:0 auto;filter:drop-shadow(0 0 8px #36a7cd55)}' +
        '.sd-zone{border:1px dashed #2a3646;border-radius:8px;padding:5px 7px;margin-top:6px;transition:border-color .15s,background .15s}' +
        '.sd-zone.hot{border:1px solid #57ff65;background:#57ff650d;cursor:pointer}.sd-zone.over{border-color:var(--red)}' +
        '.sd-chip{display:flex;align-items:center;gap:6px;margin:3px 0;padding:2px 6px;border-radius:5px;border:1px solid #2a3646;background:#0d131b;cursor:grab}' +
        '.sd-chip img{width:20px;height:20px;flex:0 0 20px}.sd-chip .q{margin-left:auto;white-space:nowrap}' +
        '.sd-chip.on{border-color:#57ff65;background:#57ff6522}.sd-chip.used{opacity:.45;cursor:default}';
      document.head.appendChild(st);
    }
    const col = (f) => (f > 1.0001 ? '#ff564d' : f > 0.9 ? '#ffb03b' : '#57ff65');
    const bar = (f0, f1) => `<div class="sd-bar" style="--c:${col(Math.max(f0, f1))}"><i class="a" style="width:${Math.min(100, Math.max(f0, f1) * 100)}%"></i><i class="n" style="width:${Math.min(100, Math.min(f0, f1) * 100)}%"></i></div>`;
    const pct = (f0, f1) => `${Math.round(f0 * 100)}%${Math.round(f1 * 100) !== Math.round(f0 * 100) ? ` → <b style="color:${f1 > 1.0001 ? 'var(--red)' : 'inherit'}">${Math.round(f1 * 100)}%</b>` : ''}`;
    const chip = (sh, slot, p, n) => {
      const left = n - out(sh.id, slot, p), on = L.pick && L.pick.from === sh.id && L.pick.fs === slot && L.pick.p === p;
      return `<div class="sd-chip${on ? ' on' : ''}${left > 0 ? '' : ' used'}" draggable="${left > 0}" data-sdp="${p}" data-sdfrom="${sh.id}" data-sdfs="${slot}" title="${left > 0 ? 'Drag onto another ship here, or click then click where it goes' : 'All of it is already in the list'}">` +
        `<img src="rimg.php?p=${p}" alt="" loading="lazy" draggable="false" onerror="this.style.visibility='hidden'"><span>${esc(k.pname(p))}</span><span class="src q">${amt(p, left)}</span></div>`;
    };
    const zone = (sh, slot) => {
      const hot = L.pick && L.pick.from !== sh.id && gk(byId[L.pick.from]) === gk(sh) && (slot === HOLDSLOT || L.pick.p === PROP);
      const f0 = slot === TANKSLOT ? tank(sh) : hold(sh), f1 = slot === TANKSLOT ? tank(sh, 1) : hold(sh, 1);
      const items = slot === TANKSLOT ? ((sh.prop || 0) > 0 ? [[PROP, Math.floor(sh.prop * 1000)]] : []) : Object.keys(sh.cg || {}).map(Number).filter((p) => sh.cg[p] > 0).sort((a, b) => k.pname(a).localeCompare(k.pname(b))).map((p) => [p, sh.cg[p]]);
      return `<div class="sd-zone${hot ? ' hot' : ''}${f1 > 1.0001 ? ' over' : ''}" data-sdbox="${sh.id}:${slot}">` +
        `<div class="src" style="display:flex;justify-content:space-between"><span>${slot === TANKSLOT ? '⛽ Propellant tank' : '📦 Cargo hold'}</span><span>${pct(f0, f1)}</span></div>${bar(f0, f1)}` +
        (items.length ? items.map(([p, n]) => chip(sh, slot, p, n)).join('') : `<div class="src">${slot === TANKSLOT ? 'Empty' : 'Hold empty'}</div>`) + '</div>';
    };

    let h = `<div class="card"><h2><span class="n">1</span>Rock <span style="font-size:12px;color:#ffb547">TEST</span></h2>` +
      (rl.length ? window.YICPICK.rock({ id: 'sd-r', list: rl, sel: r }) : '<div class="src">None of your cargo ships is parked on a rock right now.</div>') + '</div>';
    const many = Object.values(groups).filter((gr) => gr.length > 1);
    h += `<div class="card"><h2><span class="n">2</span>Drag and drop</h2><div class="src" style="margin-bottom:8px">Drag propellant or cargo onto another ship parked in the same place – or click it, then click where it goes. It goes in the list below at ALL of it – or as much as fits; change the amount there. A tank only takes Hydrogen Propellant.</div>` +
      (L.err ? `<div class="src" style="color:var(--amber);margin-bottom:6px">⚠ ${esc(L.err)}</div>` : '') +
      (!many.length ? `<div class="src" style="color:var(--amber)">${ships.length ? 'No two of your ships are parked in the same place on ' + esc(r) + '.' : 'No cargo ship parked on ' + esc(r) + '.'}</div>` :
        many.map((gr) => `<div style="margin:10px 0 4px"><b>🛬 ${esc(gr[0].place || 'Lot #' + gr[0].lot)}</b> <span class="src">· ${gr.length} ships</span></div><div class="sd-grid">` + gr.map((sh) =>
          `<div class="sd-ship"><img src="shipimg.php?t=${sh.st}&g=1" alt="" loading="lazy" draggable="false" onerror="this.style.visibility='hidden'">` +
          `<div style="text-align:center"><b>${esc(sh.name)}</b> <span class="src">· ${esc(sh.type)}</span></div>${zone(sh, TANKSLOT)}${zone(sh, HOLDSLOT)}</div>`).join('') + '</div>').join(''));
    h += '</div>';

    // the list → deliveries (one per ship-slot → ship-slot pair)
    S.calls = []; S.startList = []; S.feed = false; S.feedCalls = []; S.srcRock = r;
    if (L.list.length) {
      const pairs = {};
      L.list.forEach((x) => { const key = x.from + ':' + x.fs + '>' + x.to + ':' + x.ts; (pairs[key] = pairs[key] || { from: x.from, fromShip: true, fromSlot: x.fs, to: x.to, ship: true, slot: x.ts, items: [] }).items.push([x.p, x.q]); });
      S.calls = Object.values(pairs);
      const cl = k.crews(r), full = (c) => !!(window.YICPICK.full && c && window.YICPICK.full(c));
      if (!cl.find((c) => c.id === S.mover) || full(cl.find((c) => c.id === S.mover))) S.mover = ((cl.find((c) => !full(c))) || cl[0] || {}).id || 0;
      S.moverObj = cl.find((c) => c.id === S.mover);
      const zn = (s) => (s === TANKSLOT ? '⛽ tank' : '📦 hold');
      h += `<div class="card"><h2><span class="n">3</span>Moves (${L.list.length})</h2><table><thead><tr><th>Item</th><th>From</th><th>To</th><th>Amount</th><th></th></tr></thead><tbody>` +
        L.list.map((x, i) => {
          const bulk = k.bulk(x.p), max = Math.min(x.q + has(byId[x.from], x.fs, x.p) - out(x.from, x.fs, x.p), room(byId[x.to], x.ts, x.p, x));
          return `<tr><td>${esc(k.pname(x.p))}</td><td>${esc(byId[x.from].name)} <span class="src">${zn(x.fs)}</span></td><td>${esc(byId[x.to].name)} <span class="src">${zn(x.ts)}</span></td>` +
            `<td><input type="number" min="0" step="any" data-sdq="${i}" value="${bulk ? +(x.q / 1000).toFixed(3) : x.q}" style="width:7em"> <span class="src">${bulk ? 't' : 'units'}</span> ` +
            `<button type="button" class="dk-shipbtn" data-sdall="${i}" style="cursor:pointer;padding:1px 6px" title="All of it (${amt(x.p, max)})">ALL</button></td>` +
            `<td><button type="button" class="dk-shipbtn" data-sddel="${i}" style="cursor:pointer;padding:1px 6px" title="Take this move out">✕</button></td></tr>`;
        }).join('') + '</tbody></table>' +
        `<div class="src" style="margin-top:6px">${S.calls.length} deliver${S.calls.length === 1 ? 'y' : 'ies'} – each ship to ship (tank or hold) is one.</div>` +
        (over.length ? `<div class="src" style="margin-top:6px;color:var(--red)">⚠ Too much for ${over.map(esc).join(', ')} – take some out before approving.</div>` : '') +
        (cl.length ? `<div class="row" style="margin-top:8px"><span class="src">Crew doing the moving</span>${window.YICPICK.crew({ id: 'sd-crew', list: cl, sel: S.mover })}</div>` : `<div class="src" style="color:var(--red)">No crew on ${esc(r)} to do the moving.</div>`) +
        window.YICAPPROVE.html({ id: 'sd-go', label: 'APPROVE IN WALLET (' + S.calls.length + ' deliver' + (S.calls.length === 1 ? 'y' : 'ies') + ')', can: cl.length && !over.length, busy: S.busy, msgId: 'dk-msg', msg: S.msg, msgErr: S.msgErr, style: 'margin-top:10px' }) +
        `<div class="row" style="margin-top:6px"><button type="button" class="dk-shipbtn" id="sd-clear" style="cursor:pointer">Clear the list</button></div></div>`;
    }
    m.innerHTML = h;

    // ---- wiring ----
    const on = (id, ev, fn) => { const e = m.querySelector('#' + id); if (e) e.addEventListener(ev, fn); };
    const add = (from, fs, p, key) => {
      L.err = ''; L.pick = null;
      const [to, ts] = key.split(':').map(Number), a = byId[from], b = byId[to];
      if (!a || !b || to === from) return k.render();
      if (gk(a) !== gk(b)) { L.err = b.name + ' is parked somewhere else – ships can only swap where they sit together.'; return k.render(); }
      if (ts === TANKSLOT && p !== PROP) { L.err = 'A propellant tank only takes Hydrogen Propellant.'; return k.render(); }
      const fits = room(b, ts, p), left = Math.min(has(a, fs, p) - out(from, fs, p), fits); // FILL: only what fits
      if (fits <= 0) { L.err = b.name + '’s ' + (ts === TANKSLOT ? 'tank' : 'hold') + ' is already full.'; return k.render(); }
      if (left <= 0) return k.render();
      const same = L.list.find((x) => x.from === from && x.fs === fs && x.to === to && x.ts === ts && x.p === p);
      if (same) same.q += left; else L.list.push({ from, fs, to, ts, p, q: left });
      S.msg = ''; k.render();
    };
    on('sd-r', 'change', (e) => { S.rock = e.target.value; S.msg = ''; k.render(); });
    m.querySelectorAll('[data-sdp]').forEach((e) => {
      e.addEventListener('dragstart', (ev) => { ev.dataTransfer.setData('text/plain', e.dataset.sdfrom + ':' + e.dataset.sdfs + ':' + e.dataset.sdp); ev.dataTransfer.effectAllowed = 'move'; const ic = e.querySelector('img'); if (ic && ic.complete && ic.naturalWidth) { try { ev.dataTransfer.setDragImage(ic, 10, 10); } catch (x) {} } });
      e.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const from = +e.dataset.sdfrom, fs = +e.dataset.sdfs, p = +e.dataset.sdp;
        if (L.pick && L.pick.from !== from) return add(L.pick.from, L.pick.fs, L.pick.p, e.closest('[data-sdbox]').dataset.sdbox);
        L.pick = L.pick && L.pick.from === from && L.pick.fs === fs && L.pick.p === p ? null : { from, fs, p }; L.err = ''; k.render();
      });
    });
    // scroll while dragging near the top or bottom of the hub screen (as Storage › Drag & drop)
    const scr = m.closest('.lb-scr') || document.scrollingElement;
    let vy = 0, tick = null;
    const stopScroll = () => { vy = 0; if (tick) { clearInterval(tick); tick = null; } };
    m.addEventListener('dragover', (ev) => {
      const rc = scr === document.scrollingElement ? { top: 0, bottom: innerHeight } : scr.getBoundingClientRect(), edge = 90;
      vy = ev.clientY < rc.top + edge ? -Math.ceil((rc.top + edge - ev.clientY) / 4) : ev.clientY > rc.bottom - edge ? Math.ceil((ev.clientY - rc.bottom + edge) / 4) : 0;
      if (vy && !tick) tick = setInterval(() => { if (vy) scr.scrollTop += vy; }, 16);
      if (!vy && tick) stopScroll();
    });
    m.addEventListener('dragend', stopScroll); m.addEventListener('drop', stopScroll);
    m.querySelectorAll('[data-sdbox]').forEach((box) => {
      box.addEventListener('dragover', (ev) => { ev.preventDefault(); box.style.background = '#57ff6514'; });
      box.addEventListener('dragleave', () => { box.style.background = ''; });
      box.addEventListener('drop', (ev) => {
        ev.preventDefault();
        const [from, fs, p] = (ev.dataTransfer.getData('text/plain') || '').split(':').map(Number);
        if (from && fs && p) add(from, fs, p, box.dataset.sdbox);
      });
      box.addEventListener('click', () => { if (L.pick) add(L.pick.from, L.pick.fs, L.pick.p, box.dataset.sdbox); });
    });
    m.querySelectorAll('[data-sdq]').forEach((e) => e.addEventListener('change', () => {
      const x = L.list[+e.dataset.sdq]; if (!x) return;
      const n = k.bulk(x.p) ? Math.round(+e.value * 1000) : Math.floor(+e.value);
      const max = Math.min(x.q + has(byId[x.from], x.fs, x.p) - out(x.from, x.fs, x.p), room(byId[x.to], x.ts, x.p, x));
      x.q = Math.max(0, Math.min(n || 0, max)); S.msg = ''; k.render();
    }));
    m.querySelectorAll('[data-sdall]').forEach((b) => b.addEventListener('click', () => {
      const x = L.list[+b.dataset.sdall]; if (!x) return;
      x.q = Math.min(x.q + has(byId[x.from], x.fs, x.p) - out(x.from, x.fs, x.p), room(byId[x.to], x.ts, x.p, x)); S.msg = ''; k.render();
    }));
    m.querySelectorAll('[data-sddel]').forEach((b) => b.addEventListener('click', () => { L.list.splice(+b.dataset.sddel, 1); S.msg = ''; k.render(); }));
    on('sd-clear', 'click', () => { L.list = []; L.pick = null; S.msg = ''; k.render(); });
    on('sd-crew', 'change', (e) => { S.mover = +e.target.value; k.render(); });
    on('sd-go', 'click', () => k.approve());
  }

  window.YICSHIPDRAG = { render };
})();
