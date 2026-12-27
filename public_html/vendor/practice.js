/* 🧪 Practice mode – Logistics Hub – ?beta=1 only (Mark, 25 Dec 2026: "maybe it's time to look at another way of testing")
   Everything works from the real game data, but Approve never reaches a wallet: the page's wallet list (dock.js, tidy.js,
   crewfeed.js, describe.js) hands out the stand-in below instead. It lists in plain words what would have been sent, then
   stops the page the same way as saying no in the wallet – so nothing is saved, marked as sent or watched for.
   - turned on with the 🧪 Practice button at the top of the Hub (only there on ?beta=1); remembered for this browser tab only
   - stays ON if the address loses ?beta=1, so it can never switch off by itself; the page reloads when it's switched
   A new tool that sends game actions must take its wallet from YICDOCK.wallets() – tools/check-site.mjs checks this. */
(function () {
  'use strict';
  const KEY = 'sk_practice';
  let on = false; try { on = sessionStorage.getItem(KEY) === '1'; } catch (e) {}
  const beta = () => !!window.__YICBETA || /[?&]beta=1\b/.test(location.search);
  const hub = /[?&]dock=1\b/.test(location.search);
  const K = () => window.YICDOCK, D = () => (window.YIC && window.YIC.D) || (K() && K().D()) || {};
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const text = (h) => { let s = ''; const x = BigInt(h).toString(16), y = x.length % 2 ? '0' + x : x; for (let i = 0; i < y.length; i += 2) s += String.fromCharCode(parseInt(y.slice(i, i + 2), 16)); return s; };

  // ---- one game action in plain words ----
  const bld = (id) => { const b = K().allB().find((x) => x.id === id) || (D().allB || []).find((x) => x.id === id); return b ? K().nm(b) : 'Building #' + id; };
  const shp = (id) => { const s = (D().ships || []).find((x) => x.id === id); return s ? s.name : 'Ship #' + id; };
  const crw = (id) => (D().crewN || {})[id] || 'Crew #' + id;
  const ast = (id) => { if (id === 1) return 'Adalia Prime'; const a = (D().owned || []).find((x) => x.id === id); return (a && a.Name && a.Name.name) || 'Asteroid #' + id; };
  const at = (l, id, slot) => (l === 6 ? shp(id) + (slot === 1 ? ' (propellant tank)' : slot === 2 ? ' (cargo hold)' : '') : bld(id));
  function words(c) {
    const cd = c.calldata || [], sys = text(cd[0]), raw = cd.slice(2), a = raw.map((x) => Number(BigInt(x))), k = K(), by = (id) => ' – ' + crw(id);
    const amt = (p, n) => k.pname(p) + ' ' + k.amt(p, n);
    switch (sys) {
      case 'SendDelivery': { const n = a[3], it = []; for (let i = 0; i < n; i++) it.push(amt(a[4 + i * 2], a[5 + i * 2])); const j = 4 + n * 2; return '🚚 Move ' + it.join(', ') + ' from ' + at(a[0], a[1], a[2]) + ' to ' + at(a[j], a[j + 1], a[j + 2]) + by(a[j + 4]); }
      case 'ProcessProductsStart': { const name = Object.keys(k.PID).find((x) => k.PID[x] === a[3]) || 'Process ' + a[3]; return '▶ Start ' + name + ' in ' + bld(a[1]) + ': ' + Math.round(Number(BigInt(raw[5])) / 4294967296).toLocaleString('en-GB') + ' runs, inputs from ' + at(a[7], a[8], a[9]) + ', ' + k.pname(a[4]) + ' goes to ' + at(a[10], a[11], a[12]) + by(a[14]); }
      case 'ProcessProductsFinish': return '✓ Collect from ' + bld(a[1]) + by(a[4]);
      case 'ReceiveDelivery': return '📬 Accept delivery #' + a[1] + by(a[3]);
      case 'ResupplyFood': return '🍽 Feed ' + crw(a[5]) + ' ' + amt(129, a[3]) + ' from ' + bld(a[1]);
      case 'ExtractResourceFinish': return '✓ Collect from ' + bld(a[1]) + by(a[4]);
      case 'ConstructionFinish': return '🏗 Finish building ' + bld(a[1]) + by(a[3]);
      case 'AssembleShipFinish': return '🚢 Collect the new ship from ' + bld(a[1]) + ' into ' + bld(a[4]) + by(a[6]);
      case 'ScanSurfaceFinish': case 'ScanResourcesFinish': return '🔭 Finish the ' + (sys === 'ScanSurfaceFinish' ? 'surface' : 'resource') + ' scan of ' + ast(a[1]) + by(a[3]);
      case 'SampleDepositStart': return '🧪 Core sample for ' + k.pname(a[2]) + ' on lot ' + Math.floor(a[1] / 4294967296) + ', drill from ' + at(a[3], a[4], a[5]) + by(a[7]);
      case 'SampleDepositFinish': return '🧪 Finish core sample #' + a[1] + by(a[3]);
      case 'TransitBetweenFinish': return '🚀 Arrive' + by(a[1]);
      case 'UndockShip': return '🚀 Launch ' + shp(a[1]) + (a[2] ? ' (powered)' : ' (spaceport)') + by(a[4]);
      case 'TransitBetweenStart': { const w = (o) => new Date((1609459200 + o / 24) * 1000).toLocaleString('en-GB', { weekday: 'short', day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' }); return '🛰 Fly from ' + ast(a[1]) + ' to ' + ast(a[3]) + ', leaving ' + w(a[4]) + ', arriving ' + w(a[5]) + by(a[a.length - 1]); }
      case 'ExtractResourceStart': return '⛏ ' + mine(a);
      case 'ChangeName': return '✏ Rename ' + bld(a[1]) + ' to “' + text(raw[2]) + '”' + by(a[4]);
      default: return sys;
    }
  }
  // [7, deposit, amount, 5, extractor, slot, 5, store, slot, 1, crew] – see vendor/mining.js
  const mine = (a) => 'Mine with ' + bld(a[4]) + ' from core sample #' + a[1] + ', into ' + at(a[6], a[7], a[8]) + ' – ' + crw(a[10]);
  const line = (c) => { try { return words(c); } catch (e) { try { return text(c.calldata[0]); } catch (x) { return 'A game action'; } } };

  function show(calls) {
    const old = document.getElementById('yic-prac-box'); if (old) old.remove();
    const el = document.createElement('div'); el.id = 'yic-prac-box';
    el.style.cssText = 'position:fixed;inset:0;z-index:2147483000;background:#000b;display:flex;align-items:center;justify-content:center;padding:20px';
    el.innerHTML = '<div role="dialog" aria-modal="true" style="background:#0b1512;color:#dfe7f2;border:2px solid #3fd68a;border-radius:12px;max-width:760px;width:100%;max-height:80vh;display:flex;flex-direction:column;font:16px/1.5 system-ui,sans-serif">' +
      '<div style="padding:16px 20px 8px"><b style="font-size:1.2em;color:#3fd68a">🧪 Practice – nothing was sent</b><div>For real, this approval would send ' + calls.length + ' action' + (calls.length === 1 ? '' : 's') + ':</div></div>' +
      '<ol style="margin:0;padding:4px 20px 8px 48px;overflow:auto">' + calls.map((c) => '<li style="margin:6px 0">' + esc(line(c)) + '</li>').join('') + '</ol>' +
      '<div style="padding:10px 20px 16px"><button type="button" style="cursor:pointer;font:inherit;font-weight:700;background:#3fd68a;color:#06130d;border:0;border-radius:8px;padding:8px 22px">Close</button></div></div>';
    const close = () => el.remove();
    el.addEventListener('click', (e) => { if (e.target === el || e.target.tagName === 'BUTTON') close(); });
    document.body.appendChild(el); el.querySelector('button').focus();
  }

  const STOP = '🧪 Practice mode – nothing went to the game or your wallet.';
  const wallet = Object.freeze({
    id: 'yic-practice', name: 'Practice (nothing is sent)',
    request: async (q) => {
      if (q && q.type === 'wallet_requestAccounts') return [D().wallet];
      if (q && q.type === 'wallet_addInvokeTransaction') show((q.params && q.params.calls) || []);
      throw new Error(STOP);
    }
  });
  window.YICPRACTICE = { on, wallet, line };

  function flip() { try { if (on) sessionStorage.removeItem(KEY); else sessionStorage.setItem(KEY, '1'); } catch (e) { return; } location.reload(); }
  if (!hub) return;
  function tick() {
    const rc = document.getElementById('dk-hrc'); if (!rc) return;
    if ((on || beta()) && !document.getElementById('yic-prac-btn')) {
      const b = document.createElement('button'); b.id = 'yic-prac-btn'; b.type = 'button'; b.className = rc.className;
      b.textContent = on ? '🧪 Practice is ON – turn off' : '🧪 Practice'; b.title = on ? 'Go back to the real thing – Approve will send game actions again' : 'Try things out with your real data – Approve only lists what it would send';
      if (on) b.style.cssText = 'background:#3fd68a;color:#06130d;border-color:#3fd68a';
      b.style.marginLeft = '6px'; b.addEventListener('click', flip); rc.parentNode.appendChild(b);
    }
    if (on) {
      const l = document.querySelector('#dk-ov .dkt-tools .live');
      if (l && !l.dataset.prac) { l.dataset.prac = '1'; l.textContent = '🧪 PRACTICE – NOTHING IS SENT TO THE GAME'; l.style.cssText = 'background:#3fd68a;color:#06130d;border-color:#3fd68a;font-weight:700'; }
    }
  }
  setInterval(tick, 400);
})();
