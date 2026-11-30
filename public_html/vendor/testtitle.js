// Tab title "Test Site" when the page is opened with ?beta=1, so the test tab is easy to spot.
(function(){
  if(!/[?&]beta=1/.test(location.search)) return;
  window.__YICBETA=1; // remembered: the address can lose ?beta=1 later (e.g. picking a wallet), the page is still the test one
  var T='Test Site';
  function set(){ if(document.title!==T) document.title=T; }
  set();
  setInterval(set,500); // the site rebuilds <head> while loading
})();
