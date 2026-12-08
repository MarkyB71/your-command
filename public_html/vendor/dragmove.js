/* 🖐 Drag & drop moves – Logistics Hub › Storage console – TEST (?beta=1 only), Mark 8 Dec 2026.
   "A page in storage where I can drag and drop resources from one storage to another, then approve them all in one go."
   One rock: every warehouse and tank farm on it is a box with its resources. Drag a resource onto another box (or click it,
   then click the box – works on touch screens too) and it joins the list at ALL of what's left; change the amount in the
   list. Each from → to pair is one delivery, all sent in one wallet approval through the hub's usual approve (dock.js).
   Tank farms only take fluids, and a box going over 100% full stops the approval. Nothing is kept on our server.
   🚀 Ships (Mark, 8 Dec): your cargo ships landed or docked on the rock are boxes too – drop only (into the cargo hold,
   slot 2, as shipload.js / dock.js x.ship). Ship ids can match building ids, so a target is kept as { to, ship }. */
(function () {
  'use strict';
  const BETA = /[?&]beta=1\b/.test(location.search);
  if (!BETA) return;

  const K = () => window.YICDOCK;
  const L = { rock: '', list: [], pick: null, sentAt: 0, err: '' }; // list: { from, to, ship, p, q }
  const CARGO = { 2: 2, 3: 2, 4: 2 }; // ship type → cargo slot (Light Transport, Heavy Transport, Shuttle) – as shipload.js
  const g = (p) => K().grams(+p), v = (p) => (K().mv()[p] || [1000, 1000])[1];
  const cont = (b) => ((K().inv(b) || { contents: [] }).contents || []).filter((c) => c.amount > 0);
  const has = (b, p) => cont(b).filter((c) => c.product === p).reduce((t, c) => t + c.amount, 0);
  const used = (b) => { const i = K().inv(b) || { mass: 0, volume: 0 }; return [i.mass + (i.reservedMass || 0), i.volume + (i.reservedVolume || 0)]; };
  // under 10 t shows in kg – no decimal tonnes (Mark, 8 Dec: "change the decimal t numbers to kg")
  const amt = (p, a) => K().bulk(p) && a < 10000 ? Math.round(a).toLocaleString('en-GB') + ' kg' : K().amt(p, a);
  const tankNo = (b, p) => b.Building.buildingType === K().TANK && !K().TANKOK.has(p);

  function render(m) {
    const k = K(), esc = k.esc, S = k.S, rl = k.rocks();
    if (!rl.includes(S.rock)) S.rock = rl[0] || '';
    if (L.rock !== S.rock) { L.rock = S.rock; L.list = []; L.pick = null; L.err = ''; }
    if (S.sentAt && S.sentAt !== L.sentAt) { if (L.sentAt) L.list = []; L.sentAt = S.sentAt; } // sent – start a fresh list
    const r = S.rock;
    // empty buildings go last – less scrolling (Mark, 8 Dec)
    const stores = k.allB().filter((b) => k.isStore(b) && k.rockOf(b) === r).sort((a, b) => (!cont(a).length - !cont(b).length) || k.nm(a).localeCompare(k.nm(b)));
    const byId = {}; stores.forEach((b) => { byId[b.id] = b; });
    const ast = k.astId(r), ships = ((k.D() || {}).ships || []).filter((x) => x.dId === ast && CARGO[x.st] && x.capM && x.sst === 'd' && x.lot).sort((a, b) => a.name.localeCompare(b.name));
    const shipById = {}; ships.forEach((x) => { shipById[x.id] = x; });
    const tgt = (x) => (x.ship ? shipById[x.to] : byId[x.to]), tName = (x) => (x.ship ? '🚀 ' + tgt(x).name : k.nm(tgt(x)));
    L.list = L.list.filter((x) => byId[x.from] && tgt(x));
    // what's still free to move out of a store, after the moves already listed
    const out = (id, p, skip) => L.list.reduce((t, x) => t + (x !== skip && x.from === id && x.p === p ? x.q : 0), 0);
    L.list.forEach((x) => { x.q = Math.max(0, Math.min(x.q, has(byId[x.from], x.p) - out(x.from, x.p, x))); });
    L.list = L.list.filter((x) => x.q > 0);
    // how full each store ends up
    const after = (b) => {
      const c = k.CAP[b.Building.buildingType], u = used(b);
      L.list.forEach((x) => { const s = !x.ship && x.to === b.id ? 1 : x.from === b.id ? -1 : 0; u[0] += s * x.q * g(x.p); u[1] += s * x.q * v(x.p); });
      return Math.max(u[0] / c[0], u[1] / c[1]);
    };
    const now = (b) => { const c = k.CAP[b.Building.buildingType], u = used(b); return Math.max(u[0] / c[0], u[1] / c[1]); };
    const shipAfter = (sh) => { let gm = sh.useM, vv = sh.useV; L.list.forEach((x) => { if (x.ship && x.to === sh.id) { gm += x.q * g(x.p); vv += x.q * v(x.p); } }); return Math.max(gm / sh.capM, vv / sh.capV); };
    const over = stores.filter((b) => after(b) > 1).map((b) => k.nm(b)).concat(ships.filter((x) => shipAfter(x) > 1).map((x) => x.name));

    let h = `<div class="card"><h2><span class="n">1</span>Rock <span style="font-size:12px;color:#ffb547">TEST</span></h2>${window.YICPICK.rock({ id: 'dm-r', list: rl, sel: r })}</div>`;
    // ship tiles – drop only (Mark, 8 Dec). Small tiles in one strip above the storage (Mark: "the screen is way too busy"):
    // name + how full; a full hold is greyed out; what's in it shows on hover.
    const shipBoxes = ships.length ? `<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px">` + ships.map((sh) => {
      const pa = Math.round(Math.max(sh.useM / sh.capM, sh.useV / sh.capV) * 100), pb = Math.round(shipAfter(sh) * 100), fullUp = pa >= 100 && pb === pa, on = !!L.pick && !fullUp;
      const cg = Object.keys(sh.cg || {}).map(Number).filter((p) => sh.cg[p] > 0).map((p) => k.pname(p) + ' ' + amt(p, sh.cg[p]));
      return `<div data-dmbox="${fullUp ? '' : 's' + sh.id}" title="${esc(sh.type + ' · ' + (sh.place || '') + (cg.length ? '\nIn the hold: ' + cg.join(', ') : '\nHold empty'))}" style="padding:4px 10px;border-radius:7px;border:1px solid ${pb > 100 ? 'var(--red)' : on ? '#57ff65' : 'var(--cyan)'};${on ? 'cursor:pointer;background:#57ff650d;' : ''}${fullUp ? 'opacity:.4;' : ''}white-space:nowrap">` +
        `🚀 ${esc(sh.name)} <span class="src">${pa}%${pb !== pa ? ` → <b style="color:${pb > 100 ? 'var(--red)' : 'inherit'}">${pb}%</b>` : ''}</span></div>`;
    }).join('') + '</div>' : '';
    h += `<div class="card"><h2><span class="n">2</span>Drag and drop</h2><div class="src" style="margin-bottom:8px">Drag a resource onto another storage${ships.length ? ' or a 🚀 ship' : ''} – or click it, then click where it goes. It goes in the list below at ALL of what’s left; change the amount there.${ships.length ? ' Ships can be loaded here, not unloaded.' : ''}</div>` +
      (L.err ? `<div class="src" style="color:var(--amber);margin-bottom:6px">⚠ ${esc(L.err)}</div>` : '') +
      (stores.length < 2 ? `<div class="src" style="color:var(--amber)">${esc(r)} needs at least two warehouses or tank farms.</div>` :
        shipBoxes + `<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px">` + stores.map((b) => {
          const pa = Math.round(now(b) * 100), pb = Math.round(after(b) * 100), hot = L.pick && L.pick.from !== b.id;
          const items = cont(b).slice().sort((a, c) => k.pname(a.product).localeCompare(k.pname(c.product)));
          return `<div data-dmbox="b${b.id}" style="border:1px solid ${after(b) > 1 ? 'var(--red)' : hot ? '#57ff65' : '#ffb03b55'};border-radius:8px;padding:8px;min-height:90px;${hot ? 'cursor:pointer;background:#57ff650d' : ''}">` +
            `<div><b>${b.Building.buildingType === k.TANK ? '🛢' : '🗄'} ${esc(k.nm(b))}</b></div>` +
            `<div class="src" style="margin-bottom:6px">${pa}% full${pb !== pa ? ` → <b style="color:${pb > 100 ? 'var(--red)' : 'inherit'}">${pb}%</b>` : ''}</div>` +
            (items.length ? items.map((c) => {
              const left = c.amount - out(b.id, c.product), on = L.pick && L.pick.from === b.id && L.pick.p === c.product;
              return `<div draggable="${left > 0}" data-dmp="${c.product}" data-dmfrom="${b.id}" title="${left > 0 ? 'Drag onto another storage, or click then click the storage' : 'All of it is already in the list'}" style="display:flex;justify-content:space-between;gap:6px;margin:3px 0;padding:3px 6px;border-radius:5px;border:1px solid ${on ? '#57ff65' : '#2a3646'};background:${on ? '#57ff6522' : '#0d131b'};cursor:${left > 0 ? 'grab' : 'default'};${left > 0 ? '' : 'opacity:.45'}">` +
                `<span>${esc(k.pname(c.product))}</span><span class="src">${amt(c.product, left)}</span></div>`;
            }).join('') : '<div class="src">Empty</div>') + '</div>';
        }).join('') + '</div>');
    h += '</div>';

    // the list → deliveries (one per from → to pair)
    S.calls = []; S.startList = []; S.feed = false; S.feedCalls = []; S.srcRock = r;
    if (L.list.length) {
      const pairs = {};
      L.list.forEach((x) => { const key = x.from + '>' + (x.ship ? 's' : 'b') + x.to; (pairs[key] = pairs[key] || (x.ship ? { from: x.from, to: x.to, ship: true, slot: CARGO[tgt(x).st], items: [] } : { from: x.from, to: x.to, items: [] })).items.push([x.p, x.q]); });
      S.calls = Object.values(pairs);
      const cl = k.crews(r);
      if (!cl.find((c) => c.id === S.mover) || (window.YICPICK.full && window.YICPICK.full(cl.find((c) => c.id === S.mover)))) S.mover = ((cl.find((c) => !(window.YICPICK.full && window.YICPICK.full(c)))) || cl[0] || {}).id || 0;
      S.moverObj = cl.find((c) => c.id === S.mover);
      h += `<div class="card"><h2><span class="n">3</span>Moves (${L.list.length})</h2><table><thead><tr><th>Item</th><th>From</th><th>To</th><th>Amount</th><th></th></tr></thead><tbody>` +
        L.list.map((x, i) => {
          const bulk = k.bulk(x.p), max = x.q + has(byId[x.from], x.p) - out(x.from, x.p);
          return `<tr><td>${esc(k.pname(x.p))}</td><td>${esc(k.nm(byId[x.from]))}</td><td>${esc(tName(x))}</td>` +
            `<td><input type="number" min="0" step="any" data-dmq="${i}" value="${bulk ? +(x.q / 1000).toFixed(3) : x.q}" style="width:7em"> <span class="src">${bulk ? 't' : 'units'}</span> ` +
            `<button type="button" class="dk-shipbtn" data-dmall="${i}" style="cursor:pointer;padding:1px 6px" title="All of it (${amt(x.p, max)})">ALL</button></td>` +
            `<td><button type="button" class="dk-shipbtn" data-dmdel="${i}" style="cursor:pointer;padding:1px 6px" title="Take this move out">✕</button></td></tr>`;
        }).join('') + '</tbody></table>' +
        `<div class="src" style="margin-top:6px">${S.calls.length} deliver${S.calls.length === 1 ? 'y' : 'ies'} – each from → to pair is one.</div>` +
        (over.length ? `<div class="src" style="margin-top:6px;color:var(--red)">⚠ Too much for ${over.map(esc).join(', ')} – take some out before approving.</div>` : '') +
        (cl.length ? `<div class="row" style="margin-top:8px"><span class="src">Crew doing the moving</span>${window.YICPICK.crew({ id: 'dm-crew', list: cl, sel: S.mover })}</div>` : `<div class="src" style="color:var(--red)">No crew on ${esc(r)} to do the moving.</div>`) +
        window.YICAPPROVE.html({ id: 'dm-go', label: 'APPROVE IN WALLET (' + S.calls.length + ' deliver' + (S.calls.length === 1 ? 'y' : 'ies') + ')', can: cl.length && !over.length, busy: S.busy, msgId: 'dk-msg', msg: S.msg, msgErr: S.msgErr, style: 'margin-top:10px' }) +
        `<div class="row" style="margin-top:6px"><button type="button" class="dk-shipbtn" id="dm-clear" style="cursor:pointer">Clear the list</button></div></div>`;
    }
    m.innerHTML = h;

    // ---- wiring ----
    const on = (id, ev, fn) => { const e = m.querySelector('#' + id); if (e) e.addEventListener(ev, fn); };
    const add = (from, key, p) => { // key: 'b<id>' a building, 's<id>' a ship
      L.err = ''; L.pick = null;
      const ship = key[0] === 's', to = +key.slice(1);
      if (!ship && from === to) return k.render();
      const tb = ship ? shipById[to] : byId[to]; if (!tb) return k.render();
      if (!ship && tankNo(tb, p)) { L.err = k.nm(tb) + ' is a tank farm – it only takes fluids.'; return k.render(); }
      const left = has(byId[from], p) - out(from, p);
      if (left <= 0) return k.render();
      const same = L.list.find((x) => x.from === from && x.to === to && !!x.ship === ship && x.p === p);
      if (same) same.q += left; else L.list.push({ from, to, ship, p, q: left });
      S.msg = ''; k.render();
    };
    on('dm-r', 'change', (e) => { S.rock = e.target.value; S.msg = ''; k.render(); });
    m.querySelectorAll('[data-dmp]').forEach((e) => {
      e.addEventListener('dragstart', (ev) => { ev.dataTransfer.setData('text/plain', e.dataset.dmfrom + ':' + e.dataset.dmp); ev.dataTransfer.effectAllowed = 'move'; });
      e.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const from = +e.dataset.dmfrom, p = +e.dataset.dmp;
        if (L.pick && L.pick.from !== from) return add(L.pick.from, 'b' + from, L.pick.p); // clicked a resource inside the target box
        L.pick = L.pick && L.pick.from === from && L.pick.p === p ? null : { from, p }; L.err = ''; k.render();
      });
    });
    // scroll while dragging near the top or bottom of the hub screen (Mark, 8 Dec: "the scroll does not work very well")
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
    m.querySelectorAll('[data-dmbox]:not([data-dmbox=""])').forEach((box) => {
      box.addEventListener('dragover', (ev) => { ev.preventDefault(); box.style.background = '#57ff6514'; });
      box.addEventListener('dragleave', () => { box.style.background = ''; });
      box.addEventListener('drop', (ev) => {
        ev.preventDefault();
        const [from, p] = (ev.dataTransfer.getData('text/plain') || '').split(':').map(Number);
        if (from && p) add(from, box.dataset.dmbox, p);
      });
      box.addEventListener('click', () => { if (L.pick) add(L.pick.from, box.dataset.dmbox, L.pick.p); });
    });
    m.querySelectorAll('[data-dmq]').forEach((e) => e.addEventListener('change', () => {
      const x = L.list[+e.dataset.dmq]; if (!x) return;
      const n = k.bulk(x.p) ? Math.round(+e.value * 1000) : Math.floor(+e.value);
      const max = x.q + has(byId[x.from], x.p) - out(x.from, x.p);
      x.q = Math.max(0, Math.min(n || 0, max)); S.msg = ''; k.render();
    }));
    m.querySelectorAll('[data-dmall]').forEach((b) => b.addEventListener('click', () => {
      const x = L.list[+b.dataset.dmall]; if (!x) return;
      x.q = x.q + has(byId[x.from], x.p) - out(x.from, x.p); S.msg = ''; k.render();
    }));
    m.querySelectorAll('[data-dmdel]').forEach((b) => b.addEventListener('click', () => { L.list.splice(+b.dataset.dmdel, 1); S.msg = ''; k.render(); }));
    on('dm-clear', 'click', () => { L.list = []; L.pick = null; S.msg = ''; k.render(); });
    on('dm-crew', 'change', (e) => { S.mover = +e.target.value; k.render(); });
    on('dm-go', 'click', () => k.approve());
  }

  window.YICDRAG = { render };
})();
