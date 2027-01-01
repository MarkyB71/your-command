// Skippy's Command Deck – runs on your-command.adalia.academy only (top page, not frames).
// Tells the site the extension is installed, and passes "open in game" link clicks
// to the extension. It reads nothing else from the page and sends nothing anywhere.
document.documentElement.dataset.yicGameExt = chrome.runtime.getManifest().version;
window.addEventListener('message', e => {
  if (e.source !== window || e.origin !== location.origin) return;
  const d = e.data;
  if (!d || d.type !== 'yic-open' || typeof d.path !== 'string') return;
  const reply = result => window.postMessage({ type: 'yic-open-result', path: d.path, result }, location.origin);
  // After the extension updates or reloads, this old copy loses its link to it (until the page is
  // refreshed). Tell the site straight away so it can ask the player to refresh (0.6.1).
  try {
    if (!chrome.runtime || !chrome.runtime.id) throw new Error('gone');
    chrome.runtime.sendMessage({ type: 'yic-open', path: d.path }, r => {
      if (chrome.runtime.lastError) { reply({ ok: false, error: 'reconnect' }); return; }
      reply(r || null);
    });
  } catch (err) {
    reply({ ok: false, error: 'reconnect' });
  }
});

// Deck controls on the Command Deck's Bridge (0.6.3): the site can show these settings and the
// friend / foe tags, and send back changes. Only the known settings are accepted; nothing else
// on the page is read, and everything stays saved in this browser only.
(() => {
  const DEFAULTS = { planAlerts: true, sideButton: true, lotColours: true, hideUsedDeposits: true, autoSample: true, chainLink: true, deckStrip: true, statusDots: true, lotPins: true, crewFood: true, shipProp: true, mapTags: true, mapMarkets: true, mapFlights: true, planMyRocks: true, planMyShips: true, planOrbits: false, planFavs: false, planMarkets: false, planOtherShips: false, planAll: false, flightsFriendly: true, flightsNeutral: true, flightsHostile: true, flightsOther: true, tagCol_friendly: '#88e675', tagCol_neutral: '#ffd94f', tagCol_hostile: '#ff564d' };
  const TAG = { friendly: 1, neutral: 1, hostile: 1 };
  const alive = () => { try { return !!(chrome.runtime && chrome.runtime.id); } catch (e) { return false; } };
  const reply = () => {
    if (!alive()) return;
    chrome.storage.sync.get(DEFAULTS, opts => chrome.storage.local.get({ mapTags: {} }, o =>
      window.postMessage({ type: 'yic-opts', opts, tags: o.mapTags || {} }, location.origin)));
  };
  window.addEventListener('message', e => {
    if (e.source !== window || e.origin !== location.origin || !alive()) return;
    const d = e.data;
    if (!d || typeof d.type !== 'string') return;
    if (d.type === 'yic-opts-get') reply();
    else if (d.type === 'yic-opts-set') {
      const k = d.key, v = d.value;
      if (!Object.prototype.hasOwnProperty.call(DEFAULTS, k)) return;
      const ok = typeof DEFAULTS[k] === 'boolean' ? typeof v === 'boolean' : (typeof v === 'string' && /^#[0-9a-f]{6}$/i.test(v));
      if (ok) chrome.storage.sync.set({ [k]: v });
    } else if (d.type === 'yic-tags-set') {
      const t = d.tags, clean = {};
      if (!t || typeof t !== 'object' || Array.isArray(t)) return;
      Object.keys(t).slice(0, 2000).forEach(a => {
        const x = t[a];
        if (!/^0x[0-9a-f]{1,64}$/i.test(a) || !x || typeof x !== 'object') return;
        clean[a] = { tag: TAG[x.tag] ? x.tag : '', name: typeof x.name === 'string' ? x.name.slice(0, 40) : '' };
      });
      chrome.storage.local.set({ mapTags: clean });
    }
  });
})();

// Deck strip in the game (0.6.8): the Command Deck sends its station numbers; only short plain
// numbers and words for the five known stations are kept, in this browser only.
(() => {
  const K = ['flight', 'crew', 'mine', 'sci', 'eng', 'trade'];
  const str = (x, n) => typeof x === 'string' ? x.slice(0, n) : '';
  window.addEventListener('message', e => {
    if (e.source !== window || e.origin !== location.origin) return;
    const m = e.data;
    if (!m || m.type !== 'yic-deck-sum' || !m.d || typeof m.d !== 'object') return;
    try { if (!chrome.runtime || !chrome.runtime.id) return; } catch (err) { return; }
    const out = {};
    K.forEach(k => {
      const x = m.d[k];
      if (!x || typeof x !== 'object') return;
      const v = Number.isFinite(x.v) ? Math.max(0, Math.min(1e6, Math.round(x.v))) : null;
      out[k] = { v, s: str(x.s, 30), w: str(x.w, 40) };
    });
    chrome.storage.local.set({ deckSummary: out });
  });
})();

// ⚙ Production plan alerts (0.8.1): the Command Deck sends a short summary of your production plans – id, a name, when
// the next running step finishes, and how many steps are ready / waiting to be finished. Only those plain numbers and a
// short name are kept, in this browser only; the background uses them for the pop-up and the icon number.
(() => {
  window.addEventListener('message', e => {
    if (e.source !== window || e.origin !== location.origin) return;
    const m = e.data;
    if (!m || m.type !== 'yic-plan-sum' || !Array.isArray(m.plans)) return;
    try { if (!chrome.runtime || !chrome.runtime.id) return; } catch (err) { return; }
    const n = (x) => Number.isFinite(x) ? Math.max(0, Math.min(4e9, Math.round(x))) : 0;
    const out = m.plans.slice(0, 30).filter(p => p && typeof p.id === 'string' && /^p\d{1,15}$/.test(p.id)).map(p => ({
      id: p.id, name: typeof p.name === 'string' ? p.name.slice(0, 80) : 'Production plan',
      next: n(p.next), col: n(p.col), ready: n(p.ready), left: n(p.left), beta: !!p.beta
    }));
    chrome.storage.local.set({ planSum: { at: Date.now(), plans: out } });
  });
})();

// 🗒️ Sticky notes on lots (0.8.3): notes you write in the game are handed to Skippys Sticky Wall here, and the wall sends
// back its notes that belong to a lot so the game can show a pin. Kept in this browser only; nothing goes to any server.
(() => {
  const alive = () => { try { return !!(chrome.runtime && chrome.runtime.id); } catch (e) { return false; } };
  const hand = () => { if (alive()) chrome.storage.local.get(null, o => {
    const pins = Object.keys(o || {}).filter(k => k.startsWith('pinq:')).map(k => o[k]);
    if (pins.length) window.postMessage({ type: 'yic-pin-new', pins }, location.origin);
  }); };
  chrome.storage.onChanged.addListener((ch, area) => { if (area === 'local' && Object.keys(ch).some(k => k.startsWith('pinq:') && ch[k].newValue)) hand(); });
  window.addEventListener('message', e => {
    if (e.source !== window || e.origin !== location.origin || !alive()) return;
    const d = e.data;
    if (!d || typeof d.type !== 'string') return;
    if (d.type === 'yic-pins-get') hand();
    else if (d.type === 'yic-pin-got' && Array.isArray(d.ids)) chrome.storage.local.remove(d.ids.filter(x => typeof x === 'string').map(x => 'pinq:' + x));
    else if (d.type === 'yic-wall-pins' && Array.isArray(d.pins)) {
      const pins = d.pins.slice(0, 500).filter(p => p && /^[\w-]{1,40}$/.test(p.id) && /^\d{5,16}$/.test(p.lot) && typeof p.text === 'string')
        .map(p => ({ id: p.id, lot: p.lot, text: p.text.slice(0, 200) }));
      chrome.storage.local.set({ wallPins: pins });
    }
  });
})();
