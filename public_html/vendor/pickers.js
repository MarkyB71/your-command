/* 👥 Crew picker + 🪨 Rock picker – ONE shared drop-down each for the Logistics Hub tools
   (Mark, 2 Dec 2026: "can you do them all please to test").
   Crew: every crew line reads the same – name · what this tool cares about · fed % (⚠ hungry, slower) · busy until … / ready now.
   Rock: the same list in the same order everywhere, with an "All asteroids" choice where the tool allows it.
   The select keeps the tool's own id, so the tool's own change handler still works.

   LIVE 2 Dec 2026 (tested on ?beta=1). The old per-tool code is still there behind `on` – to be removed in a tidy.

   YICPICK.crew({ id: 'sl-crew', list: cl, sel: SS.crew, info: (c) => 'free distance ×1.20' })
   YICPICK.rock({ id: 'mn-rock', list: rl, sel: M.rock, all: 'All asteroids' })
*/
(function () {
  'use strict';
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // 🚫 QUEUE FULL (Mark, 8 Dec 2026 – TEST on ?beta=1): "grey out crews that can not do the job" – the game won't take a new job
  // from a crew with more than 24 hours already queued, so those crews are greyed out (can't be picked) and say "queue full until …".
  const isBeta = () => !!window.__YICBETA || /[?&]beta=1/.test(location.search);
  const readyAt = (c) => { try { return (window.YICDOCK && window.YICDOCK.crewReady(c)) || 0; } catch (e) { return 0; } };
  const full = (c) => isBeta() && !!c && readyAt(c) - Date.now() / 1000 > 86400;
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
    return `<select id="${o.id}">` + (o.none ? `<option value="">${esc(o.none)}</option>` : '') +
      (o.list || []).map((c) => `<option value="${c.id}"${c.id === o.sel ? ' selected' : ''}${full(c) ? ' disabled' : ''}>${esc(crewLine(c, o.info))}</option>`).join('') + '</select>';
  }
  function rock(o) {
    return `<select id="${o.id}">` + (o.all ? `<option value="">${esc(o.all)}</option>` : '') +
      (o.list || []).map((r) => `<option value="${esc(r)}"${r === o.sel ? ' selected' : ''}>${esc(r)}${o.info ? esc(o.info(r)) : ''}</option>`).join('') + '</select>';
  }

  window.YICPICK = { crew, rock, crewLine, full };
})();
