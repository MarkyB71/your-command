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
  const ON = true; // LIVE 2 Dec 2026 (tested on ?beta=1 – Mark approved)
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function crewLine(c, info) {
    const bits = [];
    const x = info ? info(c) : '';
    if (x) bits.push(x);
    if (c.food != null) bits.push('fed ' + Math.round(c.food * 100) + '%' + (c.fm != null && c.fm < 1 ? ' ⚠ hungry, slower' : ''));
    bits.push(c.busy ? 'busy until ' + c.busy : 'ready now');
    return c.name + ' – ' + bits.join(' · ');
  }
  function crew(o) {
    return `<select id="${o.id}">` + (o.none ? `<option value="">${esc(o.none)}</option>` : '') +
      (o.list || []).map((c) => `<option value="${c.id}"${c.id === o.sel ? ' selected' : ''}>${esc(crewLine(c, o.info))}</option>`).join('') + '</select>';
  }
  function rock(o) {
    return `<select id="${o.id}">` + (o.all ? `<option value="">${esc(o.all)}</option>` : '') +
      (o.list || []).map((r) => `<option value="${esc(r)}"${r === o.sel ? ' selected' : ''}>${esc(r)}${o.info ? esc(o.info(r)) : ''}</option>`).join('') + '</select>';
  }

  window.YICPICK = { on: ON, crew, rock, crewLine };
})();
