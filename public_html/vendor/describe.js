/* ✍ Building descriptions – Logistics Hub › Storage console – TEST (?beta=1 only), Mark 30 Nov 2026.
   The game keeps a building's description as an annotation on the building's FIRST event
   (influence-client hooks/useDescriptionAnnotation.js + actionManagers/useAnnotationManager.js):
     1. describe.php gets the text's hash from Influence (/v2/annotations/hash)
     2. the player's wallet sends run_system('AnnotateEvent', [tx_hash, log_index, content_hash (span of
        31-char short strings), caller_crew (1, crewId)]) – one approval for every ticked building
     3. describe.php saves the text on Influence's server (/v2/annotations) once the transaction is through
   Only AnnotateEvent is ever sent, only for the wallet's own buildings, caller crew = the building's controlling crew,
   and the connected wallet must be the one the page is showing. Nothing is kept on our server. */
(function () {
  'use strict';
  const BETA = /[?&]beta=1\b/.test(location.search);
  if (!BETA) return;

  const DISPATCHER = '0x0422d33a3638dcc4c62e72e1d6942cd31eb643ef596ccac2351e0e21f6cd4bf4';
  const MAXLEN = 750, PERTX = 20;
  const BT = { 1: 'Warehouse', 2: 'Extractor', 3: 'Refinery', 4: 'Bioreactor', 5: 'Factory', 6: 'Shipyard', 7: 'Spaceport', 8: 'Marketplace', 9: 'Habitat', 10: 'Tank Farm' };
  const S = { rock: '', info: {}, text: {}, tick: {}, loading: false, busy: false, msg: '', msgErr: false, pending: null };

  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const Y = () => window.YIC || {};
  const D = () => Y().D || null;
  const hex = (n) => '0x' + BigInt(n).toString(16);
  const short = (s) => '0x' + [...s].map((c) => c.charCodeAt(0).toString(16).padStart(2, '0')).join('');
  const sameAddr = (a, b) => { try { return BigInt(a) === BigInt(b); } catch (e) { return false; } };
  const nm = (b) => (b && b.Name && b.Name.name) || '';
  const crewOf = (b) => b.Control && b.Control.controller && b.Control.controller.id;
  const allB = () => (D() && D().allB) || [];
  const rocks = () => [...new Set(allB().filter((b) => b.Building && b.Building.status === 3 && b.meta && b.meta.asteroid).map((b) => b.meta.asteroid.name))].sort();
  const onRock = () => allB().filter((b) => b.Building && b.Building.status === 3 && b.meta && b.meta.asteroid && b.meta.asteroid.name === S.rock)
    .sort((a, b) => (a.Building.buildingType - b.Building.buildingType) || nm(a).localeCompare(nm(b)));

  let hubEl = null;
  const isOn = () => !!(hubEl && hubEl.isConnected);

  async function load(m) {
    const ids = onRock().map((b) => b.id).filter((id) => !S.info[id]);
    if (!ids.length) return;
    S.loading = true; page(m);
    for (let i = 0; i < ids.length; i += 20) {
      try {
        const r = await fetch('describe.php?b=' + ids.slice(i, i + 20).join(',')).then((x) => x.json());
        if (r.error) { say(m, esc(r.error), true); break; }
        Object.assign(S.info, r.buildings || {});
      } catch (e) { say(m, 'Could not reach the Command Deck server.', true); break; }
      if (isOn()) page(m);
    }
    S.loading = false; if (isOn()) page(m);
  }

  function page(m) {
    if (!m) return;
    const d = D();
    if (!d || !d.wallet) { m.innerHTML = '<div class="card"><div class="src">Connect your wallet on the Command Deck first.</div></div>'; return; }
    const rs = rocks();
    let h = '<div class="card"><h2><span class="n">✍</span>Building descriptions <span style="font-size:12px;color:#ffb547">TEST</span></h2>' +
      '<div class="src">Write a description for each building, tick the ones to change, then approve once in your wallet. Up to ' + MAXLEN + ' characters each. Only the game’s AnnotateEvent is sent – the same as Update in the building’s Description box in the game.</div>' +
      '<div class="row" style="gap:8px;margin-top:8px"><label>Rock <select id="ds-rock"><option value="">Pick a rock…</option>' +
      rs.map((r) => `<option${r === S.rock ? ' selected' : ''}>${esc(r)}</option>`).join('') + '</select></label></div></div>';
    if (S.rock) {
      const list = onRock();
      h += '<div class="card">' + (S.loading ? '<div class="src">Loading the current descriptions…</div>' : '') +
        list.map((b) => {
          const i = S.info[b.id], t = S.text[b.id] != null ? S.text[b.id] : (i && i.desc) || '';
          const n = t.length, bad = n === 0 || n > MAXLEN, can = i && i.tx != null && i.log != null && crewOf(b);
          return `<div style="border-top:1px solid #3a2a12;padding:8px 0">
            <label style="display:flex;gap:8px;align-items:center"><input type="checkbox" data-t="${b.id}"${S.tick[b.id] && can ? ' checked' : ''}${can && !bad ? '' : ' disabled'} style="flex:none;min-width:0">
            <b>${esc(nm(b) || BT[b.Building.buildingType] + ' #' + b.id)}</b> <span class="src">${esc(BT[b.Building.buildingType] || '')} · Lot ${b.Location && b.Location.location ? Math.floor(Number(BigInt(b.Location.location.id) / 4294967296n)) : ''}</span></label>
            <textarea data-x="${b.id}" maxlength="${MAXLEN}" rows="3" style="width:100%;box-sizing:border-box;margin-top:4px">${esc(t)}</textarea>
            <div class="src" style="text-align:right;${n > MAXLEN ? 'color:var(--red)' : ''}">${n} / ${MAXLEN}${i && i.err ? ' · ' + esc(i.err) : !i ? '' : !can ? ' · can’t be described from here' : ''}</div></div>`;
        }).join('') +
        `<div class="row" style="gap:8px;margin-top:8px"><button type="button" id="ds-go" class="dk-shipbtn"${S.busy ? ' disabled' : ''}>Approve ${Object.keys(S.tick).filter((k) => S.tick[k]).length} description(s)</button>` +
        (S.pending ? '<button type="button" id="ds-save" class="dk-shipbtn">Save the text again</button>' : '') + '</div>' +
        '<div id="ds-wl" class="row" style="gap:6px;margin-top:6px"></div><div id="ds-msg" style="display:none;margin-top:8px"></div></div>';
    }
    m.innerHTML = h;
    const sel = m.querySelector('#ds-rock');
    sel.addEventListener('change', () => { S.rock = sel.value; S.tick = {}; S.msg = ''; page(m); load(m); });
    m.querySelectorAll('[data-x]').forEach((ta) => ta.addEventListener('input', () => {
      S.text[ta.dataset.x] = ta.value;
      const cnt = ta.nextElementSibling; if (cnt) cnt.firstChild && (cnt.textContent = ta.value.length + ' / ' + MAXLEN);
      const cb = m.querySelector(`[data-t="${ta.dataset.x}"]`);
      if (cb && ta.value.length) { cb.disabled = false; cb.checked = true; S.tick[ta.dataset.x] = true; }
      const go = m.querySelector('#ds-go'); if (go) go.textContent = 'Approve ' + Object.keys(S.tick).filter((k) => S.tick[k]).length + ' description(s)';
    }));
    m.querySelectorAll('[data-t]').forEach((cb) => cb.addEventListener('change', () => { S.tick[cb.dataset.t] = cb.checked; page(m); }));
    const go = m.querySelector('#ds-go'); if (go) go.addEventListener('click', () => start(m));
    const sv = m.querySelector('#ds-save'); if (sv) sv.addEventListener('click', () => saveAll(m));
    if (S.msg) say(m, S.msg, S.msgErr);
  }
  function say(m, html, err) {
    S.msg = html; S.msgErr = !!err;
    const e = m && m.querySelector('#ds-msg');
    if (!e) return;
    e.style.display = 'block'; e.style.color = err ? 'var(--red)' : ''; e.innerHTML = html;
  }

  // ---- wallet (same as vendor/tidy.js) ----
  function wallets() {
    const seen = {}, out = [];
    let keys = ['starknet', 'starknet_argentX', 'starknet_ready', 'starknet_braavos', 'starknet_okxwallet', 'starknet_keplr'];
    try { keys = keys.concat(Object.getOwnPropertyNames(window)); } catch (e) {}
    keys.forEach((k) => {
      if (!/^starknet/.test(k)) return;
      let w; try { w = window[k]; } catch (e) { return; }
      if (!w || typeof w !== 'object' || !w.id || !w.name || seen[w.id]) return;
      if (typeof w.request !== 'function' && typeof w.enable !== 'function') return;
      seen[w.id] = 1; out.push(w);
    });
    return out;
  }
  async function account(w) {
    let a = null;
    if (typeof w.request === 'function') {
      try { const r = await w.request({ type: 'wallet_requestAccounts' }); if (Array.isArray(r) && r[0]) a = r[0]; } catch (e) { if (typeof w.enable !== 'function') throw e; }
    }
    if (!a && typeof w.enable === 'function') { const r = await w.enable(); if (Array.isArray(r) && r[0]) a = r[0]; }
    if (!a && w.selectedAddress) a = w.selectedAddress;
    return a;
  }
  function start(m) {
    const list = wallets(), wl = m.querySelector('#ds-wl');
    if (!list.length) return say(m, 'No Starknet wallet found in this browser.', true);
    if (list.length === 1) return send(m, list[0]);
    wl.innerHTML = '<span>Pick the wallet to approve with:</span>' + list.map((w, i) => `<button data-i="${i}">${esc(w.name)}</button>`).join('');
    wl.querySelectorAll('button').forEach((b) => b.addEventListener('click', () => { wl.innerHTML = ''; send(m, list[+b.dataset.i]); }));
  }

  async function post(body) {
    const r = await fetch('describe.php', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) }).then((x) => x.json());
    if (r.error) throw new Error(r.error);
    return r;
  }
  async function send(m, w) {
    const d = D();
    const picked = onRock().filter((b) => S.tick[b.id]).slice(0, PERTX);
    if (!picked.length) return say(m, 'Nothing ticked.', true);
    S.busy = true; page(m);
    try {
      const a = await account(w);
      if (!a) throw new Error('The wallet did not share an address.');
      if (!sameAddr(a, d.wallet)) throw new Error('That wallet is not the one this page is showing. Switch account in your wallet and try again.');
      say(m, 'Getting each description’s fingerprint from Influence…');
      const jobs = [];
      for (const b of picked) {
        const i = S.info[b.id], content = S.text[b.id] != null ? S.text[b.id] : i.desc;
        const { hash } = await post({ a: 'hash', content });
        jobs.push({ b, i, content, hash, crew: crewOf(b) });
      }
      const calls = jobs.map((j) => {
        const parts = j.hash.match(/.{1,31}/g);
        return { contract_address: DISPATCHER, entry_point: 'run_system',
          calldata: [short('AnnotateEvent'), hex(5 + parts.length), hex(j.i.tx), hex(j.i.log), hex(parts.length), ...parts.map(short), '0x1', hex(j.crew)] };
      });
      say(m, 'Waiting for your wallet… approve (or reject) it there.');
      let res;
      if (typeof w.request === 'function') res = await w.request({ type: 'wallet_addInvokeTransaction', params: { calls } });
      else if (w.account && typeof w.account.execute === 'function') res = await w.account.execute(calls.map((c) => ({ contractAddress: c.contract_address, entrypoint: c.entry_point, calldata: c.calldata })));
      else throw new Error('This wallet cannot send transactions from a web page.');
      const h = res && (res.transaction_hash || res.transactionHash);
      S.pending = { jobs, h };
      say(m, '✓ Sent to the game' + (h ? ` (<a href="https://voyager.online/tx/${esc(h)}" target="_blank" rel="noopener noreferrer">${esc(String(h).slice(0, 10))}…</a>)` : '') + '. Saving the text on Influence’s server in 30 seconds…');
      setTimeout(() => saveAll(m), 30000);
    } catch (e) {
      const t = String((e && e.message) || e || '');
      say(m, /reject|cancel|abort|denied|User/i.test(t) ? 'Cancelled in the wallet – nothing was changed.' : 'Not sent: ' + esc(t), true);
    } finally {
      S.busy = false; const msg = S.msg, err = S.msgErr;
      if (isOn()) { page(m); say(m, msg, err); }
    }
  }
  async function saveAll(m) {
    const p = S.pending; if (!p) return;
    const left = [], errs = [];
    for (const j of p.jobs) {
      try {
        await post({ a: 'save', annotation: { content: j.content }, crewId: j.crew, transactionHash: j.i.tx, logIndex: j.i.log, contentHash: j.hash });
        delete S.tick[j.b.id]; delete S.info[j.b.id]; delete S.text[j.b.id];
      } catch (e) { left.push(j); errs.push(esc(nm(j.b)) + ': ' + esc(e.message || e)); }
    }
    S.pending = left.length ? { jobs: left, h: p.h } : null;
    if (isOn()) {
      page(hubEl);
      say(hubEl, left.length ? 'The wallet part went through, but the text was not saved for ' + left.length + ':<br>' + errs.join('<br>') + '<br>Press “Save the text again” in a minute.'
        : '✓ Saved. Check the building in the game – its Description box should show the new text.', !!left.length);
      if (!left.length) load(hubEl);
    }
  }

  window.YICDESC = { render: (el) => { hubEl = el; page(el); if (S.rock) load(el); } };
})();
