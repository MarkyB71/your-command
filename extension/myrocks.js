// Skippy's Command Deck – a clear map while you plan a flight (runs on game.influenceth.io, in the page).
// From the moment you start picking a destination until you close the route, the map shows only what you
// chose in Options › System map › "When planning a flight, show": your asteroids and your ships to start with,
// and if you like your Favorites, asteroids with open markets, other players' ships, or every asteroid.
// (Once a destination is picked the game itself takes every other asteroid away; yours are put back.)
// Rocks are drawn on a see-through layer over the map, so it never gets in the way of your clicks. The game's own
// dots are only hidden, and put back when you finish; hidden ones can't be picked by accident.
// Your rocks come from statusdots.js (data-yic-rocks); orbits, names and Favorites from flights.js (window.__yicMap);
// the map's clock, markets and "are we planning?" from maptags.js (window.__yicMapTime, window.__yicPlan). Ships: flights.js.
(() => {
  if (window.top !== window || window.__yicMyRocks) return;
  window.__yicMyRocks = true;
  const root = document.documentElement;
  const note = t => { if (root.dataset.yicMyRocks !== t) root.dataset.yicMyRocks = t; };
  const json = (k, d) => { try { return JSON.parse(root.dataset[k] || 'null') || d; } catch (e) { return d; } };

  const KIND = {
    own: { col: '#4fd1ff', glow: 'rgba(79,209,255,.7)', text: '#a9dff5' },
    fav: { col: '#ff564d', glow: 'rgba(255,86,77,.7)', text: '#ffc2be' },
    mkt: { col: '#57ff65', glow: 'rgba(87,255,101,.6)', text: '#b9f5be' }
  };

  // The game's own asteroid dots: hidden while you plan (unless you want every asteroid), then put back.
  const touched = new Set();
  function putBack() { touched.forEach(o => { o.visible = true; delete o.raycast; }); touched.clear(); }
  function gameDots(pts, ids, plan, bare) {
    touched.forEach(o => { if (!o.parent) touched.delete(o); });
    if (!pts) return;
    const all = bare || plan.show('planAll'), at = new Set();
    pts.parent.children.forEach(o => {   // the game's own markers: Favorites are red, yours light blue
      if (!o.isPoints || o === pts || /^yic-/.test(o.name) || !o.material || !o.material.color) return;
      const c = o.material.color, on = plan.show(c.r > c.b ? 'planFavs' : 'planMyRocks'), a = o.geometry.attributes.position;
      o.visible = on; touched.add(o);
      if (on && a) for (let i = 0; i < a.array.length; i += 3) at.add(a.array[i] + ',' + a.array[i + 1]);
    });
    pts.visible = all; touched.add(pts);
    if (all) { delete pts.raycast; return; }
    pts.raycast = function (rc, hits) {   // only the asteroids you can see can be hovered or picked
      const n = hits.length, order = plan.order(), p = this.geometry.attributes.position.array;
      Object.getPrototypeOf(this).raycast.call(this, rc, hits);
      for (let i = hits.length - 1; i >= n; i--) { const k = hits[i].index; if (!ids.has(order[k]) && !at.has(p[k * 3] + ',' + p[k * 3 + 1])) hits.splice(i, 1); }
    };
  }

  let layer = null, items = [], raf = 0, on = false;
  function clear() {
    if (on || touched.size) { putBack(); window.__yicPlan.orbits = []; on = false; window.dispatchEvent(new Event('yic-plan')); }
    cancelAnimationFrame(raf); raf = 0; items = []; if (layer) { layer.remove(); layer = null; } }

  // Every half second: is a flight being planned, which rocks, and where they are now.
  function tick() {
    const store = window.__yicR3f, map = window.__yicMap, plan = window.__yicPlan;
    if (!store || !map || !plan) { note('waiting for the map'); return; }
    const st = store.getState(), canvas = st.gl && st.gl.domElement, host = canvas && canvas.parentElement;
    if (!host || !plan.on()) { clear(); note('waiting for a flight plan'); return; }
    if (!layer || layer.parentElement !== host) {
      if (layer) layer.remove();
      items = [];
      layer = document.createElement('div');
      layer.id = 'yic-myrocks';
      layer.style.cssText = 'position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:1';
      host.appendChild(layer);   // beside the game's own map labels, so the game's panels stay on top
    }
    const pts = plan.dots(st.scene), want = new Map(), put = (id, kind, name) => { if (id && !want.has(id)) want.set(id, { kind, name: name || map.name(id) || 'Asteroid #' + id.toLocaleString() }); };
    const markets = plan.show('planMarkets') ? plan.markets : new Map();
    if (plan.show('planMyRocks')) { const r = json('yicRocks', {}); (r.own || []).forEach(x => put(x.id, 'own', x.name)); if (r.prime) put(1, 'own', 'Adalia Prime'); }
    if (plan.show('planFavs')) map.favs().forEach(id => put(id, 'fav'));
    markets.forEach((v, id) => put(id, 'mkt'));
    gameDots(pts, new Set(want.keys()), plan, want.size < 2);   // nowhere of yours to go (a new player): the game's dots stay, so there's something to pick
    // Names the game is already showing: no second name – and no second marker for the two on your route.
    const taken = new Set();
    (host.parentElement || host).querySelectorAll('span').forEach(s => { if (!layer.contains(s)) taken.add(s.textContent.trim()); });
    const t = Number.isFinite(window.__yicMapTime) ? window.__yicMapTime : map.adays(Date.now() / 1000);
    const old = new Map(items.map(i => [i.id, i]));
    let missing = 0;
    items = [];
    want.forEach((r, id) => {
      const named = taken.has(r.name); if (named && !pts) return;
      const orbit = map.orbit(id); if (!orbit) { missing++; return; }
      const it = old.get(id) || make(id), k = KIND[r.kind];
      old.delete(id);
      if (it.label.textContent !== r.name) { it.label.textContent = r.name; it.w = 0; }
      it.kind = r.kind; it.named = named;
      it.dot.style.background = k.col; it.dot.style.boxShadow = '0 0 6px ' + k.glow; it.label.style.color = k.text;
      it.dot.style.outline = r.kind !== 'mkt' && markets.has(id) ? '2px solid ' + KIND.mkt.col : 'none';   // one of yours with a market
      it.pos = map.astPos(orbit, t);
      items.push(it);
    });
    old.forEach(i => i.el.remove());
    plan.orbits = plan.show('planOrbits') ? items.filter(i => i.kind === 'own' && !i.named).map(i => i.id) : [];   // drawn by flights.js; the game draws the two on your route
    note(items.length + ' asteroids on the flight planning map' + (missing ? ', ' + missing + ' without an orbit yet' : ''));
    window.dispatchEvent(new Event('yic-plan'));   // ships and tag rings follow straight away
    if (!on) { on = true; frame(); }
  }
  function make(id) {
    const el = document.createElement('div'), dot = document.createElement('div'), label = document.createElement('div');
    el.style.cssText = 'position:absolute;left:0;top:0;display:none;will-change:transform';
    dot.style.cssText = 'position:absolute;left:-4px;top:-4px;width:8px;height:8px;transform:rotate(45deg)';
    label.style.cssText = 'position:absolute;left:0;top:0;white-space:nowrap;padding:1px 4px;font-size:13px;line-height:18px;background:rgba(0,0,0,.6)';
    el.append(dot, label); layer.appendChild(el);
    return { id, el, dot, label, w: 0, h: 0, side: 0, pos: null, kind: '', named: false };
  }

  // Every frame while it's open: keep them on the map as you turn and zoom it.
  function frame() {
    if (!on || !layer) return;
    raf = requestAnimationFrame(frame);
    const st = window.__yicR3f.getState(), cam = st.camera, W = layer.clientWidth, H = layer.clientHeight;
    const belt = st.scene.children.find(c => c.isGroup), v = cam.position.clone(), put = [];
    items.forEach(i => {
      v.set(...i.pos); if (belt) v.applyMatrix4(belt.matrixWorld);
      v.project(cam);
      const x = (v.x + 1) / 2 * W, y = (1 - v.y) / 2 * H;
      if (v.z > 1 || x < 0 || x > W || y < 0 || y > H) { i.el.style.display = 'none'; return; }
      i.el.style.display = '';
      i.el.style.transform = 'translate(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px)';
      if (!i.w) { i.w = i.label.offsetWidth; i.h = i.label.offsetHeight; }
      // name to the right; if that sits on another name, try left, below, above (stays put once it fits)
      const spots = [[10, -i.h / 2], [-10 - i.w, -i.h / 2], [-i.w / 2, 9], [-i.w / 2, -9 - i.h]];
      const free = s => { const a = x + spots[s][0], b = y + spots[s][1]; return !put.some(p => a < p[0] + p[2] && a + i.w > p[0] && b < p[1] + p[3] && b + i.h > p[1]); };
      let fits = free(i.side);
      if (!fits) { const s = [0, 1, 2, 3].find(free); if (s !== undefined) { i.side = s; fits = true; } }
      const name = !i.named && (fits || i.kind === 'own');   // a crowded market's or Favorite's name waits until there's room
      i.label.style.visibility = name ? '' : 'hidden';
      if (!name) return;
      const [dx, dy] = spots[i.side];
      put.push([x + dx, y + dy, i.w, i.h]);
      i.label.style.transform = 'translate(' + dx.toFixed(1) + 'px,' + dy.toFixed(1) + 'px)';
    });
  }

  setInterval(() => { if (document.hidden) return; try { tick(); } catch (e) { clear(); note('paused – ' + e.message); } }, 500);
})();
