/* ✅ Approve – ONE shared Approve button for every Logistics Hub tool that sends actions to the game
   (Mark, 2 Dec 2026: "can you do them all please to test"). Same look everywhere: the big orange Approve button,
   "WAITING FOR YOUR WALLET…" while the wallet is open, the "Just sent" note, "Nothing is sent until you approve it in
   your wallet", and the message box the tool writes into while it sends (its id stays the tool's own, e.g. sl-msg).

   LIVE 2 Dec 2026 (tested on ?beta=1). The old per-tool code is still there behind `on` – to be removed in a tidy.

   h += YICAPPROVE.html({ id: 'sl-go', label: '🚀 Approve – load 3 moves', can, busy, wait, waitTxt, notes: '<div class="hint">…</div>',
                          msgId: 'sl-msg', msg, msgErr, style: 'margin-top:10px' });
*/
(function () {
  'use strict';
  const ON = true; // LIVE 2 Dec 2026 (tested on ?beta=1 – Mark approved)
  const JUST = 'Just sent – wait a moment, then ↻ Check the game again.';

  function html(o) {
    const can = !!o.can && !o.busy && !o.wait && !o.hold;
    const label = o.busy ? 'WAITING FOR YOUR WALLET…' : o.hold ? o.hold : o.label; // hold: e.g. 'WAITING FOR THE GAME…' until the last approval shows
    const note = (o.wait ? `<span style="color:var(--amber)">${o.waitTxt || JUST}</span> ` : '') + (o.pre || '') + 'Nothing is sent until you approve it in your wallet.';
    return `<button type="button" class="approve" id="${o.id}"${o.style ? ` style="${o.style}${can ? '' : ';opacity:.5;cursor:not-allowed'}"` : can ? '' : ' style="opacity:.5;cursor:not-allowed"'}${can ? '' : ' disabled'}>${label}</button>` +
      (o.notes || '') + `<div class="hint">${note}</div>` +
      (o.msgId ? `<div id="${o.msgId}" class="hint" style="display:${o.msg ? 'block' : 'none'};margin-top:10px;padding:10px 12px;border-radius:8px;border:1px solid ${o.msgErr ? '#ff4d4d88' : '#8fe3ff55'};color:${o.msgErr ? '#ffb3ae' : 'var(--ink)'}">${o.msg || ''}</div>` : '');
  }

  // ⏳ (Mark, 2 Dec 20:02 – LIVE 2 Dec 2026) hold the button while the last approval isn't all showing in the game yet –
  // the 📡 Sent list stays too, so the player can see what was just sent. Finish all has its own (live).
  const HOLD = true; // LIVE 2 Dec 2026 (tested on ?beta=1)
  function holdFor(kind) {
    if (!HOLD || !window.YICSENT || !window.YICSENT.state) return '';
    const h = window.YICSENT.state(kind);
    return h.s === 'wait' ? '⏳ WAITING FOR THE GAME TO SHOW YOUR LAST APPROVAL (' + h.got + ' OF ' + h.n + ')…' : '';
  }
  window.YICAPPROVE = { on: ON, html, JUST, holdFor };
})();
