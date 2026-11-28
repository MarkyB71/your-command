/* Flight Deck look – Skippy's Command Deck (LIVE, 26 Oct 2026)
   A navigation window above every Flight Deck page: the Bridge's map (pages/asteroids.js beltMap) with
   your ships switched on – docked ships at their rock, ships in flight on their courses.
   Below it the page sits on a blue pilot's console (body.dk-flight). */
(function () {
  'use strict';
  if (!window.YICDECKS) return;
  const COL = '#9a6bff';
  const CSS = `
body.dk-flight #main{border:1px solid rgba(154,107,255,.35);border-top:3px solid ${COL};border-radius:0 0 14px 14px;background:linear-gradient(180deg,rgba(154,107,255,.07),rgba(5,7,10,0) 220px),repeating-linear-gradient(90deg,rgba(154,107,255,.035) 0 1px,transparent 1px 48px),repeating-linear-gradient(0deg,rgba(154,107,255,.035) 0 1px,transparent 1px 48px),#0b0711;box-shadow:inset 0 0 40px -18px ${COL},0 0 26px -14px ${COL};margin:0 16px 20px!important}
body.dk-flight #main h2{color:#c4adff}
body.dk-flight #main th{color:#c4adff}
#deckhero[data-deck="flight"]{margin:14px 16px 0;padding:9px 9px 0;background:linear-gradient(180deg,#251d3c,#120d1e);clip-path:polygon(4% 0,96% 0,100% 18%,100% 100%,0 100%,0 18%);position:relative}
.fh-win{position:relative;clip-path:polygon(4% 0,96% 0,100% 18%,100% 100%,0 100%,0 18%);background:radial-gradient(ellipse at 50% 50%,#140b24,#03060a 72%)}
.fh-win canvas{display:block;width:100%;height:clamp(220px,28vw,330px)}
.fh-glass{position:absolute;inset:0;pointer-events:none;background:linear-gradient(110deg,rgba(255,255,255,.06),rgba(255,255,255,0) 30%,rgba(255,255,255,0) 72%,rgba(255,255,255,.03))}
.fh-plate{position:absolute;left:50%;top:0;transform:translateX(-50%);padding:3px 24px 4px;background:#120d1e;clip-path:polygon(0 0,100% 0,92% 100%,8% 100%);font:700 11px/1.2 system-ui,sans-serif;letter-spacing:.4em;color:#c4adff;text-shadow:0 0 8px rgba(154,107,255,.8);z-index:2}
.fh-read{position:absolute;left:5%;top:30px;font:600 11px/1.6 ui-monospace,Menlo,monospace;letter-spacing:.08em;color:#c4adff;text-transform:uppercase;pointer-events:none}
.fh-read b{color:#e6ebf2;font-size:15px}
.fh-ship{position:absolute;inset:0;z-index:3;display:flex;align-items:center;justify-content:center;gap:4%;padding:30px 6% 14px;background:radial-gradient(ellipse at 40% 50%,rgba(154,107,255,.18),rgba(154,107,255,0) 60%),rgba(3,6,10,.95);cursor:pointer;animation:fhIn .35s ease-out}
.fh-ship .fh-pic{flex:0 0 auto;width:min(52%,520px);height:92%;background:#000 no-repeat 50% 42%/170% auto;mix-blend-mode:screen;-webkit-mask:radial-gradient(ellipse 50% 50% at 50% 50%,#000 55%,transparent 100%);mask:radial-gradient(ellipse 50% 50% at 50% 50%,#000 55%,transparent 100%)}
.fh-ship .fh-si{max-width:38%;font:13px/1.5 system-ui,sans-serif;color:#c4cdd9}
.fh-ship .fh-si b{display:block;font-size:20px;color:#e6ebf2;text-shadow:0 0 10px ${COL};margin-bottom:2px}
.fh-ship .fh-si i{display:block;font-style:normal;color:#c4adff;letter-spacing:.14em;text-transform:uppercase;font-size:11px;margin-bottom:8px}
.fh-ship .fh-x{position:absolute;right:6%;top:30px;font:700 12px system-ui;color:#c4adff;letter-spacing:.1em}
@keyframes fhIn{from{opacity:0;transform:scale(.97)}to{opacity:1;transform:none}}
@media (prefers-reduced-motion:reduce){.fh-ship{animation:none}}
@media (max-width:700px){.fh-ship{flex-direction:column;padding:26px 12px 10px}.fh-ship .fh-pic{width:90%;height:55%}.fh-ship .fh-si{max-width:100%;text-align:center}}
.fh-lip{height:12px;margin:0 -9px;background:linear-gradient(180deg,#251d3c,#100a18);border-top:2px solid ${COL};box-shadow:0 -2px 14px -2px ${COL}}
.fh-win:fullscreen{clip-path:none!important;background:#03060a}
.fh-win:fullscreen canvas{height:100vh}
.fh-one .bm-box{margin:0!important;border:0!important;border-radius:0!important;background:transparent!important}
.fh-one .bm-box>.a{left:50%!important;transform:translateX(-50%);top:auto!important;bottom:6px;white-space:nowrap;opacity:.7}
.fh-one .fh-read{top:auto;bottom:28px}
.fh-one canvas{height:clamp(300px,46vw,520px)!important}
.fh-win.fh-one:fullscreen canvas{height:100vh!important}
@media (max-width:700px){#deckhero[data-deck="flight"],.fh-win{clip-path:none}}
`;

  function addCss() {
    if (document.getElementById('fh-css')) return;
    const s = document.createElement('style');
    s.id = 'fh-css';
    s.textContent = CSS;
    document.head.appendChild(s);
  }

  function hero(el) {
    addCss();
    const Y = window.YIC;
    if (!Y || !Y.D) return;
    const D = Y.D,
      ships = D.ships || [];
    const fly = ships.filter((s) => s.fl),
      dock = ships.filter((s) => !s.fl);
    // ONE VIEWSCREEN (Mark 21 Nov 2026 – LIVE): the Bridge's map (window.YICbeltMap, pages/asteroids.js) with the
    // ships switched on and the Flight Deck's purple – one map for both, buttons at the top.
    if (!window.YICbeltMap) return;
    el.innerHTML = '<div class="fh-win fh-one"><div class="fh-glass"></div><div class="fh-read">In flight <b>' + fly.length + '</b><br>Docked <b>' + dock.length + '</b></div></div>' +
      '<div class="fh-plate">NAVIGATION</div><div class="fh-lip"></div>';
    const win = el.querySelector('.fh-win');
    window.YICbeltMap(win, { ships: true, theme: 'flight', onShip: showShip, fsEl: win, h: 'clamp(300px,46vw,520px)', label: 'Ships in flight · courses · docked ships · drag to turn' });
  }

  // Show a ship's picture on the navigation screen (click a ship on the screen, or its picture in the Ships table)
  function showShip(s) {
    if (window.YICdeckScreen) window.YICdeckScreen('hero'); // ship details need the navigation window on the screen
    const win = document.querySelector('#deckhero[data-deck="flight"] .fh-win');
    if (!win || !s) return;
    const Y = window.YIC,
      // backup cleaner escapes HTML too (security check, LIVE 9 Nov 2026, tested on ?beta=1 – Mark)
      esc = (Y && Y.esc) || ((x) => String(x).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]));
    let o = win.querySelector('.fh-ship');
    if (o) o.remove();
    const crew = (Y && Y.D && Y.D.crewN && Y.D.crewN[s.crewId]) || '';
    o = document.createElement('div');
    o.className = 'fh-ship';
    o.title = 'Click to go back to the navigation view';
    o.innerHTML =
      '<span class="fh-pic" style="background-image:url(shipimg.php?t=' + (+s.st || 0) + '&v=' + (+s.sv || 1) + ')"></span>' +
      '<div class="fh-si"><i>' + esc(s.type || 'Ship') + '</i><b>' + esc(s.name || 'Ship') + '</b>' +
      esc(s.fl ? s.place || s.route || 'In flight' : (s.place || (s.ast ? 'At ' + s.ast : ''))) +
      (s.carry ? '<br>Carrying ' + esc(s.carry) : '') +
      (s.prop != null ? '<br>Propellant ' + esc((Y && Y.fmtT ? Y.fmtT(s.prop) : s.prop + ' t')) : '') +
      (crew ? '<br>Crew: ' + esc(crew) : '') +
      '</div><span class="fh-x">✕ BACK</span>';
    o.addEventListener('click', () => o.remove());
    win.appendChild(o);
    const h = document.getElementById('deckhero');
    if (h && h.getBoundingClientRect().top < 0) h.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  document.addEventListener(
    'click',
    (e) => {
      if (!document.body.classList.contains('dk-flight')) return;
      const a = e.target.closest && e.target.closest('#main a[href^="shipimg.php"]');
      if (!a) return;
      const tr = a.closest('tr'),
        Y = window.YIC,
        ships = (Y && Y.D && Y.D.ships) || [],
        txt = tr ? tr.textContent : '';
      // the row shows the ship's name and #id
      const cells = tr ? [...tr.cells].map((c) => c.textContent.trim()) : [];
      const s = ships.find((x) => cells.includes(String(x.id))) || ships.find((x) => x.name && txt.includes(x.name));
      if (!s) return;
      e.preventDefault();
      e.stopPropagation();
      showShip(s);
    },
    true,
  );

  window.YICDECKHERO = window.YICDECKHERO || {};
  window.YICDECKHERO.flight = hero;
})();
