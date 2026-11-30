/* First-time tour – Skippy's Awesome Command Deck (Mark, 29 Nov 2026) – LIVE 29 Nov 2026 (tested on ?beta=1 – Mark).
   A "Take the tour" button beside ? Help, plus a small "New here?" note shown once on a player's first visit
   (saved in this browser only – localStorage 'yic-tour-seen'). The tour walks the top bar and the deck room,
   one spotlight at a time, with Back / Next / Close. Anything not on screen is skipped, so it never breaks.
   Site only – no extension needed. */
(function () {
  'use strict';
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
    { t: 'That’s the Hub', b: 'You can take this tour again with the 🧭 Hub tour button at the top. Each console has its own tour too – open one and press 🧭 Tour this console at the top.' },
  ];

  // One tour per Hub console (Mark, 29 Nov 2026: "please finish them all") – started from 🧭 Tour this console
  // on the Hub's viewscreen. Steps that 'go' click the console or a tab first; anything not on screen is skipped.
  const ST = (m) => '#dk-ov .lb-st[data-lb="' + m + '"]';
  const TAB = (a, v) => '#lb-scr [data-' + a + '="' + v + '"]';
  const APPROVE = 'Check the list it shows you, then press this. Your wallet opens and nothing happens in the game until you approve it there.';
  const CONSOLE = {
    tidy: [
      { go: ST('tidy'), s: ST('tidy'), t: 'Storage', b: 'Everything to do with what’s in your warehouses and tank farms. It has four tools along the top.' },
      { go: TAB('smode', 'move'), s: TAB('smode', 'move'), t: 'Storage Management', b: 'Gather stock into the storage you choose – for example all your water in one tank farm.' },
      { s: '#pp-mr', t: 'Pick a rock', b: 'Start with the rock. Then pick the warehouse or tank farm to send to, and what to move into it from the rock’s other storage.' },
      { s: '#pp-mgo', t: 'Send the moves', b: APPROVE },
      { go: TAB('smode', 'empty'), s: TAB('smode', 'empty'), t: 'Empty a storage', b: 'Clears one warehouse or tank farm. Each resource goes to the other storage on the rock that already holds it – or the nearest one with room.' },
      { s: '#pp-er', t: 'Pick the storage to empty', b: 'Choose the rock, then the storage you want emptied. The page lists where everything will go.' },
      { s: '#pp-ego', t: 'Empty it', b: APPROVE },
      { go: TAB('smode', 'dels'), s: TAB('smode', 'dels'), t: 'Deliveries', b: 'Everything on its way between your buildings. Each shows in the game as a Surface Transfer – when it says Ready, use Finish All Ready Items on that crew.' },
      { go: TAB('smode', 'tidy'), s: TAB('smode', 'tidy'), t: 'Storage tidy', b: 'Rename your buildings to a naming style you choose, step by step. It suggests names – you decide, and you can change any of them before anything is sent.' },
      { t: 'That’s Storage', b: 'Every console has its own 🧭 tour – pick another console and press Tour this console.' },
    ],
    feed: [
      { go: ST('feed'), s: ST('feed'), t: 'Galley', b: 'Keeps your crews fed. Hungry crews work slower in the game, so it’s worth a look each time you play.' },
      { s: '#lb-scr .card', t: 'Your crews', b: 'Each crew that could be fed is listed with how hungry it is and where its food will come from.' },
      { s: '#cf-go', t: 'Feed them', b: APPROVE },
      { t: 'That’s the Galley', b: 'Every console has its own 🧭 tour – pick another console and press Tour this console.' },
    ],
    home: [
      { go: '#dk-ov .lb-chair', s: '#dk-ov .lb-chair', t: 'What needs doing', b: 'The logistics officer’s chair. Sit here first – it shows everything that’s waiting for you.' },
      { s: '#lb-scr .lb-todo', t: 'Your to-do tiles', b: 'Hungry crews, idle buildings, ships ready to load, items ready to finish and extractors ready to mine. Tiles that need you most glow. Click a tile to jump straight to its tool.' },
      { s: TAB('lb', 'fin'), t: 'Finish all', b: 'Finishes every crew’s ready items – processes, extractions, construction, deliveries, core samples and arrivals – in one approval.' },
      { s: '#lb-scr .card + .card', t: 'Deliveries on their way', b: 'A quick look at deliveries still travelling between your buildings.' },
      { t: 'That’s What needs doing', b: 'Every console has its own 🧭 tour – pick another console and press Tour this console.' },
    ],
    make: [
      { go: ST('make'), s: ST('make'), t: 'Production', b: 'Making things, mining and core sampling. It has three tools along the top.' },
      { go: TAB('lb', 'make'), s: TAB('lb', 'make'), t: 'Make on this rock', b: 'Plan what to make on a rock. The page works out the whole chain back as far as it needs to, using what’s already in your storage.' },
      { s: '#pp-rock', t: 'Pick a rock', b: 'The rock you want to make it on.' },
      { s: '#pp-find, #pp-p', t: 'What to make', b: 'Search or pick the product, then say how much. MAX makes as much as the stock on the rock allows.' },
      { go: TAB('lb', 'mine'), s: TAB('lb', 'mine'), t: 'Mining', b: 'Sets idle extractors to work on core samples you already have. The number shows how many are ready.' },
      { s: '#mn-rock', t: 'Pick a rock', b: 'Show one rock, or all of them.' },
      { s: '#mn-go', t: 'Start mining', b: APPROVE },
      { go: TAB('lb', 'core'), s: TAB('lb', 'core'), t: 'Core samples', b: 'Take new core samples, or finish the ones that are done, across your crews.' },
      { s: '#cs-rock', t: 'Pick a rock', b: 'Show one rock, or all of them.' },
      { s: '#cs-go', t: 'Sample', b: APPROVE },
      { t: 'That’s Production', b: 'Every console has its own 🧭 tour – pick another console and press Tour this console.' },
    ],
    ship: [
      { go: ST('ship'), s: ST('ship'), t: 'Cargo bay', b: 'Loading, fuelling and moving your ships. Flying and unloading at the other end stay with you in the game.' },
      { go: TAB('cmode', 'stock'), s: TAB('cmode', 'stock'), t: 'Load one ship', b: 'Pick a rock and a ship parked there, then what to put on it. Type amounts yourself, or let the page fill them in for something you want to make.' },
      { go: TAB('cmode', 'fleet'), s: TAB('cmode', 'fleet'), t: 'Load a fleet', b: 'Tick several ships on one rock – the load is spread so each carries about the same weight.' },
      { go: TAB('cmode', 'fuel'), s: TAB('cmode', 'fuel'), t: 'Fuel a ship', b: 'Pick a parked ship – the page works out how much fills its tank and takes it from storage.' },
      { go: TAB('cmode', 'ffuel'), s: TAB('cmode', 'ffuel'), t: 'Fuel a fleet', b: 'Tick the ships parked on a rock and fill all their tanks from that rock’s propellant.' },
      { go: TAB('cmode', 'launch'), s: TAB('cmode', 'launch'), t: 'Launch a fleet', b: 'Tick ships docked on a rock and send them all up into orbit in one approval.' },
      { go: TAB('cmode', 'send'), s: TAB('cmode', 'send'), t: 'Send a fleet', b: 'Tick ships in orbit and pick where to. Each flies as soon as it can, or they all arrive at a time you pick.' },
      { t: 'That’s the Cargo bay', b: 'Every console has its own 🧭 tour – pick another console and press Tour this console.' },
    ],
  };
  // which console is on the viewscreen now (Mining and Core samples live under Production)
  function hubMode() {
    if (document.querySelector('#dk-ov .lb-chair.on')) return 'home';
    const on = document.querySelector('#dk-ov .lb-st.on');
    return (on && on.dataset.lb) || 'home';
  }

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

  // a step can 'go' first: click a console or tab so the thing it talks about is on screen (only switches views –
  // never anything that sends a game action)
  function usable(k) { const st = STEPS[k]; if (st.go) return !!document.querySelector(st.go); return !st.s || shown(find(st)); }

  let gen = 0;
  function show(k, dir) {
    while (k > 0 && k < STEPS.length - 1 && !usable(k)) k += dir || 1; // skip anything not on screen
    i = Math.max(0, Math.min(STEPS.length - 1, k));
    const st = STEPS[i], my = ++gen;
    if (st.go) {
      const g = document.querySelector(st.go);
      if (g && !g.classList.contains('on')) { g.click(); setTimeout(() => { if (my === gen && card) draw(); }, 450); return; }
    }
    draw();
  }

  function draw() {
    const st = STEPS[i], el = find(st);
    // everything on the tour is near the top of the page: go back to the top first (scrolling the sticky bar
    // "into view" sent the page to the bottom – Mark, 29 Nov), and only scroll further if it's still off screen (170px clears the sticky deck bar)
    // inside the Hub the overlay scrolls, not the page – and the Hub's viewscreen scrolls on its own too
    const box = document.getElementById('dk-ov');
    const top = (y) => { if (box) box.scrollTop = y; else window.scrollTo(0, y); };
    const cur = () => (box ? box.scrollTop : scrollY);
    top(0);
    if (el && st.s) {
      const vs = el.closest && el.closest('.lb-scr');
      if (vs && vs !== el) {
        const r = el.getBoundingClientRect(), v = vs.getBoundingClientRect();
        if (r.top < v.top || r.bottom > v.bottom) vs.scrollTop += r.top - v.top - 30;
      }
      const r = el.getBoundingClientRect(); if (r.bottom > innerHeight) top(Math.max(0, cur() + r.top - 170));
    }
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
    gen++;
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
    card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', STEPS === MAIN ? 'Command Deck tour' : 'Logistics Hub tour');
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
  window.YICtourConsole = (m) => start(CONSOLE[m || hubMode()] || CONSOLE.home);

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
  // ONE 🧭 Tour button in the Hub (Mark, 30 Nov: "too many tours") – TEST, ?beta=1 only. On the Hub's main screen
  // (What needs doing) it gives the Hub tour then What needs doing; on any other console, that console's tour.
  const BETA = /[?&]beta=1/.test(location.search);
  const one = (L) => L.map((x) => x.b ? Object.assign({}, x, { b: x.b.replace(/press 🧭 Tour this console/g, 'press 🧭 Tour').replace(/press Tour this console/g, 'press 🧭 Tour') }) : x);
  function oneTour() { const m = hubMode(); start(one(m === 'home' || !CONSOLE[m] ? HUB.slice(0, -1).filter((x) => x.s !== '#dk-ov .lb-chair').concat(CONSOLE.home) : CONSOLE[m])); }
  function hubBtn() {
    const rc = document.getElementById('dk-hrc');
    if (!rc || document.getElementById('yt-hbtn')) return;
    css();
    const b = document.createElement('button');
    b.id = 'yt-hbtn'; b.type = 'button'; b.className = rc.className; b.textContent = BETA ? '🧭 Tour' : '🧭 Hub tour'; b.title = BETA ? 'A quick tour – of the whole Hub here, or of the console you have open' : 'Take a quick tour of the Logistics Hub';
    b.style.marginLeft = '6px';
    b.addEventListener('click', (e) => { e.stopPropagation(); if (BETA) oneTour(); else start(HUB); });
    rc.after(b);
  }
  // 🧭 Tour this console – in the Hub header beside 🧭 Hub tour (Mark, 29 Nov: on the viewscreen it covered the page)
  function conBtn() {
    const hb = document.getElementById('yt-hbtn');
    if (BETA || !hb || document.getElementById('yt-cbtn')) return;
    const b = document.createElement('button');
    b.id = 'yt-cbtn'; b.type = 'button'; b.className = hb.className; b.textContent = '🧭 Tour this console'; b.title = 'A quick tour of the console on the viewscreen';
    b.style.marginLeft = '6px';
    b.addEventListener('click', (e) => { e.stopPropagation(); start(CONSOLE[hubMode()] || CONSOLE.home); });
    hb.after(b);
  }
  setInterval(() => { btn(); hubBtn(); conBtn(); }, 1000);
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
