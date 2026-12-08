/* Number format (community idea, Mark 21 Nov 2026 – LIVE): a player asked for European numbers –
   "2,000 t" reads as 2 tonnes where a comma is the decimal point. Choice in Deck controls, saved in this browser
   ('yic-numfmt'): uk = 1,234.5 (as now) · eu = 1.234,5 · sp = 1 234,5. Works by giving every number's toLocaleString
   the chosen style, so the whole site follows (dates are not touched). Loaded before app.js. */
(function () {
  const K = 'yic-numfmt', LOC = { eu: 'de-DE', sp: 'fr-FR' };
  const get = () => { try { return localStorage.getItem(K) || 'uk'; } catch (e) { return 'uk'; } };
  const orig = Number.prototype.toLocaleString;
  Number.prototype.toLocaleString = function (loc, opt) {
    const f = get();
    return LOC[f] ? orig.call(this, LOC[f], opt) : orig.call(this, loc, opt);
  };
  window.YICnumfmt = { on: true, get, set: (v) => { try { localStorage.setItem(K, v); } catch (e) {} } };
  // ⚖ ONE WEIGHT RULE (Mark, 8 Dec 2026 – TEST on ?beta=1): "kt, t and kg … easier if it's all uniform". Every page's weights go
  // through YICwt(kg): under 1 t → kg, under 1,000 t → t, else kt (2 decimals under 10 / 1 under 100 / none above; the main site's
  // own rule). Until it goes live, a page passes its old formatter as `old` and keeps it off ?beta=1.
  const BETA = !!window.__YICBETA || /[?&]beta=1\b/.test(location.search);
  window.YICwt = function (kg, old) {
    if (old && !BETA) return old(kg);
    kg = +kg || 0; const a = Math.abs(kg), d = (x) => (x < 10 ? 2 : x < 100 ? 1 : 0);
    if (a < 1000) return (a > 0 && a < 1 ? +kg.toPrecision(2) : +kg.toFixed(a < 10 ? 1 : 0)).toLocaleString() + ' kg';
    if (a < 1e6) return (+(kg / 1000).toFixed(d(a / 1000))).toLocaleString() + ' t';
    return (+(kg / 1e6).toFixed(a < 1e10 ? 2 : 1)).toLocaleString() + ' kt';
  };
})();
