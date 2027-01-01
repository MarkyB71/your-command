// Skippy's Command Deck – runs on game.influenceth.io only (isolated from the game's code).
// - Reads your choices from the extension's options and passes them to lotcolours.js.
// - Command Deck button: a crowned S at the bottom of the game's right-hand side bar.
// - Hide used deposits: unticks "Show Used Deposits" once each time the core sample picker opens.
// - Marketplaces on the map: fetches the Command Deck's market list (via the background) for maptags.js.
// - Friend / foe tags: passes your map tags between the extension's storage and maptags.js.
// - Auto-pick core sample: when the Extract window opens with no deposit chosen, picks the top one.
// It reads nothing from the game beyond what it needs to place the button / find that tick box,
// and sends nothing anywhere.
(() => {
  if (window.top !== window || document.getElementById('yic-s')) return;
  const DEFAULTS = { sideButton: true, lotColours: true, hideUsedDeposits: true, autoSample: true, chainLink: true, deckStrip: true, statusDots: true, lotPins: true, crewFood: true, shipProp: true, mapTags: true, mapMarkets: true, mapFlights: true, planMyRocks: true, planMyShips: true, planOrbits: false, planFavs: false, planMarkets: false, planOtherShips: false, planAll: false, flightsFriendly: true, flightsNeutral: true, flightsHostile: true, flightsOther: true, tagCol_friendly: '#88e675', tagCol_neutral: '#ffd94f', tagCol_hostile: '#ff564d' };

  chrome.storage.sync.get(DEFAULTS, opts => {
    // Hand the choices to the page-side script (lotcolours.js) through a page attribute.
    document.documentElement.dataset.yicOpts = JSON.stringify(opts);
    // yicOpts live: keep the page's copy up to date when a choice changes in Options / Deck controls
    // (features that check it each time, like ships in flight, then follow without a refresh).
    chrome.storage.onChanged.addListener((ch, area) => {
      if (area !== 'sync') return;
      for (const k in ch) opts[k] = ch[k].newValue;
      document.documentElement.dataset.yicOpts = JSON.stringify(opts);
    });
    // All helpers start, and each checks its switch (opts, kept up to date above) every time,
    // so turning one on or off in Options / Deck controls works without a refresh (0.6.7).
    sideButton(() => opts.sideButton !== false, () => opts.deckStrip !== false);
    hideUsed(() => opts.hideUsedDeposits !== false);
    autoSample(() => opts.autoSample !== false);
    tagBridge();
    pinBridge();
    marketBridge(() => opts.mapMarkets !== false || opts.planMarkets === true);
    flightBridge(() => opts.mapFlights !== false || opts.planOtherShips === true);
  });

  function flightBridge(on) {
    // Other players' ships in flight for the system map: asks the extension's background for the Command Deck's
    // belt-wide flight list (refreshed every 5 minutes) and passes it to flights.js in the page.
    let timer = null;
    const get = () => {
      if (!chrome.runtime || !chrome.runtime.id) { clearInterval(timer); return; }
      try {
        if (!on()) return;
        chrome.runtime.sendMessage({ type: 'yic-flights' }, r => {
          if (chrome.runtime.lastError || !r || !r.ok) return;
          window.postMessage({ yic: 'flights', data: r.data, fetched: r.fetched }, location.origin);
        });
      } catch (e) { clearInterval(timer); }
    };
    get(); timer = setInterval(get, 300000);
    chrome.storage.onChanged.addListener((ch, area) => { if (area === 'sync' && (ch.mapFlights || ch.planOtherShips)) setTimeout(get, 50); });
  }

  function marketBridge(on) {
    // Open marketplaces for the system map: asks the extension's background for the Command Deck's
    // belt-wide market list (refreshed every 5 minutes) and passes it to maptags.js in the page.
    // After the extension is reloaded or updated, this old copy can't reach it any more –
    // stop quietly instead of throwing "Extension context invalidated".
    let timer = null;
    const get = () => {
      if (!chrome.runtime || !chrome.runtime.id) { clearInterval(timer); return; }
      try {
        if (!on()) return;
        chrome.runtime.sendMessage({ type: 'yic-markets' }, r => {
          if (chrome.runtime.lastError || !r || !r.ok) return;
          window.postMessage({ yic: 'markets', data: r.data, fetched: r.fetched }, location.origin);
        });
      } catch (e) { clearInterval(timer); }
    };
    get(); timer = setInterval(get, 300000);
    chrome.storage.onChanged.addListener((ch, area) => { if (area === 'sync' && (ch.mapMarkets || ch.planMarkets)) setTimeout(get, 50); });
  }

  function pinBridge() {
    // 🗒️ Sticky notes on lots (0.8.3): passes the notes to pins.js in the page, and keeps a note you write in the game
    // until your Command Deck tab puts it on Skippys Sticky Wall (site.js). One storage entry per waiting note ('pinq:…').
    const send = () => { try { chrome.storage.local.get(null, o => {
      if (chrome.runtime.lastError) return;
      const pins = [...(o.wallPins || [])], have = new Set(pins.map(p => p.id));
      Object.keys(o).filter(k => k.startsWith('pinq:')).forEach(k => { if (!have.has(o[k].id)) pins.push(o[k]); });
      window.postMessage({ yic: 'pins', pins }, location.origin);
    }); } catch (e) {} };
    chrome.storage.onChanged.addListener((ch, area) => { if (area === 'local' && Object.keys(ch).some(k => k === 'wallPins' || k.startsWith('pinq:'))) send(); });
    window.addEventListener('message', e => {
      if (e.source !== window || !e.data || !/^pins?-/.test(e.data.yic || '')) return;
      const d = e.data;
      try {
        if (!chrome.runtime || !chrome.runtime.id) throw new Error('gone');
        if (d.yic === 'pins-get') send();
        else if (d.yic === 'pin-open' && typeof d.id === 'string') chrome.runtime.sendMessage({ type: 'yic-note', id: d.id });
        else if (d.yic === 'pin-add' && /^\d{5,16}$/.test(d.lot) && typeof d.text === 'string' && d.text.trim()) {
          const id = 'g' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
          chrome.storage.local.set({ ['pinq:' + id]: { id, lot: d.lot, text: d.text.trim().slice(0, 200), rock: typeof d.rock === 'string' ? d.rock.slice(0, 60) : '', at: Date.now() } },
            () => window.postMessage({ yic: 'pin-saved', ok: !chrome.runtime.lastError }, location.origin));
        }
      } catch (err) { window.postMessage({ yic: 'pin-saved', ok: false }, location.origin); }
    });
    send();
  }

  function tagBridge() {
    const TAG = { friendly: 1, neutral: 1, hostile: 1 };
    // Friend / foe tags: kept in the extension's own storage (so the options page can list, share and
    // clear them). Passes them to maptags.js in the page, and saves the changes it sends back.
    const send = t => window.postMessage({ yic: 'tags', tags: t || {} }, location.origin);
    chrome.storage.local.get({ mapTags: {} }, o => send(o.mapTags));
    chrome.storage.onChanged.addListener((ch, area) => { if (area === 'local' && ch.mapTags) send(ch.mapTags.newValue); });
    window.addEventListener('message', e => {
      if (e.source !== window || !e.data || e.data.yic !== 'tags-save') return;
      // Same checks as site.js: wallet-address keys only, at most 2000 tags, known tag values, short names.
      const t = e.data.tags, clean = {};
      if (!t || typeof t !== 'object' || Array.isArray(t)) return;
      Object.keys(t).slice(0, 2000).forEach(a => {
        const x = t[a];
        if (!/^0x[0-9a-f]{1,64}$/i.test(a) || !x || typeof x !== 'object') return;
        clean[a] = { tag: TAG[x.tag] ? x.tag : '', name: typeof x.name === 'string' ? x.name.slice(0, 40) : '' };
      });
      chrome.storage.local.set({ mapTags: clean });
    });
  }

  function sideButton(on, strip) {
    const icon = chrome.runtime.getURL('icons/icon48.png');
    const go = e => { e.preventDefault(); e.stopPropagation(); chrome.runtime.sendMessage({ type: 'yic-deck' }); };
    const TIP = "Skippy's Command Deck";

    // Side bar button – borrows the game's own button look and tooltip.
    const s = document.createElement('div');
    s.id = 'yic-s';
    s.setAttribute('data-tooltip-id', 'hudMenuTooltip');
    s.setAttribute('data-tooltip-place', 'left');
    s.setAttribute('data-tooltip-content', TIP);
    s.setAttribute('role', 'button');
    s.innerHTML = `<img src="${icon}" alt="${TIP}" style="width:28px;height:28px;display:block;pointer-events:none">`;
    s.addEventListener('click', go);

    // SkippyChain button just under it (0.6.8): opens The SkippyChain on the Command Deck.
    const CT = 'The SkippyChain – full production chain';
    const c = document.createElement('div');
    c.id = 'yic-sc';
    c.setAttribute('data-tooltip-id', 'hudMenuTooltip');
    c.setAttribute('data-tooltip-place', 'left');
    c.setAttribute('data-tooltip-content', CT);
    c.setAttribute('role', 'button');
    c.innerHTML = '<svg viewBox="0 0 24 24" width="26" height="26" aria-label="' + CT + '" style="display:block;pointer-events:none" fill="none" stroke="#ffd24a" stroke-width="2.2" stroke-linecap="round">' +
      '<path d="M10 14a4 4 0 0 0 5.66 0l3-3a4 4 0 0 0-5.66-5.66l-1 1"/><path d="M14 10a4 4 0 0 0-5.66 0l-3 3a4 4 0 0 0 5.66 5.66l1-1"/></svg>';
    c.addEventListener('click', e => { e.preventDefault(); e.stopPropagation(); chrome.runtime.sendMessage({ type: 'yic-deck', id: 'chain' }); });

    // Floating fallback when there is no side bar.
    const host = document.createElement('div');
    host.style.cssText = 'position:fixed;right:15px;bottom:120px;z-index:2147483647;display:none';
    const root = host.attachShadow({ mode: 'closed' });
    root.innerHTML = `<style>
      button{width:40px;height:40px;padding:5px;border-radius:6px;border:1px solid rgba(79,179,255,.45);
        background:rgba(8,14,24,.85);cursor:pointer;box-shadow:0 0 6px rgba(79,179,255,.35)}
      button:hover{border-color:#4fb3ff;box-shadow:0 0 14px rgba(79,179,255,.9)}
      img{width:28px;height:28px;display:block;margin:auto}
    </style><button type="button" title="${TIP}"><img src="${icon}" alt=""></button>`;
    root.querySelector('button').addEventListener('click', go);

    function dock() {
      if (!on()) { if (s.isConnected) s.remove(); if (c.isConnected) c.remove(); host.style.display = 'none'; return; }
      if (!host.isConnected) (document.body || document.documentElement).appendChild(host);
      // Only the side bar column itself: panels like Ship Inventory reuse the same tooltip id
      // on their own items, so keep just the right-most column of visible buttons.
      const all = [...document.querySelectorAll('[data-tooltip-id="hudMenuTooltip"]')]
        .filter(b => b !== s && b !== c)
        .map(b => ({ b, r: b.getBoundingClientRect() }))
        .filter(o => o.r.width > 0 && o.r.height > 0);
      const edge = Math.max(...all.map(o => o.r.left));
      const btns = all.filter(o => Math.abs(o.r.left - edge) < 8)
        .sort((a, c) => a.r.top - c.r.top).map(o => o.b);
      if (!btns.length) { if (s.isConnected) s.remove(); if (c.isConnected) c.remove(); host.style.display = ''; return; }
      host.style.display = 'none';
      // Most common class = the game's normal (not selected) side bar button.
      const n = {}; btns.forEach(b => { n[b.className] = (n[b.className] || 0) + 1; });
      const cls = Object.keys(n).sort((a, b) => n[b] - n[a])[0];
      if (s.className !== cls) s.className = cls;
      const last = btns[btns.length - 1];
      if (c.className !== cls) c.className = cls;
      // With the deck strip at the bottom of the game, the S button isn't needed (Mark, 12 Nov):
      // only the SkippyChain button stays in the side bar.
      if (strip()) {
        if (s.isConnected) s.remove();
        if (c.previousElementSibling !== last) last.after(c);
      } else {
        if (s.previousElementSibling !== last) last.after(s);
        if (s.nextElementSibling !== c) s.after(c);
      }
    }
    dock();
    setInterval(() => { if (!document.hidden) dock(); }, 1000); // 0.7.7: skip while the game tab is hidden – lighter on the game
  }

  function onChange(fn) {
    // Runs fn only when the game's page actually changes, at most about 3 times a second –
    // instead of searching the whole page every 0.15 seconds all the time.
    let t = null;
    const run = () => { t = null; fn(); };
    const start = () => {
      new MutationObserver(() => { if (!t) t = setTimeout(run, 300); })
        .observe(document.body, { childList: true, subtree: true });
      fn();
    };
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
  }

  function hideUsed(on) {
    // The picker always opens with "Show Used Deposits" ticked. Each time a new picker
    // appears, click that tick box once – the same as you doing it. Never touches it again,
    // so you can tick it back on yourself.
    const seen = new WeakSet();
    const X = "//*[text()[normalize-space()='Show Used Deposits']]";
    function check() {
      if (!on()) return;
      const r = document.evaluate(X, document.body, null, XPathResult.ORDERED_NODE_SNAPSHOT_TYPE, null);
      for (let i = 0; i < r.snapshotLength; i++) {
        const el = r.snapshotItem(i);
        if (seen.has(el)) continue;
        seen.add(el);
        el.click();
      }
    }
    onChange(check);
  }
  function autoSample(on) {
    // When the game's Extract Resource window opens and its Deposit box still says "Select",
    // open the sample list, click the top sample and press Done – the same clicks you'd make.
    // Once per window, so you can still change it. It never presses Extract.
    const done = new WeakSet();
    const leaf = (root, re) => [...root.querySelectorAll('*')].find(e => !e.children.length && re.test(e.textContent.trim()));
    const wait = ms => new Promise(r => setTimeout(r, ms));
    let busy = false;
    async function pick(slot) {
      busy = true;
      try {
        slot.click();
        let table = null;
        for (let i = 0; i < 40 && !table; i++) {
          await wait(50);
          table = [...document.querySelectorAll('table')].find(t => /Used Status/i.test(t.innerText));
        }
        if (!table) return;
        await wait(300); // let "Hide used deposits" untick first
        table = [...document.querySelectorAll('table')].find(t => /Used Status/i.test(t.innerText));
        if (!table) return;
        let box = table; while (box.parentElement && !leaf(box, /^(done|cancel)$/i)) box = box.parentElement;
        const row = table.querySelector('tbody tr');
        const btn = re => { const e = leaf(box, re); return e && (e.closest('button') || e); };
        if (!row) { const c = btn(/^cancel$/i); if (c) c.click(); return; }
        row.click();
        await wait(80);
        const d = btn(/^done$/i); if (d) d.click();
      } finally { busy = false; }
    }
    function check() {
      if (busy || !on()) return;
      const h = [...document.querySelectorAll('h1')].find(e => /^extract resource$/i.test(e.textContent.trim()));
      if (!h) return;
      let panel = h; while (panel.parentElement && !leaf(panel, /^deposit$/i)) panel = panel.parentElement;
      const label = leaf(panel, /^deposit$/i), slot = label && label.nextElementSibling;
      if (!slot || done.has(slot)) return;
      done.add(slot);
      if (/^select\b/i.test(slot.innerText.trim())) pick(slot);
    }
    onChange(check);
  }
})();
