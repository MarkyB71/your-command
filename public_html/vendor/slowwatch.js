/* ⏱ SLOWWATCH (Mark 21 Dec 2026 – ?beta=1 only, TEMPORARY): finds what freezes the page for a few seconds
   after opening Production ("when I click or scroll the page is not responsive then jumps into life").
   Chrome's Long Animation Frame API names the script and function behind any frame that blocks the page.
   Anything over 300 ms goes in a small grey box at the bottom left (and the console). Remove once found. */
(function () {
  'use strict';
  if (!/[?&]beta=1\b/.test(location.search)) return;
  const LOAF = !!(window.PerformanceObserver && (PerformanceObserver.supportedEntryTypes || []).includes('long-animation-frame'));
  const MIN = 300, LK = 'sk_slowwatch';
  let list = []; try { list = JSON.parse(localStorage.getItem(LK) || '[]') || []; } catch (e) {}
  const keep = () => { try { localStorage.setItem(LK, JSON.stringify(list.slice(0, 30))); } catch (e) {} };
  let box = null, hid = false;
  const short = (u) => String(u || '').replace(/^.*\//, '').replace(/\?.*$/, '') || 'page';
  function show() {
    if (!box || !box.isConnected) {
      box = document.createElement('div');
      box.style.cssText = 'user-select:text;position:fixed;left:8px;bottom:8px;z-index:2147483647;max-width:560px;max-height:40vh;overflow:auto;background:rgba(10,14,20,.92);color:#cfd8e3;border:1px solid #4a5868;border-radius:8px;padding:6px 10px;font:12px/1.4 system-ui,sans-serif';
      box.addEventListener('click', (e) => {
        if (e.target && e.target.dataset && e.target.dataset.swc) { const t = list.map((x) => x.replace(/&lt;/g, '<')).join('\n') || 'Nothing caught yet.';
          const done = () => { e.target.textContent = '✓ Copied'; setTimeout(() => { if (e.target) e.target.textContent = '📋 Copy'; }, 1500); };
          try { navigator.clipboard.writeText(t).then(done, () => { prompt('Copy this:', t); }); } catch (x) { prompt('Copy this:', t); } return; }
        if (e.target && e.target.dataset && e.target.dataset.swx) { box.remove(); box = null; hid = true; } });
      document.body.appendChild(box);
    }
    box.innerHTML = '<b>⏱ test only – watching for freezes' + (LOAF ? '' : ' (simple check – this browser can’t name the script)') + '.</b> <span data-swc="1" title="Copy the list" style="cursor:pointer;margin-left:10px;color:#57d5ff">📋 Copy</span><span data-swx="1" title="Hide" style="cursor:pointer;float:right;margin-left:10px">✕</span><br>' + (list.length ? list.slice(0, 12).join('<br>') : 'Nothing caught yet.');
  }
  // window.YICTIME(name, fn) – named timers put round suspect parts (Hub draw etc.); any over 200 ms goes in the list
  window.YICTIME = (name, fn) => { const t = performance.now(); try { return fn(); } finally { const ms = performance.now() - t;
    if (ms >= 200) { list.unshift(new Date().toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' – part: ' + name + ' ' + Math.round(ms) + ' ms'); keep(); if (document.body) show(); } } };
  // heartbeat (any browser): a 100 ms tick that arrives late means the page was busy running code
  // 26 Dec 2026: a tab in the background is slowed down by the browser itself (ticks up to a minute apart), and that wait was
  // listed as a freeze on coming back to it. A gap with the tab hidden for any part of it isn't counted.
  let last = performance.now(), away = document.hidden;
  document.addEventListener('visibilitychange', () => { away = true; });
  setInterval(() => { const n = performance.now(), gap = n - last - 100; last = n; const skip = away; away = document.hidden;
    if (gap >= MIN && !skip) { hid = false; list.unshift(new Date().toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit' }) + ' – heartbeat: page busy ~' + Math.round(gap) + ' ms'); try { console.log('[slowwatch] heartbeat gap', Math.round(gap)); } catch (x) {} keep(); show(); } }, 100);
  const start = () => { if (document.body) show(); else setTimeout(start, 200); }; start();
  setInterval(() => { if (!hid && (!box || !box.isConnected)) show(); }, 3000); // the page rebuilds itself after loading
  if (LOAF) try {
    new PerformanceObserver((l) => {
      l.getEntries().forEach((e) => {
        if (e.duration < MIN) return;
        const s = (e.scripts || []).slice().sort((a, b) => b.duration - a.duration).slice(0, 3)
          .map((x) => short(x.sourceURL) + (x.sourceFunctionName ? ' › ' + x.sourceFunctionName : '') + ' ' + Math.round(x.duration) + ' ms' + (x.invoker ? ' [' + String(x.invoker).slice(0, 40) + ']' : ''));
        const when = new Date().toLocaleString('en-GB', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit', second: '2-digit' });
        const line = when + ' – frozen ' + Math.round(e.duration) + ' ms' + (s.length ? ': ' + s.join(' · ') : ' (no script named – style/layout work)') + (e.styleAndLayoutStart ? ' · layout ' + Math.round(e.startTime + e.duration - e.styleAndLayoutStart) + ' ms' : '');
        list.unshift(line.replace(/</g, '&lt;'));
        try { console.log('[slowwatch]', line, e); } catch (x) {}
        keep(); show();
      });
    }).observe({ type: 'long-animation-frame', buffered: true });
  } catch (e) {}
})();
