/* 🖐 Cargo bay drag & drop – Logistics Hub › Cargo bay – LIVE 9 Dec 2026 (Mark; tested on ?beta=1 first).
   The two drag & drop pages merged (Mark: "combine them … use the cargo bay … the look of storage … drag and drop between
   ships, and also have the buildings under for loading into the ships"). It replaced Storage › Drag & drop (vendor/dragmove.js,
   live 8 Dec) and the first Cargo bay version (vendor/shipdrag.js) when it went live – both removed.
   One rock:
   • Ships parked there sit in a strip at the top (sticky – the buildings scroll under it): picture, name, ⛽ tank and
     📦 hold level bars. Drop on a ship: Hydrogen Propellant goes in its tank, anything else in its hold. Click a ship to
     open it – its tank and hold contents show beside the strip and can be dragged out (to another ship parked in the same
     place, or to a building).
   • Every warehouse and tank farm below, with its resources – drag to a ship or another building.
   Every drop only adds what fits (FILL, Mark 9 Dec). Each from → to pair is one SendDelivery, all in one approval through the
   hub's approve (dock.js): building origin [5, id, 2], ship origin [6, id, slot] (tank 1, hold 2 – SDK 2.8.1). Nothing kept
   on our server. Endpoint keys: 'b:<id>:0' a building, 's:<id>:1' a ship's tank, 's:<id>:2' a ship's hold. */
(function () {
  'use strict';

  const K = () => window.YICDOCK;
  const PROP = 170, TANKSLOT = 1, HOLDSLOT = 2;
  const CARGO = { 2: 2, 3: 2, 4: 2 }; // ship type → cargo slot (Light Transport, Heavy Transport, Shuttle)
  const TANK = { 2: 4e9, 3: 24e9, 4: 2e9 }; // grams of propellant a full tank holds (SDK Ship.TYPES / Inventory 12–14)
  const L = { rock: '', list: [], pick: null, open: 0, sentAt: 0, err: '', want: {} }; // list: { src, dst, p, q }
  const g = (p) => K().grams(+p), v = (p) => (K().mv()[p] || [1000, 1000])[1];
  // DRAGROOM (player feedback 14 Dec – LIVE 14 Dec, Mark tested on ?beta=1): 37 ships on Adalia Prime + an open ship pushed
  // the buildings off the screen. Now the ship strip has its own small scroll box (about two rows of smaller tiles) and an
  // opened ship shows in a box to the right of the ships (moves with the page), so the buildings stay in view.
  // 🔢 PICKAMT (Mark 15 Dec – LIVE 15 Dec, Mark tested on ?beta=1): click the amount on a resource in the inventory and type how much to move
  // (2kt, 500t, 750kg, or a plain number = tonnes; units for things you count). The next drop moves that much (or what fits).
  const parseAmt = (txt, bulk) => {
    const m = String(txt).trim().toLowerCase().replace(/,/g, '').match(/^(\d*\.?\d+)\s*(kt|t|kg|units?|u)?$/);
    if (!m) return 0;
    const n = +m[1], u = m[2] || (bulk ? 't' : 'u');
    return bulk ? Math.round(n * (u === 'kt' ? 1e6 : u === 't' ? 1e3 : 1)) : Math.floor(n);
  };
  const ek = (key) => { const [t, id, sl] = key.split(':'); return { ship: t === 's', id: +id, slot: +sl }; };

  function render(m) {
    const k = K(), esc = k.esc, S = k.S, D = k.D() || {};
    const allShips = (D.ships || []).filter((x) => CARGO[x.st] && x.capM && x.sst === 'd' && x.lot);
    const rl = k.rocks().slice().sort(); // rocks with your storage (the game data only names rocks you have buildings on)
    if (!rl.includes(S.rock)) S.rock = rl[0] || '';
    if (L.rock !== S.rock) { L.rock = S.rock; L.list = []; L.pick = null; L.open = 0; L.err = ''; L.want = {}; }
    if (S.sentAt && S.sentAt !== L.sentAt) { if (L.sentAt) L.list = []; L.sentAt = S.sentAt; }
    const r = S.rock, ast = k.astId(r);
    const ships = allShips.filter((x) => x.dId === ast).sort((a, b) => a.name.localeCompare(b.name));
    const cont = (b) => ((k.inv(b) || { contents: [] }).contents || []).filter((c) => c.amount > 0);
    const stores = k.allB().filter((b) => k.isStore(b) && k.rockOf(b) === r).sort((a, b) => (!cont(a).length - !cont(b).length) || k.nm(a).localeCompare(k.nm(b)));
    const bId = {}, sId = {}; stores.forEach((b) => { bId[b.id] = b; }); ships.forEach((x) => { sId[x.id] = x; });
    const ent = (key) => { const e = ek(key); return e.ship ? sId[e.id] : bId[e.id]; };
    const place = (sh) => sh.lot + '|' + (sh.place || ''); // ships swap only where they're parked together
    if (!sId[L.open]) L.open = 0;

    // ---- amounts ----
    const has = (key, p) => {
      const e = ek(key), x = ent(key); if (!x) return 0;
      if (!e.ship) return cont(x).filter((c) => c.product === p).reduce((t, c) => t + c.amount, 0);
      return e.slot === TANKSLOT ? (p === PROP ? Math.floor((x.prop || 0) * 1000) : 0) : ((x.cg || {})[p] || 0);
    };
    L.list = L.list.filter((x) => ent(x.src) && ent(x.dst));
    const out = (key, p, skip) => L.list.reduce((t, x) => t + (x !== skip && x.src === key && x.p === p ? x.q : 0), 0);
    // [grams, volume] in a tank / hold / building now, plus its limits
    const base = (key) => {
      const e = ek(key), x = ent(key);
      if (!e.ship) { const i = k.inv(x) || { mass: 0, volume: 0 }, c = k.CAP[x.Building.buildingType]; return { gm: i.mass + (i.reservedMass || 0), vv: i.volume + (i.reservedVolume || 0), cm: c[0], cv: c[1] }; }
      if (e.slot === TANKSLOT) return { gm: (x.prop || 0) * 1e6, vv: 0, cm: TANK[x.st], cv: Infinity };
      return { gm: x.useM, vv: x.useV, cm: x.capM, cv: x.capV };
    };
    const level = (key, after, skip) => {
      const b = base(key);
      if (after) L.list.forEach((x) => { if (x === skip) return; const s2 = x.dst === key ? 1 : x.src === key ? -1 : 0; b.gm += s2 * x.q * g(x.p); b.vv += s2 * x.q * v(x.p); });
      return b;
    };
    const fill = (key, after) => { const b = level(key, after); return Math.max(b.gm / b.cm, b.cv === Infinity ? 0 : b.vv / b.cv); };
    // FILL: how much of p still fits at key, after the other listed moves
    const room = (key, p, skip) => { const b = level(key, true, skip); return Math.max(0, Math.min(Math.floor((b.cm - b.gm) / g(p)), b.cv === Infinity ? Infinity : Math.floor((b.cv - b.vv) / v(p)))); };
    L.list.forEach((x) => { x.q = Math.max(0, Math.min(x.q, has(x.src, x.p) - out(x.src, x.p, x))); });
    L.list = L.list.filter((x) => x.q > 0);
    const keysAll = stores.map((b) => 'b:' + b.id + ':0').concat(...ships.map((x) => ['s:' + x.id + ':1', 's:' + x.id + ':2']));
    // OVERFIX (Mark 13 Dec – LIVE 13 Dec, tested on ?beta=1): only count stores the list puts something INTO – a store already
    // over-full in the game (e.g. Skippys Rocks) blocked every approval even when nothing was going to it.
    const over = keysAll.filter((key) => L.list.some((x) => x.dst === key) && fill(key, true) > 1.0001).map((key) => { const e = ek(key), x = ent(key); return e.ship ? x.name + (e.slot === TANKSLOT ? ' tank' : ' hold') : k.nm(x); });

    // can p go from src to dst? '' = yes, else why not
    const why = (src, dst, p) => {
      const a = ek(src), b = ek(dst), sx = ent(src), dx = ent(dst);
      if (!sx || !dx || (a.ship === b.ship && a.id === b.id)) return 'same';
      if (b.ship && b.slot === TANKSLOT && p !== PROP) return 'A propellant tank only takes Hydrogen Propellant.';
      if (!b.ship && dx.Building.buildingType === k.TANK && !k.TANKOK.has(p)) return k.nm(dx) + ' is a tank farm – it only takes fluids.';
      if (a.ship && b.ship && place(sx) !== place(dx)) return dx.name + ' is parked somewhere else – ships swap only where they’re parked together.';
      return '';
    };
    const dropKey = (dst, p) => (dst[0] === 's' && dst.endsWith(':0') ? dst.replace(/:0$/, p === PROP ? ':1' : ':2') : dst); // a ship tile: propellant → tank, else hold

    // ---- look ----
    if (!document.getElementById('cd-css')) {
      const st = document.createElement('style'); st.id = 'cd-css';
      st.textContent = '.cd-bar{position:relative;height:6px;border-radius:4px;background:#0b0f17;border:1px solid #2a3646;overflow:hidden;margin:2px 0 1px}' +
        '.cd-bar i{position:absolute;top:0;bottom:0;left:0}.cd-bar .a{background:#57ff6555}.cd-bar .n{background:var(--c)}' +
        '.cd-top{margin:0 -10px 12px;padding:6px 10px 8px;position:sticky;top:-30px;z-index:5;background:linear-gradient(180deg,#120e08 88%,rgba(18,14,8,0))}' +
        '.cd-ships{display:flex;flex-wrap:wrap;gap:4px;max-height:196px;overflow-y:auto;padding-right:4px}' +
        '.cd-ship{width:96px;text-align:center;padding:2px 4px 4px;border-radius:10px;border:1px solid transparent;cursor:pointer;transition:border-color .15s,background .15s}' +
        '.cd-ship img{width:72px;height:38px;object-fit:contain;display:block;margin:0 auto;filter:drop-shadow(0 0 6px #36a7cd55)}' +
        '.cd-ship .nm{font-size:12px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}' +
        '.cd-ship .lv{display:flex;align-items:center;gap:4px;font-size:10px}.cd-ship .lv .cd-bar{flex:1}' +
        '.cd-ship.open{border-color:var(--cyan);background:#36a7cd14}.cd-ship.hot{border-color:#57ff65;background:#57ff650d}.cd-ship.dim{opacity:.35}' +
        '.cd-zone{flex:1 1 220px;border:1px dashed #2a3646;border-radius:8px;padding:5px 7px}.cd-zone.hot{border:1px solid #57ff65;background:#57ff650d;cursor:pointer}' +
        '.cd-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;align-items:start}' +
        '.cd-bld{border-radius:10px 10px 6px 6px;border:1px solid #ffb03b55;background:linear-gradient(180deg,#141a24,#0b0f17 60px);padding:0 8px 8px;min-height:90px;transition:border-color .15s,background .15s}' +
        '.cd-bld.tank{border-radius:40px 40px 8px 8px;border-color:#36a7cd77}' +
        '.cd-bld .pic{height:78px;margin:0 -8px;display:flex;align-items:flex-end;justify-content:center;overflow:hidden;border-radius:10px 10px 0 0}.cd-bld.tank .pic{border-radius:40px 40px 0 0}' +
        '.cd-bld .pic img{height:84px;mix-blend-mode:screen;-webkit-mask-image:radial-gradient(ellipse 70% 80% at 50% 55%,#000 55%,transparent 100%);mask-image:radial-gradient(ellipse 70% 80% at 50% 55%,#000 55%,transparent 100%)}' +
        '.cd-bld.hot{border-color:#57ff65;background:linear-gradient(180deg,#57ff6514,#0b0f17 60px);cursor:pointer}.cd-bld.over,.cd-zone.over,.cd-ship.over{border-color:var(--red)}' +
        '.cd-chip{display:flex;align-items:center;gap:6px;margin:3px 0;padding:2px 6px;border-radius:5px;border:1px solid #2a3646;background:#0d131b;cursor:grab}' +
        '.cd-chip img{width:20px;height:20px;flex:0 0 20px}.cd-chip .q{margin-left:auto;white-space:nowrap}' +
        '.cd-amt[contenteditable=true]:empty:before{content:attr(data-ph);color:#7d8b9a}.cd-chip.on{border-color:#57ff65;background:#57ff6522}.cd-chip.used{opacity:.45;cursor:default}' +
        // DRAGROOM: the opened ship beside the ships
        '.cd-row{display:flex;gap:10px;align-items:flex-start}.cd-row .cd-left{flex:1;min-width:0}' +
        '#cd-pop{flex:0 0 min(300px,45%);max-height:216px;overflow:auto;padding:8px;border:1px solid var(--cyan);border-radius:10px;background:#0b0f17f2;box-shadow:0 8px 30px #000c;color:var(--ink);font-size:15px}' +
        '#cd-pop .cd-zone{flex:none;margin-top:6px}';
      document.head.appendChild(st);
    }
    const col = (f) => (f > 1.0001 ? '#ff564d' : f > 0.9 ? '#ffb03b' : '#57ff65');
    const bar = (f0, f1) => `<div class="cd-bar" style="--c:${col(Math.max(f0, f1))}"><i class="a" style="width:${Math.min(100, Math.max(f0, f1) * 100)}%"></i><i class="n" style="width:${Math.min(100, Math.min(f0, f1) * 100)}%"></i></div>`;
    const pct = (f0, f1) => `${Math.round(f0 * 100)}%${Math.round(f1 * 100) !== Math.round(f0 * 100) ? ` → <b style="color:${f1 > 1.0001 ? 'var(--red)' : 'inherit'}">${Math.round(f1 * 100)}%</b>` : ''}`;
    const pk = L.pick;
    const hotFor = (dst) => !!pk && !why(pk.src, dropKey(dst, pk.p), pk.p) && room(dropKey(dst, pk.p), pk.p) > 0;
    const amtSpan = (key, p, left) => {
      if (left <= 0) return `<span class="src q">${k.amt(p, left)}</span>`;
      const w = L.want[key + '|' + p];
      return `<span class="src q cd-amt" data-cdamt="1" title="Click to choose how much to move" style="cursor:text;border-bottom:1px dashed #57ff6588">` +
        (w ? `<b style="color:#57ff65">${k.amt(p, Math.min(w, left))}</b> of ${k.amt(p, left)}` : k.amt(p, left)) + '</span>';
    };
    const chip = (key, p, n) => {
      const left = n - out(key, p), on = pk && pk.src === key && pk.p === p;
      return `<div class="cd-chip${on ? ' on' : ''}${left > 0 ? '' : ' used'}" draggable="${left > 0}" data-cdp="${p}" data-cdsrc="${key}" title="${left > 0 ? 'Drag onto a ship or a building, or click then click where it goes' : 'All of it is already in the list'}">` +
        `<img src="rimg.php?p=${p}" alt="" loading="lazy" draggable="false" onerror="this.style.visibility='hidden'"><span>${esc(k.pname(p))}</span>${amtSpan(key, p, left)}</div>`;
    };

    let h = `<div class="card"><h2><span class="n">1</span>Rock</h2>${window.YICPICK.rock({ id: 'cd-r', list: rl, sel: r })}</div>`;
    h += `<div class="card"><h2><span class="n">2</span>Drag and drop</h2><div class="src" style="margin-bottom:8px">Drag a resource onto a ship or a building – or click it, then click where it goes. Click a ship to open it and move things out of it. Each drop adds only what fits; change the amount in the list below. Propellant dropped on a ship goes in its tank.</div>` +
      (L.err ? `<div class="src" style="color:var(--amber);margin-bottom:6px">⚠ ${esc(L.err)}</div>` : '');
    // ships strip (sticky)
    let pop = ''; // the opened ship's box (beside the ships)
    if (ships.length) {
      const os = sId[L.open];
      h += `<div class="cd-top"><div class="cd-row"><div class="cd-left"><div class="src" style="font-size:13px;margin-bottom:3px">🚀 ${ships.length} ship${ships.length === 1 ? '' : 's'} parked here${ships.length > 14 ? ' – scroll this box for more' : ''}</div><div class="cd-ships">` + ships.map((sh) => {
        const kt = 's:' + sh.id + ':1', kh = 's:' + sh.id + ':2', t0 = fill(kt), t1 = fill(kt, 1), h0 = fill(kh), h1 = fill(kh, 1);
        const hot = hotFor('s:' + sh.id + ':0'), dim = pk && !hot;
        const cg = Object.keys(sh.cg || {}).map(Number).filter((p) => sh.cg[p] > 0).map((p) => k.pname(p) + ' ' + k.amt(p, sh.cg[p]));
        return `<div class="cd-ship${L.open === sh.id ? ' open' : ''}${hot ? ' hot' : ''}${dim ? ' dim' : ''}${t1 > 1.0001 || h1 > 1.0001 ? ' over' : ''}" data-cdbox="s:${sh.id}:0" data-cdship="${sh.id}" title="${esc(sh.name + '\n' + sh.type + ' · ' + (sh.place || '') + '\nTank: ' + k.amt(PROP, Math.floor((sh.prop || 0) * 1000)) + (cg.length ? '\nHold: ' + cg.join(', ') : '\nHold empty') + '\nClick to open it')}">` +
          `<img src="shipimg.php?t=${sh.st}&g=1" alt="" loading="lazy" draggable="false" onerror="this.style.visibility='hidden'"><div class="nm">${esc(sh.name)}</div>` +
          `<div class="lv" title="Propellant tank">⛽${bar(t0, t1)}<span>${pct(t0, t1)}</span></div><div class="lv" title="Cargo hold">📦${bar(h0, h1)}<span>${pct(h0, h1)}</span></div></div>`;
      }).join('') + '</div>';
      if (os) {
        const zone = (slot) => {
          const key = 's:' + os.id + ':' + slot, hot = hotFor(key);
          const items = slot === TANKSLOT ? ((os.prop || 0) > 0 ? [[PROP, Math.floor(os.prop * 1000)]] : []) : Object.keys(os.cg || {}).map(Number).filter((p) => os.cg[p] > 0).sort((a, b) => k.pname(a).localeCompare(k.pname(b))).map((p) => [p, os.cg[p]]);
          return `<div class="cd-zone${hot ? ' hot' : ''}${fill(key, 1) > 1.0001 ? ' over' : ''}" data-cdbox="${key}"><div class="src">${slot === TANKSLOT ? '⛽ Propellant tank' : '📦 Cargo hold'} · ${pct(fill(key), fill(key, 1))}</div>` +
            (items.length ? items.map(([p, n]) => chip(key, p, n)).join('') : '<div class="src">Empty</div>') + '</div>';
        };
        const head = `<div style="flex:0 0 100%;display:flex;justify-content:space-between;gap:8px"><b>🚀 ${esc(os.name)}</b><button type="button" class="dk-shipbtn" id="cd-close" style="cursor:pointer;padding:1px 8px">✕ close</button></div>`;
        pop = head + zone(TANKSLOT) + zone(HOLDSLOT);
      }
      h += '</div>' + (pop ? `<div id="cd-pop">${pop}</div>` : '') + '</div>'; // close .cd-left, add the open ship, close .cd-row
      h += '</div>';
    }
    // buildings
    h += stores.length ? '<div class="cd-grid">' + stores.map((b) => {
      const key = 'b:' + b.id + ':0', f0 = fill(key), f1 = fill(key, 1), hot = hotFor(key), tank = b.Building.buildingType === k.TANK;
      const items = cont(b).slice().sort((a, c) => k.pname(a.product).localeCompare(k.pname(c.product)));
      return `<div class="cd-bld${tank ? ' tank' : ''}${hot ? ' hot' : ''}${f1 > 1.0001 ? ' over' : ''}" data-cdbox="${key}">` +
        `<div class="pic"><img src="bimg.php?t=${b.Building.buildingType}" alt="" loading="lazy" draggable="false" onerror="this.style.visibility='hidden'"></div>` +
        `<div style="text-align:center"><b>${esc(k.nm(b))}</b></div>${bar(f0, f1)}<div class="src" style="text-align:center;font-size:11px">${pct(f0, f1)}</div>` +
        (items.length ? items.map((c) => chip(key, c.product, c.amount)).join('') : '<div class="src" style="text-align:center">Empty</div>') + '</div>';
    }).join('') + '</div>' : `<div class="src">No warehouse or tank farm on ${esc(r)}.</div>`;
    h += '</div>';

    // ---- the list → deliveries (one per from → to pair) ----
    S.calls = []; S.startList = []; S.feed = false; S.feedCalls = []; S.srcRock = r;
    const nmOf = (key) => { const e = ek(key), x = ent(key); return e.ship ? '🚀 ' + x.name + ' <span class="src">' + (e.slot === TANKSLOT ? '⛽ tank' : '📦 hold') + '</span>' : esc(k.nm(x)); };
    if (L.list.length) {
      const pairs = {};
      L.list.forEach((x) => {
        const key = x.src + '>' + x.dst, a = ek(x.src), b = ek(x.dst);
        (pairs[key] = pairs[key] || Object.assign({ from: a.id, to: b.id, items: [] }, a.ship ? { fromShip: true, fromSlot: a.slot } : {}, b.ship ? { ship: true, slot: b.slot } : {})).items.push([x.p, x.q]);
      });
      S.calls = Object.values(pairs);
      const cl = k.crews(r), qf = (c) => !!(window.YICPICK.full && c && window.YICPICK.full(c));
      if (!cl.find((c) => c.id === S.mover) || qf(cl.find((c) => c.id === S.mover))) S.mover = ((cl.find((c) => !qf(c))) || cl[0] || {}).id || 0;
      S.moverObj = cl.find((c) => c.id === S.mover);
      h += `<div class="card"><h2><span class="n">3</span>Moves (${L.list.length})</h2><table><thead><tr><th>Item</th><th>From</th><th>To</th><th>Amount</th><th></th></tr></thead><tbody>` +
        L.list.map((x, i) => {
          const bulk = k.bulk(x.p), max = Math.min(x.q + has(x.src, x.p) - out(x.src, x.p), room(x.dst, x.p, x));
          return `<tr><td>${esc(k.pname(x.p))}</td><td>${nmOf(x.src)}</td><td>${nmOf(x.dst)}</td>` +
            `<td><input type="number" min="0" step="any" data-cdq="${i}" value="${bulk ? +(x.q / 1000).toFixed(3) : x.q}" style="width:7em"> <span class="src">${bulk ? 't' : 'units'}</span> ` +
            `<button type="button" class="dk-shipbtn" data-cdall="${i}" style="cursor:pointer;padding:1px 6px" title="As much as there is and fits (${k.amt(x.p, max)})">ALL</button></td>` +
            `<td><button type="button" class="dk-shipbtn" data-cddel="${i}" style="cursor:pointer;padding:1px 6px" title="Take this move out">✕</button></td></tr>`;
        }).join('') + '</tbody></table>' +
        `<div class="src" style="margin-top:6px">${S.calls.length} deliver${S.calls.length === 1 ? 'y' : 'ies'} – each from → to pair is one.</div>` +
        (over.length ? `<div class="src" style="margin-top:6px;color:var(--red)">⚠ Too much for ${over.map(esc).join(', ')} – take some out before approving.</div>` : '') +
        (cl.length ? `<div class="row" style="margin-top:8px"><span class="src">Crew doing the moving</span>${window.YICPICK.crew({ id: 'cd-crew', list: cl, sel: S.mover, feed: { rock: r } })}</div>` : `<div class="src" style="color:var(--red)">No crew on ${esc(r)} to do the moving.</div>`) +
        window.YICAPPROVE.html({ id: 'cd-go', label: 'APPROVE IN WALLET (' + (window.YICPICK.feedCalls('cd-crew').length ? 'feed 1 + ' : '') + S.calls.length + ' deliver' + (S.calls.length === 1 ? 'y' : 'ies') + ')', can: cl.length && !over.length, busy: S.busy, msgId: 'dk-msg', msg: S.msg, msgErr: S.msgErr, style: 'margin-top:10px' }) +
        `<div class="row" style="margin-top:6px"><button type="button" class="dk-shipbtn" id="cd-clear" style="cursor:pointer">Clear the list</button></div></div>`;
    }
    S.feedCalls = window.YICPICK.feedCalls('cd-crew'); // 🍽 PICKFEED (LIVE 20 Dec) – empty when the box isn't there or unticked
    m.innerHTML = h;

    // ---- wiring ----
    const on = (id, ev, fn) => { const e = m.querySelector('#' + id); if (e) e.addEventListener(ev, fn); };
    const add = (src, dst0, p) => {
      L.err = ''; L.pick = null;
      const dst = dropKey(dst0, p), no = why(src, dst, p);
      if (no) { if (no !== 'same') L.err = no; return k.render(); }
      const wk = src + '|' + p, want = L.want[wk]; delete L.want[wk];
      const fits = room(dst, p), left = Math.min(has(src, p) - out(src, p), fits, want || Infinity);
      if (fits <= 0) { const e = ek(dst); L.err = (e.ship ? ent(dst).name + '’s ' + (e.slot === TANKSLOT ? 'tank' : 'hold') : k.nm(ent(dst))) + ' is already full.'; return k.render(); }
      if (left <= 0) return k.render();
      const same = L.list.find((x) => x.src === src && x.dst === dst && x.p === p);
      if (same) same.q += left; else L.list.push({ src, dst, p, q: left });
      S.msg = ''; k.render();
    };
    on('cd-r', 'change', (e) => { S.rock = e.target.value; S.msg = ''; k.render(); });
    on('cd-close', 'click', () => { L.open = 0; k.render(); });
    m.querySelectorAll('[data-cdp]').forEach((e) => {
      e.addEventListener('dragstart', (ev) => { ev.stopPropagation(); ev.dataTransfer.setData('text/plain', e.dataset.cdsrc + '|' + e.dataset.cdp); ev.dataTransfer.effectAllowed = 'move'; const ic = e.querySelector('img'); if (ic && ic.complete && ic.naturalWidth) { try { ev.dataTransfer.setDragImage(ic, 10, 10); } catch (x) {} } });
      const as = e.querySelector('[data-cdamt]');
      if (as) as.addEventListener('click', (ev) => {
        ev.stopPropagation();
        if (as.isContentEditable) return;
        const src = e.dataset.cdsrc, p = +e.dataset.cdp, bulk = k.bulk(p), wk = src + '|' + p;
        if (pk && pk.src !== src) return add(pk.src, e.closest('[data-cdbox]').dataset.cdbox, pk.p);
        // Mark 15 Dec: type straight into the amount text in the card (was a separate big input box)
        e.draggable = false;
        const inp = as;
        inp.textContent = L.want[wk] ? (bulk ? (L.want[wk] >= 1e6 ? +(L.want[wk] / 1e6).toFixed(3) + ' kt' : +(L.want[wk] / 1e3).toFixed(3) + ' t') : String(L.want[wk])) : '';
        inp.dataset.ph = bulk ? 'e.g. 2kt' : 'units';
        inp.contentEditable = 'true'; inp.spellcheck = false;
        inp.style.cssText += ';outline:none;min-width:3em;text-align:right;color:#e8f4ff;border-bottom:1px solid #57ff65';
        inp.title = bulk ? 'How much to move – 2kt, 500t, 750kg (a plain number is tonnes). Enter to set, Esc to cancel' : 'How many to move. Enter to set, Esc to cancel';
        inp.focus();
        let done = false;
        const fin = (keep) => {
          if (done) return; done = true;
          const t = inp.textContent.trim(), n = keep ? parseAmt(t, bulk) : 0;
          if (keep && t && !n) L.err = 'Couldn’t read “' + t + '” – try 2kt, 500t or 750kg.';
          else L.err = '';
          if (n > 0) { L.want[wk] = n; L.pick = { src, p }; } else if (keep && !t) delete L.want[wk];
          k.render();
        };
        ['mousedown', 'dragstart'].forEach((t) => inp.addEventListener(t, (x) => x.stopPropagation()));
        inp.addEventListener('keydown', (x) => { x.stopPropagation(); if (x.key === 'Enter') { x.preventDefault(); fin(true); } else if (x.key === 'Escape') fin(false); });
        inp.addEventListener('blur', () => fin(true));
      });
      e.addEventListener('click', (ev) => {
        ev.stopPropagation();
        const src = e.dataset.cdsrc, p = +e.dataset.cdp;
        if (pk && pk.src !== src) return add(pk.src, e.closest('[data-cdbox]').dataset.cdbox, pk.p); // clicked a resource inside the target
        L.pick = pk && pk.src === src && pk.p === p ? null : { src, p }; L.err = ''; k.render();
      });
    });
    // scroll while dragging near the top or bottom of the hub screen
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
    m.querySelectorAll('[data-cdbox]').forEach((box) => {
      box.addEventListener('dragover', (ev) => { ev.preventDefault(); ev.stopPropagation(); box.style.background = '#57ff6514'; });
      box.addEventListener('dragleave', () => { box.style.background = ''; });
      box.addEventListener('drop', (ev) => {
        ev.preventDefault(); ev.stopPropagation(); stopScroll();
        const [src, p] = (ev.dataTransfer.getData('text/plain') || '').split('|');
        if (src && +p) add(src, box.dataset.cdbox, +p);
      });
      box.addEventListener('click', (ev) => {
        if (pk) { ev.stopPropagation(); return add(pk.src, box.dataset.cdbox, pk.p); }
        if (box.dataset.cdship) { L.open = L.open === +box.dataset.cdship ? 0 : +box.dataset.cdship; L.err = ''; k.render(); } // open / close a ship
      });
    });
    m.querySelectorAll('[data-cdq]').forEach((e) => e.addEventListener('change', () => {
      const x = L.list[+e.dataset.cdq]; if (!x) return;
      const n = k.bulk(x.p) ? Math.round(+e.value * 1000) : Math.floor(+e.value);
      x.q = Math.max(0, Math.min(n || 0, x.q + has(x.src, x.p) - out(x.src, x.p), room(x.dst, x.p, x))); S.msg = ''; k.render();
    }));
    m.querySelectorAll('[data-cdall]').forEach((b) => b.addEventListener('click', () => {
      const x = L.list[+b.dataset.cdall]; if (!x) return;
      x.q = Math.min(x.q + has(x.src, x.p) - out(x.src, x.p), room(x.dst, x.p, x)); S.msg = ''; k.render();
    }));
    m.querySelectorAll('[data-cddel]').forEach((b) => b.addEventListener('click', () => { L.list.splice(+b.dataset.cddel, 1); S.msg = ''; k.render(); }));
    on('cd-clear', 'click', () => { L.list = []; L.pick = null; S.msg = ''; k.render(); });
    on('cd-crew', 'change', (e) => { S.mover = +e.target.value; k.render(); });
    on('cd-go', 'click', () => k.approve());
  }

  window.YICCARGODRAG = { render };
})();
