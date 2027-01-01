/* ✅ Finish all – Logistics Hub (Mark, 29 Nov 2026) – LIVE 29 Nov 2026 (tested on ?beta=1 by Mark – a real approval worked)
   "In game a crew can have multiple actions that need finishing and the game gives a finish all prompt. Can we incorporate
   that into the deck somewhere so I can click on finish all actions on all crews?" – Mark asked for it in the Hub AND as a
   card in the extension's deck strip (which opens this page with ?dock=1&fin=1).

   The game's own Finish All Ready Items (influence-client ActionItems.js → 'FinishAllReady') is just every ready item's
   finish call for ONE crew, in one approval. This does the same for EVERY crew, from the game data the Hub already has:
     ProcessProductsFinish(processor, slot, crew)   → [5, building, slot, 1, crew]  processor running, finish time passed
     ExtractResourceFinish(extractor, slot, crew)   → [5, building, slot, 1, crew]  extractor running, finish time passed
     ConstructionFinish(building, crew)             → [5, building, 1, crew]        under construction, finish time passed
     ReceiveDelivery(delivery, crew)                → [9, delivery, 1, crew]        sent (status 4), arrival time passed
     SampleDepositFinish(deposit, crew)             → [7, deposit, 1, crew]         core sample being taken, time passed
     TransitBetweenFinish(crew)                     → [1, crew]                      ship / escape module arrived
     AssembleShipFinish(yard, slot, port, crew)     → [5, building, slot, 5, spaceport, 1, crew]  ship built in a shipyard
     ScanSurfaceFinish / ScanResourcesFinish(rock, crew) → [3, asteroid, 1, crew]   scan of a rock finished
   Crew used: the crew that controls the building (deliveries: the destination's, else the sender's; arrivals: the crew
   on board – the game needs that one; samples: the sample's crew). Mark: any crew can finish the others.
   One refused call fails the whole approval, so: game data must be under 30 minutes old, items finished from here are
   left out until the game catches up, and samples are read fresh just before the wallet opens.
   Nothing is sent until the player presses Approve AND approves in the wallet.
   5 Dec 2026 – LIVE (tested on ?beta=1): the 'approval still not showing after 5 minutes' warning now shows (a second notes: key used to overwrite it). */
(function () {
  'use strict';
  const K = () => window.YICDOCK, Y = () => window.YIC || {};
  const MAXCALLS = 80; // one wallet approval – bigger batches are split
  const F = { pick: {}, done: {}, busy: false, msg: '', msgErr: false, samp: null, sampAt: 0, err: '', open: {} };
  const now = () => Date.now() / 1000;
  // NEXTJOB (25 Dec 2026 – LIVE 25 Dec): a key names the JOB (its finish time), not just the building – with the page left open,
  // the same extractor's or refinery's next job was never offered, because its last one was already ticked off
  const jobKey = (x) => '_' + x.finishTime;
  const when = (t) => new Date(t * 1000).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  const ctrl = (b) => (b && b.Control && b.Control.controller && b.Control.controller.id) || 0;

  function loadSamples(force) {
    const d = K().D() || {};
    if (!force && F.samp && Date.now() - F.sampAt < 300000) return Promise.resolve();
    if (F.loading) return F.loading;
    F.loading = fetch('samples.php?core=1&wallet=' + encodeURIComponent(d.wallet || ''), { cache: 'no-store' })
      .then((r) => r.json()).then((j) => { if (j.error) throw new Error(j.error); F.samp = j.rows || []; F.sampAt = Date.now(); F.err = ''; })
      .catch((e) => { F.samp = F.samp || []; F.err = 'Couldn’t read your core samples: ' + ((e && e.message) || e); })
      .finally(() => { F.loading = null; });
    return F.loading;
  }

  // 🚢 SHIPSCAN (Mark, 27 Dec 2026 – LIVE 27 Dec; not seen with a real one yet): ships finished in a shipyard, and finished surface / resource scans. Checked against real
  // transactions and asked the game: any crew of the owner is accepted, wherever it is. A finished ship has to be put somewhere – it goes
  // to the player's own spaceport on that rock with the fewest ships (50 at most); with none, it's left for the game (F.noPort).
  function shipsScans(add, t) {
    const k = K(), d = k.D() || {}, crew = ((d.crewList || []).find((c) => (c.roster || []).length) || {}).id || 0, mine = (id) => (d.crewList || []).some((c) => c.id === id && (c.roster || []).length);
    const into = {}; F.noPort = [];
    k.allB().forEach((b) => (b.DryDocks || []).forEach((x) => {
      if (x.status !== 1 || !x.finishTime || x.finishTime > t) return;
      const sh = (d.ships || []).find((s) => s.id === (x.outputShip || {}).id), what = '🚢 ' + (sh ? sh.type + (sh.name && sh.name !== sh.type ? ' “' + sh.name + '”' : '') : 'New ship') + ' built', rock = k.rockOf(b);
      const n = (p) => ((p.Dock || {}).dockedShips || 0) + (into[p.id] || 0);
      const port = k.allB().filter((p) => p.Building.buildingType === 7 && k.rockOf(p) === rock && n(p) < 50).sort((p, q) => n(p) - n(q))[0];
      if (!port) { F.noPort.push(what + ' in ' + k.nm(b) + ' on ' + rock); return; }
      into[port.id] = (into[port.id] || 0) + 1;
      const c = mine(ctrl(b)) ? ctrl(b) : crew;
      add({ key: 'y' + b.id + '_' + x.slot + jobKey(x), crew: c, sys: 'AssembleShipFinish', data: [5, b.id, x.slot, 5, port.id, 1, c], what, where: rock + ' · ' + k.nm(b) + ' → ' + k.nm(port) });
    }));
    (d.owned || []).forEach((a) => {
      const C = a.Celestial || {}, surf = C.scanStatus === 1;
      if ((!surf && C.scanStatus !== 3) || !C.scanFinishTime || C.scanFinishTime > t) return;
      const own = ((a.Control || {}).controller || {}).id, c = mine(own) ? own : crew;
      add({ key: 'r' + a.id + jobKey({ finishTime: C.scanFinishTime }), crew: c, sys: surf ? 'ScanSurfaceFinish' : 'ScanResourcesFinish', data: [3, a.id, 1, c], what: surf ? '🔭 Surface scan' : '🔭 Resource scan', where: k.astName(a.id) });
    });
  }

  // every ready item: { key, crew, sys, data, what, where }
  function items() {
    const k = K(), d = k.D() || {}, Pn = Y().PROCN || {}, t = now(), out = [];
    const mine = new Set((d.crewList || []).filter((c) => (c.roster || []).length).map((c) => c.id));
    const add = (o) => { if (o.crew && mine.has(o.crew) && !F.done[o.key]) out.push(o); };
    const where = (b) => k.rockOf(b) + ' · ' + k.nm(b);
    // CONSTFIX (Mark 10 Dec – LIVE 10 Dec): k.allB() is built buildings only (status 3), so construction sites (status 2)
    // never got here – a Refinery on TRCS CMS lot 308 sat ready 10 h. Read D().allB for them. The controlling crew finishes it.
    // SITENAME (Mark 16 Dec – LIVE 16 Dec): a construction line said just "Building #42981" – now names the type,
    // e.g. "Refinery site #42,981", or "My Name (Refinery site)" when it has a name.
    const siteNm = (b) => {
      const bt = (Y().BT || {})[(b.Building || {}).buildingType] || 'Building', n = b.Name && b.Name.name;
      return n ? n + ' (' + bt + ' site)' : bt + ' site #' + Number(b.id).toLocaleString('en-GB');
    };
    (d.allB || []).forEach((b) => {
      const B = b.Building || {}, c = ctrl(b);
      if (B.status === 2 && B.finishTime && B.finishTime <= t) add({ key: 'c' + b.id, crew: c, sys: 'ConstructionFinish', data: [5, b.id, 1, c], what: '🏗 Construction', where: k.rockOf(b) + ' · ' + siteNm(b) });
    });
    k.allB().forEach((b) => {
      const c = ctrl(b);
      (b.Processors || []).forEach((x) => {
        if (x.status !== 1 || !x.finishTime || x.finishTime > t) return;
        const pr = Pn[x.runningProcess];
        add({ key: 'p' + b.id + '_' + x.slot + jobKey(x), crew: c, sys: 'ProcessProductsFinish', data: [5, b.id, x.slot, 1, c], what: '⚙ ' + (pr ? pr[0] : 'Process'), where: where(b) });
      });
      (b.Extractors || []).forEach((x) => {
        if (x.status !== 1 || !x.finishTime || x.finishTime > t) return;
        add({ key: 'e' + b.id + '_' + x.slot + jobKey(x), crew: c, sys: 'ExtractResourceFinish', data: [5, b.id, x.slot, 1, c], what: '⛏ ' + (x.outputProduct ? k.pname(x.outputProduct) : 'Extraction') + (x.yield ? ' ' + k.amt(x.outputProduct, x.yield) : ''), where: where(b) });
      });
    });
    shipsScans(add, t);
    // deliveries: [id, status, finishTime, [label, id, ast, mine], [label, id, ast, mine], contents]
    const byB = (id) => k.allB().find((b) => b.id === id);
    const shipCrew = (id) => ((d.ships || []).find((s) => s.id === id) || {}).crewId || 0;
    const endCrew = (e) => (e[0] === 5 ? ctrl(byB(e[1])) : e[0] === 6 ? shipCrew(e[1]) : 0);
    const endNm = (e) => (e[0] === 5 && byB(e[1]) ? k.nm(byB(e[1])) : e[0] === 6 ? (((d.ships || []).find((s) => s.id === e[1]) || {}).name || 'a ship') : 'elsewhere');
    // SHIPDEL (Mark, 27 Dec 2026 – LIVE, tested on ?beta=1): deliveries to a ship (propellant for its tank, cargo for its hold) were never listed here.
    // Ship to ship too, also when the receiving ship has no crew (27 Dec). The ship's own crew finishes it when it's on that rock, else the best of your crews there (as the game does for the crew that sent it)
    const shipEnd = (r) => { const own = endCrew(r[4]), rock = r[4][2] || r[3][2], l = rock ? k.crews(k.astName(rock)) : []; return (l.find((x) => x.id === own) || l[0] || { id: own }).id; };
    (k.S.incList || []).concat(k.S.shipInc || []).forEach((r) => {
      if (r[1] !== 4 || !r[2] || r[2] > t) return;
      const c = r[4][0] === 6 ? shipEnd(r) : (r[4][3] && endCrew(r[4])) || (r[3][3] && endCrew(r[3])) || 0;
      const goods = (r[5] || []).map((x) => k.pname(x[0]) + ' ' + k.amt(x[0], x[1])).join(', ');
      add({ key: 'd' + r[0], crew: c, sys: 'ReceiveDelivery', data: [9, r[0], 1, c], what: '🚚 Delivery' + (goods ? ' – ' + goods : ''), where: endNm(r[3]) + ' → ' + endNm(r[4]) });
    });
    // core samples: [deposit, resource, …, lot, rock, …, status, finishTime, crew]
    (F.samp || []).forEach((r) => {
      if (r[6] !== 1 || !r[7] || r[7] > t) return;
      add({ key: 's' + r[0], crew: r[8], sys: 'SampleDepositFinish', data: [7, r[0], 1, r[8]], what: '🧪 Core sample – ' + k.pname(r[1]), where: r[4] + ' · lot ' + Math.floor(r[3] / 4294967296) });
    });
    // ships and escape modules that have arrived
    (d.ships || []).forEach((s) => {
      if (s.sst !== 'f' || !s.arrT || s.arrT > t) return;
      // the crew ON BOARD finishes the arrival (Mark, 29 Nov: any crew can finish other things, maybe not arrivals)
      const aboard = (d.crewsRaw || []).filter((c) => { const l = (c.Location && c.Location.location) || {}; return l.label === 6 && l.id === s.id; }).map((c) => c.id);
      (aboard.length ? aboard : [s.crewId]).forEach((cid) => add({ key: 't' + cid, crew: cid, sys: 'TransitBetweenFinish', data: [1, cid], what: '🚀 Arrival – ' + (s.name || 'ship'), where: 'arrived at ' + ((d.owned || []).find((a) => a.id === s.dId) ? ((d.owned.find((a) => a.id === s.dId).Name || {}).name || 'Asteroid #' + s.dId) : 'Asteroid #' + s.dId) }));
    });
    (d.crewsRaw || []).forEach((c) => {
      const loc = (c.Location && c.Location.location) || {}, sh = c.Ship || {};
      if (loc.label !== 10 || !sh.transitArrival) return;
      if (1609459200 + sh.transitArrival / 24 > t) return;
      if (out.some((o) => o.key === 't' + c.id)) return;
      add({ key: 't' + c.id, crew: c.id, sys: 'TransitBetweenFinish', data: [1, c.id], what: '🚀 Arrival – escape module', where: 'in flight, arrived' });
    });
    return out;
  }

  function count() { if (!F.samp) return null; return items().length; }

  // 📡 shared 'Sent – watching the game' (vendor/sentwatch.js) – LIVE 2 Dec 2026 (tested on ?beta=1): no list, the Approve button waits for the game
  const SWB = () => window.YICSENT || null;
  function render(host) {
    const k = K(), esc = k.esc, d = k.D() || {};
    if (!F.samp) { host.innerHTML = '<div class="card"><div class="src">Looking for everything ready to finish…</div></div>'; loadSamples().then(() => k.render()); return; }
    const all = items();
    const crewNm = (id) => ((d.crewList || []).find((c) => c.id === id) || {}).name || 'Crew #' + id;
    const by = {}; all.forEach((o) => { (by[o.crew] = by[o.crew] || []).push(o); if (F.pick[o.key] == null) F.pick[o.key] = true; });
    // Arrivals at the top (Mark, 30 Nov): crews with an arrival first, and arrivals first inside each crew
    const isArr = (o) => o.sys === 'TransitBetweenFinish';
    Object.keys(by).forEach((id) => { by[id].sort((a, b) => isArr(b) - isArr(a)); });
    const hasArr = (id) => by[id].some(isArr);
    const ids = Object.keys(by).map(Number).sort((a, b) => (hasArr(b) - hasArr(a)) || crewNm(a).localeCompare(crewNm(b)));
    const picked = all.filter((o) => F.pick[o.key]);
    let h = `<div class="card"><h2><span class="n">✅</span>Finish all ready items – every crew</h2>` +
      '<div class="src">The same as the game’s <b>Finish All Ready Items</b>, but for all your crews at once, in one approval: processes, extractions, construction, deliveries, core samples, arrivals, new ships and asteroid scans.</div>' +
      (F.noPort || []).map((x) => `<div class="src" style="color:var(--amber);margin-top:8px">⚠ ${esc(x)} – finish it in the game: you have no spaceport with room there, so you’ll need to pick where it goes.</div>`).join('') +
      (F.err ? `<div class="src" style="color:var(--red);margin-top:8px">${esc(F.err)}</div>` : '') + '</div>';
    if (!all.length) h += '<div class="card"><div class="src"><span class="ok">✓ Nothing ready to finish.</span> Press ↻ Check the game again if you think there should be.</div></div>';
    else {
      h += `<div class="card"><div class="row" style="gap:8px;flex-wrap:wrap"><button type="button" class="dk-shipbtn" id="fa-all" style="cursor:pointer">Select all</button><button type="button" class="dk-shipbtn" id="fa-none" style="cursor:pointer">Select none</button><span class="src">${all.length} ready · ${ids.length} crew${ids.length === 1 ? '' : 's'}</span></div></div>`;
      ids.forEach((id) => {
        const L = by[id], n = L.filter((o) => F.pick[o.key]).length, op = !!F.open[id];
        h += `<div class="card"><label style="display:flex;gap:8px;align-items:center;margin:0"><input type="checkbox" data-facrew="${id}"${n === L.length ? ' checked' : ''}> <b>${esc(crewNm(id))}</b> <span class="src">${n} of ${L.length} ticked</span>` +
          `<button type="button" class="dk-shipbtn" data-faopen="${id}" style="cursor:pointer;margin-left:auto;padding:2px 8px">${op ? 'Hide ▴' : 'Show ▾'}</button></label>` +
          (op ? L.map((o) => `<label style="display:block;margin:4px 0 4px 24px"><input type="checkbox" data-fa="${esc(o.key)}"${F.pick[o.key] ? ' checked' : ''}> ${esc(o.what)} <span class="src">· ${esc(o.where)}</span></label>`).join('') : '') + '</div>';
      });
    }
    if (all.length) {
      const old = Date.now() - (k.S.dataAt || 0) > 10 * 60000, waitChk = !!(F.sentAt && (k.S.dataAt || 0) < F.sentAt);
      const n = Math.min(picked.length, MAXCALLS);
      // ⏳ (Mark, 2 Dec 19:23 – LIVE 2 Dec 2026) no 'Sent' list: the button waits until the game shows the last approval, then it's free again
      const SWH = SWB() ? SWB().state('finish') : { s: '' };
      const can = k.isOwner() && !F.busy && n && (SWB() ? SWH.s !== 'wait' : !waitChk);
      h += '<div class="card">' + window.YICAPPROVE.html({ id: 'fa-go', label: '✅ APPROVE – FINISH ' + n + ' ITEM' + (n === 1 ? '' : 'S'), can, busy: F.busy, hold: SWH.s === 'wait' ? '⏳ WAITING FOR THE GAME TO SHOW YOUR LAST APPROVAL (' + SWH.got + ' OF ' + SWH.n + ')…' : '', wait: !SWB() && waitChk, waitTxt: 'Just sent – checking the game again by itself in about a minute and a half.', pre: 'This sends actions to the game. ', notes: (SWH.s === 'late' ? '<div class="hint" style="color:var(--amber)">⚠ Your last approval still isn’t all showing in the game after 5 minutes – the game may be slow, or it may have failed' + (SWH.hsh ? ' (<a href="https://voyager.online/tx/' + esc(SWH.hsh) + '" target="_blank" rel="noopener noreferrer" style="color:var(--cyan)">see the transaction</a>)' : '') + '. You can approve again.</div>' : '') + (picked.length > MAXCALLS ? `<div class="hint" style="color:var(--amber)">${picked.length} ticked – the first ${MAXCALLS} go in this approval, the rest in the next one.</div>` : '') + (old ? '<div class="hint" style="color:var(--amber)">The game data is over 10 minutes old – press ↻ Check the game again first.</div>' : ''), msgId: 'fa-msg', msg: F.msg, msgErr: F.msgErr }) + '</div>';
    }
    // ✓ Just finished (Mark, 29 Nov: "maybe we could list completed processes on the Finish All page?") – grouped by crew
    if (F.last && F.last.list.length) {
      const g = {}; F.last.list.forEach((o) => { (g[o.crew] = g[o.crew] || []).push(o); });
      h += `<div class="card"><h2><span class="n">✓</span>Just finished (${F.last.list.length}) <span class="src" style="font-weight:400">· ${when(F.last.at)}</span></h2>` +
        Object.keys(g).map(Number).sort((a, b) => crewNm(a).localeCompare(crewNm(b))).map((id) => `<div style="margin:6px 0 2px"><b>${esc(crewNm(id))}</b></div>` +
          g[id].map((o) => `<div style="margin:2px 0 2px 16px"><span class="ok">✓</span> ${esc(o.what)} <span class="src">· ${esc(o.where)}</span></div>`).join('')).join('') +
        '<div class="hint">Sent in one approval. The game’s data can take a minute or two to catch up.</div></div>';
    }
    host.innerHTML = h; if (SWB()) SWB().wire(host, 'finish');
    const re = () => k.render(), q = (s) => host.querySelector(s);
    host.querySelectorAll('[data-fa]').forEach((x) => x.addEventListener('change', () => { F.pick[x.dataset.fa] = x.checked; re(); }));
    host.querySelectorAll('[data-facrew]').forEach((x) => x.addEventListener('change', () => { (by[x.dataset.facrew] || []).forEach((o) => { F.pick[o.key] = x.checked; }); re(); }));
    host.querySelectorAll('[data-faopen]').forEach((x) => x.addEventListener('click', (e) => { e.preventDefault(); F.open[x.dataset.faopen] = !F.open[x.dataset.faopen]; re(); }));
    if (q('#fa-all')) q('#fa-all').addEventListener('click', () => { all.forEach((o) => { F.pick[o.key] = true; }); re(); });
    if (q('#fa-none')) q('#fa-none').addEventListener('click', () => { all.forEach((o) => { F.pick[o.key] = false; }); re(); });
    const go = q('#fa-go'); if (go) go.addEventListener('click', () => { if (!F.busy) send(); });
  }

  function say(t, err) { F.msg = t; F.msgErr = !!err; K().render(); }
  // the wallet has sent it: tick them off, keep checking the game, say so
  function after(hsh, list) {
    const k = K();
    list.forEach((o) => { F.done[o.key] = 1; });
    F.last = { at: now(), hsh, list: list.slice() }; // (Mark, 29 Nov) show what was just finished
    F.sentAt = Date.now(); F.busy = false; F.samp = null;
    // check the game again by itself once its data has caught up (same as 🧪 Core samples)
    clearTimeout(F.autoT);
    if (SWB()) { // 📡 keep checking the game until each item shows as finished (LIVE 2 Dec 2026) – instead of the one check at 90 s
      const SW = SWB(), sent = list.slice();
      SW.watch('finish', sent.map((o) => ({ key: o.key, label: o.what + ' – ' + o.where })), async () => {
        await SW.freshGame(); await loadSamples(true);
        const keep = F.done; F.done = {}; let still;
        try { still = new Set(items().map((o) => o.key)); } finally { F.done = keep; }
        return new Set(sent.filter((o) => !still.has(o.key)).map((o) => o.key));
      }, hsh, [10, 20, 30, 45, 60, 90, 120, 180, 240, 300]); // first look at 10 s – Mark sees them in the game by then
    } else F.autoT = setTimeout(() => {
      loadSamples(true);
      const hb = document.getElementById('dk-hrc') || document.getElementById('dk-recheck');
      if (hb) hb.click(); else { k.S.dataAt = Date.now(); k.render(); }
    }, 90000);
    say('✓ Sent to the game – ' + list.length + ' item' + (list.length === 1 ? '' : 's') + ' finished. ' + (hsh ? `Transaction <a href="https://voyager.online/tx/${k.esc(hsh)}" target="_blank" rel="noopener noreferrer" style="color:var(--cyan)">${k.esc(String(hsh).slice(0, 10))}…</a>` : ''));
  }
  // 📤 through the shared vendor/send.js (Mark, 25 Dec 2026 – LIVE 25 Dec, tested on ?beta=1)
  function send() {
    const k = K(), SD = window.YICSEND, id = (o) => (o.sys === 'SampleDepositFinish' ? 'samplefin:' + o.data[1] : 'fin:' + o.key); // samples: same key as 🧪 Core samples
    let list = items().filter((o) => F.pick[o.key]).slice(0, MAXCALLS);
    if (!list.length) return;
    SD.send({
      kind: 'finish', say, start: () => { F.busy = true; F.msg = ''; k.render(); }, fail: () => { F.busy = false; },
      build: async () => {
        // anything finished a moment ago (here, in 🧪 Core samples, or before a reload) would fail the whole approval – leave it out
        list = list.filter((o) => !SD.wasSent(id(o), 'finish'));
        if (!list.length) SD.halt('You’ve already finished these in the last few minutes – nothing was sent. Press ↻ Check the game again in a minute or two.');
        // samples finished in the game itself would fail it too (E6001) – read them fresh
        const rows = list.some((o) => o.sys === 'SampleDepositFinish') ? await SD.samplesNow() : null;
        if (rows) {
          const st = {}; rows.forEach((r) => { st[r[0]] = r[6]; });
          F.samp = rows; F.sampAt = Date.now();
          list = list.filter((o) => { const gone = o.sys === 'SampleDepositFinish' && st[o.data[1]] !== 1; if (gone) F.done[o.key] = 1; return !gone; });
          if (!list.length) SD.halt('Those samples were already finished in the game – nothing was sent.');
        }
        return list.map((o) => SD.act(o.sys, o.data));
      },
      // ONCE (vendor/send.js): finished somewhere else since this list was drawn
      left: (gone) => { list = list.filter((o) => { const g = gone.some((x) => x.sys === o.sys && x.id === o.data[1] && (!x.slot || x.slot === o.data[2])); if (g) F.done[o.key] = 1; return !g; }); },
      same: () => list.map((o) => [id(o), o.what + ' was finished'])
    }).then((r) => { if (r.ok) after(r.hash, list); });
  }
  // SAMPCOUNT (Mark 20 Dec – LIVE 20 Dec): the Captain's log 🗓 Today "Ready to collect" card lists core samples too.
  // samples() = the core sample rows ready to finish (null until loaded); load() reads them (kept 5 minutes).
  const samples = () => (F.samp ? F.samp.filter((r) => r[6] === 1 && r[7] && r[7] <= now() && !F.done['s' + r[0]]) : null);
  window.YICFINALL = { render, count, samples, load: () => loadSamples() };
})();
