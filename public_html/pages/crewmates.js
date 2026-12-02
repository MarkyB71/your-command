/* Crewmates page – Skippy's Awesome Command Deck (Mark, 2 Dec 2026 – TEST only, ?beta=1)
   Every crewmate in your crews as a card. Click one to see their statistics:
   class, collection, title (department + tier), traits, personality, and what they add
   to each job – next to their crew's total. Nothing here changes the game.
   Bonus maths = the site's own crewMult / CBA tables in app.js (same as Crew planner). */
(function () {
  'use strict';
  const BETA = () => !!window.__YICBETA || /[?&]beta=1/.test(location.search);

  const CLASS_COL = { 1: '#884fff', 2: '#e0282e', 3: '#ff8c1a', 4: '#ffd94f', 5: '#4f90ff' };
  const COLL = { 0: 'Adalian', 1: 'Arvad Specialist', 2: 'Arvad Citizen', 3: 'Arvad Leadership', 4: 'Adalian' };
  const DEPT = { 1: 'Navigation', 2: 'Education', 3: 'Knowledge', 4: 'Medicine', 5: 'Security', 6: 'Logistics', 7: 'Maintenance',
    8: 'Technology', 9: 'Engineering', 10: 'Food Production', 11: 'Food Preparation', 12: 'Arts & Entertainment', 13: 'Management' };
  // Title names from the game's SDK (Crewmate.TITLES), 1–65 = 5 tiers × 13 departments
  const TITLES = [, 'Communications Officer', 'Teaching Assistant', 'Librarian', 'Nurse', 'Public Safety Officer', 'Warehouse Worker',
    'Maintenance Technician', 'Systems Administrator', 'Structural Engineer', 'Farmer', 'Line Cook', 'Artist', 'Block Captain',
    'Observatory Technician', 'Teacher', 'Historian', 'Physician Assistant', 'Security Officer', 'Logistics Specialist', 'Electrician',
    'Software Engineer', 'Life Support Engineer', 'Field Botanist', 'Section Cook', 'Author', 'Delegate',
    'Cartographer', 'Professor', 'Archivist', 'Resident Physician', 'Tactical Officer', 'Warehouse Manager', 'EVA Technician',
    'Embedded Engineer', 'Propulsion Engineer', 'Nutritionist', 'Kitchen Manager', 'Musician', 'Councilor',
    'Navigator', 'Distinguished Professor', 'Curator', 'Physician', 'Intelligence Officer', 'Logistics Manager', 'Facilities Supervisor',
    'Systems Architect', 'Reactor Engineer', 'Plant Geneticist', 'Chef', 'Actor', 'Justice',
    'Chief Navigator', 'Provost', 'Chief Archivist', 'Chief Medical Officer', 'Head of Security', 'Chief Logistics Officer', 'Chief Steward',
    'Chief Technology Officer', 'Head of Engineering', 'Chief Botanist', 'Chief Cook', 'Entertainment Director', 'High Commander',
    'Adalian Prime Councilor', 'First Generation'];
  // Personality (cosmetic) traits from the SDK (Crewmate.TRAITS)
  const COS = { 1: 'Survival', 2: 'Service', 3: 'Glory', 4: 'Command', 5: 'Adventurous', 6: 'Ambitious', 7: 'Arrogant', 8: 'Cautious',
    9: 'Creative', 10: 'Curious', 11: 'Fierce', 12: 'Flexible', 13: 'Frantic', 14: 'Hopeful', 15: 'Independent', 16: 'Irrational',
    17: 'Loyal', 18: 'Pragmatic', 19: 'Rational', 20: 'Reckless', 21: 'Regressive', 22: 'Serious', 23: 'Steadfast',
    24: 'Council Loyalist', 25: 'Council Moderate', 26: 'Independent Moderate', 27: 'Independent Radical',
    33: 'Optimistic', 34: 'Thoughtful', 35: 'Pessimistic', 36: 'Righteous', 37: 'Communal', 38: 'Impartial', 39: 'Enterprising', 40: 'Opportunistic' };

  const CSS = `
.cm-bar{display:flex;flex-wrap:wrap;gap:8px 14px;align-items:center;justify-content:center;margin:0 0 12px}
.cm-bar select,.cm-bar input{font-size:15px;padding:5px 8px}
.cm-chips{display:flex;flex-wrap:wrap;gap:6px;justify-content:center;margin:0 0 12px}
.cm-chip{all:unset;cursor:pointer;padding:4px 12px;border-radius:14px;border:1px solid var(--cc);color:#e6ebf2;font-size:13px;background:#0b0d08}
.cm-chip.on{background:var(--cc);color:#000;font-weight:700}
.cm-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(130px,1fr));gap:10px}
.cm-card{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:center;text-align:center;gap:3px;padding:6px;border:1px solid #38361f;border-radius:8px;background:#110f06;font-size:12px;line-height:1.3;transition:border-color .15s,box-shadow .15s}
.cm-card:hover,.cm-card:focus-visible{border-color:#ffff00;box-shadow:0 0 12px -3px #ffff00}
.cm-card img{width:100%;aspect-ratio:3/4;object-fit:cover;object-position:50% 0;border-radius:6px;border:2px solid var(--cc);box-sizing:border-box;background:#000}
.cm-card b{color:#fffbd0;font-size:13px;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cm-card .k{color:var(--cc);font-weight:600}
.cm-card .t{color:#a8a68a;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.cm-h{text-align:center;margin:16px 0 8px;color:#fff59a;font-size:15px}
.cm-one{display:flex;flex-wrap:wrap;gap:18px;justify-content:center;border:1px solid #38361f;border-top:3px solid var(--cc);border-radius:10px;background:#0b0d08;padding:14px;margin:0 0 14px}
.cm-one .pic{width:220px;flex:none;text-align:center}
.cm-one .pic img{width:220px;aspect-ratio:3/4;object-fit:cover;object-position:50% 0;border-radius:8px;border:3px solid var(--cc);background:#000;box-sizing:border-box}
.cm-one .info{flex:1 1 360px;min-width:0}
.cm-one h3{margin:0 0 4px;font-size:22px;color:#fffbd0}
.cm-st{display:grid;grid-template-columns:auto 1fr;gap:4px 14px;font-size:15px;margin:8px 0 12px}
.cm-st span:nth-child(odd){color:#a8a68a}
.cm-sec{margin:12px 0 4px;color:#fff59a;font-weight:700;font-size:14px;letter-spacing:.06em;text-transform:uppercase}
.cm-tbl{width:100%;border-collapse:collapse;font-size:14px}
.cm-tbl th{text-align:left;color:#a8a68a;font-weight:600;padding:4px 6px;border-bottom:1px solid #38361f}
.cm-tbl td{padding:4px 6px;border-top:1px solid #1c1b0e}
.cm-tbl .n{text-align:right;white-space:nowrap}
.cm-up{color:#3fd68a;font-weight:600}.cm-dn{color:#ff6b6b;font-weight:600}.cm-mu{color:#a8a68a}
.cm-nav{display:flex;gap:8px;justify-content:center;margin:0 0 10px}
.cm-nav button{font-size:15px;padding:5px 12px;cursor:pointer}`;

  const S = window.cmS = window.cmS || { sort: 'c', cls: 0, arv: false, q: '', open: null };
  const pct = (v) => { const p = Math.round((v - 1) * 1000) / 10; return p === 0 ? 'standard' : (p > 0 ? '+' : '−') + Math.abs(p) + '%'; };
  const pcol = (v) => (v > 1.0001 ? 'cm-up' : v < 0.9999 ? 'cm-dn' : 'cm-mu');
  const titleInfo = (x) => {
    const t = x.title;
    if (!(t >= 1 && t <= 65)) return { name: TITLES[t] || 'No title', dept: null, tier: 0 };
    return { name: TITLES[t], dept: (t - 1) % 13 + 1, tier: Math.floor((t - 1) / 13) + 1 };
  };

  function allMates(Y) {
    const D = Y.D, cm = D.crewmates || {}, out = [];
    (D.crewList || []).forEach((c) => (c.roster || []).forEach((id) => {
      out.push({ id, name: (c.mn && c.mn[id]) || ('Crewmate #' + id), x: cm[id] || {}, crew: c });
    }));
    return out;
  }

  // What one crewmate adds to each job (title + traits), next to the crew's total (crewMult, as Crew planner)
  function jobs(m, Y) {
    const x = m.x, cm = Y.D.crewmates || {}, CM = Y.crewMult, CMT = Y.CMT || {};
    const ros = (m.crew.roster || []).map((id) => cm[id]);
    return (Y.CBJ || []).map(([aid, label]) => {
      try {
        const base = CM(aid, [{ class: x.class }]);
        const cls = base > CM(aid, [{ class: -1 }]) + 1e-9;
        const add = CM(aid, [x]) / base - 1;
        const why = [];
        if (x.title && CM(aid, [{ class: x.class, title: x.title, coll: x.coll }]) > base + 1e-9) why.push('title');
        (x.impactful || []).forEach((i) => { if (CM(aid, [{ class: x.class, impactful: [i] }]) > base + 1e-9) why.push((CMT[i] || [])[0] || 'trait'); });
        if (add < 1e-9 && !cls) return null;
        return { label, add: add > 1e-9 ? add : 0, why, cls, crew: CM(aid, ros) };
      } catch (e) { return null; }
    }).filter(Boolean);
  }

  function detail(m, Y, list) {
    const esc = Y.esc, x = m.x, ti = titleInfo(x), cc = CLASS_COL[x.class] || '#6b7a90', CMC = Y.CMC || {};
    const i = list.findIndex((y) => y.id === m.id);
    const cos = (x.cosmetic || []).filter((t) => COS[t]);
    const drive = cos.filter((t) => t <= 4).map((t) => COS[t]);
    const pol = cos.filter((t) => t >= 24 && t <= 27).map((t) => COS[t]);
    const pers = cos.filter((t) => (t > 4 && t < 24) || t >= 33).map((t) => COS[t]);
    const imp = (x.impactful || []).map((t) => (Y.CMT || {})[t]).filter(Boolean);
    const J = jobs(m, Y);
    let h = '<div class="cm-nav"><button type="button" data-cm="back">◂ All crewmates</button>' +
      '<button type="button" data-cm="prev"' + (i > 0 ? '' : ' disabled') + '>‹ Previous</button>' +
      '<button type="button" data-cm="next"' + (i >= 0 && i < list.length - 1 ? '' : ' disabled') + '>Next ›</button></div>';
    h += '<div class="cm-one" style="--cc:' + cc + '"><div class="pic"><img data-face="' + m.id + '" src="cimg.php?id=' + m.id + '" alt="">' +
      '<div class="cm-mu" style="margin-top:6px">' + (i + 1) + ' of ' + list.length + '</div></div><div class="info">' +
      '<h3>' + esc(m.name) + ' <span class="cm-mu" style="font-size:14px;font-weight:normal">#' + esc(m.id) + '</span>' +
      (window.GL ? window.GL('/crewmate/' + m.id, 'Open this crewmate in the game') : '') + '</h3>' +
      '<div class="cm-st">' +
      '<span>Class</span><b style="color:' + cc + '">' + esc(CMC[x.class] || '–') + '</b>' +
      '<span>Collection</span><span>' + esc(COLL[x.coll] || '–') + '</span>' +
      (x.title ? '<span>Title</span><span>' + esc(ti.name) + (ti.dept ? ' <span class="cm-mu">· ' + esc(DEPT[ti.dept]) + ' · tier ' + ti.tier + ' of 5' +
        (x.coll === 1 ? ' (+½ tier as an Arvad Specialist)' : '') + '</span>' : '') + '</span>' : '') +
      '<span>Crew</span><span>' + esc(m.crew.name) + (window.GL ? window.GL('/crew/' + m.crew.id, 'Open this crew in the game') : '') + '</span>' +
      '<span>Where</span><span>' + esc(m.crew.ast || '–') + (m.crew.place ? ' <span class="cm-mu">· ' + esc(m.crew.place) + '</span>' : '') + '</span>' +
      '</div>';
    h += '<div class="cm-sec">Traits that help</div>' + (imp.length
      ? imp.map((t) => '<div><b>' + esc(t[0]) + '</b> – ' + esc(t[1]) + '</div>').join('')
      : '<div class="cm-mu">None</div>');
    h += '<div class="cm-sec">Personality</div><div>' +
      (drive.length ? '<span class="cm-mu">Drive:</span> ' + esc(drive.join(', ')) + '<br>' : '') +
      (pers.length ? '<span class="cm-mu">Nature:</span> ' + esc(pers.join(', ')) + '<br>' : '') +
      (pol.length ? '<span class="cm-mu">Politics:</span> ' + esc(pol.join(', ')) : '') +
      (!cos.length ? '<span class="cm-mu">Not known</span>' : '') + '</div>';
    h += '<div class="cm-sec">What they add to each job</div>';
    if (!J.length) h += '<div class="cm-mu">This crewmate doesn\'t change any job bonus.</div>';
    else {
      h += '<table class="cm-tbl"><tr><th>Job</th><th class="n">This crewmate</th><th class="n">Whole crew</th></tr>' +
        J.map((j) => '<tr><td>' + esc(j.label) + '</td><td class="n">' +
          (j.add ? '<span class="cm-up">+' + (Math.round(j.add * 1000) / 10) + '%</span> <span class="cm-mu">(' + esc(j.why.join(', ')) + ')</span>' : '') +
          (j.cls ? (j.add ? '<br>' : '') + '<span style="color:' + cc + '">counts as a ' + esc(CMC[x.class] || '') + '</span>' : '') +
          '</td><td class="n ' + (j.crew == null ? 'cm-mu' : pcol(j.crew)) + '">' + (j.crew == null ? '–' : pct(j.crew)) + '</td></tr>').join('') + '</table>' +
        '<div class="cm-mu" style="font-size:12px;margin-top:6px">"Counts as a …" – crews get their class bonus for that job from how many crewmates of the class they have. ' +
        'Whole crew = this crew\'s total for the job, the same maths as the Crew planner.</div>';
    }
    h += '</div></div>';
    return h;
  }

  function card(m, esc) {
    const x = m.x, cc = CLASS_COL[x.class] || '#6b7a90', ti = titleInfo(x);
    return '<button type="button" class="cm-card" data-id="' + m.id + '" style="--cc:' + cc + '" title="See ' + esc(m.name) + '\'s statistics">' +
      '<img data-face="' + m.id + '" src="cimg.php?id=' + m.id + '&s=1" alt="" loading="lazy">' +
      '<b>' + esc(m.name) + '</b><span class="k">' + esc((window.YIC.CMC || {})[x.class] || '') + '</span>' +
      (x.title ? '<span class="t">' + esc(ti.name) + '</span>' : '') + '</button>';
  }

  const SORTS = {
    c: ['Crew', (a, b) => String(a.crew.name).localeCompare(String(b.crew.name)) || a.id - b.id, (m) => m.crew.name + (m.crew.ast ? ' · ' + m.crew.ast : '')],
    n: ['Name A–Z', (a, b) => a.name.localeCompare(b.name), null],
    k: ['Class', (a, b) => (a.x.class || 9) - (b.x.class || 9) || a.name.localeCompare(b.name), (m) => (window.YIC.CMC || {})[m.x.class] || 'Unknown'],
    t: ['Title tier (highest first)', (a, b) => titleInfo(b.x).tier - titleInfo(a.x).tier || a.name.localeCompare(b.name), (m) => { const t = titleInfo(m.x).tier; return t ? 'Tier ' + t : 'No tier'; }],
    d: ['Department', (a, b) => String(DEPT[titleInfo(a.x).dept] || '~').localeCompare(String(DEPT[titleInfo(b.x).dept] || '~')) || a.name.localeCompare(b.name), (m) => DEPT[titleInfo(m.x).dept] || 'No department']
  };

  function drawCrewmates(main) {
    const Y = window.YIC; if (!Y || !Y.D) return;
    const esc = Y.esc;
    if (!document.getElementById('cmCSS')) { const st = document.createElement('style'); st.id = 'cmCSS'; st.textContent = CSS; document.head.appendChild(st); }

    const astSel = document.querySelector('#ast'), ai = astSel ? astSel.value : '';
    const astName = ai === '' || !Y.asts || !Y.asts[+ai] ? null : Y.asts[+ai].name;
    const q = S.q.trim().toLowerCase();
    const every = allMates(Y).filter((m) => !astName || m.crew.ast === astName);
    const isArv = (m) => [1, 2, 3].includes(m.x.coll);
    const list = every.filter((m) => (!S.cls || m.x.class === S.cls) && (!S.arv || isArv(m)) &&
      (!q || [m.name, m.crew.name, TITLES[m.x.title]].some((v) => String(v || '').toLowerCase().includes(q))))
      .sort(SORTS[S.sort] ? SORTS[S.sort][1] : SORTS.c[1]);

    let h = '';
    const open = S.open != null && list.find((m) => m.id === S.open);
    if (open) h = detail(open, Y, list);
    else {
      S.open = null;
      const CMC = Y.CMC || {}, n = {};
      const pool = S.arv ? every.filter(isArv) : every; // class counts follow the Arvad button
      pool.forEach((m) => { n[m.x.class] = (n[m.x.class] || 0) + 1; });
      h += '<div class="note" style="padding:0 0 10px;text-align:center">' + every.length + ' crewmates' + (astName ? ' on <b>' + esc(astName) + '</b>' : '') + ' · click one to see their statistics</div>';
      h += '<div class="cm-chips"><button type="button" class="cm-chip' + (!S.cls ? ' on' : '') + '" data-cls="0" style="--cc:#fff59a">All ' + pool.length + '</button>' +
        [1, 2, 3, 4, 5].map((k) => '<button type="button" class="cm-chip' + (S.cls === k ? ' on' : '') + '" data-cls="' + k + '" style="--cc:' + CLASS_COL[k] + '">' + esc(CMC[k]) + 's ' + (n[k] || 0) + '</button>').join('') +
        '<span style="width:14px"></span><button type="button" class="cm-chip' + (S.arv ? ' on' : '') + '" id="cmArv" style="--cc:#e6ebf2" title="Only the original Arvad crew (the ones with titles)">Arvad ' + every.filter(isArv).length + '</button></div>';
      h += '<div class="cm-bar"><label><b>Sort by:</b> <select id="cmSort">' + Object.keys(SORTS).map((k) => '<option value="' + k + '"' + (k === S.sort ? ' selected' : '') + '>' + SORTS[k][0] + '</option>').join('') +
        '</select></label><input id="cmQ" type="search" placeholder="Find a name, crew or title" value="' + esc(S.q) + '" style="width:230px"></div>';
      if (!list.length) h += '<div class="note" style="text-align:center">No crewmates match.</div>';
      const g = SORTS[S.sort] && SORTS[S.sort][2];
      let last = null, grid = '';
      list.forEach((m) => {
        const k = g ? g(m) : '';
        if (g && k !== last) { if (last !== null) grid += '</div>'; grid += '<div class="cm-h">' + esc(k) + '</div><div class="cm-grid">'; last = k; }
        grid += card(m, esc);
      });
      h += g ? grid + (last !== null ? '</div>' : '') : '<div class="cm-grid">' + grid + '</div>';
    }
    main.innerHTML = h;
    if (Y.fillFacesIn) Y.fillFacesIn(main);

    main.querySelectorAll('.cm-card').forEach((b) => b.addEventListener('click', () => { S.open = +b.dataset.id; drawCrewmates(main); main.scrollIntoView({ block: 'start' }); }));
    const ar = main.querySelector('#cmArv'); if (ar) ar.addEventListener('click', () => { S.arv = !S.arv; drawCrewmates(main); });
    main.querySelectorAll('.cm-chip[data-cls]').forEach((b) => b.addEventListener('click', () => { S.cls = +b.dataset.cls; drawCrewmates(main); }));
    const so = main.querySelector('#cmSort'); if (so) so.addEventListener('change', (e) => { S.sort = e.target.value; drawCrewmates(main); });
    const qi = main.querySelector('#cmQ');
    if (qi) qi.addEventListener('input', (e) => { S.q = e.target.value; const p = e.target.selectionStart; drawCrewmates(main); const n2 = main.querySelector('#cmQ'); if (n2) { n2.focus(); try { n2.setSelectionRange(p, p); } catch (er) {} } });
    main.querySelectorAll('[data-cm]').forEach((b) => b.addEventListener('click', () => {
      const i = list.findIndex((m) => m.id === S.open), a = b.dataset.cm;
      if (a === 'back') S.open = null;
      else if (a === 'prev' && i > 0) S.open = list[i - 1].id;
      else if (a === 'next' && i < list.length - 1) S.open = list[i + 1].id;
      drawCrewmates(main);
    }));
  }

  window.PAGES = window.PAGES || {};
  window.PAGES.CM = drawCrewmates;

  // Crew Quarters console "Crewmates" – TEST only for now (?beta=1). Added like Trade deliveries (pages/deliveries.js).
  if (!BETA()) return;
  {
    const hook = () => {
      const main = document.getElementById('main'), after = document.getElementById('vQ') || document.getElementById('vC');
      if (!main || !after || document.getElementById('vCM')) return;
      const b = document.createElement('button');
      b.id = 'vCM'; b.textContent = 'Crewmates';
      after.after(b);
      b.addEventListener('click', () => {
        document.querySelectorAll('button.on').forEach((y) => y.classList.remove('on'));
        try { window.YIC.view = 'M'; } catch (e) {}
        b.className = 'on';
        drawCrewmates(main);
      });
    };
    document.addEventListener('click', (e) => {
      const t = e.target.closest && e.target.closest('button[id^="v"]'), b = document.getElementById('vCM');
      if (t && b && t !== b) b.className = '';
    }, true);
    setInterval(hook, 700);
    // redraw when the rock drop-down changes while this page is open
    setInterval(() => {
      const a = document.getElementById('ast');
      if (a && !a.dataset.cm) { a.dataset.cm = 1; a.addEventListener('change', () => { const b = document.getElementById('vCM'); if (b && b.className === 'on') { S.open = null; setTimeout(() => drawCrewmates(document.getElementById('main')), 0); } }); }
    }, 1000);
  }
})();
