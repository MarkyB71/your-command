/* 💾 Saved sets – ONE shared section for every Hub tool that can save what you picked under a name
   (Mark, 2 Dec 2026: "can you do them all please to test"). Used by 🧪 Core samples, ⛏ Mining and 🏭 Make on this rock.
   Each tool keeps its own list in this browser (same localStorage keys as before, so nothing saved is lost) and says
   what goes in a set and what happens when one is picked; the drop-down, name box, Save, Delete and messages are here.

   LIVE 2 Dec 2026 (tested on ?beta=1). The old per-tool code is still there behind `on` – to be removed in a tidy.

   const SS = YICSETS.make({ key: 'yicMineSets', id: 'mn', st: M, save: '💾 Save the ticked extractors',
                             eg: 'Water on TRCS CMS', hint: '…' });
   h += SS.html();                          // the row (inside a card already) – or SS.card() for its own card
   SS.wire(host, { pick: (set) => {…}, build: (name) => ({ set, what: '3 extractors' }) or 'error text', re });
*/
(function () {
  'use strict';
  const ON = true; // LIVE 2 Dec 2026 (tested on ?beta=1 – Mark approved)
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  function make(o) {
    const st = o.st, id = o.id;
    const list = () => { try { return JSON.parse(localStorage.getItem(o.key) || '[]') || []; } catch (e) { return []; } };
    const put = (a) => { try { localStorage.setItem(o.key, JSON.stringify(a)); } catch (e) { } };
    function html() {
      const S = list();
      return `<div class="row" style="margin-top:10px;gap:8px;flex-wrap:wrap"><span class="src">💾 Saved set</span>` +
        (S.length ? `<select id="${id}-set"><option value="">Pick a set…</option>${S.map((x, i) => `<option value="${i}"${x.name === st.setNm ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select>` +
          (st.setNm ? `<button type="button" class="dk-shipbtn" id="${id}-setdel" style="cursor:pointer">🗑 Delete</button>` : '') : '<span class="src">none yet</span>') +
        `<input id="${id}-setnm" placeholder="New set name, e.g. ${esc(o.eg || 'My usual')}" value="${esc(st.setTyped || '')}" style="min-width:220px">` +
        `<button type="button" class="dk-shipbtn" id="${id}-setsave" style="cursor:pointer">${esc(o.save || '💾 Save this')}</button></div>` +
        (st.setMsg ? `<div class="src" style="margin-top:4px">${esc(st.setMsg)}</div>` : '') +
        (o.hint ? `<div class="hint">${esc(o.hint)}</div>` : '');
    }
    const card = () => `<div class="card">${html().replace('margin-top:10px;', '')}</div>`;
    function wire(root, cb) {
      const q = (x) => root.querySelector('#' + id + x), re = cb.re;
      if (q('-set')) q('-set').addEventListener('change', (e) => {
        const x = list()[+e.target.value]; if (!x) return;
        st.setNm = x.name; st.setMsg = ''; cb.pick(x); re();
      });
      if (q('-setnm')) q('-setnm').addEventListener('input', (e) => { st.setTyped = e.target.value; });
      if (q('-setsave')) q('-setsave').addEventListener('click', () => {
        const nm = (q('-setnm').value || '').trim();
        if (!nm) { st.setMsg = 'Give it a name first.'; re(); return; }
        const b = cb.build(nm);
        if (typeof b === 'string') { st.setMsg = b; re(); return; }
        const all = list().filter((x) => x.name !== nm); all.push(Object.assign({ name: nm }, b.set));
        all.sort((a, c) => a.name.localeCompare(c.name)); put(all);
        st.setNm = nm; st.setTyped = ''; st.setMsg = '✓ Saved “' + nm + '”' + (b.what ? ' – ' + b.what : '') + '.'; re();
      });
      if (q('-setdel')) q('-setdel').addEventListener('click', () => {
        put(list().filter((x) => x.name !== st.setNm)); st.setMsg = '🗑 Deleted “' + st.setNm + '”.'; st.setNm = ''; re();
      });
    }
    return { list, html, card, wire };
  }

  window.YICSETS = { on: ON, make };
})();
