/* 🔁 Use every refinery – Logistics Hub › Production – LIVE 27 Dec 2026 (Mark, tested on ?beta=1)
   "There will be times when a player just wants to use all their refineries for making a specific resource … set up some default
   processes they commonly use, then just select them and hit use all refineries." His case: TRCS CMS always on Hydrogen –
   Water → Deionized Water, then Deionized Water → Hydrogen + Oxygen.
   A set = a rock and its processes in order (kept in this browser, vendor/savedsets.js). The page shares what's in storage over every
   FREE building that can run them, as much as the stock, the store's room and the game's 30-day limit allow, in one approval:
   - the LAST process first (it uses up what's already made), then the one before it with the buildings left over;
   - a building takes its inputs from ONE store, so each start draws on the store that holds them (no moves);
   - what unfinished production plans still need stays where it is (YICPROD.planStock) unless the player unticks it;
   - each job goes to the crew that finishes it soonest (skills, food and queue counted); a crew takes a job only while its queue is under 24 hours.
   Sends through the Hub's own approve (dock.js S.startList). Works for any building type, not only refineries. */
(function () {
  'use strict';
  if (!/[?&]dock=1\b/.test(location.search)) return;
  const K = () => window.YICDOCK, JKEY = 'sk_busy_jobs';
  const KB = { rock: '', procs: null, off: {}, crew: {}, all: false, find: '', setNm: '', setMsg: '', setTyped: '' };
  let host = null, _ss = null;
  const SS = () => (_ss = _ss || window.YICSETS.make({ key: 'yicBusySets', id: 'kb', st: KB, save: '💾 Save these processes', eg: 'Hydrogen on TRCS CMS', hint: 'Saves the rock, the processes, their order and where the goods go.' }));

  // what this page started (this browser only, 45 days), so a production plan on the same rock doesn't count the job as its own
  const jobs = () => { try { return (JSON.parse(localStorage.getItem(JKEY) || '[]') || []).filter((x) => Date.now() - x.at < 45 * 864e5); } catch (e) { return []; } };
  const isMine = (b, pid, runs) => jobs().some((x) => x.b === b && x.pid === pid && Math.abs(x.runs - runs) <= Math.max(1, runs * 0.001));
  const justSent = (b) => jobs().some((x) => x.b === b && Date.now() - x.at < 10 * 60000); // the game can take a few minutes to show it as busy
  const recipe = (name) => K().recipes().find((r) => r.name === name);
  const types = () => new Set(K().onRock().map((b) => b.Building.buildingType));
  const secs = (r, runs) => K().procSecs(r.name, runs);
  const span = (s) => (s < 3600 ? Math.max(1, Math.round(s / 60)) + ' min' : s < 172800 ? Math.round(s / 360) / 10 + ' h' : Math.round(s / 8640) / 10 + ' days');
  const vol = (p) => (K().mv()[p] || [1000, 1000])[1];
  const perRun = (r) => Object.keys(r.out).reduce((t, p) => [t[0] + r.out[p] * K().grams(+p), t[1] + r.out[p] * vol(p)], [0, 0]);
  const okFor = (b, r) => b.Building.buildingType !== K().TANK || Object.keys(r.out).every((p) => K().TANKOK.has(+p));
  const roomOf = (b) => { const k = K(), i = k.inv(b) || {}, c = k.CAP[b.Building.buildingType] || k.CAP[1]; return [c[0] - (i.mass || 0) - (i.reservedMass || 0), c[1] - (i.volume || 0) - (i.reservedVolume || 0)]; };
  const fits = (room, one) => Math.max(0, Math.floor(Math.min(one[0] ? room[0] / one[0] : Infinity, one[1] ? room[1] / one[1] : Infinity)));

  // processes running on this rock now – offered first
  function running() {
    const k = K(), PN = (window.YIC && window.YIC.PROCN) || {}, m = new Map();
    k.onRock().forEach((b) => (b.Processors || []).forEach((q) => {
      const nm = q.status === 1 && (PN[q.runningProcess] || [])[0], r = nm && recipe(nm); if (!r || !k.PID[nm]) return;
      const p = r.out[q.outputProduct] ? q.outputProduct : +Object.keys(r.out)[0]; m.set(nm + '|' + p, { name: nm, p });
    }));
    return [...m.values()];
  }

  function work() {
    const k = K(), on = k.onRock(), stores = on.filter(k.isStore), ast = on[0] && on[0].Location ? k.astId(k.S.rock) : 0;
    const need = !KB.all && window.YICPROD.planStock ? window.YICPROD.planStock(KB.rock) : {}, keep = {};
    const now = Date.now() / 1000, cl = k.crews(KB.rock), q = {}, rate = (c, bt) => k.crewRate(c, bt);
    const pool = {}, room = {};
    stores.forEach((s) => { const q = pool[s.id] = {}; room[s.id] = roomOf(s); ((k.inv(s) || { contents: [] }).contents).forEach((c) => { q[c.product] = (q[c.product] || 0) + c.amount; }); });
    // ---- how many runs each process could do, last one first, and out of which stores
    const L = KB.procs.map((x, i) => ({ x, i, r: recipe(x.name) })).filter((o) => o.r).reverse();
    L.forEach((o) => {
      const { r } = o, inp = Object.keys(r.inp); o.bt = k.FBT[r.type]; o.time = (n) => secs(r, n); o.one = perRun(r);
      const cap = { r, runs: 1e15 }, best = Math.max(0, ...cl.filter((c) => k.crewReady(c) - now <= 86400).map((c) => rate(c, o.bt))); o.max = k.capRuns(cap, best) ? cap.runs : 0;
      o.src = stores.map((s) => {
        const q = pool[s.id], free = (p) => Math.max(0, (q[p] || 0) - ((need[s.id] || {})[p] || 0));
        inp.forEach((p) => { const h = Math.min(q[p] || 0, (need[s.id] || {})[p] || 0); if (h > 0) (keep[s.id] = keep[s.id] || {})[p] = h; });
        const runs = Math.floor(Math.min(...inp.map((p) => free(p) / r.inp[p]))); if (!(runs > 0)) return null;
        inp.forEach((p) => { q[p] -= runs * r.inp[p]; });
        return { s, runs, n: 0 };
      }).filter(Boolean).sort((a, b) => b.runs - a.runs);
      o.runs = o.src.reduce((t, z) => t + z.runs, 0); o.n = 0;
      // where it goes: the player's pick, else the store that holds most of it already and has room
      o.stores = stores.filter((s) => okFor(s, r));
      const has = (s) => ((k.inv(s) || { contents: [] }).contents).reduce((t, c) => t + (c.product === o.x.p ? c.amount : 0), 0), can = (s) => fits(room[s.id], o.one);
      const some = o.stores.filter((s) => can(s) > 0), all = some.filter((s) => can(s) >= Math.min(o.runs, o.max));
      o.to = o.stores.find((s) => s.id === o.x.to) || (all.length ? all : some).slice().sort((a, b) => has(b) - has(a) || can(b) - can(a))[0] || null;
      o.fit = o.to ? can(o.to) : 0; o.full = o.fit < o.runs; o.runs2 = Math.min(o.runs, o.fit); { let l = o.runs2; o.src = o.src.filter((z) => { z.runs = Math.min(z.runs, l); l -= z.runs; return z.runs > 0; }); } // no more than there's room for
      if (o.to) { room[o.to.id][0] -= o.runs2 * o.one[0]; room[o.to.id][1] -= o.runs2 * o.one[1]; }
    });
    // ---- share the free buildings out: one each (last process first), then wherever the wait is longest
    const free = on.filter((b) => L.some((o) => o.bt === b.Building.buildingType) && k.freeSlot(b)), use = free.filter((b) => !KB.off[b.id] && !justSent(b.id));
    [...new Set(L.map((o) => o.bt))].forEach((bt) => {
      let left = use.filter((b) => b.Building.buildingType === bt).length; const g = L.filter((o) => o.bt === bt && o.runs2 > 0 && o.max > 0);
      g.forEach((o) => { if (left > 0) { o.n = 1; left--; } });
      while (left > 0) { const o = g.filter((z) => z.runs2 / (z.n + 1) >= 1).sort((a, b) => b.time(b.runs2 / b.n) - a.time(a.runs2 / a.n))[0]; if (!o) break; o.n++; left--; }
    });
    // ---- the starts
    const rows = [], taken = new Set();
    L.forEach((o) => {
      for (let i = 0; i < o.n; i++) o.src.slice().sort((a, b) => b.runs / (b.n + 1) - a.runs / (a.n + 1))[0].n++;
      let can = o.runs2;
      o.src.filter((z) => z.n).forEach((z) => {
        for (let i = 0; i < z.n; i++) {
          const runs = Math.min(Math.floor(z.runs / z.n) + (i < z.runs % z.n ? 1 : 0), o.max, can); if (runs < 1) continue; can -= runs;
          const b = use.filter((y) => y.Building.buildingType === o.bt && !taken.has(y.id)).sort((y, w) => (k.kmBetween(k.lotOf(y), k.lotOf(z.s), ast) ?? 1e9) - (k.kmBetween(k.lotOf(w), k.lotOf(z.s), ast) ?? 1e9))[0]; if (!b) return;
          taken.add(b.id); rows.push({ o, b, slot: k.freeSlot(b), r: o.r, p: o.x.p, runs, from: z.s, to: o.to });
        }
      });
    });
    // ---- a crew for each: whoever gets it done soonest, counting the jobs already in their queue. A crew takes a job while its queue is
    // under 24 h, works at its own speed (crewRate) and can only be given as many runs as the game allows at that speed
    cl.forEach((c) => { q[c.id] = Math.max(now, k.crewReady(c)); });
    rows.slice().sort((a, b) => !KB.crew[a.b.id] - !KB.crew[b.b.id] || b.runs - a.runs).forEach((w) => {
      const okc = cl.filter((c) => q[c.id] - now <= 86400), trip = (c) => k.tripSecs(k.kmBetween(c.lot, k.lotOf(w.b), ast), c) || 0, end = (c) => q[c.id] + trip(c) + w.o.time(w.runs) / rate(c, w.o.bt);
      const c = okc.find((z) => z.id === KB.crew[w.b.id]) || okc.sort((a, b) => end(a) - end(b))[0]; if (!c) return;
      const r = rate(c, w.o.bt), one = { r: w.r, runs: w.runs }; if (!k.capRuns(one, r)) return;
      w.runs = one.runs; w.capped = !!one.capTxt || w.runs === w.o.max; w.c = c; w.t = w.o.time(w.runs) / r; w.fin = q[c.id] + trip(c) + w.t; q[c.id] += Math.ceil(w.t / 8) + 2 * trip(c); // there and back
      w.till = q[c.id];
    });
    L.forEach((o) => { o.done = rows.filter((w) => w.o === o).reduce((t, w) => t + w.runs, 0); });
    return { L: L.slice().reverse(), rows, free, use, keep, cl };
  }

  // nothing to start: say why, and when that changes (Mark, 27 Dec: "highlight no buildings available … so players know why")
  function noStart(W, many) {
    const k = K(), esc = k.esc, bts = new Set(W.L.map((o) => o.bt)), all = k.onRock().filter((b) => bts.has(b.Building.buildingType)), now = Date.now() / 1000;
    let t, btn = 'NOTHING TO START RIGHT NOW', fin = false;
    if (!W.free.length) {
      const jobs = [].concat(...all.map((b) => (b.Processors || []).filter((q) => q.status === 1).map((q) => ({ b, at: q.finishTime })))).sort((a, b) => a.at - b.at), done = jobs.filter((j) => j.at <= now).length, next = jobs.find((j) => j.at > now);
      const when = (at) => new Date(at * 1000).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
      t = `<b>${all.length === 1 ? 'Your only ' + many(1).slice(2) : 'All ' + many(all.length)} on ${esc(KB.rock)} ${all.length === 1 ? 'is' : 'are'} busy.</b> ` + (done ? `${done === 1 ? '1 has' : done + ' have'} finished – collect ${done === 1 ? 'it' : 'them'} to use ${done === 1 ? 'it' : 'them'} again.` : next ? `The next one free is ${esc(k.nm(next.b))}, ${when(next.at)}.` : '');
      btn = 'NO ' + many(2).slice(2).toUpperCase() + ' FREE RIGHT NOW'; fin = done > 0;
    } else if (!W.use.length) t = '<b>Nothing is ticked, or they’ve only just been started.</b>';
    else if (!W.L.some((o) => o.runs > 0)) t = '<b>There isn’t enough in storage to run ' + (W.L.length === 1 ? 'this process' : 'any of these processes') + '.</b> Everything a process uses has to be in one store.';
    else if (!W.L.some((o) => o.runs2 > 0)) t = '<b>There’s no room for what it makes.</b> Pick another store above.';
    else t = `<b>No crew on ${esc(KB.rock)} can take a job right now.</b>`;
    return { btn, html: `<div style="margin:10px 0;padding:10px 12px;border:1px solid var(--amber);border-radius:8px;background:rgba(255,176,59,.1);color:var(--amber)">⚠ ${t}${fin ? ' ' + window.YICPICK.finBtn : ''}</div>` };
  }

  function render(el) {
    const k = K(), S = k.S, esc = k.esc; host = el;
    const rocks = k.rocks(); if (KB.rock && rocks.includes(KB.rock) && S.rock !== KB.rock) S.rock = KB.rock; KB.rock = S.rock;
    if (!KB.procs) { const l = SS().list(), s = l.find((x) => x.rock === KB.rock); KB.procs = s ? s.procs.map((x) => Object.assign({}, x)) : []; if (s) KB.setNm = s.name; }
    const T = types(), okR = (r) => T.has(k.FBT[r.type]) && k.PID[r.name] && !/Unbundling/.test(r.name);
    let h = `<div class="card"><h2><span class="n">1</span>Rock and saved sets</h2>${window.YICPICK.rock({ id: 'kb-rock', list: rocks, sel: KB.rock })}${SS().html()}</div>`;
    // 2 processes, in the order they're done
    const W = KB.procs.length ? work() : null, f = KB.find.trim().toLowerCase();
    const has = (x) => KB.procs.some((y) => y.name === x.name), chip = (x) => `<button type="button" class="dk-shipbtn" data-kbadd="${esc(x.name)}|${x.p}" style="cursor:pointer">+ ${esc(k.pname(x.p))} <span class="src" style="font-size:.85em">← ${esc(x.name)}</span></button>`;
    const inTxt = (r, n) => Object.keys(r.inp).map((p) => esc(k.pname(+p)) + ' ' + k.amt(+p, r.inp[p] * n)).join(' + ');
    h += `<div class="card"><h2><span class="n">2</span>Processes, in order</h2>`;
    if (W) h += `<table><thead><tr><th></th><th>Process</th><th>In storage for it</th><th>Goes into</th><th></th></tr></thead><tbody>${W.L.map((o) => `<tr><td>${o.i + 1}</td><td><b>${esc(k.pname(o.x.p))}</b><br><span class="src">${esc(o.r.name)}</span></td><td class="src">${o.runs > 0 ? inTxt(o.r, o.runs) : '<span style="color:var(--amber)">not enough ' + Object.keys(o.r.inp).map((p) => esc(k.pname(+p))).join(' / ') + ' to spare in any one store</span>'}</td><td>${window.YICPICK.store({ attr: 'data-kbto="' + o.i + '"', list: o.stores, sel: o.to && o.to.id, none: o.to ? '' : 'No store with room' })}</td><td style="white-space:nowrap"><button type="button" class="dk-shipbtn" data-kbup="${o.i}" style="cursor:pointer;padding:1px 8px"${o.i ? '' : ' disabled'} title="Earlier">▲</button> <button type="button" class="dk-shipbtn" data-kbdel="${o.i}" style="cursor:pointer;padding:1px 8px" title="Take it off the list">✕</button></td></tr>`).join('')}</tbody></table><div class="hint">First step at the top. The last one is started first, so it uses what’s already made.</div>`;
    const R = f ? [].concat(...k.recipes().filter(okR).map((r) => Object.keys(r.out).filter((p) => r.name.toLowerCase().includes(f) || k.pname(+p).toLowerCase().includes(f)).map((p) => ({ name: r.name, p: +p })))) : running();
    const add = R.filter((x) => !has(x)).slice(0, 24);
    h += `<div class="row" style="margin-top:10px"><input type="search" id="kb-find" placeholder="🔍 Add a process – what it makes, or its name" value="${esc(KB.find)}" style="flex:1 1 320px"></div><div class="src" style="margin:8px 0 4px">${f ? (add.length ? 'Click to add:' : 'Nothing on this rock matches.') : add.length ? 'Running on this rock now – click to add:' : ''}</div><div class="dkp-chips">${add.map(chip).join('')}</div></div>`;
    S.calls = []; S.startList = []; S.feed = false; S.feedCalls = []; S.srcRock = KB.rock;
    if (W) {
      const kinds = [...new Set(W.L.map((o) => k.BTN[o.bt].toLowerCase()))], kind = kinds.length === 1 ? kinds[0] : 'building', many = (n) => n + ' ' + (n === 1 ? kind : kind.replace(/y$/, 'ie') + 's');
      const crewed = W.rows.filter((w) => w.c), noCrew = W.rows.length - crewed.length, go = crewed.slice(0, 25), kept = Object.keys(W.keep);
      const fedAt = {}; W.free.forEach((b) => { const w = go.find((z) => z.b === b); if (w && !fedAt[w.c.id]) fedAt[w.c.id] = b.id; }); // one feed box per crew
      h += `<div class="card"><h2><span class="n">3</span>Use every free ${esc(kind)}</h2>${W.free.length ? `<div class="src">${many(W.free.length)} free on ${esc(KB.rock)}.</div>` : ""}`;
      const why = go.length ? null : noStart(W, many); if (why) h += why.html;
      if (kept.length || KB.all) h += `<label style="display:flex;gap:8px;align-items:center;margin:8px 0;cursor:pointer"><input type="checkbox" id="kb-keep"${KB.all ? '' : ' checked'}><span>🤝 Leave what my production plans still need${kept.length ? ': ' + kept.map((id) => Object.keys(W.keep[id]).map((p) => esc(k.pname(+p)) + ' ' + k.amt(+p, W.keep[id][p])).join(', ') + ' in <b>' + esc(k.nm(k.onRock().find((b) => b.id === +id))) + '</b>').join('; ') : ''}</span></label>`;
      if (W.free.length) h += `<table><thead><tr><th></th><th>Building</th><th>Uses</th><th>Makes</th><th>Crew</th></tr></thead><tbody>${W.free.map((b) => { const w = W.rows.find((z) => z.b === b), tick = `<input type="checkbox" data-kbb="${b.id}"${KB.off[b.id] ? '' : ' checked'} title="Untick to leave this one out">`;
        if (!w) return `<tr><td>${justSent(b.id) ? '⏳' : tick}</td><td>${esc(k.nm(b))}</td><td colspan="3" class="src">${justSent(b.id) ? 'just started – waiting for the game to show it' : KB.off[b.id] ? 'left out' : 'nothing left for it to do'}</td></tr>`;
        return `<tr><td>${tick}</td><td>${esc(k.nm(b))}<br><span class="src">${w.c ? 'done in about ' + span(w.fin - Date.now() / 1000) : ''}</span>${w.capped ? '<br><span class="src" title="The game won’t start a job that takes this crew longer than about 30 days">the game’s limit</span>' : ''}</td><td class="src">${inTxt(w.r, w.runs).replace(/ \+ /g, '<br>')}<br>from ${esc(k.nm(w.from))}</td><td><b>${esc(k.pname(w.p))} ${k.amt(w.p, w.r.out[w.p] * w.runs)}</b><br><span class="src">into ${esc(k.nm(w.to))}</span></td><td>${w.c ? window.YICPICK.crew({ id: 'kb-c' + b.id, list: W.cl, sel: w.c.id }) + (fedAt[w.c.id] === b.id ? window.YICPICK.feed({ id: 'kb-f' + w.c.id, c: w.c, rock: KB.rock }) : '') + `<div class="src">busy ${span(w.till - Date.now() / 1000)}</div>` : '<span style="color:var(--amber)">no crew free</span>'}</td></tr>`; }).join('')}</tbody></table><div class="hint">Each job goes to the crew that gets it done soonest. Times count each crew’s skills and the jobs already in its queue.</div>`;
      W.L.forEach((o) => { const left = o.runs - o.done; if (!(left > 0)) return;
        h += `<div class="hint">${inTxt(o.r, left)} stays where it is – ${!o.to ? 'no store has room for what it makes' : o.full && o.done >= o.fit ? esc(k.nm(o.to)) + ' has no room for more. Pick another store above' : 'press this again when more are free'}.</div>`; });
      if (noCrew) h += `<div class="hint" style="color:var(--amber)">${many(noCrew)} left out: every crew on this rock has over 24 hours of jobs queued.</div>`;
      S.startList = go.map((w) => ({ b: w.b, slot: w.slot, r: w.r, p: w.p, runs: w.runs, from: w.from, to: w.to, crew: w.c.id }));
      if (crewed.length > go.length) h += `<div class="hint">One approval starts 25 at most – the other ${crewed.length - go.length} can go in the next one.</div>`;
      S.feedCalls = [].concat(...[...new Set(go.map((w) => w.c.id))].map((id) => window.YICPICK.feedCalls('kb-f' + id)));
      S.mover = go.length ? go[0].c.id : 0; S.moverObj = go.length ? go[0].c : null; S.startMsg = true;
      h += '<div style="margin-top:12px">' + window.YICAPPROVE.html({ id: 'kb-go', label: go.length ? '🔁 APPROVE – ' + (S.feedCalls.length ? 'FEED ' + S.feedCalls.length + ' + ' : '') + 'START ' + many(go.length).toUpperCase() : why.btn, can: k.isOwner() && go.length, busy: S.busy, msgId: 'dk-msg', msg: S.msg, msgErr: S.msgErr }) + '</div></div>';
    }
    el.innerHTML = '<style>#kb-pg td{vertical-align:top;white-space:normal}#kb-pg td select{width:230px;max-width:100%;min-width:0}#kb-pg [data-kbto]{width:320px}</style>' + h; wire(el);
  }

  function wire(el) {
    const k = K(), S = k.S, re = () => render(host), q = (x) => el.querySelector(x), each = (x, f) => el.querySelectorAll(x).forEach(f), edit = () => { KB.setMsg = ''; S.msg = ''; re(); };
    const fresh = () => { KB.off = {}; KB.crew = {}; S.msg = ''; };
    q('#kb-rock').addEventListener('change', (e) => { S.rock = KB.rock = e.target.value; KB.procs = null; KB.setNm = ''; KB.setMsg = ''; fresh(); k.render(); });
    SS().wire(el, { re, pick: (x) => { S.rock = KB.rock = x.rock; KB.procs = x.procs.map((y) => Object.assign({}, y)); fresh(); },
      build: () => (KB.procs.length ? { set: { rock: KB.rock, procs: KB.procs }, what: KB.procs.length + (KB.procs.length === 1 ? ' process' : ' processes') + ' on ' + KB.rock } : 'Add a process first.') });
    q('#kb-find').addEventListener('input', (e) => { KB.find = e.target.value; const at = e.target.selectionStart; re(); const n = host.querySelector('#kb-find'); n.focus({ preventScroll: true }); try { n.setSelectionRange(at, at); } catch (x) { } });
    each('[data-kbadd]', (b) => b.addEventListener('click', () => { const [name, p] = b.dataset.kbadd.split('|'); const x = { name, p: +p, to: 0 }, r = recipe(name);
      // a process that makes what one in the list uses goes in front of it
      const i = KB.procs.findIndex((y) => { const s = recipe(y.name); return s && Object.keys(s.inp).some((ip) => r.out[ip]); }); if (i < 0) KB.procs.push(x); else KB.procs.splice(i, 0, x); KB.find = ''; edit(); }));
    window.YICPICK.goFinish(el);
    each('[data-kbdel]', (b) => b.addEventListener('click', () => { KB.procs.splice(+b.dataset.kbdel, 1); edit(); }));
    each('[data-kbup]', (b) => b.addEventListener('click', () => { const i = +b.dataset.kbup; KB.procs.splice(i - 1, 0, KB.procs.splice(i, 1)[0]); edit(); }));
    each('[data-kbto]', (s) => s.addEventListener('change', () => { KB.procs[+s.dataset.kbto].to = +s.value || 0; edit(); }));
    each('[data-kbb]', (c) => c.addEventListener('change', () => { KB.off[c.dataset.kbb] = !c.checked; edit(); }));
    each('select[id^="kb-c"]', (s) => s.addEventListener('change', () => { KB.crew[s.id.slice(4)] = +s.value; edit(); }));
    each('[data-pickfeed]', (c) => c.addEventListener('change', () => setTimeout(edit))); // after pickers.js has noted the tick
    if (q('#kb-keep')) q('#kb-keep').addEventListener('change', (e) => { KB.all = !e.target.checked; edit(); });
    if (q('#kb-go')) q('#kb-go').addEventListener('click', async () => {
      if (S.busy) return; const was = S.sentAt; await k.approve(); if (S.sentAt === was) return;
      try { localStorage.setItem(JKEY, JSON.stringify(jobs().concat((S.batchStart || []).map((c) => ({ b: c.b.id, pid: k.PID[c.r.name], runs: c.runs, at: Date.now() }))))); } catch (e) { }
      const m = S.msg, er = S.msgErr; k.render(); S.msg = m; S.msgErr = er;
    });
  }

  window.YICBUSY = { render, isMine, _test: { KB, work } };
})();
