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
    const k = window.YICDOCK, l = feedCalls(id).map((f) => Object.assign({}, f));
    if (l.length && window.YICFEEDBOX && window.YICFEEDBOX.fit) await window.YICFEEDBOX.fit(l); // 🍽 FOODMAX (LIVE 20 Dec)
    return l.map((f) => ({ contract_address: k.DISPATCHER, entry_point: 'run_system', calldata: [k.short('ResupplyFood'), '0x6', '0x5', k.hex(f.src), k.hex(k.SLOT), k.hex(f.give), '0x1', k.hex(f.crew)] }));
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

  window.YICPICK = { crew, rock, crewLine, full, feed, feedCalls, feedTx };
})();
