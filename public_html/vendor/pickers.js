/* 👥 Crew picker + 🪨 Rock picker – ONE shared drop-down each for the Logistics Hub tools
   (Mark, 2 Dec 2026: "can you do them all please to test").
   Crew: every crew line reads the same – name · what this tool cares about · fed % (⚠ hungry, slower) · busy until … / ready now.
   Rock: the same list in the same order everywhere, with an "All asteroids" choice where the tool allows it.
   The select keeps the tool's own id, so the tool's own change handler still works.

   LIVE 2 Dec 2026 (tested on ?beta=1). Old per-tool copies removed (tidies 2–20 Dec).

   YICPICK.crew({ id: 'sl-crew', list: cl, sel: SS.crew, info: (c) => 'free distance ×1.20' })
   YICPICK.rock({ id: 'mn-rock', list: rl, sel: M.rock, all: 'All asteroids' })
*/
(function () {
  'use strict';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // 🚫 QUEUE FULL (Mark, 8 Dec 2026 – LIVE 8 Dec, tested on ?beta=1): "grey out crews that can not do the job" – the game won't take a new job
  // from a crew with more than 24 hours already queued, so those crews are greyed out (can't be picked) and say "queue full until …".
  const readyAt = (c) => { try { return (window.YICDOCK && window.YICDOCK.crewReady(c)) || 0; } catch (e) { return 0; } };
  const full = (c) => !!c && readyAt(c) - Date.now() / 1000 > 86400;
  const when = (t) => new Date(t * 1000).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
  function crewLine(c, info) {
    const bits = [];
    const x = info ? info(c) : '';
    if (x) bits.push(x);
    if (c.food != null) bits.push('fed ' + Math.round(c.food * 100) + '%' + (c.fm != null && c.fm < 1 ? ' ⚠ hungry, slower' : ''));
    bits.push(full(c) ? '🚫 queue full until ' + when(readyAt(c) - 86400) : c.busy ? 'busy until ' + c.busy : 'ready now');
    return c.name + ' – ' + bits.join(' · ');
  }
  function crew(o) {
    const sel = `<select id="${o.id}">` + (o.none ? `<option value="">${esc(o.none)}</option>` : '') +
      (o.list || []).map((c) => `<option value="${c.id}"${c.id === o.sel ? ' selected' : ''}${full(c) ? ' disabled' : ''}>${esc(crewLine(c, o.info))}</option>`).join('') + '</select>';
    return sel + (o.feed ? feed({ id: o.id, c: (o.list || []).find((c) => c.id === o.sel), rock: o.feed.rock }) : '');
  }

  /* 🍽 PICKFEED (Mark, 20 Dec 2026 – LIVE 20 Dec, tested on ?beta=1): "this needs to be a default for all things like this … made once and shared".
     Any crew picker given feed: { rock } shows the shared feed box (feedfirst.js) for the picked crew under it.
     YICPICK.feedCalls(id) → [the feed] when ticked, else []. Pages using the hub's approve put it in S.feedCalls;
     pages sending their own approval put YICPICK.feedTx(id) at the front of their calls. Ticking the box fires the
     picker's own change event, so the page redraws the same way as picking a crew.
     YICPICK.feed({ id, c, rock }) – the same box without a drop-down (a page that picks the crew for you). */
  const PF = {}, FST = {};
  function feed(o) {
    PF[o.id] = null;
    const FB = window.YICFEEDBOX;
    if (!FB || !o.c || !o.rock) return '';
    const key = o.id + ':' + o.c.id, r = FB.row({ c: o.c, rock: o.rock, food: FB.pool(), state: FST, key, attr: 'data-pickfeed', noName: true });
    const cand = FB.row({ c: o.c, rock: o.rock, food: FB.pool(), state: { [key]: true }, key, attr: 'data-pickfeed', noName: true }).call; // the feed if ticked
    PF[o.id] = { key, call: r.call, cand };
    return r.html; // nothing when fed or busy – the drop-down line already says so
  }
  const feedCalls = (id) => { const x = PF[id]; return x && x.call ? [x.call] : []; };
  async function feedTx(id) {
    const l = feedCalls(id).map((f) => Object.assign({}, f));
    if (l.length && window.YICFEEDBOX && window.YICFEEDBOX.fit) await window.YICFEEDBOX.fit(l); // 🍽 FOODMAX (LIVE 20 Dec)
    return l.map(window.YICSEND.feed);
  }
  document.addEventListener('change', (e) => {
    const t = e.target; if (!t || !t.matches || !t.matches('[data-pickfeed]')) return;
    const key = t.getAttribute('data-pickfeed'); FST[key] = t.checked;
    const id = key.slice(0, key.lastIndexOf(':')), x = PF[id];
    if (x) x.call = t.checked ? x.cand : null;
    const s = document.getElementById(id); if (s && s.tagName === 'SELECT') s.dispatchEvent(new Event('change'));
  });
  function rock(o) {
    return `<select id="${o.id}">` + (o.all ? `<option value="">${esc(o.all)}</option>` : '') +
      (o.list || []).map((r) => `<option value="${esc(r)}"${r === o.sel ? ' selected' : ''}>${esc(r)}${o.info ? esc(o.info(r)) : ''}</option>`).join('') +
      // o.off = [[rock, why]]: shown greyed out, can't be picked (Mark 21 Dec: "show it but make it not selectable")
      (o.off || []).map(([r, why]) => `<option value="" disabled>${esc(r)}${why ? ' – ' + esc(why) : ''}</option>`).join('') + '</select>';
  }

  /* 🗄 Store picker – ONE shared drop-down for warehouses and tank farms (Mark, 25 Dec 2026). LIVE: Production › Where things go, Use every
     refinery. ?beta=1 since 27 Dec 2026: Simple Make, Mining, Unload a fleet, Storage Management, Empty a storage, Fuel a ship.
     Every line reads the same: name · full now → full afterwards. A store the goods won't fit in is greyed out
     (the picked one never is, so the page can say what's wrong).
     YICPICK.store({ attr: 'data-st="mat"', list, sel, none: '— don’t use one —', after: (b) => % or null, info: (b) => '2.1 km', big: '290px' (at least this wide), max: '230px' (at most) })
     o.fits = (b) => true / false: for goods that may go in part – such a store says "not all fits" but can still be picked. o.tail = text after it.
     o.under = true: a narrow box shows just the picked store's name, with the rest on a line under it. o.group = (b) => heading to list it under.
     o.was = the tool's old drop-down, shown until the new one goes live for it (then take `was` out of the call)
     YICPICK.storePct(b, g, v) → how full, %, with g grams and v volume added (weight or space, whichever is fuller) */
  function storePct(b, g, v) {
    const k = window.YICDOCK, c = k.capOf(b);
    const i = (b.Inventories || []).find((x) => x.slot === k.SLOT && x.status === 1) || { mass: 0, volume: 0 };
    return Math.max(0, Math.max((i.mass + (i.reservedMass || 0) + (g || 0)) / c[0], (i.volume + (i.reservedVolume || 0) + (v || 0)) / c[1]) * 100);
  }
  // rounded for show, but anything over 100 never rounds down to "100%"
  const pctTxt = (n) => (n > 100 ? Math.max(101, Math.round(n)) : Math.round(n)) + '%';
  function store(o) {
    const k = window.YICDOCK;
    if (o.was && !(window.__YICBETA || /[?&]beta=1/.test(location.search))) return o.was;
    let under = '';
    const line = (b) => { const a = o.after ? o.after(b) : null, no = o.fits ? !o.fits(b) : a != null && a > 100, on = b.id === o.sel, now = pctTxt(storePct(b)), then = a == null ? now : pctTxt(o.fits ? Math.max(Math.min(100, a), storePct(b)) : a), i = o.info && o.info(b);
      const more = `${now} full${then === now ? '' : ' → ' + then}${i ? ' · ' + esc(i) : ''}${no ? (o.fits ? ' – not all fits' : ' – won’t fit') : ''}`;
      if (o.under && on) under = `<div class="src">${more}</div>`;
      return `<option value="${b.id}"${on ? ' selected' : ''}${no && !on && !o.fits ? ' disabled' : ''}>${esc(k.nm(b))}${o.under && on ? '' : ' · ' + more}</option>`; };
    const L = o.list || [], G = o.group ? [...new Set(L.map(o.group))].sort((a, b) => a.localeCompare(b)) : [];
    const opts = G.length > 1 ? G.map((g) => `<optgroup label="${esc(g)}">${L.filter((b) => o.group(b) === g).map(line).join('')}</optgroup>`).join('') : L.map(line).join('');
    return `<select${o.id ? ` id="${o.id}"` : ''}${o.attr ? ' ' + o.attr : ''} style="${o.big ? 'min-width:' + o.big + ';' : ''}max-width:${o.max || '100%'}">` + (o.none ? `<option value="">${esc(o.none)}</option>` : '') + opts + '</select>' + under + (o.tail || '');
  }

  /* ⛽ propellant on its way to a ship's tank (ONITSWAY, Mark 27 Dec 2026 – "does not seem right that it shows fuel 2 ships when it then gives the
     reason"): from the delivery list, or what the game holds back in the tank (propR), whichever is more – just after a delivery is
     finished it has left the list while the tank still shows empty. Until either shows, a ship just fuelled is left out (fuelKey =
     what the shared send remembers). null = none, { n: units (0 = just sent), t: arrives (0 = not known) } */
  const PROP = 170;
  const fuelKey = (s) => 'fuel:' + s.id + ':' + (s.prop || 0);
  function propWay(s) {
    const k = window.YICDOCK, l = (k.S.shipInc || []).filter((d) => d[4][1] === s.id), n = l.reduce((t, d) => t + d[5].reduce((u, c) => u + (c[0] === PROP ? c[1] : 0), 0), 0), held = Math.round((s.propR || 0) * 1e6 / (k.grams(PROP) || 1000));
    return n || held ? { n: Math.max(n, held), t: n ? Math.max(...l.map((d) => d[2] || 0)) : 0 } : ['fuelfleet', 'fuelship'].every((q) => window.YICSEND.wasSent(fuelKey(s), q)) ? { n: 0, t: 0 } : null;
  }
  const propHere = (w) => !!(w && w.t && w.t * 1000 <= Date.now()); // arrived, not finished yet
  const propTxt = (w) => (!w ? '' : !w.n ? '⏳ just fuelled – waiting for the game' : window.YICwt(w.n * (window.YICDOCK.grams(PROP) || 1000) / 1000) + (!w.t ? ' on its way – waiting for the game' : propHere(w) ? ' arrived – not finished yet'
    : ' on its way – here ' + new Date(w.t * 1000).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })));
  // the button to Finish all, for what has arrived (goFinish wires it)
  const finBtn = '<div style="margin-top:8px"><button type="button" class="dk-shipbtn" data-gofin style="cursor:pointer">✅ Finish what’s arrived in Finish all ▸</button></div>';
  const goFinish = (el) => el.querySelectorAll('[data-gofin]').forEach((b) => b.addEventListener('click', () => { const k = window.YICDOCK; k.S.mode = 'fin'; k.render(); const sc = document.querySelector('#dk-ov .lb-scr'); if (sc) sc.scrollTop = 0; }));
  window.YICPICK = { fuelKey, propWay, propHere, propTxt, finBtn, goFinish, crew, rock, store, storePct, crewLine, full, feed, feedCalls, feedTx };
})();
