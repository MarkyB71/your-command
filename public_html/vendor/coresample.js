/* 🧪 Core samples – Logistics Hub (Mark, 27 Nov 2026) – LIVE 27 Nov 21:20 ("we can't hold that one back from the community")
   "We have set up the mining in the Logistics hub. Can you now set up taking core samples?"
   Sits next to ⛏ Mining on the Production screen. Two jobs, one approval:
   1. FINISH samples that are ready (being taken, finish time passed) – they then show up in ⛏ Mining.
   2. TAKE new samples on the lots of your extractors that have no sample with yield left (and none being taken).
      Pick a resource at the top (e.g. Pyroxene) → every extractor lot with some Pyroxene gets that resource, all ticked.
      Otherwise each lot defaults to its richest resource (Mark, 27 Nov 19:30), shown under the lot as "Richest here".

   Game calls (@influenceth/sdk 2.8.1):
     SampleDepositStart(lot, resource, origin, origin_slot, caller_crew) → [4, lot, resource, 5, store, slot, 1, crew]
       (uses up one Core Drill, product 175, from the origin storage – nearest storage on the rock that has one)
     SampleDepositFinish(deposit, caller_crew) → [7, deposit, 1, crew] (the crew that controls the sample)
   Sample time: Deposit.CORE_SAMPLING_TIME 86,400 game s = 1 real hour (÷ 24), without crew bonuses.
   Crew time counted as trip there + the whole sample hour + trip back – a safe over-estimate – inside the game's 24 h
   queue rule (same as ⛏ Mining). Lot richness: vendor/abund.js (the game's own maths, as Lot resources).
   Samples come from samples.php?core=1. Nothing is sent until the player presses Approve AND approves in the wallet. */
(function () {
  'use strict';
  const K = () => window.YICDOCK, Y = () => window.YIC || {};
  const DRILL = 175, SAMPLE_SECS = 3600;
  const M = { feed: {}, done: {}, rock: '', res: 0, pick: {}, rsel: {}, drill: {}, crew: {}, fin: {}, busy: false, msg: '', msgErr: false, samp: null, sampAt: 0, err: '', ab: {} };
  const now = () => Date.now() / 1000;
  // 💾 Saved sets (Mark, 30 Nov: "set it up once and just select that when I need water") – LIVE 30 Nov 2026 (Mark).
  // A named set = the asteroid, the ticked extractors and each one's resource, kept in this browser (localStorage yicCoreSets).
  const BETA = true, SETKEY = 'yicCoreSets';
  const sets = () => { try { return JSON.parse(localStorage.getItem(SETKEY) || '[]') || []; } catch (e) { return []; } };
  const putSets = (a) => { try { localStorage.setItem(SETKEY, JSON.stringify(a)); } catch (e) { } };
  // 💾 shared Saved sets section (vendor/savedsets.js) – LIVE 2 Dec 2026
  let _ss = null; const SS = () => (window.YICSETS && window.YICSETS.on ? (_ss = _ss || window.YICSETS.make({ key: SETKEY, id: 'cs', st: M, save: '💾 Save the ticked extractors', eg: 'Water on TRCS CMS' })) : null);
  const when = (t) => new Date(t * 1000).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  // (Mark, 29 Nov 08:50 – LIVE 29 Nov, tested on ?beta=1) a crew with a FULL schedule can still finish – he showed it in the game. So the
  // 24 h queue limit is off for finishing (it still applies to taking new samples).
  const FINLIM = () => Infinity;
  const lotIdx = (id) => Math.floor(id / 4294967296);

  function loadSamples(force) {
    const d = K().D() || {};
    if (!force && M.samp && Date.now() - M.sampAt < 300000) return Promise.resolve();
    if (M.loading) return M.loading;
    M.loading = fetch('samples.php?core=1&wallet=' + encodeURIComponent(d.wallet || ''), { cache: 'no-store' })
      .then((r) => r.json()).then((j) => { if (j.error) throw new Error(j.error); M.samp = j.rows || []; M.sampAt = Date.now(); M.err = ''; })
      .catch((e) => { M.err = 'Couldn’t read your core samples: ' + ((e && e.message) || e); })
      .finally(() => { M.loading = null; });
    return M.loading;
  }
  function loadMaths() {
    const y = Y();
    if (y.ABM) return Promise.resolve();
    return import('./abund.js?v=' + (y.VER || 1)).then((x) => { y.ABM = x; }).catch((e) => { M.err = 'Couldn’t load the resource maths: ' + ((e && e.message) || e); });
  }
  // the asteroid's scanned abundances, or null
  function celestial(ast) { const a = ((K().D() || {}).owned || []).find((x) => x.id === ast); const c = a && a.Celestial; return c && c.abundances && (c.scanStatus || 0) >= 4 ? c : null; }
  // resources on a lot, richest first: [[resource, fraction 0–1], …]
  function lotRes(ast, lot) {
    const y = Y(), c = celestial(ast); if (!c || !y.ABM) return [];
    const all = y.ABM.abundances(c.abundances), n = y.ABM.lotCount(ast), out = [];
    Object.keys(all).map(Number).filter((r) => all[r] > 0).forEach((r) => {
      // one lot at a time (abund.js lotOne, added 27 Nov) – a whole-rock lotsFor per resource is too slow on big rocks
      const k = ast + '_' + lot + '_' + r; if (M.ab[k] == null) M.ab[k] = y.ABM.lotOne ? y.ABM.lotOne(ast, c.abundances, r, n, lot) : (y.ABM.lotsFor(ast, c.abundances, r, n)[lot] || 0);
      const v = M.ab[k] || 0; if (v > 0.0005) out.push([r, v]);
    });
    return out.sort((a, b) => b[1] - a[1]);
  }

  // extractor lots with no sample left to mine and none being taken
  function list() {
    const k = K(), samp = M.samp || [], out = [];
    // every extractor lot is listed (Mark, 27 Nov 19:32: "only showing me 1 extractor") – ones with a sample still to
    // mine or one being taken say so and start unticked
    const seen = new Set();
    k.allB().forEach((b) => {
      if (!b.Building || b.Building.status !== 3 || !(b.Extractors || []).length) return;
      const rock = k.rockOf(b), ast = k.astId(rock), lot = k.lotOf(b), ent = lot * 4294967296 + ast;
      if (!ast || !lot || seen.has(ent)) return;
      seen.add(ent);
      const idle = (b.Extractors || []).some((x) => x.status === 0);
      const last = samp.filter((r) => r[3] === ent).sort((a, c) => c[0] - a[0])[0];
      const left = samp.filter((r) => r[3] === ent && (r[6] === 2 || r[6] === 3) && r[2] > 0 && !r[5]);
      const taking = samp.filter((r) => r[3] === ent && r[6] === 1);
      out.push({ b, rock, ast, lot, ent, idle, left, taking, free: !left.length && !taking.length, last: last ? last[1] : 0, res: lotRes(ast, lot) });
    });
    return out.sort((a, c) => ((c.idle && c.free) - (a.idle && a.free)) || (c.free - a.free) || (c.idle - a.idle) || a.rock.localeCompare(c.rock) || k.nm(a.b).localeCompare(k.nm(c.b)));
  }
  function count() { if (M.err) return 0; if (!M.samp) return null; return M.samp.filter((r) => r[6] === 1 && !M.done[r[0]] && r[7] && r[7] <= now() && K().crewReady({ id: r[8] }) <= now() + FINLIM()).length + list().filter((e) => e.idle && e.free).length; }

  function sampleBonus(c) {
    const y = Y(), d = K().D() || {}, cm = d.crewmates || {}, cr = (d.crewList || []).find((x) => x.id === c.id);
    let m = 1; try { m = y.crewMult(1, ((cr && cr.roster) || []).map((id) => cm[id]).filter(Boolean)) || 1; } catch (e) {}
    return Math.max(0.25, m * (c.fm || 1));
  }
  function render(host) {
    const k = K(), esc = k.esc;
    if ((!M.samp || !Y().ABM) && !M.err) { host.innerHTML = '<div class="card"><div class="src">Reading your core samples…</div></div>'; Promise.all([loadSamples(), loadMaths()]).then(() => k.render()); return; }
    const all = list();
    // samples being taken: ready to finish, or still going
    const mineCrew = new Set(((k.D() || {}).crewList || []).map((c) => c.id));
    const taking = (M.samp || []).filter((r) => r[6] === 1);
    // samples finished from here this session are left out even if the game's data still says 'being taken' (Mark, 27 Nov
    // 20:58 – E6001 incorrect status: the 2 he'd just finished were offered again)
    // 📡 (Mark, 1 Dec – LIVE 1 Dec 2026, tested on ?beta=1) sent but not showing in the game yet: held back, so they can't be sent twice
    const SW = window.YICSENT, pend = SW ? SW.pending('core') : new Set();
    const ready = taking.filter((r) => r[7] && r[7] <= now() && mineCrew.has(r[8]) && !M.done[r[0]] && !pend.has('f' + r[0]));
    const going = taking.filter((r) => !(r[7] && r[7] <= now()));
    const crewNm = (id) => ((((k.D() || {}).crewList) || []).find((c) => c.id === id) || {}).name || 'crew #' + id;

    const rl = [...new Set(all.map((e) => e.rock))].sort();
    if (M.rock && !rl.includes(M.rock)) M.rock = '';
    const rows0 = all.filter((e) => !M.rock || e.rock === M.rock);
    const rc = {}; rows0.forEach((e) => e.res.forEach(([r]) => { rc[r] = (rc[r] || 0) + 1; }));
    const rlist = Object.keys(rc).map(Number).sort((a, c) => k.pname(a).localeCompare(k.pname(c)));
    if (M.res && !rc[M.res]) M.res = 0;
    const rows1 = (M.res ? rows0.filter((e) => e.res.some(([r]) => r === M.res)) : rows0).filter((e) => !pend.has('t' + e.ent));

    let h = (SW ? SW.card('core') : '') + `<div class="card"><h2><span class="n">🧪</span>Core samples</h2><div class="src">Finish samples that are ready, and take new ones on your extractors’ lots that have nothing left to mine. Each new sample uses one Core Drill from storage on the same rock and takes about an hour.</div>` +
      (M.err ? `<div class="src" style="color:var(--red);margin-top:8px">${esc(M.err)}</div>` : '') +
      (rl.length > 1 ? `<div class="row" style="margin-top:10px"><span class="src">Asteroid</span>${window.YICPICK && window.YICPICK.on ? window.YICPICK.rock({ id: 'cs-rock', list: rl, sel: M.rock, all: 'All asteroids' }) : `<select id="cs-rock"><option value="">All asteroids</option>${rl.map((r) => `<option${r === M.rock ? ' selected' : ''}>${esc(r)}</option>`).join('')}</select>`}</div>` : '') +
      (rlist.length ? `<div class="row" style="margin-top:10px"><span class="src">Resource</span><select id="cs-res"><option value="0">Each lot’s own pick</option>${rlist.map((p) => `<option value="${p}"${p === M.res ? ' selected' : ''}>${esc(k.pname(p))} · ${rc[p]} lot${rc[p] === 1 ? '' : 's'}</option>`).join('')}</select></div>` : '') +
      (SS() ? SS().html() : BETA ? (() => { const S = sets(); return `<div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap"><span class="src">💾 Saved set</span>` +
        (S.length ? `<select id="cs-set"><option value="">Pick a set…</option>${S.map((x, i) => `<option value="${i}"${x.name === M.setNm ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select>` + (M.setNm ? '<button type="button" class="dk-shipbtn" id="cs-setdel" style="cursor:pointer">🗑 Delete</button>' : '') : '<span class="src">none yet</span>') +
        `<input id="cs-setnm" placeholder="New set name, e.g. Water on TRCS CMS" value="${esc(M.setTyped || '')}" style="min-width:220px"><button type="button" class="dk-shipbtn" id="cs-setsave" style="cursor:pointer">💾 Save the ticked extractors</button></div>` +
        (M.setMsg ? `<div class="src" style="margin-top:4px">${esc(M.setMsg)}</div>` : ''); })() : '') + '</div>';

    // 1. finish the ready ones
    const fcalls = [];
    // E6009 "crew resting" (Mark, 27 Nov 20:48) – one refused call fails the whole approval. The game DOES let a busy crew
    // finish a sample (Mark 20:52, in game), so the rule is the usual 24 h queue: crew readyAt ≤ now + 24 h. So only free crews' samples
    // are ticked; the rest wait, grouped by crew with the time it's free.
    const rdy = (id) => k.crewReady({ id });
    const canFin = ready.filter((r) => rdy(r[8]) <= now() + FINLIM());
    const wait = ready.filter((r) => rdy(r[8]) > now() + FINLIM());
    const byCrew = {}; wait.forEach((r) => { (byCrew[r[8]] = byCrew[r[8]] || []).push(r); });
    if (ready.length || going.length) {
      h += `<div class="card"><h2><span class="n">1</span>Finish samples (${canFin.length} ready${wait.length ? ', ' + wait.length + ' waiting for their crew' : ''})</h2>` +
        canFin.map((r) => {
          if (M.fin[r[0]] == null) M.fin[r[0]] = true;
          if (M.fin[r[0]]) fcalls.push({ dep: r[0], crew: r[8], lot: r[3], res: r[1], rock: r[4] });
          return `<label style="display:block;margin:4px 0"><input type="checkbox" data-cfin="${r[0]}"${M.fin[r[0]] ? ' checked' : ''}> <b>${esc(k.pname(r[1]))}</b> on ${esc(r[4])} lot ${lotIdx(r[3])} · ${esc(crewNm(r[8]))}</label>`;
        }).join('') +
        Object.keys(byCrew).map((id) => `<div class="src" style="margin-top:6px;color:var(--amber)">${esc(crewNm(+id))} ’s queue is over 24 h until about ${when(rdy(+id) - 86400)} – ${byCrew[id].length} sample${byCrew[id].length === 1 ? '' : 's'} to finish then</div>`).join('') +
        (going.length ? `<div class="src" style="margin-top:6px">Still being taken: ${going.length} sample${going.length === 1 ? '' : 's'}${going.some((r) => r[7]) ? ', last one ready about ' + when(Math.max(...going.map((r) => r[7] || 0))) : ''}</div>` : '') +
        '<div class="hint">A finished sample shows its yield and turns up in ⛏ Mining, ready to mine.</div></div>';
    }

    // 2. new samples: resource, Core Drill storage, crew
    // 🍽 feed the crews first (Mark, 27 Nov 21:11 "can I have a feed crews first?") – same as ⛏ Mining: max food − current
    // food, from the biggest Food stock (product 129) on the crew's rock, shared out; first in the same approval. A crew
    // that will be fed is planned at full speed.
    const food = {};
    const foodOn = (rock) => { if (!food[rock]) { food[rock] = {}; k.allB().filter((b) => k.isStore(b) && b.Building.status === 3 && k.rockOf(b) === rock).forEach((b) => { food[rock][b.id] = k.holds(b, 129); }); } return food[rock]; };
    // E6009 on ResupplyFood (Mark, 27 Nov 21:15, Skippys Stars Team working 9h 42m): the game only feeds a crew that's FREE
    const freeNow = (c) => k.crewReady(c) <= now();
    // Feed box ticked by default only at 60% fed or less (Mark, 2 Dec 2026 – LIVE)
    const FEEDAT = 0.6; // LIVE 2 Dec 2026
    const FB = window.YICFEEDBOX && window.YICFEEDBOX.on ? window.YICFEEDBOX : null, fbFood = FB && FB.pool(); // 🍽 shared feed section (test, ?beta=1)
    const willFeed = FB ? (c, rock) => FB.will(c, rock, M.feed, c.id, fbFood) : (c, rock) => c.food < 0.95 && freeNow(c) && (M.feed[c.id] != null ? M.feed[c.id] : c.food <= FEEDAT) && Object.values(foodOn(rock)).some((v) => v > 0);
    const drillsLeft = {}, Q = {}, calls = [], rows = [];
    rows1.forEach((e) => {
      const key = e.ent;
      if (M.pick[key] == null) M.pick[key] = M.setOn ? false : e.idle && e.free;
      const has = (r) => e.res.some(([x]) => x === r);
      const r = (M.res && has(M.res) && M.res) || (has(M.rsel[key]) && M.rsel[key]) || (e.res[0] && e.res[0][0]) || 0; // richest on the lot (Mark, 27 Nov 19:30 – was last-sampled first)
      const ab = (e.res.find(([x]) => x === r) || [0, 0])[1];
      const stores = k.allB().filter((b) => k.isStore(b) && b.Building.status === 3 && k.rockOf(b) === e.rock && k.holds(b, DRILL) > 0);
      stores.forEach((b) => { if (drillsLeft[b.id] == null) drillsLeft[b.id] = Math.floor(k.holds(b, DRILL)); });
      const km = (b) => { const d = k.kmBetween(e.lot, k.lotOf(b), e.ast); return d == null ? 9e9 : d; };
      let st = stores.find((b) => b.id === M.drill[key] && drillsLeft[b.id] > 0) || stores.filter((b) => drillsLeft[b.id] > 0).sort((a, c) => km(a) - km(c))[0] || null;
      const cl = k.crews(e.rock);
      // crew time = trip there + sample time ÷ the crew's Core Sample Time bonus (ability 1) × food + trip back.
      // (Mark's test 27 Nov 21:10: well-fed Skippys Sales Crew, one sample on lot 100 → +32 min.) A hungry crew (food
      // under 50%) works up to 4× slower – the likely cause of the 21:01 E6009 (13 crews hungry then).
      const cost = (c) => Math.ceil(SAMPLE_SECS / sampleBonus(willFeed(c, e.rock) ? Object.assign({}, c, { fm: 1 }) : c)) + 2 * (k.tripSecs(k.kmBetween(c.lot, e.lot, e.ast), c) || 0);
      const qEnd = (c) => Q[c.id] != null ? Q[c.id] : Math.max(now(), k.crewReady(c));
      const lim = now() + 86400;
      let crew = null, over = false;
      if (M.pick[key] && r && st) {
        const ch = cl.find((c) => c.id === M.crew[key]);
        if (ch) { crew = ch; over = qEnd(ch) > lim; }
        else crew = cl.filter((c) => qEnd(c) <= lim).sort((a, c) => (qEnd(a) + cost(a)) - (qEnd(c) + cost(c)))[0] || null;
        if (crew && !over) Q[crew.id] = qEnd(crew) + cost(crew);
      }
      const on = !!(M.pick[key] && r && st && crew && !over);
      if (on) { drillsLeft[st.id]--; calls.push({ e, r, st, crew }); }
      rows.push({ e, key, r, ab, st, stores, km, crew, cl, over, on });
    });
    if (rows.length) {
      const n0 = ready.length || going.length ? 2 : 1;
      h += `<div class="card"><h2><span class="n">${n0}</span>Take new samples (${rows.length} extractor lot${rows.length === 1 ? '' : 's'})</h2><div class="row" style="gap:8px;margin:0 0 8px"><button type="button" class="dk-shipbtn" id="cs-all" style="cursor:pointer">Select all</button><button type="button" class="dk-shipbtn" id="cs-none" style="cursor:pointer">Clear selected</button></div><table><thead><tr><th></th><th>Extractor lot</th><th>Sample for</th><th>Core Drill from</th><th>Crew</th></tr></thead><tbody>` +
        rows.map((x) => `<tr><td><input type="checkbox" data-cpick="${x.key}"${M.pick[x.key] ? ' checked' : ''}></td>` +
          `<td><b>${esc(k.nm(x.e.b))}</b><div class="src">${esc(x.e.rock)} · lot ${x.e.lot} · ${x.e.idle ? '<span style="color:var(--amber)">idle</span>' : 'still mining'}${window.YICSTK ? window.YICSTK('Core sample ' + (x.r ? k.pname(x.r) + ' ' : '') + 'on lot ' + x.e.lot + ' (' + k.nm(x.e.b) + ')', x.e.rock, '') : ''}</div>${x.e.left.length ? `<div class="src" style="white-space:normal;max-width:460px">Sample to mine: ${(() => { const g = {}; x.e.left.forEach((r) => { const o = g[r[1]] = g[r[1]] || [0, 0]; o[0] += r[2]; o[1]++; }); return Object.keys(g).map((p) => esc(k.pname(+p)) + ' ' + k.tonnes(g[p][0]) + (g[p][1] > 1 ? ' (' + g[p][1] + ' samples)' : '')).join(', '); })()}</div>` : ''}${x.e.taking.length ? `<div class="src">Sample being taken: ${x.e.taking.map((r) => esc(k.pname(r[1]))).join(', ')}</div>` : ''}${x.e.res[0] ? `<div class="src" style="color:var(--cyan)">Richest here: <b>${esc(k.pname(x.e.res[0][0]))}</b> ${(x.e.res[0][1] * 100).toFixed(0)}%</div>` : ''}</td>` +
          `<td>${x.e.res.length ? `<select data-cres="${x.key}">${x.e.res.map(([p, v]) => `<option value="${p}"${p === x.r ? ' selected' : ''}>${esc(k.pname(p))} · ${(v * 100).toFixed(v < 0.1 ? 1 : 0)}%${p === x.e.last ? ' (last time)' : ''}</option>`).join('')}</select>` : '<span class="src">no resource scan for this rock</span>'}</td>` +
          `<td>${x.stores.length ? `<select data-cdrill="${x.key}">${x.stores.map((b) => `<option value="${b.id}"${x.st && b.id === x.st.id ? ' selected' : ''}>${esc(k.nm(b))} · ${Math.floor(k.holds(b, DRILL))} drill${Math.floor(k.holds(b, DRILL)) === 1 ? '' : 's'} · ${k.kmTxt(x.km(b))}</option>`).join('')}</select>` + (M.pick[x.key] && !x.st ? '<div class="src" style="color:var(--amber)">all its Core Drills are used by the rows above</div>' : '') : `<span style="color:var(--amber)">no Core Drill on ${esc(x.e.rock)}</span>`}</td>` +
          `<td>${!x.cl.length ? `<span style="color:var(--amber)">no crew on ${esc(x.e.rock)}</span>` : `<select data-ccrew="${x.key}"><option value="">${M.pick[x.key] && x.st && !M.crew[x.key] ? (x.crew ? 'Auto – ' + esc(x.crew.name) : 'Auto – no crew has room') : 'Auto'}</option>${x.cl.map((c) => `<option value="${c.id}"${M.crew[x.key] === c.id ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select>` +
            (M.pick[x.key] && x.st && !x.crew ? '<div class="src" style="color:var(--amber)">every crew’s 24 h queue is full – take this one later</div>' : '') +
            (x.over ? `<div class="src" style="color:var(--red)">${esc(x.crew.name)}’s queue would go past 24 h</div>` : '')}</td></tr>`).join('') +
        '</tbody></table><div class="hint">The % is how rich the lot is in that resource (the game’s own maths). Idle extractors with no sample are ticked to start with. Ones that already have a sample to mine (or one being taken) are listed too, unticked – tick them to take another sample.</div></div>';
    } else if (!ready.length && !going.length) {
      h += `<div class="card"><div class="src">${M.res ? 'None of your extractor lots without a sample has any ' + esc(k.pname(M.res)) + '.' : 'Every one of your extractor lots has a sample to mine or one being taken.'}</div></div>`;
    }
    const used = []; calls.forEach((c) => { if (!used.some((u) => u.c.id === c.crew.id)) used.push({ c: c.crew, rock: c.e.rock, n: 0 }); used.find((u) => u.c.id === c.crew.id).n++; });
    let feeds = [], fl = [];
    if (FB) {
      const fr = FB.rows(used.map((u) => ({ c: u.c, rock: u.rock, key: u.c.id, note: ' · ' + u.n + ' sample' + (u.n === 1 ? '' : 's') })), { state: M.feed, attr: 'data-cfeed' });
      feeds = fr.calls;
      if (used.length) h += FB.card(fr.html, 'the samples start');
    } else fl = used.map((u) => {
      const c = u.c;
      if (c.food >= 0.95) return `<div class="src" style="margin:3px 0">✓ <b>${esc(c.name)}</b> is ${Math.round(c.food * 100)}% fed · ${u.n} sample${u.n === 1 ? '' : 's'}</div>`;
      if (!freeNow(c)) return `<div class="src" style="margin:3px 0">${c.fm < 1 ? '⚠ ' : ''}<b>${esc(c.name)}</b> is ${Math.round(c.food * 100)}% fed · ${u.n} sample${u.n === 1 ? '' : 's'} · busy until about ${when(k.crewReady(c))} – the game only lets a free crew be fed</div>`;
      const fr = foodOn(u.rock), need = Math.max(0, c.mates * 1000 - Math.ceil(c.mates * 1000 * c.food));
      const sid = Object.keys(fr).filter((id) => fr[id] > 0).sort((a, b) => fr[b] - fr[a])[0];
      const src = sid && k.allB().find((b) => b.id === +sid);
      const f = src && need > 0 ? { src: src.id, give: Math.min(need, fr[sid]), crew: c.id } : null;
      if (M.feed[c.id] == null) M.feed[c.id] = c.food <= FEEDAT;
      if (f) { fr[sid] -= f.give; if (M.feed[c.id]) feeds.push(f); }
      return `<div style="margin:6px 0;padding:8px 12px;border-radius:8px;background:#3fd68a12;border:1px solid #3fd68a55"><div style="color:var(--amber);margin-bottom:4px">${c.fm < 1 ? '⚠ ' + esc(c.name) + ' is hungry – slower.' : esc(c.name) + ' is ' + Math.round(c.food * 100) + '% fed.'} ${u.n} sample${u.n === 1 ? '' : 's'}</div>` +
        (f ? `<label style="margin:0"><input type="checkbox" data-cfeed="${c.id}"${M.feed[c.id] ? ' checked' : ''}> Feed ${esc(c.name)} first: ${k.tonnes(f.give)} Food from ${esc(k.nm(src))}</label>` : `<div class="src">No Food stored on ${esc(u.rock)} to feed it.</div>`) + '</div>';
    });
    if (!FB && used.length) h += `<div class="card"><h2><span class="n">🍽</span>Feed the crews</h2>${fl.join('')}<div class="hint">Feeding goes in the same wallet approval, before the samples start. Well-fed crews work faster.</div></div>`;
    M.feeds = feeds; M.Q = Q;
    M.calls = calls; M.fcalls = fcalls;
    if (rows.length || ready.length) {
      const waitChk = !!(M.sentAt && (k.S.dataAt || 0) < M.sentAt);
      const can = k.isOwner() && !M.busy && (calls.length || fcalls.length || feeds.length) && !waitChk;
      const parts = [feeds.length ? 'FEED ' + feeds.length + ' CREW' + (feeds.length === 1 ? '' : 'S') : '', fcalls.length ? 'FINISH ' + fcalls.length : '', calls.length ? 'TAKE ' + calls.length : ''].filter(Boolean).join(' + ');
      // (Mark, 1 Dec 21:41 – LIVE 1 Dec 2026, tested on ?beta=1) ticked but not going: say why next to the button (the crew column can be off-screen)
      const stuck = rows.filter((x) => M.pick[x.key] && !x.on).map((x) => '<b>' + esc(k.nm(x.e.b)) + '</b> – ' + (!x.r ? 'no resource scan for this rock' : !x.st ? 'no Core Drill left on ' + esc(x.e.rock) : x.over ? esc(x.crew.name) + '’s queue would go past 24 h' : !x.cl.length ? 'no crew on ' + esc(x.e.rock) : 'every crew on ' + esc(x.e.rock) + ' is busy for the next 24 h – try later'));
      if (window.YICSENT && stuck.length) h += `<div class="card" style="border:1px solid #ffb02088"><h2 style="margin:0 0 6px;color:var(--amber)">Ticked but can’t be sent yet (${stuck.length})</h2>${stuck.map((t) => '<div class="src" style="margin:2px 0">⚠ ' + t + '</div>').join('')}</div>`;
      h += (window.YICAPPROVE && window.YICAPPROVE.on) ? '<div class="card">' + window.YICAPPROVE.html({ hold: window.YICAPPROVE.holdFor ? window.YICAPPROVE.holdFor('core') : '', id: 'cs-go', label: '🧪 APPROVE – ' + (parts || 'NOTHING TICKED') + (fcalls.length + calls.length ? ' SAMPLE' + (fcalls.length + calls.length === 1 ? '' : 'S') : ''), can, busy: M.busy, wait: waitChk, waitTxt: 'Just sent – checking the game again by itself in about a minute and a half.', msgId: 'cs-msg', msg: M.msg, msgErr: M.msgErr }) + '</div>' : `<div class="card"><button type="button" id="cs-go" class="approve"${can ? '' : ' disabled style="opacity:.5;cursor:not-allowed"'}>${M.busy ? 'WAITING FOR YOUR WALLET…' : '🧪 APPROVE – ' + (parts || 'NOTHING TICKED') + (fcalls.length + calls.length ? ' SAMPLE' + (fcalls.length + calls.length === 1 ? '' : 'S') : '')}</button>` +
        `<div class="hint">${waitChk ? '<span style="color:var(--amber)">Just sent – checking the game again by itself in about a minute and a half.</span> ' : ''}Nothing is sent until you approve it in your wallet.</div>` +
        `<div class="hint" style="display:${M.msg ? 'block' : 'none'};margin-top:10px;padding:10px 12px;border-radius:8px;border:1px solid ${M.msgErr ? '#ff4d4d88' : '#8fe3ff55'};color:${M.msgErr ? '#ffb3ae' : 'var(--ink)'}">${M.msg || ''}</div></div>`;
    }
    host.innerHTML = h;
    if (SW) SW.wire(host, 'core');
    const re = () => k.render(), q = (s) => host.querySelector(s);
    host.querySelectorAll('[data-cfeed]').forEach((x) => x.addEventListener('change', () => { M.feed[x.dataset.cfeed] = x.checked; re(); }));
    host.querySelectorAll('[data-cfin]').forEach((x) => x.addEventListener('change', () => { M.fin[x.dataset.cfin] = x.checked; re(); }));
    host.querySelectorAll('[data-cpick]').forEach((x) => x.addEventListener('change', () => { M.pick[x.dataset.cpick] = x.checked; re(); }));
    host.querySelectorAll('[data-cres]').forEach((x) => x.addEventListener('change', () => { M.rsel[x.dataset.cres] = +x.value; re(); }));
    host.querySelectorAll('[data-cdrill]').forEach((x) => x.addEventListener('change', () => { M.drill[x.dataset.cdrill] = +x.value; re(); }));
    host.querySelectorAll('[data-ccrew]').forEach((x) => x.addEventListener('change', () => { if (x.value) M.crew[x.dataset.ccrew] = +x.value; else delete M.crew[x.dataset.ccrew]; re(); }));
    if (q('#cs-rock')) q('#cs-rock').addEventListener('change', (e) => { M.rock = e.target.value; re(); });
    if (q('#cs-res')) q('#cs-res').addEventListener('change', (e) => {
      M.res = +e.target.value;
      if (M.res) rows0.forEach((x) => { if (x.res.some(([r]) => r === M.res)) M.pick[x.ent] = true; });
      re();
    });
    if (SS()) SS().wire(host, {
      re,
      pick: (x) => { M.setOn = true; M.rock = x.rock || ''; M.res = 0; M.pick = {}; x.keys.forEach((kk) => { M.pick[kk] = true; }); Object.assign(M.rsel, x.rsel || {}); },
      build: () => {
        const on = rows.filter((r) => M.pick[r.key]); if (!on.length) return 'Tick some extractors first.';
        const rsel = {}; on.forEach((r) => { rsel[r.key] = r.r; });
        return { set: { rock: M.rock || '', keys: on.map((r) => r.key), rsel }, what: on.length + ' extractor' + (on.length === 1 ? '' : 's') };
      }
    });
    else {
    if (q('#cs-set')) q('#cs-set').addEventListener('change', (e) => {
      const x = sets()[+e.target.value]; if (!x) return;
      M.setOn = true; M.setNm = x.name; M.rock = x.rock || ''; M.res = 0; M.pick = {}; M.setMsg = '';
      x.keys.forEach((kk) => { M.pick[kk] = true; }); Object.assign(M.rsel, x.rsel || {}); re();
    });
    if (q('#cs-setnm')) q('#cs-setnm').addEventListener('input', (e) => { M.setTyped = e.target.value; });
    if (q('#cs-setsave')) q('#cs-setsave').addEventListener('click', () => {
      const nm = (q('#cs-setnm').value || '').trim(); if (!nm) { M.setMsg = 'Give it a name first.'; re(); return; }
      const on = rows.filter((r) => M.pick[r.key]); if (!on.length) { M.setMsg = 'Tick some extractors first.'; re(); return; }
      const rsel = {}; on.forEach((r) => { rsel[r.key] = r.r; });
      const S = sets().filter((x) => x.name !== nm); S.push({ name: nm, rock: M.rock || '', keys: on.map((r) => r.key), rsel });
      S.sort((a, b) => a.name.localeCompare(b.name)); putSets(S); M.setNm = nm; M.setTyped = ''; M.setMsg = '✓ Saved “' + nm + '” – ' + on.length + ' extractor' + (on.length === 1 ? '' : 's') + '.'; re();
    });
    if (q('#cs-setdel')) q('#cs-setdel').addEventListener('click', () => { putSets(sets().filter((x) => x.name !== M.setNm)); M.setMsg = '🗑 Deleted “' + M.setNm + '”.'; M.setNm = ''; re(); });
    }
    if (q('#cs-all')) q('#cs-all').addEventListener('click', () => { rows.forEach((r) => { M.pick[r.key] = true; }); re(); });
    if (q('#cs-none')) q('#cs-none').addEventListener('click', () => { rows.forEach((r) => { M.pick[r.key] = false; }); re(); });
    const go = q('#cs-go'); if (go) go.addEventListener('click', () => { if (!M.busy) send(); });
  }

  function say(t, err) { M.msg = t; M.msgErr = !!err; K().render(); }
  async function send() {
    const k = K(), cs = M.calls || [], fs = M.fcalls || [], fd = M.feeds || [];
    if (!k.isOwner() || !(cs.length || fs.length || fd.length)) return;
    const ws = k.wallets();
    if (!ws.length) return say('No Starknet wallet found in this browser. Open this page in the browser that has your wallet.', true);
    const w = ws[0];
    M.busy = true; M.msg = ''; k.render();
    try {
      const a = await k.account(w);
      if (!a) throw new Error('The wallet did not share an address.');
      if (!k.sameAddr(a, k.D().wallet)) throw new Error('That wallet (' + k.esc(a) + ') is not the one this page is showing. Switch account in your wallet and try again.');
      const errs = [];
      // (Mark, 27 Nov 20:55) the 20:48 E6009 came with new samples in the same approval – planned from crew queues read
      // BEFORE the 48 starts at 19:38. So after a send, new starts need fresh game data first.
      if (cs.length && M.sentAt && (k.S.dataAt || 0) < M.sentAt) errs.push('Your crews’ queues changed with your last approval – press ↻ Check the game again first, so the new samples are planned on the real queues.');
      if (Date.now() - (k.S.dataAt || 0) > 30 * 60000) errs.push('The game data is over 30 minutes old – press ↻ Check the game again first.');
      if (Date.now() - M.sampAt > 30 * 60000) errs.push('The sample list is over 30 minutes old – press ↻ Check the game again first.');
      const used = {}; cs.forEach((c) => { used[c.st.id] = (used[c.st.id] || 0) + 1; });
      Object.keys(used).forEach((id) => { const b = k.allB().find((x) => x.id === +id); if (!b || k.holds(b, DRILL) < used[id]) errs.push((b ? k.nm(b) : 'A storage') + ' doesn’t have ' + used[id] + ' Core Drill' + (used[id] > 1 ? 's' : '') + ' any more.'); });
      if (errs.length) throw new Error('Checked just before sending – nothing was sent:<br>• ' + errs.map(k.esc).join('<br>• '));
      // (Mark, 29 Nov 08:35 – LIVE 29 Nov, tested on ?beta=1) samples he'd finished in the game made the whole approval fail with E6001
      // incorrect status. Just before the wallet opens, read the samples fresh (no cache); if any to finish aren't 'being
      // taken' any more, leave them out, update the list and stop – the player presses Approve again.
      if (fs.length) {
        say('Checking the game for samples already finished…');
        let j = null;
        try { j = await fetch('samples.php?core=1&fresh=1&wallet=' + encodeURIComponent(k.D().wallet || ''), { cache: 'no-store' }).then((r) => r.json()); } catch (e) { j = null; }
        if (j && !j.error && Array.isArray(j.rows)) {
          const st = {}; j.rows.forEach((r) => { st[r[0]] = r[6]; });
          const gone = fs.filter((f) => st[f.dep] !== 1);
          if (gone.length) {
            gone.forEach((f) => { M.done[f.dep] = 1; });
            M.samp = j.rows; M.sampAt = Date.now(); M.busy = false;
            const left = fs.length - gone.length;
            return say(gone.length + ' sample' + (gone.length > 1 ? 's were' : ' was') + ' already finished in the game – nothing was sent. List updated, now ' + left + ' to finish. Press Approve again.', true);
          }
        }
      }
      const run = (name, data) => ({ contract_address: k.DISPATCHER, entry_point: 'run_system', calldata: [k.short(name), k.hex(data.length), ...data.map(k.hex)] });
      const calls = fd.map((f) => run('ResupplyFood', [5, f.src, k.SLOT, f.give, 1, f.crew])).concat(fs.map((f) => run('SampleDepositFinish', [7, f.dep, 1, f.crew]))
        .concat(cs.map((c) => run('SampleDepositStart', [4, c.e.ent, c.r, 5, c.st.id, k.SLOT, 1, c.crew.id]))));
      say('Waiting for your wallet… check the wallet window and approve (or reject) it there.');
      let res;
      if (typeof w.request === 'function') res = await w.request({ type: 'wallet_addInvokeTransaction', params: { calls } });
      else if (w.account && typeof w.account.execute === 'function') res = await w.account.execute(calls.map((q) => ({ contractAddress: q.contract_address, entrypoint: q.entry_point, calldata: q.calldata })));
      else throw new Error('This wallet cannot send transactions from a web page.');
      const hsh = res && (res.transaction_hash || res.transactionHash);
      const had = new Set((M.samp || []).map((r) => r[0]));
      // (Mark, 1 Dec 21:32 – LIVE 1 Dec 2026, tested on ?beta=1) untick what was just sent (it stayed ticked and was offered again once the
      // game showed it), and remember how long each crew is now busy, as the game's crew data can lag behind
      if (window.YICSENT) {
        cs.forEach((c) => { M.pick[c.e.ent] = false; window.YICSENT.busyUntil(c.crew.id, (M.Q && M.Q[c.crew.id]) || now() + SAMPLE_SECS); });
        fd.forEach((f) => { window.YICSENT.busyUntil(f.crew, now() + 60); });
      }
      fs.forEach((f) => { M.done[f.dep] = 1; });
      M.sentAt = Date.now(); M.busy = false; M.samp = null;
      if (window.YICMINE && window.YICMINE.load) window.YICMINE.load(true);
      // (Mark, 27 Nov 20:55 "can you not just make it automatically check the game again?") – 90 s after sending (the
      // game's data takes a moment to catch up), fetch fresh game data and samples, so the next approval is planned on
      // the real crew queues
      clearTimeout(M.autoT);
      const SW = window.YICSENT;
      if (SW && (fs.length || cs.length)) {
        // 📡 (Mark, 1 Dec – LIVE 1 Dec 2026, tested on ?beta=1) keep checking the game until each one shows up, instead of one check at 90 s
        const items = fs.map((f) => ({ key: 'f' + f.dep, label: 'Finish ' + k.pname(f.res) + ' sample on ' + f.rock + ' lot ' + lotIdx(f.lot) }))
          .concat(cs.map((c) => ({ key: 't' + c.e.ent, label: 'New ' + k.pname(c.r) + ' sample on ' + c.e.rock + ' lot ' + c.e.lot + ' (' + c.crew.name + ')' })));
        SW.watch('core', items, async () => {
          const j = await fetch('samples.php?core=1&fresh=1&wallet=' + encodeURIComponent(k.D().wallet || ''), { cache: 'no-store' }).then((r) => r.json());
          if (!j || j.error || !Array.isArray(j.rows)) throw new Error('no data');
          M.samp = j.rows; M.sampAt = Date.now(); M.err = '';
          const seen = new Set();
          fs.forEach((f) => { const r = j.rows.find((x) => x[0] === f.dep); if (!r || r[6] !== 1) seen.add('f' + f.dep); });
          cs.forEach((c) => { if (j.rows.some((x) => x[3] === c.e.ent && x[1] === c.r && !had.has(x[0]))) seen.add('t' + c.e.ent); });
          // all there – now fresh game data too, so crew queues are right for the next approval (and Mining sees finished samples)
          if (seen.size >= items.length) { await SW.freshGame(); if (window.YICMINE && window.YICMINE.load) await window.YICMINE.load(true); }
          return seen;
        }, hsh);
      } else M.autoT = setTimeout(() => {
        loadSamples(true).then(() => { if (window.YICMINE && window.YICMINE.load) window.YICMINE.load(true); });
        const hb = document.getElementById('dk-hrc') || document.getElementById('dk-recheck');
        if (hb) hb.click(); else { const rf = document.getElementById('rf'); if (rf) rf.click(); k.S.dataAt = Date.now(); k.render(); }
      }, 90000);
      say('✓ Sent to the game – ' + [fd.length ? fd.length + ' crew' + (fd.length > 1 ? 's' : '') + ' fed' : '', fs.length ? fs.length + ' sample' + (fs.length > 1 ? 's' : '') + ' finished' : '', cs.length ? cs.length + ' new sample' + (cs.length > 1 ? 's' : '') + ' started' : ''].filter(Boolean).join(', ') + '. ' + (hsh ? `Transaction <a href="https://voyager.online/tx/${k.esc(hsh)}" target="_blank" rel="noopener noreferrer" style="color:var(--cyan)">${k.esc(String(hsh).slice(0, 10))}…</a>. ` : '') + (SW ? 'It’ll keep checking the game by itself until each one shows up – see the list at the top.' : 'It’ll check the game again by itself in about a minute and a half.'));
    } catch (e) {
      const t = String((e && e.message) || e || '');
      M.busy = false;
      say(/reject|cancel|abort|denied|User/i.test(t) && !/Checked just before/.test(t) ? 'Cancelled in the wallet – nothing was changed.' : 'Not sent: ' + (/^Checked just before/.test(t) ? t : K().esc(t)), true);
    }
  }
  window.YICCORE = { render, count, load: () => Promise.all([loadSamples(), loadMaths()]), plan: () => ({ finish: (M.fcalls || []).slice(), take: (M.calls || []).map((c) => ({ lot: c.e.lot, ent: c.e.ent, rock: c.e.rock, res: c.r, drillFrom: c.st.id, crew: c.crew.id, crewName: c.crew.name })) }) };
})();
