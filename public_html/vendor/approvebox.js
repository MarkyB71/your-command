/* ✅ Approve – ONE shared Approve button for every Logistics Hub tool that sends actions to the game
   (Mark, 2 Dec 2026: "can you do them all please to test"). Same look everywhere: the big orange Approve button,
   "WAITING FOR YOUR WALLET…" while the wallet is open, the "Just sent" note, "Nothing is sent until you approve it in
   your wallet", and the message box the tool writes into while it sends (its id stays the tool's own, e.g. sl-msg).

   LIVE 2 Dec 2026 (tested on ?beta=1). Old per-tool copies removed (tidies 2–20 Dec).

   h += YICAPPROVE.html({ id: 'sl-go', label: '🚀 Approve – load 3 moves', can, busy, wait, waitTxt, notes: '<div class="hint">…</div>',
                          msgId: 'sl-msg', msg, msgErr, style: 'margin-top:10px' });
*/
(function () {
  'use strict';
  const JUST = 'Just sent – wait a moment, then ↻ Check the game again.';

  const PRAC = () => !!(window.YICPRACTICE && window.YICPRACTICE.on); // 🧪 vendor/practice.js
  function html(o) {
    // 📡 SENTVIEW (?beta=1): pages that send through the Hub's own approve (dock.js) – held while the same things are still waiting to show in the game
    if (o.msgId === 'dk-msg' && window.YICDOCK && window.YICDOCK.sentHold) {
      const st = window.YICSENT ? window.YICSENT.state('hub') : { s: '' };
      o = Object.assign({}, o, { hold: o.hold || window.YICDOCK.sentHold(), notes: (o.notes || '') + (st.s === 'late' ? '<div class="hint" style="color:var(--amber)">⚠ Your last approval still isn’t all showing in the game after 5 minutes. The game may be slow, or it may have failed' + (st.hsh ? ' – ' + window.YICSEND.txLink(st.hsh) : '.') + ' You can approve again.</div>' : '') });
    }
    const can = !!o.can && !o.busy && !o.wait && !o.hold;
    const label = o.busy ? 'WAITING FOR YOUR WALLET…' : o.hold ? o.hold : (PRAC() ? '🧪 PRACTICE – ' : '') + o.label; // hold: e.g. 'WAITING FOR THE GAME…' until the last approval shows
    const note = (o.wait ? `<span style="color:var(--amber)">${o.waitTxt || JUST}</span> ` : '') + (PRAC() ? '<b style="color:#3fd68a">Practice mode: this only lists what it would send.</b>' : (o.pre || '') + 'Nothing is sent until you approve it in your wallet.');
    return `<button type="button" class="approve" id="${o.id}"${o.style ? ` style="${o.style}${can ? '' : ';opacity:.5;cursor:not-allowed'}"` : can ? '' : ' style="opacity:.5;cursor:not-allowed"'}${can ? '' : ' disabled'}>${label}</button>` +
      (o.notes || '') + `<div class="hint">${note}</div>` +
      (o.msgId ? `<div id="${o.msgId}" class="hint" style="display:${o.msg ? 'block' : 'none'};margin-top:10px;padding:10px 12px;border-radius:8px;border:1px solid ${o.msgErr ? '#ff4d4d88' : '#8fe3ff55'};color:${o.msgErr ? '#ffb3ae' : 'var(--ink)'}">${o.msg || ''}</div>` : '');
  }

  // ⏳ (Mark, 2 Dec 20:02 – LIVE 2 Dec 2026) hold the button while the last approval isn't all showing in the game yet –
  // the 📡 Sent list stays too, so the player can see what was just sent. Finish all has its own (live).
  function holdFor(kind) {
    if (!window.YICSENT || !window.YICSENT.state) return '';
    const h = window.YICSENT.state(kind);
    return h.s === 'wait' ? '⏳ WAITING FOR THE GAME TO SHOW YOUR LAST APPROVAL (' + h.got + ' OF ' + h.n + ')…' : '';
  }
  window.YICAPPROVE = { html, JUST, holdFor };
})();
