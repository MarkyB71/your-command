/* 🚀 Supply Run (was Shopping list – renamed by Mark 5 Dec) – the Bridge (Mark, 5 Dec 2026) – TEST on ?beta=1
   "Everything you're short of, across your plans and rocks, in one list."
   Mark's choices: needs come from Production plans, Skippys Sticky Wall boxes, the Construction planner and planned
   sites – each with a tick box; its own gold button on the Bridge (opens on the viewscreen); for each short item ALL the
   ways to get it (mine, make, fly in from your other rocks, buy at a market); by rock or all rocks together (a switch).
   Read only – nothing is sent to the game. Choices saved in this browser only. */
(function () {
  'use strict';
  if (!(/[?&]beta=1\b/.test(location.search) || window.__YICBETA)) return;
  const SKEY = 'sk_shop';
  const get = () => { try { return Object.assign({ src: { plans: 1, wall: 1, bp: 1, sites: 1 }, view: 'rock' }, JSON.parse(localStorage.getItem(SKEY) || '{}')); } catch (e) { return { src: { plans: 1, wall: 1, bp: 1, sites: 1 }, view: 'rock' }; } };
  const put = (o) => { try { localStorage.setItem(SKEY, JSON.stringify(o)); } catch (e) {} };
  let OPEN = false, keepTop = 0, selfClick = false;
  const Y = () => window.YIC || {};
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  const CSS = `.shop-btn{all:unset;box-sizing:border-box;position:absolute;z-index:4;left:5%;top:14px;cursor:pointer;padding:5px 12px;border-radius:7px;border:1px solid #ffd24a;background:rgba(20,16,4,.85);color:#ffd24a;font:700 11px/1.2 system-ui,sans-serif;letter-spacing:.14em;text-transform:uppercase;box-shadow:0 0 12px -2px rgba(255,210,74,.6)}
.shop-btn:hover,.shop-btn:focus-visible,.shop-btn.on{background:#ffd24a;color:#1a1400}
.brs-shop{position:relative;height:clamp(320px,52vh,600px);overflow:auto;padding:46px 16px 14px;clip-path:polygon(3% 0,97% 0,100% 12%,100% 100%,0 100%,0 12%);background:repeating-linear-gradient(0deg,rgba(255,210,74,.03) 0 1px,transparent 1px 3px),radial-gradient(ellipse at 50% 0,#1a1608,#05080d 75%);font-size:13px;scrollbar-color:#2c3a4c transparent}
.brs-shop h2{font-size:16px;color:#ffd24a;letter-spacing:.04em;margin:14px 0 6px}
.brs-shop .sh-bar{display:flex;flex-wrap:wrap;gap:8px 18px;align-items:center;justify-content:flex-start;margin:0 0 8px}
.brs-shop .sh-bar label{display:inline-flex!important;flex:none!important;width:auto!important;gap:6px;align-items:center;color:#c4cdd9;cursor:pointer;margin:0!important;padding:0!important;white-space:nowrap}
.brs-shop .sh-bar input{flex:none!important;width:16px!important;min-width:0!important;height:16px;margin:0!important;padding:0!important;cursor:pointer}
.brs-shop .sh-seg{display:inline-flex;margin-left:auto}
.brs-shop .sh-seg button{all:unset;cursor:pointer;padding:4px 10px;border:1px solid #6b5a24;color:#c4cdd9;font-size:12px}
.brs-shop .sh-seg button:first-child{border-radius:6px 0 0 6px}.brs-shop .sh-seg button:last-child{border-radius:0 6px 6px 0;border-left:0}
.brs-shop .sh-seg button.on{background:#ffd24a;color:#1a1400;border-color:#ffd24a}
.brs-shop table{width:100%;border-collapse:collapse}
.brs-shop th{text-align:left;color:#8b9ab0;font-weight:600;font-size:12px;padding:4px 6px;border-bottom:1px solid #2a3648}
.brs-shop td{padding:6px;border-bottom:1px solid #1c2633;vertical-align:top}
.brs-shop td.num,.brs-shop th.num{text-align:right;white-space:nowrap}
.brs-shop .sh-short{color:#ff8a6b;font-weight:700}
.brs-shop .sh-src{color:#8b9ab0;font-size:11px;margin-top:2px}
.brs-shop .sh-way{display:block;margin:1px 0}
.brs-shop .sh-dim{color:#8b9ab0}
.brs-shop .sh-hint{color:#8b9ab0;font-size:12px;margin:4px 0 8px}
.brs-shop .sh-ok{color:#3fd68a}`;

  // ---------- where the needs come from ----------
  const rockOfB = (b) => (((b.Location || {}).locations || []).find((x) => x.label === 3) || {}).id;
  const procsBy = () => { const m = {}; (window.YICPROCS || []).forEach((r) => { m[r[0]] = r; }); return m; };
  function needs(src) {
    const y = Y(), D = y.D || {}, out = []; // {rock, p, a, from}
    const rockId = (r) => { if (r == null || r === '') return 0; if (/^\d+$/.test(String(r))) return +r; const a = (y.asts || []).find((x) => x.name === r), o = (D.owned || []).find((x) => x.Name && x.Name.name === r); return a ? +a.id : o ? +o.id : 0; };
    const add = (rock, inp, from, mul) => { rock = rockId(rock); if (!rock || !inp) return; for (const p in inp) { const a = inp[p] * (mul || 1); if (a > 0) out.push({ rock, p: String(p), a, from }); } };
    // Production plans (Logistics Hub › Production): inputs for the runs not started yet, leaving out what the plan makes itself
    if (src.plans) {
      let plans = []; try { plans = JSON.parse(localStorage.getItem('sk_prod_plans') || '[]'); } catch (e) {}
      const w = String(D.wallet || '').toLowerCase(), PB = procsBy();
      plans.filter((x) => x && (!x.wallet || x.wallet === w)).forEach((pl) => {
        const made = new Set();
        (pl.steps || []).forEach((st) => { const r = PB[st.name]; if (r) Object.keys(r[3] || {}).forEach((o) => made.add(String(o))); });
        (pl.steps || []).forEach((st, i) => {
          const r = PB[st.name]; if (!r) return;
          const left = Math.max(0, (st.runs || 0) - ((pl.started || {})[i] || []).reduce((t, x) => t + (x.runs || 0), 0));
          if (!left) return;
          const inp = {}; Object.keys(r[2] || {}).forEach((p) => { if (!made.has(String(p))) inp[p] = r[2][p]; });
          add(pl.rock, inp, 'Production plan: ' + (y.pn ? y.pn(pl.p) : 'plan'), left);
        });
      });
    }
    // Skippys Sticky Wall: building boxes and ⚙ process boxes that aren't ticked off
    if (src.wall) {
      let notes = []; try { notes = JSON.parse(localStorage.getItem('sk_captains_log') || '[]'); } catch (e) {}
      const PB = procsBy(), BL = window.YICBL || {};
      (Array.isArray(notes) ? notes : []).forEach((x) => {
        if (!x || x.done || !x.rock) return;
        if (x.kind === 'needs' && BL[x.bld]) add(x.rock, BL[x.bld][1], 'Sticky Wall: ' + BL[x.bld][0]);
        if (x.kind === 'proc' && PB[x.proc]) add(x.rock, PB[x.proc][2], 'Sticky Wall: ⚙ ' + x.proc, Math.max(1, +x.runs || 1));
      });
    }
    // Construction planner (Engineering): what it has picked right now (it doesn't save – open it and pick first)
    if (src.bp && window.YICBPNOW) add(window.YICBPNOW.ast, window.YICBPNOW.inp, 'Construction planner: ' + (window.YICBPNOW.lab || ''));
    // Planned sites in the game: what each building needs, less what's been delivered to the site
    if (src.sites) {
      const BL = window.YICBL || {};
      (D.allB || []).forEach((b) => {
        const B = b.Building; if (!B || B.status !== 1 || !BL[B.buildingType]) return;
        const got = {}; (b.Inventories || []).forEach((i) => (i.contents || []).forEach((c) => { if (c.amount) got[c.product] = (got[c.product] || 0) + c.amount; }));
        const req = BL[B.buildingType][1], left = {}; for (const p in req) { const l = req[p] - (got[p] || 0); if (l > 0) left[p] = l; }
        add(rockOfB(b), left, 'Planned site: ' + ((b.Name && b.Name.name) || BL[B.buildingType][0]));
      });
    }
    return out;
  }

  // ---------- what you have and where to get it ----------
  const stockOf = (rock) => { const y = Y(), i = (y.asts || []).findIndex((a) => +a.id === +rock); return i < 0 ? {} : ((y.tot || [])[i] || {}); };
  const rockName = (id) => { const y = Y(), a = (y.asts || []).find((x) => +x.id === +id), o = ((y.D || {}).owned || []).find((x) => +x.id === +id); return (a && a.name) || (o && o.Name && o.Name.name) || ('Asteroid #' + id); };
  const canMine = (rock, p) => {
    if (+p < 1 || +p > 22) return false;
    const y = Y(), a = ((y.D || {}).owned || []).find((x) => +x.id === +rock), c = (a && a.Celestial) || {};
    if ((c.scanStatus || 0) >= 4 && c.abundances && y.astAbund) return (y.astAbund(c.abundances)[p] || 0) > 0;
    const sp = (y.SPEC || {})[c.celestialType]; return !!(sp && sp[1].includes(+p));
  };
  function sellers(p) {
    const B = window.BELTDATA && window.BELTDATA.data; if (!B || B.err) return null;
    const mk = B.markets || {}, y = Y(), g = (y.PR && y.PR[p] && y.PR[p][2]) || 1000, at = y.PR && y.PR[p] && y.PR[p][3];
    return (B.orders || []).filter((o) => String(o[0]) === p && o[1] === 2 && o[2] > 0 && o[3] > 0).sort((a, b) => a[3] - b[3]).map((o) => {
      const price = at ? (o[3] / 1e6).toLocaleString(undefined, { maximumFractionDigits: 2 }) + ' SWAY each' : (o[3] / 1e6 * 1e6 / g).toLocaleString(undefined, { maximumFractionDigits: 2 }) + ' SWAY/t';
      return { where: (mk[o[4]] && mk[o[4]].ast) || ('Asteroid #' + o[5]), price, amt: o[2] };
    });
  }
  function ways(p, rocks, shortRock) {
    const y = Y(), fq = (a) => (y.fq ? y.fq(p, a) : a), out = [];
    // mine
    const mineOn = rocks.filter((r) => canMine(r, p));
    if (mineOn.length) out.push('⛏ Mine it on ' + mineOn.map((r) => esc(rockName(r))).join(', '));
    // make (not raws)
    if (!(+p >= 1 && +p <= 22) && window.YICFLYIN) {
      rocks.forEach((r) => { const f = window.YICFLYIN(r, p); if (f.make) out.push('🏭 Make it on ' + esc(rockName(r))); else if ((window.YICREC && (window.YICREC.MK[p] || []).length) && f.fly.length && f.fly.length <= 3 && !f.fly.includes(p)) out.push('🏭 Make it on ' + esc(rockName(r)) + ' <span class="sh-dim">– fly in ' + f.fly.map((x) => esc(y.pn ? y.pn(x) : x)).join(', ') + '</span>'); });
    }
    // fly in from your other rocks that have it
    (y.asts || []).forEach((a) => { if (shortRock != null && +a.id === +shortRock) return; const n = +stockOf(a.id)[p] || 0; if (n > 0) out.push('🚀 Fly it in from ' + esc(a.name) + ' <span class="sh-dim">(' + fq(n) + ' there)</span>'); });
    // buy
    const s = sellers(p);
    if (s === null) out.push('<span class="sh-dim">💰 Markets loading…</span>');
    else if (s.length) out.push('💰 Buy at ' + s.slice(0, 3).map((x) => esc(x.where) + ' <span class="sh-dim">(' + x.price + ', ' + fq(x.amt) + ')</span>').join(' · ') + (s.length > 3 ? ' <span class="sh-dim">+ ' + (s.length - 3) + ' more on the Trade Deck</span>' : ''));
    else out.push('<span class="sh-dim">💰 No market is selling it right now</span>');
    return out;
  }

  // ---------- the page ----------
  function table(list, rocks, haveOf, shortRock) {
    const y = Y(), fq = (p, a) => (y.fq ? y.fq(p, a) : a), pn = (p) => (y.pn ? y.pn(p) : p);
    const rows = list.map((x) => ({ ...x, have: haveOf(x.p) })).map((x) => ({ ...x, short: x.a - x.have })).filter((x) => x.short > 1e-9).sort((a, b) => pn(a.p).localeCompare(pn(b.p)));
    const okN = list.length - rows.length;
    if (!rows.length) return '<div class="sh-ok">✓ You have enough of everything' + (list.length ? ' (' + list.length + ' item' + (list.length > 1 ? 's' : '') + ')' : '') + '.</div>';
    return '<table><thead><tr><th>Item</th><th class="num">Need</th><th class="num">Have</th><th class="num">Short</th><th>Ways to get it</th></tr></thead><tbody>' +
      rows.map((x) => '<tr><td><b>' + esc(pn(x.p)) + '</b><div class="sh-src">' + [...new Set(x.from)].map(esc).join('<br>') + '</div></td><td class="num">' + fq(x.p, x.a) + '</td><td class="num">' + fq(x.p, x.have) + '</td><td class="num sh-short">' + fq(x.p, x.short) + '</td><td>' +
        ways(x.p, rocks, shortRock).map((w) => '<span class="sh-way">' + w + '</span>').join('') + '</td></tr>').join('') + '</tbody></table>' +
      (okN ? '<div class="sh-hint">✓ ' + okN + ' other item' + (okN > 1 ? 's' : '') + ' you already have enough of.</div>' : '');
  }
  function sum(list) { const m = {}; list.forEach((x) => { const k = x.p; (m[k] = m[k] || { p: x.p, a: 0, from: [] }).a += x.a; m[k].from.push(x.from + (x.rockN ? ' (' + x.rockN + ')' : '')); }); return Object.values(m); }
  function draw(box) {
    const st = get(), y = Y();
    if (window.BELTDATA && !window.BELTDATA.data) window.BELTDATA.get(() => { if (OPEN && box.isConnected) draw(box); });
    const all = needs(st.src), rocks = [...new Set(all.map((x) => x.rock))].sort((a, b) => rockName(a).localeCompare(rockName(b)));
    const tick = (k, label) => '<label><input type="checkbox" data-shs="' + k + '"' + (st.src[k] ? ' checked' : '') + '>' + label + '</label>';
    let h = '<h2>🚀 Supply Run</h2><div class="sh-hint">Everything your plans still need that you don\'t have in storage, and every way to get it. Nothing is sent to the game.</div>' +
      '<div class="sh-bar">' + tick('plans', 'Production plans') + tick('wall', 'Sticky Wall') + tick('bp', 'Construction planner') + tick('sites', 'Planned sites') +
      '<span class="sh-seg"><button type="button" data-shv="rock"' + (st.view === 'rock' ? ' class="on"' : '') + '>By rock</button><button type="button" data-shv="all"' + (st.view === 'all' ? ' class="on"' : '') + '>All rocks</button></span></div>';
    if (st.src.bp && !window.YICBPNOW) h += '<div class="sh-hint">Construction planner: nothing picked in it right now (it doesn\'t save – pick buildings there first).</div>';
    if (st.src.wall && st.src.sites) h += '<div class="sh-hint">Tip: a Sticky Wall box for a building you\'ve also placed as a planned site counts twice – untick one if so.</div>';
    if (!all.length) h += '<div class="sh-ok">Nothing on the list – tick a source above, or make a plan first.</div>';
    else if (st.view === 'all') {
      const owned = (y.asts || []).map((a) => +a.id);
      const totHave = (p) => (y.tot || []).reduce((t, r) => t + (+r[p] || 0), 0);
      h += '<h2>All rocks</h2>' + table(sum(all.map((x) => ({ ...x, rockN: rockName(x.rock) }))), [...new Set(rocks.concat(owned))], totHave, null);
    } else rocks.forEach((r) => { const s = stockOf(r); h += '<h2>' + esc(rockName(r)) + '</h2>' + table(sum(all.filter((x) => x.rock === r)), [r], (p) => +s[p] || 0, r); });
    box.innerHTML = h;
    box.querySelectorAll('[data-shs]').forEach((e) => e.addEventListener('change', () => { const o = get(); o.src[e.dataset.shs] = e.checked ? 1 : 0; put(o); draw(box); }));
    box.querySelectorAll('[data-shv]').forEach((e) => e.addEventListener('click', () => { const o = get(); o.view = e.dataset.shv; put(o); draw(box); }));
  }

  // ---------- the button and the viewscreen ----------
  function sync() {
    const vs = document.querySelector('.brs-vs'); if (!vs) return;
    if (!document.getElementById('shop-css')) { const s = document.createElement('style'); s.id = 'shop-css'; s.textContent = CSS; document.head.appendChild(s); }
    let b = vs.querySelector('.shop-btn');
    if (!b) { b = document.createElement('button'); b.type = 'button'; b.className = 'shop-btn'; b.textContent = '🚀 Supply Run'; b.title = 'Everything you\'re short of, and where to get it'; b.addEventListener('click', () => { OPEN = !OPEN; sync(); }); vs.appendChild(b); }
    const plate = vs.querySelector('.brs-plate'), map = vs.querySelector(':scope > div:not(.brs-plate):not(.brs-log):not(.brs-shop)');
    let box = vs.querySelector('.brs-shop');
    if (OPEN && vs.querySelector('.brs-log')) { const ch = document.querySelector('.brs-chair'); if (ch) { selfClick = true; ch.click(); selfClick = false; } } // the captain's chair view closes first
    b.classList.toggle('on', OPEN);
    if (OPEN) {
      if (!box) {
        box = document.createElement('div'); box.className = 'brs-shop'; vs.insertBefore(box, plate);
        box.addEventListener('scroll', () => (keepTop = box.scrollTop), { passive: true });
        draw(box); box.scrollTop = keepTop;
      }
      if (map) map.style.display = 'none';
      if (plate) plate.textContent = 'SUPPLY RUN';
    } else if (box) {
      box.remove();
      if (map && !vs.querySelector('.brs-log')) map.style.display = '';
      if (plate && plate.textContent === 'SUPPLY RUN') plate.textContent = 'VIEWSCREEN';
    }
  }
  // the chair opening the workload while the list is open closes the list
  document.addEventListener('click', (e) => { if (OPEN && !selfClick && e.target.closest && e.target.closest('.brs-chair')) { OPEN = false; const vs = document.querySelector('.brs-vs'), box = vs && vs.querySelector('.brs-shop'); if (box) box.remove(); const b = vs && vs.querySelector('.shop-btn'); if (b) b.classList.remove('on'); } }, true);
  setInterval(() => { try { sync(); } catch (e) {} }, 700);
})();
