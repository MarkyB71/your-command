/* First-time tour – Skippy's Awesome Command Deck (Mark, 29 Nov 2026) – TEST ONLY (?beta=1).
   A "Take the tour" button beside ? Help, plus a small "New here?" note shown once on a player's first visit
   (saved in this browser only – localStorage 'yic-tour-seen'). The tour walks the top bar and the deck room,
   one spotlight at a time, with Back / Next / Close. Anything not on screen is skipped, so it never breaks.
   Site only – no extension needed. */
(function () {
  'use strict';
  if (!/[?&]beta=1/.test(location.search)) return; // test only until Mark says live
  const SEEN = 'yic-tour-seen';
  const C = '#8fe3ff';

  const MAIN = [
    { t: 'Welcome aboard', b: "This is Skippy's Awesome Command Deck – your whole Influence empire on one ship. This quick tour shows you round. Use Next and Back, or press Esc to leave at any time." },
    { s: '#deckbar .dk-row', t: 'The decks', b: 'Each deck matches a building type in the game, in the same colour: Crew Quarters for habitats, Flight Deck for spaceports, Mining for extractors, and so on. The Bridge is the captain’s view of everything.' },
    { s: '.brs-vs, #deckroom .dkr-vs', t: 'The viewscreen', b: 'The big screen in the middle of each deck. On the Bridge it shows the Adalia system with your rocks in blue – drag to turn it. Pages you open from a console appear here too.' },
    { s: '.brs-deck, #deckroom .dkr-deck', t: 'Consoles', b: 'Each deck has consoles. Click one to put that page on the viewscreen – stock, ships, crews, production and more.' },
    { s: '.cl-chair', t: 'The captain’s chair', b: 'On the Bridge, the chair opens the Captain’s Log: today’s workload, Skippys Sticky Wall for your to-dos, and a log of your game actions.' },
    { s: '#deckbar .dk-hubtab', t: 'Logistics Hub', b: 'The only part of the site that acts in the game – loading ships, fuelling, mining and more. Nothing is sent unless you approve it in your own wallet.' },
    { s: '#play', t: 'Play Influence', b: 'Opens the game. It reuses one game tab, so you don’t end up with lots of them.' },
    { s: '#swbal', t: 'SWAY balance', b: 'Your wallet’s SWAY, handy when buying across the belt. Click it to read it again.' },
    { s: '#cl-dc', t: 'Deck controls', b: 'Settings for the site voice and the Command Deck browser extension.' },
    { s: '#dkrf', t: 'Refresh Game Data', b: 'Fetches fresh data from the game when you want the latest.' },
    { s: '#dktools [data-srch]', t: 'Search', b: 'Look up any wallet or asteroid.' },
    { s: '#cdx', t: 'Command Deck extension', b: 'An optional browser extension that adds things inside the game itself. The site works fine without it.' },
    { s: '#wc-top', t: 'Your wallet', b: 'Connect your wallet here to load your own asteroids, crews and ships. The ✎ lets you give each wallet a name.' },
    { s: '#dkhelp', t: 'Help', b: 'The full guide to every page, if you get stuck.' },
    { t: 'That’s the tour', b: 'Fly safe, captain. You can take the tour again any time with the Tour button beside Help – and the Logistics Hub has its own Hub tour.' },
  ];


  // Logistics Hub overview tour (Mark, 29 Nov 2026) – started from the 🧭 Hub tour button in the Hub's header
  const HUB = [
    { t: 'Welcome to the Logistics Hub', b: 'This is the part of the Command Deck that acts in the game for you. Every move is listed first so you can check it, nothing is sent until you press Approve in your wallet, and the game charges a small fee for each action.' },
    { s: '#dk-ov .dk-top .live', t: 'Game actions', b: 'This strip is your reminder: in here, approved actions really happen in the game.' },
    { s: '#dk-hrc', t: 'Check the game again', b: 'Fetches fresh game data – handy after you’ve done something in the game itself.' },
    { s: '#dk-ov .lb-vs', t: 'The viewscreen', b: 'Whichever console you pick opens its tool here.' },
    { s: '#dk-ov .lb-pin', t: 'Your start page', b: 'Press 📌 Start here and the Hub opens on this screen every time (saved in this browser).' },
    { s: '#dk-ov .lb-chair', t: 'What needs doing', b: 'The logistics officer’s chair. It lists what’s waiting: hungry crews, idle buildings, ships ready to load, items to finish and extractors ready to mine.' },
    { s: '#dk-ov .lb-st[data-lb="tidy"]', t: 'Storage', b: 'Move stock between warehouses and tank farms, empty a storage, see deliveries on their way, and tidy your storage names.' },
    { s: '#dk-ov .lb-st[data-lb="feed"]', t: 'Galley', b: 'Feed your crews – it shows who is hungry and where the food is.' },
    { s: '#dk-ov .lb-st[data-lb="make"]', t: 'Production', b: 'Plan and start production on a rock, set extractors mining, and take core samples.' },
    { s: '#dk-ov .lb-st[data-lb="ship"]', t: 'Cargo bay', b: 'Load ships, fuel them, and launch or send whole fleets. Flying and unloading stay with you in the game.' },
    { s: '#dk-ov [data-dkback]', t: 'Back to the Bridge', b: 'Returns you to the read-only Command Deck.' },
    { t: 'That’s the Hub', b: 'You can take this tour again with the 🧭 Hub tour button at the top.' },
  ];

  const CSS =
    'html body > #yt-hl{position:fixed!important;z-index:2147483640!important;border:2px solid ' + C + ';border-radius:10px;box-shadow:0 0 0 9999px rgba(3,6,10,.72),0 0 22px ' + C + ';pointer-events:none}' +
    '#yt-hl.none{box-shadow:0 0 0 9999px rgba(3,6,10,.72);border-color:transparent;width:0!important;height:0!important}' +
    'html body > #yt-card{position:fixed!important;z-index:2147483641!important;width:min(340px,calc(100vw - 24px));background:#0d1520;border:1px solid #2b5a72;border-radius:12px;padding:16px;color:#dbe7f5;font:14px/1.45 system-ui,sans-serif;box-shadow:0 0 24px rgba(63,184,255,.35)}' +
    '#yt-card h4{margin:0 0 6px;color:' + C + ';font-size:15px;letter-spacing:.04em}' +
    '#yt-card .yt-n{color:#8b9ab0;font-size:12px;margin-top:10px}' +
    '#yt-card .yt-b{display:flex;gap:8px;margin-top:12px}' +
    '#yt-card button,#yt-hi button{font:inherit;font-size:13px;cursor:pointer;border-radius:8px;padding:6px 12px;background:#121a26;color:' + C + ';border:1px solid #2a3648}' +
    '#yt-card button:hover,#yt-card button:focus-visible,#yt-hi button:hover,#yt-hi button:focus-visible{border-color:' + C + '}' +
    '#yt-card button.go,#yt-hi button.go{background:' + C + ';color:#05070a;border-color:' + C + ';font-weight:700}' +
    '#yt-card .x{margin-left:auto}' +
    'html body > #yt-hi{position:fixed!important;z-index:2147483639!important;right:16px;bottom:16px;width:min(300px,calc(100vw - 32px));background:#0d1520;border:1px solid #2b5a72;border-radius:12px;padding:14px;color:#dbe7f5;font:14px/1.4 system-ui,sans-serif;box-shadow:0 0 20px rgba(63,184,255,.35)}' +
    '#yt-hi b{color:' + C + '}#yt-hi .yt-b{display:flex;gap:8px;margin-top:10px}' +
    '#dktools #yt-btn{order:10!important;background:#121a26;color:' + C + ';border:1px solid #2a3648;border-radius:8px;padding:5px 10px;font-size:12px;line-height:1.2;cursor:pointer;white-space:nowrap}' +
    '#dktools #yt-btn:hover,#dktools #yt-btn:focus-visible{border-color:' + C + '}' +
    '';

  function css() {
    if (document.getElementById('yt-css')) return;
    const st = document.createElement('style');
    st.id = 'yt-css';
    st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  const seen = () => { try { return !!localStorage.getItem(SEEN); } catch (e) { return true; } };
  const markSeen = () => { try { localStorage.setItem(SEEN, '1'); } catch (e) {} };
  const shown = (el) => { if (!el) return false; const r = el.getBoundingClientRect(); return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden'; };
  const find = (st) => (st.s ? document.querySelector(st.s) : null);

  let i = 0, hl = null, card = null, timer = null, STEPS = MAIN;

  function place() {
    if (!card) return;
    const st = STEPS[i], el = find(st);
    if (!st.s || !shown(el)) {
      hl.className = 'none';
      hl.style.left = '50%'; hl.style.top = '50%';
      card.style.left = Math.max(12, (innerWidth - card.offsetWidth) / 2) + 'px';
      card.style.top = Math.max(12, (innerHeight - card.offsetHeight) / 2) + 'px';
      return;
    }
    const r = el.getBoundingClientRect(), p = 6;
    hl.className = '';
    hl.style.left = (r.left - p) + 'px'; hl.style.top = (r.top - p) + 'px';
    hl.style.width = (r.width + p * 2) + 'px'; hl.style.height = (r.height + p * 2) + 'px';
    const cw = card.offsetWidth, ch = card.offsetHeight;
    let top = r.bottom + p + 12;
    if (top + ch > innerHeight - 12) top = r.top - p - 12 - ch;
    if (top < 12) top = Math.min(innerHeight - ch - 12, Math.max(12, r.bottom + p + 12));
    let left = r.left + r.width / 2 - cw / 2;
    left = Math.max(12, Math.min(innerWidth - cw - 12, left));
    card.style.left = left + 'px'; card.style.top = top + 'px';
  }

  function usable(k) { const st = STEPS[k]; return !st.s || shown(find(st)); }

  function show(k, dir) {
    while (k > 0 && k < STEPS.length - 1 && !usable(k)) k += dir || 1; // skip anything not on screen
    i = Math.max(0, Math.min(STEPS.length - 1, k));
    const st = STEPS[i], el = find(st);
    // everything on the tour is near the top of the page: go back to the top first (scrolling the sticky bar
    // "into view" sent the page to the bottom – Mark, 29 Nov), and only scroll further if it's still off screen (170px clears the sticky deck bar)
    // inside the Hub the overlay scrolls, not the page
    const box = document.getElementById('dk-ov');
    const top = (y) => { if (box) box.scrollTop = y; else window.scrollTo(0, y); };
    const cur = () => (box ? box.scrollTop : scrollY);
    top(0);
    if (el && st.s) { const r = el.getBoundingClientRect(); if (r.bottom > innerHeight) top(Math.max(0, cur() + r.top - 170)); }
    const last = i === STEPS.length - 1;
    card.innerHTML = '<h4></h4><div class="yt-t"></div><div class="yt-n"></div><div class="yt-b">' +
      (i > 0 ? '<button type="button" data-a="b">Back</button>' : '') +
      '<button type="button" class="go" data-a="n">' + (last ? 'Finish' : (i === 0 ? 'Start' : 'Next')) + '</button>' +
      (last ? '' : '<button type="button" class="x" data-a="x">Close</button>') + '</div>';
    card.querySelector('h4').textContent = st.t;
    card.querySelector('.yt-t').textContent = st.b;
    card.querySelector('.yt-n').textContent = 'Step ' + (i + 1) + ' of ' + STEPS.length;
    place(); requestAnimationFrame(place); setTimeout(place, 150); setTimeout(place, 400);
    const go = card.querySelector('.go');
    if (go) go.focus();
  }

  function stop() {
    if (hl) hl.remove(); if (card) card.remove();
    hl = card = null;
    clearInterval(timer);
    removeEventListener('resize', place); removeEventListener('scroll', place, true);
    document.removeEventListener('keydown', keys, true);
  }
  function keys(e) {
    if (!card) return;
    if (e.key === 'Escape') { e.preventDefault(); stop(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); i === STEPS.length - 1 ? stop() : show(i + 1, 1); }
    else if (e.key === 'ArrowLeft' && i > 0) { e.preventDefault(); show(i - 1, -1); }
  }

  function start(steps) {
    STEPS = Array.isArray(steps) ? steps : MAIN;
    stop(); hint(false); markSeen(); css();
    hl = document.createElement('div'); hl.id = 'yt-hl';
    card = document.createElement('div'); card.id = 'yt-card';
    card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', STEPS === HUB ? 'Logistics Hub tour' : 'Command Deck tour');
    card.addEventListener('click', (e) => {
      const a = e.target.closest && e.target.closest('[data-a]');
      if (!a) return;
      if (a.dataset.a === 'x') stop();
      else if (a.dataset.a === 'b') show(i - 1, -1);
      else if (i === STEPS.length - 1) stop();
      else show(i + 1, 1);
    });
    document.body.appendChild(hl); document.body.appendChild(card);
    addEventListener('resize', place); addEventListener('scroll', place, true);
    document.addEventListener('keydown', keys, true);
    timer = setInterval(place, 500); // the bar moves about while the site loads
    show(0, 1);
  }
  window.YICtour = start;
  window.YICtourHub = () => start(HUB);

  // the small "New here?" note – once per browser
  function hint(on) {
    const old = document.getElementById('yt-hi');
    if (!on) { if (old) old.remove(); return; }
    if (old) return;
    css();
    const h = document.createElement('div');
    h.id = 'yt-hi'; h.setAttribute('role', 'dialog'); h.setAttribute('aria-label', 'New here?');
    h.innerHTML = '<b>New here?</b> Take a quick tour of the Command Deck.<div class="yt-b"><button type="button" class="go" data-a="t">Take the tour</button><button type="button" data-a="n">No thanks</button></div>';
    h.addEventListener('click', (e) => {
      const a = e.target.closest && e.target.closest('[data-a]');
      if (!a) return;
      markSeen(); h.remove();
      if (a.dataset.a === 't') start(MAIN);
    });
    document.body.appendChild(h);
    markSeen(); // shown once – it won't come back even if ignored
  }

  // keep the Tour button beside ? Help (the bar is rebuilt now and then)
  function btn() {
    const t = document.getElementById('dktools');
    if (!t || document.getElementById('yt-btn')) return;
    css();
    const b = document.createElement('button');
    b.id = 'yt-btn'; b.type = 'button'; b.textContent = '🧭 Tour'; b.title = 'Take a quick tour of the Command Deck';
    b.addEventListener('click', (e) => { e.stopPropagation(); start(MAIN); });
    t.appendChild(b);
  }
  // 🧭 Hub tour button beside "Check the game again" in the Hub's header
  function hubBtn() {
    const rc = document.getElementById('dk-hrc');
    if (!rc || document.getElementById('yt-hbtn')) return;
    css();
    const b = document.createElement('button');
    b.id = 'yt-hbtn'; b.type = 'button'; b.className = rc.className; b.textContent = '🧭 Hub tour'; b.title = 'Take a quick tour of the Logistics Hub';
    b.style.marginLeft = '6px';
    b.addEventListener('click', (e) => { e.stopPropagation(); start(HUB); });
    rc.after(b);
  }
  setInterval(() => { btn(); hubBtn(); }, 1000);
  // first visit: wait for the decks to load, then offer the tour once
  const t0 = Date.now();
  const wait = setInterval(() => {
    if (seen()) { clearInterval(wait); return; }
    if (document.getElementById('dk-ov')) return; // wait until they're back on the decks
    if (document.getElementById('dkhelp') || Date.now() - t0 > 20000) {
      clearInterval(wait);
      if (document.body && !card) setTimeout(() => hint(true), 1500);
    }
  }, 500);
})();
