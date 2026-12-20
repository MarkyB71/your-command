/* 🍽 Feed the crews first – ONE shared section for every Logistics Hub page that can feed a crew in the same approval
   (Mark, 2 Dec 2026: "Should we be looking at these sections as a shared section pages use, like we did for the viewscreen?")
   Used by ⛏ Mining, 🧪 Core samples, 🏭 Production (moves crew + process crew), Cargo bay › Load (moving crew) and
   the Hub's own make/move steps (dock.js). Change it here and it changes everywhere.

   LIVE 2 Dec 2026. Since 20 Dec: one small tick box line (beside the crew drop-down via pickers.js, or one line per crew),
   and fit() asks the game (foodmax.php) for each crew's real limit just before the wallet.
   Rules (same everywhere):
   - A crew at 95% fed or more needs nothing (no line).
   - The game only feeds a crew that's FREE (E6009 crew resting) – a busy crew gets no line.
   - Amount: as much as the game allows (over it = E6030) – fit() sets it from the game; the page's own sum stops 0.5% short.
   - From the biggest Food stock (product 129) in a working storage on the crew's rock, shared out between crews.
   - The tick box starts ticked only when the crew is 60% fed or less (Mark, 2 Dec 2026); the player can always change it.
*/
(function () {
  'use strict';
  const K = () => window.YICDOCK;
  const FULL = 0.95, AUTO = 0.6, FOOD = 129;
  const freeNow = (c) => K().crewReady(c) <= Date.now() / 1000;
  const isOn = (state, key, c) => (state[key] != null ? !!state[key] : c.food <= AUTO);

  // a Food pool for one approval, so two crews on the same rock don't count the same Food twice
  function pool() {
    const P = {};
    return (rock) => {
      if (!P[rock]) {
        const k = K(); P[rock] = {};
        k.allB().filter((b) => k.isStore(b) && b.Building.status === 3 && k.rockOf(b) === rock).forEach((b) => { P[rock][b.id] = k.holds(b, FOOD); });
      }
      return P[rock];
    };
  }

  // would this crew be fed (for planning at full speed) – free, under 95%, ticked (or ticked by default), Food on its rock
  function will(c, rock, state, key, food) {
    if (!c || c.food >= FULL || !freeNow(c) || !isOn(state, key, c)) return false;
    return Object.values(food(rock)).some((v) => v > 0);
  }

  /* One crew's feed line.
     o = { c, rock, food: pool(), state, key, attr: 'data-…' name for the tick box, note: ' · 3 samples', noName: true beside a drop-down }
     returns { html, call } – call is the ResupplyFood action when the box is ticked, else null */
  function row(o) {
    const k = K(), c = o.c, esc = k.esc, note = o.note || '';
    if (!c) return { html: '', call: null };
    // 🍽 one tick box line (Mark, 20 Dec 2026 – LIVE): nothing when the crew is 95%+ fed or busy (the game only feeds a free crew)
    if (c.food >= FULL || !freeNow(c)) return { html: '', call: null };
    // FEEDGAP: stop 0.5% short – a fallback only; fit() below sets the real amount from the game just before the wallet
    const fr = o.food(o.rock), need = Math.max(0, Math.floor(c.mates * 1000 * 0.995) - Math.ceil(c.mates * 1000 * c.food));
    const sid = Object.keys(fr).filter((id) => fr[id] > 0).sort((a, b) => fr[b] - fr[a])[0];
    const src = sid && k.allB().find((b) => b.id === +sid);
    const f = src && need > 0 ? { src: src.id, give: Math.min(need, fr[sid]), crew: c.id } : null;
    const tick = isOn(o.state, o.key, c);
    if (f) fr[sid] -= f.give;
    // o.noName: beside a crew drop-down (no name, inline); otherwise its own line with the crew's name
    const who = o.noName ? '' : esc(c.name) + ' ', wrap = o.noName ? (x) => x : (x) => '<div style="margin:6px 0">' + x + '</div>';
    return {
      call: f && tick ? f : null,
      html: wrap(f ? `<label style="margin:0 0 0 ${o.noName ? 10 : 0}px;white-space:nowrap" title="${k.tonnes(f.give)} Food from ${esc(k.nm(src))}"><input type="checkbox" ${o.attr}="${esc(String(o.key))}"${tick ? ' checked' : ''}> 🍽 Feed ${who}first <span class="src">(${k.tonnes(f.give)} Food${note})</span></label>`
        : `<span class="src" style="margin-left:${o.noName ? 10 : 0}px">${who ? who + '– ' : ''}no Food on ${esc(o.rock)} to feed</span>`)
    };
  }

  // several crews → { html (the lines), calls }
  function rows(list, base) {
    const food = base.food || pool(), out = list.map((x) => row(Object.assign({}, base, x, { food })));
    return { html: out.map((r) => r.html).join(''), calls: out.map((r) => r.call).filter(Boolean) };
  }

  // the whole card: 🍽 Feed the crews + the shared hint
  function card(linesHtml, what, n) {
    if (!linesHtml) return '';
    return `<div class="card"><h2><span class="n">${n || '🍽'}</span>Feed the crews</h2>${linesHtml}<div class="hint">Feeding goes in the same wallet approval, before ${what || 'the rest'}. Well-fed crews work faster. A box is ticked for you only when the crew is 60% fed or less.</div></div>`;
  }

  // tick boxes → state[key], then redraw
  function wire(host, attr, state, re) {
    host.querySelectorAll('[' + attr + ']').forEach((x) => x.addEventListener('change', () => { state[x.getAttribute(attr)] = x.checked; re(); }));
  }

  /* 🍽 FOODMAX (Mark, 20 Dec 2026 – LIVE 20 Dec, tested on ?beta=1: "so we know they are full"): just before the wallet opens, ask the game
     (foodmax.php simulates the feed – nothing sent) for the most each crew can really take, and set each feed to it.
     list = [{ crew, src, give }] – changed in place; a crew that can take nothing is taken out of the list.
     If the check can't be done the page's own amount is kept (with the 0.5% gap). */
  async function fit(list) {
    if (!list || !list.length) return { ok: false };
    const k = K();
    try {
      const r = await fetch('foodmax.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ wallet: k.D().wallet, feeds: list.map((f) => ({ crew: f.crew, src: f.src, slot: k.SLOT, give: f.give })) }) }).then((x) => (x.ok ? x.json() : null));
      if (!r || !Array.isArray(r.fit) || r.fit.length !== list.length) return { ok: false };
      const drop = [];
      r.fit.forEach((x, i) => { if (x.max == null) return; if (x.max > 0) list[i].give = x.max; else drop.push(i); });
      drop.reverse().forEach((i) => list.splice(i, 1));
      return { ok: true, fit: r.fit };
    } catch (e) { return { ok: false }; }
  }

  window.YICFEEDBOX = { FULL, AUTO, pool, will, row, rows, card, wire, isOn, fit };
})();
