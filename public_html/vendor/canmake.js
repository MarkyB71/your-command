/* 📋 What can I make? – Logistics Hub › Production – ?beta=1 (Mark, 28 Dec 2026)
   "Anything that can show me everything I can make with the resources available on a selected asteroid."
   Every product, with the most you could make of it from what's on the rock now (storage + deliveries on their way; nothing mined, bought
   or flown in), in buildings you have there. The sums are the planner's own (prodplan.js YICPROD.maxBest, the same as MAX), which tries
   every recipe. Each amount is "if you made only this" – they all share the same stock. Worked out a few products at a time so the page
   never stops, and kept until the stock changes. "Make it" opens it in Simple Make with the amount and recipe filled in. Sends nothing. */
(function () {
  'use strict';
  if (!/[?&]dock=1\b/.test(location.search)) return;
  const K = () => window.YICDOCK;
  const CM = { find: '', all: false, key: '', rows: [], left: 0, job: 0 };

  function start() {
    const k = K(), PP = window.YICPROD, rock = k.S.rock, hold = CM.all ? {} : PP.othersNeed(rock);
    const key = JSON.stringify([rock, hold, PP.onHand()]);
    if (key === CM.key) return;
    CM.key = key; CM.rows = []; const G = PP.reach(), todo = PP.canMakeList(G), job = ++CM.job; CM.left = todo.length;
    const step = () => {
      if (job !== CM.job) return;
      if (k.S.rock !== rock || !document.getElementById('cm-list')) { CM.key = ''; return; } // left the page or the rock: start again next time
      const t = performance.now();
      while (todo.length && performance.now() - t < 25) {
        const p = todo.shift(), x = PP.maxBest(p, hold, G);
        if (x.q) CM.rows.push(Object.assign(x, { p, name: k.pname(p) }));
      }
      CM.left = todo.length; if (!CM.left) CM.rows.sort((a, b) => a.name.localeCompare(b.name));
      list(); if (todo.length) setTimeout(step, 0);
    };
    setTimeout(step, 0);
  }

  function list() {
    const el = document.getElementById('cm-list'); if (!el) return;
    const k = K(), esc = k.esc, f = CM.find.trim().toLowerCase(), on = k.onRock();
    if (CM.left) { el.innerHTML = `<div class="card"><div class="src">⏳ Working it out… ${CM.rows.length} found so far, ${CM.left} still to check.</div></div>`; return; }
    if (!CM.rows.length) { el.innerHTML = `<div class="card"><div class="src">Nothing can be made on ${esc(k.S.rock)} from what’s there now${on.some((b) => (b.Processors || []).length) ? '' : ' – no refinery, factory, shipyard or bioreactor on it'}.</div></div>`; return; }
    const show = CM.rows.filter((x) => !f || [x.name, x.r.name].concat(Object.keys(x.r.inp).map((p) => k.pname(+p))).some((t) => t.toLowerCase().includes(f)));
    const have = (p) => on.filter(k.isStore).reduce((t, b) => t + k.holds(b, p), 0);
    let h = `<div class="card"><div class="src">${f ? `${show.length} of the ` : ''}<b>${CM.rows.length} products</b> you can make on ${esc(k.S.rock)} now. Each amount is if you made <b>only that</b> – they all use the same stock. Room in your stores and how long it takes aren’t counted.</div></div>`;
    [...new Set(show.map((x) => k.FBT[x.r.type]))].sort((a, b) => k.BTN[a].localeCompare(k.BTN[b])).forEach((bt) => {
      const bs = on.filter((b) => b.Building.buildingType === bt), free = bs.filter((b) => k.freeSlot(b)).length, L = show.filter((x) => k.FBT[x.r.type] === bt);
      h += `<div class="card"><h2>${esc(k.BTN[bt])} <span class="src" style="font-size:14px;font-weight:400">· ${L.length} product${L.length === 1 ? '' : 's'} · <span class="${free ? 'ok' : ''}">${free} of ${bs.length} free now</span></span></h2>` +
        `<table><thead><tr><th>Product</th><th class="num">Most you can make</th><th class="num">In storage</th><th>Made by</th><th>Runs out first</th><th></th></tr></thead><tbody>` +
        L.map((x) => { const a = have(x.p); return `<tr><td><b>${esc(x.name)}</b></td><td class="num"><b class="ok">${k.amt(x.p, x.q)}</b></td><td class="num src">${a ? k.amt(x.p, a) : '–'}</td><td>${esc(x.r.name)}${x.steps > 1 ? `<br><span class="src">${x.steps - 1} process${x.steps === 2 ? '' : 'es'} before it</span>` : ''}</td>` +
          `<td>${x.by.slice(0, 2).map((p) => esc(k.pname(p)) + (k.canMine(p) ? ' <span title="You can mine more of it here">⛏</span>' : '')).join(', ') || '–'}</td><td><button type="button" class="dk-shipbtn" data-cmgo="${x.p}" style="cursor:pointer;white-space:nowrap">🏭 Make it ▸</button></td></tr>`; }).join('') + '</tbody></table></div>';
    });
    if (!show.length) h += '<div class="card"><div class="src">Nothing on the list matches.</div></div>';
    el.innerHTML = h;
    el.querySelectorAll('[data-cmgo]').forEach((b) => b.addEventListener('click', () => {
      const x = CM.rows.find((z) => z.p === +b.dataset.cmgo); if (!x) return;
      window.YICPRODGO = { p: x.p, q: x.q, rock: k.S.rock, max: x, hold: CM.all ? {} : window.YICPROD.othersNeed(k.S.rock), all: CM.all }; k.render();
      const sc = document.querySelector('#dk-ov .lb-scr'), s = document.getElementById('pp-find'); if (sc && s) sc.scrollTop += s.closest('.card').getBoundingClientRect().top - sc.getBoundingClientRect().top - 90;
    }));
  }

  function render(el) {
    const k = K(), S = k.S, esc = k.esc, need = Object.keys(window.YICPROD.othersNeed(S.rock));
    S.calls = []; S.startList = []; S.feedCalls = [];
    el.innerHTML = `<div class="card"><h2>📋 What can I make?</h2><div class="row">${window.YICPICK.rock({ id: 'cm-rock', list: k.rocks(), sel: S.rock })}<input type="search" id="cm-find" placeholder="🔍 Product, input or process…" value="${esc(CM.find)}" style="flex:1 1 280px"></div>` +
      (need.length ? `<label style="display:flex;gap:8px;align-items:center;margin-top:10px;cursor:pointer"><input type="checkbox" id="cm-keep"${CM.all ? '' : ' checked'}><span>🤝 Leave what my production plans still need</span></label>` : '') +
      '<div class="hint">⛏ = you can mine more of it here.</div></div><div id="cm-list"></div>';
    const q = (id) => el.querySelector('#' + id);
    q('cm-rock').addEventListener('change', (e) => { S.rock = e.target.value; k.render(); });
    q('cm-find').addEventListener('input', (e) => { CM.find = e.target.value; list(); });
    if (q('cm-keep')) q('cm-keep').addEventListener('change', (e) => { CM.all = !e.target.checked; k.render(); });
    list(); start(); if (CM.left) list();
  }
  window.YICCANMAKE = { render };
})();
