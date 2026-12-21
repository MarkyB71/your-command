/* ⏱ SLOWWATCH (Mark 21 Dec 2026 – ?beta=1 only, TEMPORARY): finds what freezes the page for a few seconds
   after opening Production ("when I click or scroll the page is not responsive then jumps into life").
   Chrome's Long Animation Frame API names the script and function behind any frame that blocks the page.
   Anything over 300 ms goes in a small grey box at the bottom left (and the console). Remove once found. */
(function () {
  'use strict';
  if (!/[?&]beta=1\b/.test(location.search)) return;
  if (!window.PerformanceObserver || !(PerformanceObserver.supportedEntryTypes || []).includes('long-animation-frame')) return;
  const MIN = 300, list = [];
  let box = null;
  const short = (u) => String(u || '').replace(/^.*\//, '').replace(/\?.*$/, '') || 'page';
  function show() {
    if (!box) {
      box = document.createElement('div');
      box.style.cssText = 'position:fixed;left:8px;bottom:8px;z-index:2147483647;max-width:560px;max-height:40vh;overflow:auto;background:rgba(10,14,20,.92);color:#cfd8e3;border:1px solid #4a5868;border-radius:8px;padding:6px 10px;font:12px/1.4 system-ui,sans-serif';
      box.title = 'Test only – click to hide';
      box.addEventListener('click', () => { box.remove(); box = null; });
      document.body.appendChild(box);
    }
    box.innerHTML = '<b>⏱ test only – page frozen (newest first, click to hide)</b><br>' + list.slice(0, 12).join('<br>');
  }
  try {
    new PerformanceObserver((l) => {
      l.getEntries().forEach((e) => {
        if (e.duration < MIN) return;
        const s = (e.scripts || []).slice().sort((a, b) => b.duration - a.duration).slice(0, 3)
          .map((x) => short(x.sourceURL) + (x.sourceFunctionName ? ' › ' + x.sourceFunctionName : '') + ' ' + Math.round(x.duration) + ' ms' + (x.invoker ? ' [' + String(x.invoker).slice(0, 40) + ']' : ''));
        const when = new Date().toLocaleTimeString('en-GB');
        const line = when + ' – frozen ' + Math.round(e.duration) + ' ms' + (s.length ? ': ' + s.join(' · ') : ' (no script named – style/layout work)') + (e.styleAndLayoutStart ? ' · layout ' + Math.round(e.startTime + e.duration - e.styleAndLayoutStart) + ' ms' : '');
        list.unshift(line.replace(/</g, '&lt;'));
        try { console.log('[slowwatch]', line, e); } catch (x) {}
        show();
      });
    }).observe({ type: 'long-animation-frame', buffered: true });
  } catch (e) {}
})();
