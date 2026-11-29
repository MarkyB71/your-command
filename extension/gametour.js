// Skippy's Command Deck – game tour (Mark, 29 Nov 2026) – TESTING.
// A quick "what's on this screen" tour of the game's main screen, in the same style as the Command Deck tour.
// The game's own tutorial teaches you how to do things; this one just names the parts of the screen.
// Each step finds its part by the game's own button names (tooltips) or our own cards. Anything it
// can't find on screen is skipped, so a game update can't make it point at the wrong place.
// It only reads the page – it never presses anything in the game.
// Started from: a small "New here?" note shown once (saved in chrome.storage.local 'gameTourSeen'),
// or the "Take the game tour" button in Options (sets chrome.storage.local 'gameTourGo').
(() => {
  if (window.top !== window) return;
  const C = '#8fe3ff';

  // ---- finding things --------------------------------------------------------------------------------
  const vis = r => r && r.width > 0 && r.height > 0 && r.bottom > 0 && r.right > 0 && r.top < innerHeight && r.left < innerWidth;
  const rectOf = el => (el && el.isConnected && getComputedStyle(el).visibility !== 'hidden') ? el.getBoundingClientRect() : null;
  const tip = name => () => rectOf(document.querySelector('[data-tooltip-content="' + name + '"]'));
  const id = x => () => rectOf(document.getElementById(x));
  const union = rs => {
    rs = rs.filter(vis);
    if (!rs.length) return null;
    const l = Math.min(...rs.map(r => r.left)), t = Math.min(...rs.map(r => r.top));
    const r = Math.max(...rs.map(r => r.right)), b = Math.max(...rs.map(r => r.bottom));
    return { left: l, top: t, right: r, bottom: b, width: r - l, height: b - t };
  };
  // walk up from an element until it is at least w wide (and no taller than maxH)
  const upTo = (el, w, maxH) => {
    for (let k = 0; el && k < 8; k++, el = el.parentElement) {
      const r = el.getBoundingClientRect();
      if (r.width >= w && (!maxH || r.height <= maxH)) return r;
    }
    return null;
  };
  const textEl = (re, area) => {
    const w = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    for (let n = w.nextNode(); n; n = w.nextNode()) {
      if (!re.test(n.nodeValue.trim()) || !n.parentElement || n.parentElement.closest('[id^="yic-"]')) continue;
      const r = n.parentElement.getBoundingClientRect();
      if (vis(r) && (!area || area(r))) return n.parentElement;
    }
    return null;
  };
  // the crew portraits top left (captain + crewmates)
  const crew = () => union([...document.querySelectorAll('img, svg')]
    .filter(e => !e.closest('[id^="yic-"]'))
    .map(e => e.getBoundingClientRect())
    .filter(r => r.top < 220 && r.left < 480 && r.width >= 40 && r.width <= 130 && r.height >= 50));
  const objectives = () => { const e = textEl(/^in progress$/i, r => r.left < 480 && r.top < innerHeight / 2); return e ? upTo(e, 260, 60) : null; };
  const where = () => { const e = textEl(/\S/, r => r.top < 40 && r.left > 150 && r.left < 480); return e ? upTo(e, 180, 40) : null; };
  const menu = () => {
    const s = document.querySelector('[data-tooltip-content="Refresh SWAY Balance"]');
    const bs = s && s.parentElement ? [...s.parentElement.querySelectorAll('button')] : [];
    return bs.length ? rectOf(bs[bs.length - 1]) : null;
  };
  const SIDE = ['Lot Inventory', 'Asteroid Management', 'Filter Asteroids', 'Favorites', 'Lot Info', 'Building Management', 'Docked Ships', 'Asteroid Info', 'Orbiting Ships', 'Resources', 'Filter Lots', 'Asteroid Chat', 'My Crews', 'My Assets', 'Asteroid Details', 'Asteroid Markets', 'Advanced Search'];
  const sideBar = () => union(SIDE.map(n => tip(n)()).filter(Boolean));
  // the big asteroid name bottom left: from its "…-type" line, up until the block also holds the name
  // on the belt, the picked asteroid's name and picture sit bottom left – click the picture to zoom in
  const rockPic = () => {
    const r = rockName();
    if (!r) return null;
    const right = r.left + Math.max(r.width, 240), bottom = Math.min(innerHeight - 10, r.bottom + 190);
    return { left: r.left, top: r.top, right, bottom, width: right - r.left, height: bottom - r.top };
  };
  const recruit = () => { const e = textEl(/^start recruitment$/i, r => r.top < 220 && r.left < 480); return e ? upTo(e, 150, 80) : null; };
  const lotPicked = () => !!(tip('Lot Info')() || tip('Deselect Lot')());
  // the belt view has Asteroid Info too (Mark's screen, 29 Nov), so "zoomed in on an asteroid" = an asteroid-only button is there
  const rockButtons = () => !!['Resources', 'Asteroid Chat', 'Orbiting Ships', 'Filter Lots'].find(n => tip(n)());
  const asteroidView = () => rockButtons() && !lotPicked();
  const onRock = () => rockButtons() || lotPicked();
  const timeBar = () => union(['Rewind', 'Pause', 'Fast Forward', 'Toggle Time Simulation'].map(n => tip(n)()).filter(Boolean));
  // the game's start screen (menu with PLAY / STORE / HELP … ASSET PORTAL) – the tour is for the screen behind it
  const launcher = () => !!textEl(/^asset portal$/i);
  const playBtn = () => { const e = textEl(/^play$/i, r => r.top > innerHeight / 2); return e ? upTo(e, 120, 120) : null; };
  const rockName = () => {
    let e = textEl(/-type$/i, r => r.left < 480 && r.top > innerHeight / 2);
    for (let k = 0; e && k < 6; k++, e = e.parentElement) { const r = e.getBoundingClientRect(); if (r.height >= 60) return r.height <= 160 ? r : null; }
    return null;
  };

  // ---- the steps ---------------------------------------------------------------------------------------
  // The tour walks the player through the screens in order: start screen → asteroid → a lot → back to the belt.
  // Steps with w wait for the player to get there (and are skipped if they already are); c = click it to move on.
  const STEPS = [
    { t: 'Welcome to Influence', b: "A quick look round the game's main screen, so you know what's what. You'll be asked to click a few things on the way. Use Next and Back, or press Esc to leave at any time." },
    { w: () => !launcher(), f: playBtn, t: 'Into the game', b: 'This is the start screen. Press PLAY to go into the game – the tour carries on once you’re in.' },
    // a brand-new player has no crew yet: point at Start Recruitment instead (test wallet, 29 Nov)
    { f: recruit, t: 'Start here', b: 'You don’t have a crew yet. Start Recruitment is where your game begins – do it after this tour, and the game guides you through it.' },
    { f: () => recruit() ? null : crew(), t: 'Your crew', b: 'Your captain and crewmates. Above them you can see if the crew is ready for a job, and how well fed they are.' },
    { f: where, t: 'Where you are', b: 'The asteroid and the place your crew is based.' },
    { f: objectives, t: 'Objectives', b: 'Goals to work towards – the ones that are ready, and the ones in progress.' },
    { f: tip('Refresh SWAY Balance'), t: 'SWAY', b: 'Your SWAY balance – the game’s money. Click it to read it again.' },
    { f: menu, t: 'Main menu', b: 'The game’s main menu – settings, help, the store and more.' },
    { f: sideBar, t: 'The side bar', b: 'Most of the game is reached from here. Its buttons change with what you’re looking at. Hover over any button to see its name.' },
    { f: tip('My Crews'), c: 1, t: 'My Crews', b: 'All your crews, where they are and what they’re doing.' },
    { f: tip('My Assets'), c: 1, t: 'My Assets', b: 'Your buildings, ships and everything else you own. Empty to start with – it fills up as you build.' },
    { f: tip('Advanced Search'), t: 'Advanced Search', b: 'Search the whole belt – asteroids, lots, crews, ships and more.' },
    // the asteroid
    { w: () => !lotPicked(), f: tip('Deselect Lot'), t: 'Back to the asteroid', b: 'You have a lot picked. Click Deselect Lot to let go of it, so we can look at the whole asteroid first.' },
    { w: onRock, f: rockPic, t: 'Pick an asteroid', b: 'Click an asteroid on the map, then click its picture at the bottom left to zoom in on it. Easiest: open the Asteroids card at the top and pick Adalia Prime – anyone can go there, even if you don’t own an asteroid yet. The tour carries on when you get there.' },
    // the Asteroids card (and some clicks) land on a lot – let go of it to see the whole asteroid's buttons
    { w: () => !lotPicked(), f: tip('Deselect Lot'), t: 'The whole asteroid', b: 'A lot is picked. Click Deselect Lot to let go of it and see the whole asteroid.' },
    { f: tip('Asteroid Info'), c: 1, t: 'Asteroid Info', b: 'Facts about the asteroid you’re looking at.' },
    { f: tip('Orbiting Ships'), c: 1, t: 'Orbiting Ships', b: 'Ships in orbit round this asteroid.' },
    { f: tip('Resources'), c: 1, t: 'Resources', b: 'What can be mined on this asteroid.' },
    { f: tip('Filter Lots'), c: 1, t: 'Filter Lots', b: 'Choose which lots are highlighted on the asteroid.' },
    { f: tip('Asteroid Chat'), c: 1, t: 'Asteroid Chat', b: 'Talk to other players on this asteroid.' },
    { f: tip('Asteroid Details'), t: 'Asteroid Details', b: 'More about this asteroid, with its log of what’s happened there. It opens a big window – close it with the ✕.' },
    { f: tip('Asteroid Markets'), c: 1, t: 'Asteroid Markets', b: 'What’s being bought and sold on this asteroid’s marketplaces.' },
    { f: rockName, t: 'This asteroid', b: 'The asteroid you’re looking at, with its size and type.' },
    { f: id('yic-rocktop'), t: 'Buildings card', b: 'Added by the Command Deck extension: your buildings on this asteroid. Pick one and the game jumps straight to it.' },
    // a lot
    { w: lotPicked, t: 'Pick a lot', b: 'Now click any lot on the asteroid. One with a building on it shows the most – your own, if you have any, or anyone’s. The tour carries on once you’ve picked it.' },
    { f: tip('Lot Info'), c: 1, t: 'Lot Info', b: 'Details of the lot you’ve picked.' },
    { f: tip('Lot Inventory'), c: 1, t: 'Lot Inventory', b: 'What’s stored on this lot.' },
    { f: tip('Building Management'), c: 1, t: 'Building Management', b: 'Run the building on this lot.' },
    { f: tip('Docked Ships'), c: 1, t: 'Docked Ships', b: 'Ships docked at this lot.' },
    { w: () => !lotPicked(), f: tip('Deselect Lot'), t: 'Deselect Lot', b: 'Lets go of the lot. Click it to go back to the whole asteroid.' },
    { f: tip('Reorient Camera'), t: 'Reorient Camera', b: 'Turns the camera back to a normal view if you get lost.' },
    { f: timeBar, t: 'Time controls', b: 'Look at the map forwards or back in time. It only changes what you see, not the game.' },
    { f: tip('Go Fullscreen'), t: 'Fullscreen', b: 'Fills the whole screen with the game.' },
    // back out to the belt
    { w: () => !onRock(), f: tip('Back to Belt'), t: 'Back to Belt', b: 'Zooms back out to the whole asteroid belt. Click it – the tour carries on out there.' },
    { f: tip('Asteroid Management'), c: 1, t: 'Asteroid Management', b: 'Look after asteroids you own – once you have one.' },
    { f: tip('Filter Asteroids'), c: 1, t: 'Filter Asteroids', b: 'Choose which asteroids are highlighted on the belt map.' },
    { f: tip('Favorites'), c: 1, t: 'Favorites', b: 'Asteroids you’ve marked as favourites, so you can find them quickly.' },
    { f: id('yic-asttop'), t: 'Asteroids card', b: 'Added by the Command Deck extension: your asteroids. Pick one and the camera flies to it.' },
    { f: id('yic-strip'), t: 'Deck strip', b: 'Your Command Deck’s decks, with anything that needs you. Click a card to open that deck on your Command Deck tab.' },
    { f: id('yic-s'), t: 'Skippy’s Command Deck', b: 'Added by the Command Deck extension. Opens your Command Deck tab.' },
    { f: id('yic-sc'), t: 'The SkippyChain', b: 'Opens The SkippyChain on your Command Deck – the full production chain for any product.' },
    { t: 'That’s the tour', b: 'Fly safe, captain. You can take it again any time from the extension’s Options page.' },
  ];

  const CSS =
    '#yic-thl{position:fixed!important;z-index:2147483640!important;border:2px solid ' + C + ';border-radius:10px;box-shadow:0 0 0 9999px rgba(3,6,10,.72),0 0 22px ' + C + ';pointer-events:none}' +
    '#yic-thl.none{box-shadow:0 0 0 9999px rgba(3,6,10,.72);border-color:transparent;width:0!important;height:0!important}' +
    '#yic-tcard{position:fixed!important;z-index:2147483641!important;width:min(340px,calc(100vw - 24px));background:#0d1520;border:1px solid #2b5a72;border-radius:12px;padding:16px;color:#dbe7f5;font:14px/1.45 system-ui,sans-serif;box-shadow:0 0 24px rgba(63,184,255,.35);text-align:left;text-transform:none;letter-spacing:normal}' +
    '#yic-tcard h4{margin:0 0 6px;color:' + C + ';font-size:15px;letter-spacing:.04em;font-weight:700}' +
    '#yic-tcard .yt-n{color:#8b9ab0;font-size:12px;margin-top:10px}' +
    '#yic-tcard .yt-b,#yic-thi .yt-b{display:flex;gap:8px;margin-top:12px}' +
    '#yic-tcard button,#yic-thi button{font:inherit;font-size:13px;cursor:pointer;border-radius:8px;padding:6px 12px;background:#121a26;color:' + C + ';border:1px solid #2a3648;text-transform:none}' +
    '#yic-tcard button:hover,#yic-tcard button:focus-visible,#yic-thi button:hover,#yic-thi button:focus-visible{border-color:' + C + '}' +
    '#yic-tcard button.go,#yic-thi button.go{background:' + C + ';color:#05070a;border-color:' + C + ';font-weight:700}' +
    '#yic-tcard .x{margin-left:auto}' +
    '#yic-thi{position:fixed!important;z-index:2147483639!important;left:50%;top:70px;transform:translateX(-50%);width:min(300px,calc(100vw - 32px));background:#0d1520;border:1px solid #2b5a72;border-radius:12px;padding:14px;color:#dbe7f5;font:14px/1.4 system-ui,sans-serif;box-shadow:0 0 20px rgba(63,184,255,.35)}' +
    '#yic-thi b{color:' + C + '}' +
    // "your turn" steps (click it / go somewhere): amber pulsing ring and an amber label on the card
    '#yic-thl.act{border-color:#ffb547;animation:yicTp 1.1s ease-in-out infinite}' +
    '@keyframes yicTp{0%,100%{box-shadow:0 0 0 9999px rgba(3,6,10,.72),0 0 10px #ffb547}50%{box-shadow:0 0 0 9999px rgba(3,6,10,.72),0 0 30px 6px #ffb547}}' +
    '#yic-tcard.act{border-color:#ffb547;box-shadow:0 0 24px rgba(255,181,71,.45)}' +
    '#yic-tcard .yt-do{display:inline-block;margin:0 0 8px;padding:2px 8px;border-radius:6px;background:#ffb547;color:#05070a;font-size:12px;font-weight:700;letter-spacing:.04em}';

  function css() {
    if (document.getElementById('yic-tcss')) return;
    const st = document.createElement('style');
    st.id = 'yic-tcss'; st.textContent = CSS;
    (document.head || document.documentElement).appendChild(st);
  }
  const box = k => { try { const r = STEPS[k].f ? STEPS[k].f() : null; return vis(r) ? r : null; } catch (e) { return null; } };

  let i = 0, hl = null, card = null, timer = null, moving = false;
  const seen = new Set();
  // a click on the part we're pointing at goes through to the game as normal, then the tour moves on
  function clicked(e) {
    if (!card || card.contains(e.target) || moving) return;
    const st = STEPS[i], r = st.c ? box(i) : null;
    if (!r || e.clientX < r.left - 6 || e.clientX > r.right + 6 || e.clientY < r.top - 6 || e.clientY > r.bottom + 6) return;
    moving = true;
    setTimeout(() => { moving = false; if (card && STEPS[i] === st) moveOn(); }, 700);
  }

  function panelLeft(r) {
    const els = document.elementsFromPoint(Math.max(0, r.left - 40), r.top + r.height / 2)
      .filter(e => !(e.id || '').startsWith('yic-') && !e.closest('[id^="yic-"]') && e.tagName !== 'CANVAS' && e !== document.body && e !== document.documentElement);
    for (let e = els[0], k = 0; e && k < 12; k++, e = e.parentElement) {
      const b = e.getBoundingClientRect();
      if (b.width >= 250 && b.height >= 250 && b.width < innerWidth * 0.6) return b.left;
    }
    return null;
  }

  function place() {
    if (!card) return;
    const st = STEPS[i], r = st.f ? box(i) : null;
    if (st.w && st.w() && !moving) { moving = true; setTimeout(() => { moving = false; if (card && STEPS[i] === st) moveOn(); }, 900); }
    if (!r) {
      hl.className = 'none';
      // a "your turn" step sits top left of centre, clear of our Buildings / Asteroids lists (Chrome test, 29 Nov)
      card.style.left = (st.w && innerWidth >= 1100 ? 440 : Math.max(12, (innerWidth - card.offsetWidth) / 2)) + 'px';
      // a "your turn" step keeps the middle of the map clear (Chrome test, 29 Nov: it covered the asteroid)
      card.style.top = (st.w ? 90 : Math.max(12, (innerHeight - card.offsetHeight) / 2)) + 'px';
      return;
    }
    const p = 6;
    hl.className = (st.c || st.w) ? 'act' : '';
    hl.style.left = (r.left - p) + 'px'; hl.style.top = (r.top - p) + 'px';
    hl.style.width = (r.width + p * 2) + 'px'; hl.style.height = (r.height + p * 2) + 'px';
    const cw = card.offsetWidth, ch = card.offsetHeight;
    // tall narrow things (the side bar buttons): put the card beside them, otherwise below / above
    let left, top;
    if (r.height > r.width * 2 || r.left > innerWidth - 120) {
      // leave room for the game's own hover name, which pops up just left of the side bar buttons (Mark, 29 Nov)
      left = r.left - p - 220 - cw;
      // a game panel open beside the side bar (My Crews, Asteroid Info…): sit left of it, not on top (Chrome test, 29 Nov)
      const pl = panelLeft(r);
      if (pl != null) left = Math.min(left, pl - 14 - cw);
      if (left < 12) left = r.right + p + 14;
      top = r.top + r.height / 2 - ch / 2;
    } else {
      top = r.bottom + p + 12;
      if (top + ch > innerHeight - 12) top = r.top - p - 12 - ch;
      left = r.left + r.width / 2 - cw / 2;
    }
    left = Math.max(12, Math.min(innerWidth - cw - 12, left));
    top = Math.max(12, Math.min(innerHeight - ch - 12, top));
    card.style.left = left + 'px'; card.style.top = top + 'px';
  }

  // Back / Next keep a trail of the steps actually shown, so Back then Next always returns you to where you were
  // (Chrome test, 29 Nov: Back from Reorient Camera then Next landed on "Pick a lot" again).
  let hist = [], fwd = [];
  const showable = j => !STEPS[j].w && !(STEPS[j].f && !box(j));
  function next() {
    if (i === STEPS.length - 1) { stop(); return; }
    hist.push(i);
    // back to where you were – a "your turn" step too, if it still needs doing
    while (fwd.length) { const j = fwd.pop(); if (STEPS[j].w ? !STEPS[j].w() : showable(j)) { show(j, 1, true); return; } }
    show(i + 1, 1);
  }
  function back() {
    while (hist.length) { const j = hist.pop(); if (j === 0 || showable(j)) { fwd.push(i); show(j, -1, true); return; } }
  }
  // the player did it (clicked the part, or got where the step asked): straight on, forget any Back trail
  function moveOn() { hist.push(i); fwd = []; show(i + 1, 1); }

  function show(k, dir, exact) {
    // a waiting step shows until the player gets there; anything else is skipped when it isn't on screen
    // going Back passes over the "your turn" steps (Mark, 29 Nov: Back from Reorient Camera landed on Pick a lot)
    const skip = n => (STEPS[n].w ? (dir === -1 || STEPS[n].w()) : (STEPS[n].f && !box(n)));
    if (!exact) while (k > 0 && k < STEPS.length - 1 && skip(k)) k += dir || 1; // skip anything not on screen (or already done)
    i = Math.max(0, Math.min(STEPS.length - 1, k));
    const st = STEPS[i], last = i === STEPS.length - 1;
    seen.add(i);
    card.innerHTML = '<h4></h4><div class="yt-t"></div><div class="yt-n"></div><div class="yt-b">' +
      (i > 0 ? '<button type="button" data-a="b">Back</button>' : '') +
      '<button type="button" class="go" data-a="n">' + (last ? 'Finish' : (i === 0 ? 'Start' : 'Next')) + '</button>' +
      (last ? '' : '<button type="button" class="x" data-a="x">Close</button>') + '</div>';
    card.querySelector('h4').textContent = st.t;
    card.classList.toggle('act', !!(st.c || st.w));
    if (st.c || st.w) { const d = document.createElement('div'); d.className = 'yt-do'; d.textContent = st.w ? '👆 YOUR TURN' : '👆 CLICK IT'; card.prepend(d); }
    card.querySelector('.yt-t').textContent = st.b + (st.c ? ' Click it to have a look – or press Next.' : '');
    // count only the steps this player actually sees, no total (Mark, 29 Nov: jumps like 23 → 30 would worry a new player)
    card.querySelector('.yt-n').textContent = last ? 'Last step' : 'Step ' + (hist.length + 1);
    // TESTING ONLY: on the last step, list what was skipped and the button names the game has right now
    if (last) {
      const d = document.createElement('div'); d.className = 'yt-n';
      const names = [...new Set([...document.querySelectorAll('[data-tooltip-content]')].filter(e => vis(e.getBoundingClientRect())).map(e => e.getAttribute('data-tooltip-content')))];
      d.textContent = 'Test info – never shown: ' + (STEPS.filter((x, n) => !seen.has(n)).map(x => x.t).join(', ') || 'none') + '. Buttons on screen: ' + names.join(', ');
      card.querySelector('.yt-n').after(d);
    }
    place(); requestAnimationFrame(place); setTimeout(place, 150);
    const go = card.querySelector('.go');
    if (go) go.focus();
  }

  function stop() {
    if (hl) hl.remove(); if (card) card.remove();
    hl = card = null;
    clearInterval(timer);
    removeEventListener('resize', place);
    document.removeEventListener('keydown', keys, true);
    document.removeEventListener('click', clicked, true);
  }
  function keys(e) {
    if (!card) return;
    // keep the tour's keys away from the game (arrows move the camera)
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); stop(); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); e.stopPropagation(); next(); }
    else if (e.key === 'ArrowLeft') { e.preventDefault(); e.stopPropagation(); back(); }
  }

  function start() {
    stop(); hint(false); markSeen(); css(); seen.clear();
    hl = document.createElement('div'); hl.id = 'yic-thl';
    card = document.createElement('div'); card.id = 'yic-tcard';
    card.setAttribute('role', 'dialog'); card.setAttribute('aria-label', 'Game tour');
    card.addEventListener('click', e => {
      e.stopPropagation();
      const a = e.target.closest && e.target.closest('[data-a]');
      if (!a) return;
      if (a.dataset.a === 'x') stop();
      else if (a.dataset.a === 'b') back();
      else if (i === STEPS.length - 1) stop();
      else next();
    });
    document.body.appendChild(hl); document.body.appendChild(card);
    addEventListener('resize', place);
    document.addEventListener('keydown', keys, true);
    document.addEventListener('click', clicked, true);
    timer = setInterval(place, 500); // the game's panels move about
    hist = []; fwd = [];
    show(0, 1);
  }

  // ---- the "New here?" note, once per browser ----------------------------------------------------------
  const markSeen = () => { try { chrome.storage.local.set({ gameTourSeen: true }); } catch (e) {} };
  function hint(on) {
    const old = document.getElementById('yic-thi');
    if (!on) { if (old) old.remove(); return; }
    if (old || card) return;
    css();
    const h = document.createElement('div');
    h.id = 'yic-thi'; h.setAttribute('role', 'dialog'); h.setAttribute('aria-label', 'New here?');
    h.innerHTML = '<b>New here?</b> Take a quick tour of the game screen.<div class="yt-b"><button type="button" class="go" data-a="t">Take the tour</button><button type="button" data-a="n">No thanks</button></div>';
    h.addEventListener('click', e => {
      e.stopPropagation();
      const a = e.target.closest && e.target.closest('[data-a]');
      if (!a) return;
      h.remove();
      if (a.dataset.a === 't') start();
    });
    document.body.appendChild(h);
    markSeen(); // shown once – it won't come back even if ignored
  }

  // offer it once the game's side bar has loaded (so a logged-in screen is there to show)
  chrome.storage.local.get({ gameTourSeen: false }, o => {
    if (o.gameTourSeen) return;
    const t = setInterval(() => {
      if (!tip('My Crews')() || launcher()) return;
      clearInterval(t);
      setTimeout(() => hint(true), 2000);
    }, 1000);
  });
  // "Take the game tour" in Options
  // (the Options tab is in front when it's pressed, so start when you go back to the game tab)
  let want = false;
  const go = () => { if (want && document.visibilityState === 'visible' && document.body) { want = false; start(); } };
  chrome.storage.onChanged.addListener((ch, area) => {
    if (area === 'local' && ch.gameTourGo && ch.gameTourGo.newValue) { want = true; go(); }
  });
  document.addEventListener('visibilitychange', go);
})();
