// Skippy's Command Deck – 🗒️ sticky notes on lots (0.8.3, Mark 1 Jan 2027). Runs on game.influenceth.io, in the page.
// With a lot selected, a "Pin a note" button sits beside the game's own lot number. What you write goes on Skippys Sticky
// Wall (game.js keeps it until your Command Deck tab picks it up), and a small yellow note marks the lot on the asteroid.
// Hover the marker to read it, click it to open it on the wall. It only READS which lot and asteroid you are looking at –
// it never presses anything in the game and sends nothing anywhere.
(() => {
  if (window.top !== window) return;
  const root = document.documentElement;
  const state = t => { root.dataset.yicPins = t; };
  const on = () => { try { return JSON.parse(root.dataset.yicOpts).lotPins !== false; } catch (e) { return false; } };
  const post = m => window.postMessage(m, location.origin);
  let pins = []; // [{ id, lot (game's lot id), text }]

  // ---- 1. Which lot and asteroid you're looking at ------------------------------------------
  // The game keeps both in its own settings store. Each part of the screen that uses one holds the current value, so we find
  // a part that reads it: hand its reader a copy with a marked value and see if the mark comes back. Nothing is changed.
  const KEYS = ['lot', 'origin', 'zoomStatus'];
  let src = null, scanAt = 0;
  const mounted = f => { while (f.return) f = f.return; return f.tag === 3; };
  function scan() {
    let s = null;
    for (const el of document.querySelectorAll('body *')) {
      const k = Object.keys(el).find(k => k.startsWith('__reactFiber$'));
      if (k) { s = el[k]; break; }
    }
    if (!s) return null;
    while (s.return) s = s.return;
    const stack = [s], out = {}; let n = 0;
    while (stack.length && n++ < 300000 && Object.keys(out).length < KEYS.length) {
      const x = stack.pop();
      for (let h = x.memoizedState, g = 0; h && typeof h === 'object' && 'next' in h && g < 120; h = h.next, g++) {
        const st = h.memoizedState && h.memoizedState.current;
        if (!st || typeof st !== 'object' || !st.asteroids || typeof st.dispatchLotSelected !== 'function') continue;
        // zustand keeps, in this order: state, reader, compare, error flag, current value
        const read = h.next && h.next.memoizedState && h.next.memoizedState.current;
        const cur = h.next && h.next.next && h.next.next.next && h.next.next.next.next && h.next.next.next.next.memoizedState;
        if (typeof read !== 'function' || !cur || typeof cur !== 'object' || !('current' in cur)) continue;
        for (const k of KEYS) if (!out[k]) try {
          if (read({ ...st, asteroids: { ...st.asteroids, [k]: '__yic' } }) === '__yic') out[k] = { f: x, cur };
        } catch (e) {}
      }
      if (x.sibling) stack.push(x.sibling);
      if (x.child) stack.push(x.child);
    }
    return KEYS.every(k => out[k]) ? out : null;
  }
  function where() {
    if (!src || !KEYS.every(k => mounted(src[k].f))) {
      src = null;
      if (Date.now() - scanAt < 1500) return null;
      scanAt = Date.now(); src = scan();
      if (!src) return null;
    }
    const lot = src.lot.cur.current;
    return { ast: Number(src.origin.cur.current) || 0, lot: lot ? String(lot) : '', in: src.zoomStatus.cur.current === 'in' };
  }
  const split = id => { const n = BigInt(id); return { ast: Number(n & 0xffffffffn), lot: Number(n >> 32n) }; };

  // ---- 2. The button beside "Lot #339", and the little writing box ---------------------------
  const CSS = `
#yic-pinbar{position:fixed;z-index:2147482998;display:flex;align-items:center;gap:6px;font-family:system-ui,sans-serif}
#yic-pinbar button,#yic-pinbox button{all:unset;box-sizing:border-box;cursor:pointer;padding:3px 9px;border:1px solid #ffd94f;border-radius:5px;background:rgba(20,18,6,.88);color:#ffd94f;font:600 12px/1.3 system-ui,sans-serif;white-space:nowrap}
#yic-pinbar button:hover,#yic-pinbox button:hover,#yic-pinbar button:focus-visible,#yic-pinbox button:focus-visible{background:#ffd94f;color:#14120a}
#yic-pinbar .nt{max-width:260px;overflow:hidden;text-overflow:ellipsis;background:#ffd94f;color:#14120a}
#yic-pinbox{position:fixed;z-index:2147482999;width:300px;box-sizing:border-box;padding:10px;border:1px solid #ffd94f;border-radius:6px;background:#0d1219;box-shadow:0 0 16px -4px #ffd94f;font:12px/1.4 system-ui,sans-serif;color:#c4cdd9}
#yic-pinbox b{display:block;margin-bottom:6px;color:#ffd94f;font-size:12px}
#yic-pinbox textarea{display:block;box-sizing:border-box;width:100%;height:64px;margin:0 0 8px;padding:6px;resize:none;border:1px solid #2a3646;border-radius:4px;background:#05090e;color:#fff;font:13px/1.35 system-ui,sans-serif}
#yic-pinbox .r{display:flex;align-items:center;gap:8px}#yic-pinbox .m{flex:1;color:#ff7a7a}
#yic-pinmarks{position:fixed;left:0;top:0;width:0;height:0;z-index:2147483000}
#yic-pinmarks .pm{position:absolute;left:0;top:0;width:18px;height:18px;margin:-9px 0 0 -9px;box-sizing:border-box;cursor:pointer;background:linear-gradient(135deg,#ffe57f,#ffd94f);border:1px solid rgba(0,0,0,.8);border-radius:1px 1px 6px 1px;box-shadow:0 0 8px rgba(255,217,79,.7);font:700 11px/16px system-ui,sans-serif;color:#14120a;text-align:center}
#yic-pinmarks .pm:hover{box-shadow:0 0 14px #ffd94f}
#yic-pintip{position:fixed;z-index:2147483001;max-width:260px;padding:8px 10px;border:1px solid #ffd94f;border-radius:5px;background:#0d1219;color:#fff;font:13px/1.4 system-ui,sans-serif;pointer-events:none;overflow-wrap:anywhere;white-space:pre-line}
#yic-pintip small{display:block;margin-top:4px;color:#ffd94f;font-size:11px}`;
  const mk = (tag, o, kids) => { const e = Object.assign(document.createElement(tag), o || {}); (kids || []).forEach(k => e.append(k)); return e; };
  const css = () => { if (!document.getElementById('yic-pin-css')) document.head.append(mk('style', { id: 'yic-pin-css', textContent: CSS })); };
  let bar = null, box = null, sub = null, at = null, barKey = '', boxLot = '';
  const LOT = /^Lot #[\d,]+|\((Docked|Landed)\)$/;
  // the game's "TRCS CMS > Lot #339" line, bottom left
  function line() {
    if (sub && sub.isConnected) return sub;
    sub = null;
    for (const b of document.querySelectorAll('b')) {
      if (!LOT.test(b.textContent.trim())) continue;
      const r = b.getBoundingClientRect();
      if (r.width && r.left < innerWidth / 2 && r.top > innerHeight * 0.35) { sub = b.parentElement; break; }
    }
    return sub;
  }
  function closeBox() { if (box) box.remove(); box = null; boxLot = ''; }
  function openBox(lot, rock) {
    closeBox();
    boxLot = lot;
    const t = mk('textarea', { maxLength: 200, placeholder: 'e.g. Call this one Skippys Construction' });
    const msg = mk('span', { className: 'm' }), ok = mk('button', { type: 'button', textContent: 'Pin it' }), no = mk('button', { type: 'button', textContent: 'Cancel' });
    const save = () => { const v = t.value.trim(); if (!v) { t.focus(); return; } msg.textContent = ''; post({ yic: 'pin-add', lot, rock, text: v }); };
    ok.onclick = save; no.onclick = closeBox;
    box = mk('div', { id: 'yic-pinbox' }, [mk('b', { textContent: '🗒️ Note for Lot #' + split(lot).lot.toLocaleString('en-GB') }), t, mk('div', { className: 'r' }, [ok, no, msg])]);
    // typing here must not reach the game's own keys
    ['keydown', 'keyup', 'keypress'].forEach(k => box.addEventListener(k, e => {
      e.stopPropagation();
      if (k !== 'keydown') return;
      if (e.key === 'Escape') closeBox();
      else if (e.key === 'Enter' && !e.shiftKey && e.target === t) { e.preventDefault(); save(); }
    }));
    document.body.append(box);
    place(); t.focus();
  }
  function place() {
    if (!at) return;
    if (bar) { bar.style.left = at.x + 'px'; bar.style.top = at.y + 'px'; }
    if (box) { box.style.left = Math.min(at.x, innerWidth - 310) + 'px'; box.style.top = Math.max(8, at.y - box.offsetHeight - 50) + 'px'; }
  }
  function hideBar() { if (bar) bar.remove(); bar = null; barKey = ''; closeBox(); }
  function drawBar(w) {
    if (!w || !w.lot || !w.in) { hideBar(); return; }
    const l = line(); if (!l) { hideBar(); return; }
    const b = l.querySelector('b'), r = (b || l).getBoundingClientRect();
    if (!r.width) { hideBar(); return; }
    // The button sits above the game's title panel (which reaches across it, see-through, and was catching the clicks –
    // Mark, 1 Jan). So check for one of the game's own windows over the lot number or over the button, and stay out of its way.
    const y = r.top + r.height / 2;
    const covered = x => { const e = document.elementsFromPoint(x, y).find(e => !(bar && bar.contains(e)) && !(box && box.contains(e)) && !(layer && layer.contains(e)) && e.id !== 'yic-dots'); return e && e.tagName !== 'CANVAS' && !l.contains(e) && !e.contains(l); };
    if (covered(r.left + 3) || covered(r.right + 50)) { hideBar(); return; }
    if (b && LOT.test(b.textContent.trim())) at = { x: Math.round(r.right + 14), y: Math.round(r.top + r.height / 2 - 12) };
    if (!at) return;
    if (box && boxLot !== w.lot) closeBox();
    const mine = pins.filter(p => p.lot === w.lot), key = w.lot + JSON.stringify(mine);
    if (!bar || !bar.isConnected || key !== barKey) {
      barKey = key; if (bar) bar.remove();
      const add = mk('button', { type: 'button', textContent: mine.length ? '+ Note' : '🗒️ Pin a note', title: 'Pin a note to this lot – it goes on Skippys Sticky Wall' });
      add.onclick = () => { if (box) closeBox(); else openBox(w.lot, (l.textContent.split(' >')[0] || '').trim()); };
      bar = mk('div', { id: 'yic-pinbar' }, mine.slice(0, 2).map(p => { const n = mk('button', { type: 'button', className: 'nt', textContent: p.text, title: p.text + '\n\nClick to open it on Skippys Sticky Wall' }); n.onclick = () => post({ yic: 'pin-open', id: p.id }); return n; }).concat(add));
      document.body.append(bar);
    }
    place();
  }

  // ---- 3. The markers on the asteroid ---------------------------------------------------------
  let layer = null, tip = null, tipOn = null, view = null, marks = [], last = '', coverAt = 0;
  function wipe() { if (layer) layer.remove(); layer = null; marks = []; last = ''; hideTip(); }
  function hideTip() { if (tip) tip.remove(); tip = null; tipOn = null; }
  // the asteroid is always turning a little, so the text follows its marker
  function placeTip() { if (!tip || !tipOn) return; tip.style.left = Math.min(tipOn.x + 16, innerWidth - 275) + 'px'; tip.style.top = Math.max(4, Math.min(tipOn.y - 10, innerHeight - tip.offsetHeight - 8)) + 'px'; }
  function build(w) {
    const geo = window.__yicRockGeo, store = window.__yicR3f;
    const here = {}; if (w && w.in && w.ast) pins.forEach(p => { const s = split(p.lot); if (s.ast === w.ast) (here[s.lot] = here[s.lot] || []).push(p); });
    const lots = Object.keys(here).map(Number);
    if (!lots.length || !geo || !store) { view = null; wipe(); return lots.length ? 'waiting for the map' : 'nothing pinned here'; }
    const st = store.getState(), V = st.camera.position.constructor, M = st.camera.matrixWorld.constructor;
    const rock = geo.findRock(st.scene);
    if (!rock) { view = null; wipe(); return 'waiting for an asteroid view'; }
    const N = geo.lotCount(w.ast), pos = {};
    // small rocks: one circle per lot, circle i is lot i+1. Big rocks: the game's nearest circle or icon to where the lot is.
    const circ = rock.children.find(m => m.isInstancedMesh && m.visible && m.geometry && m.geometry.type === 'CircleGeometry' && m.count === N);
    let radius = geo.radiusKm(w.ast) * 1000;
    if (circ) {
      const mat = new M(), v = new V();
      lots.forEach(l => { if (l > N) return; circ.getMatrixAt(l - 1, mat); v.setFromMatrixPosition(mat).applyMatrix4(circ.matrix); pos[l] = [v.x, v.y, v.z]; radius = v.length(); });
    } else {
      const pts = geo.points(rock, V, M), tol = Math.cos(0.7 * Math.sqrt(4 * Math.PI / N));
      if (pts.length) { const ls = pts.map(q => q.p.length()).sort((a, b) => a - b); radius = ls[ls.length >> 1]; }
      lots.forEach(l => {
        if (l > N) return;
        const u = geo.lotDir(w.ast, l); let best = null, bd = tol;
        for (const q of pts) { const d = q.d[0] * u[0] + q.d[1] * u[1] + q.d[2] * u[2]; if (d > bd) { bd = d; best = q.p; } }
        pos[l] = best ? [best.x, best.y, best.z] : u.map(x => x * radius);
      });
    }
    view = { rock, lotW: radius * Math.sqrt(4 * Math.PI / N) };
    if (!layer || !layer.isConnected) { wipe(); layer = mk('div', { id: 'yic-pinmarks' }); document.body.append(layer); }
    marks.filter(m => !pos[m.lot]).forEach(m => { m.el.remove(); if (tipOn === m) hideTip(); });
    marks = Object.keys(pos).map(l => {
      const m = marks.find(x => x.lot === +l) || { lot: +l, el: mk('div', { className: 'pm' }), show: false, open: false };
      m.p = pos[l]; m.list = here[l];
      m.el.textContent = m.list.length > 1 ? m.list.length : '≡';
      m.el.onclick = e => { e.stopPropagation(); hideTip(); post({ yic: 'pin-open', id: m.list[0].id }); };
      m.el.onmouseenter = () => {
        hideTip();
        tip = mk('div', { id: 'yic-pintip', textContent: m.list.map(p => p.text).join('\n') }, [mk('small', { textContent: 'Lot #' + m.lot.toLocaleString('en-GB') + ' – click to open on Skippys Sticky Wall' })]);
        document.body.append(tip); tipOn = m; placeTip();
      };
      m.el.onmouseleave = hideTip;
      if (!m.el.isConnected) { m.el.style.display = 'none'; layer.append(m.el); }
      return m;
    });
    last = '';
    return marks.length + ' on asteroid ' + w.ast;
  }
  function frame() {
    if (!view || !marks.length) return;
    const st = window.__yicR3f.getState(), cam = st.camera, canvas = st.gl && st.gl.domElement;
    if (!canvas) return;
    const k = cam.matrixWorld.elements.join() + view.rock.matrixWorld.elements.join() + innerWidth + 'x' + innerHeight, t = performance.now();
    const moved = k !== last, cover = t - coverAt > 300;
    if (!moved && !cover) return;
    const cr = canvas.getBoundingClientRect();
    if (moved) {
      last = k;
      const V = cam.position.constructor, camW = new V().setFromMatrixPosition(cam.matrixWorld), centre = new V().setFromMatrixPosition(view.rock.matrixWorld);
      const rs = view.rock.matrixWorld.elements, scale = Math.hypot(rs[0], rs[1], rs[2]) || 1, right = new V().setFromMatrixColumn(cam.matrixWorld, 0).normalize();
      for (const m of marks) {
        const w = new V(m.p[0], m.p[1], m.p[2]).applyMatrix4(view.rock.matrixWorld);
        m.show = w.clone().sub(centre).normalize().dot(camW.clone().sub(w).normalize()) >= 0.15; // not round the back
        if (!m.show) continue;
        const side = right.clone().multiplyScalar(view.lotW * scale).add(w).project(cam); w.project(cam);
        const f = Math.max(0.35, Math.min(1, Math.abs(side.x - w.x) / 2 * cr.width * 0.35 / 16)); // closer in when zoomed out
        // above-left of the game's icon (the status dot is above-right)
        m.x = (w.x + 1) / 2 * cr.width + cr.left - 16 * f; m.y = (1 - w.y) / 2 * cr.height + cr.top - 13 * f;
        m.show = m.x >= cr.left && m.x <= cr.right && m.y >= cr.top && m.y <= cr.bottom;
        m.el.style.transform = 'translate(' + m.x.toFixed(1) + 'px,' + m.y.toFixed(1) + 'px)';
      }
      placeTip();
    }
    if (cover) {
      coverAt = t;
      for (const m of marks) if (m.show) m.open = document.elementsFromPoint(m.x, m.y).find(e => !layer.contains(e) && e.id !== 'yic-dots') === canvas; // hidden under the game's windows
    }
    for (const m of marks) { const d = m.show && m.open ? '' : 'none'; if (m.el.style.display !== d) { m.el.style.display = d; if (d && tipOn === m) hideTip(); } }
  }

  // ---- start ----------------------------------------------------------------------------------
  let now = '', tick = 0;
  addEventListener('message', e => {
    const d = e.data; if (e.source !== window || !d) return;
    if (d.yic === 'pins' && Array.isArray(d.pins)) { pins = d.pins.filter(p => p && /^\d{5,16}$/.test(p.lot) && typeof p.text === 'string'); now = ''; }
    else if (d.yic === 'pin-saved') { if (d.ok) closeBox(); else if (box) box.querySelector('.m').textContent = 'Not saved – refresh the game page and try again.'; }
  });
  setInterval(() => {
    if (document.hidden) return;
    if (!root.dataset.yicOpts) return;
    if (!on()) { hideBar(); view = null; wipe(); now = ''; state('switched off in options'); return; }
    try {
      css();
      const w = where();
      drawBar(w);
      const key = w ? w.ast + ':' + w.in : '';
      if (key !== now || ++tick % 5 === 0) { now = key; state(w ? build(w) : 'waiting for the game'); } // every 2 s, or at once on a change
    } catch (e) { hideBar(); view = null; wipe(); state('paused – ' + e.message); }
  }, 400);
  const loop = () => { requestAnimationFrame(loop); try { frame(); } catch (e) { view = null; wipe(); state('paused – ' + e.message); } };
  requestAnimationFrame(loop);
  setTimeout(() => post({ yic: 'pins-get' }), 3000); // in case the first list went out before this was listening
})();
