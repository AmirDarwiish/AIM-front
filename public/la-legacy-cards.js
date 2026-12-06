/* Small, framework-independent enhancement for iOS <=15. Modern browsers do not load it. */
(function () {
 'use strict';
 if (!window.__laLegacyCards) return;
 var mode, queued = false, bound = [];
 function rtlMode() {
  if (mode) return mode;
  var p = document.createElement('div'), c = document.createElement('div');
  p.dir = 'rtl'; p.style.cssText = 'position:absolute;top:-9999px;width:4px;height:1px;overflow:scroll;visibility:hidden'; c.style.width = '8px'; p.appendChild(c); document.body.appendChild(p);
  if (p.scrollLeft > 0) mode = 'descending'; else { p.scrollLeft = 1; mode = p.scrollLeft === 0 ? 'negative' : 'ascending'; }
  p.parentNode.removeChild(p); return mode;
 }
 function bind(root) {
  if (root._laCardsBound) return;
  var project = root.classList.contains('la-work-carousel');
  var track = project ? root.querySelector('.la-work-viewport') : root.querySelector('.la-mobile-card-content > div');
  var cards = project ? root.querySelector('.la-featured-grid') : track;
  var dots = root.querySelectorAll(project ? '.la-work-progress button' : '.la-mobile-card-dots button');
  if (!track || !cards || !dots.length) return;
  root._laCardsBound = true; bound.push(root);
  var en = root.getAttribute('dir') !== 'rtl', selected = -1, snaps = null, frame = 0, timer = 0, resume = 0, held = false;
  function max() { return Math.max(0, track.scrollWidth - track.clientWidth); }
  function logical() { var raw = track.scrollLeft, m = max(); return Math.max(0, Math.min(m, en ? raw : rtlMode() === 'negative' ? -raw : rtlMode() === 'descending' ? m - raw : raw)); }
  function target(i) { var a = track.getBoundingClientRect(), b = cards.children[i].getBoundingClientRect(); return Math.max(0, Math.min(max(), logical() + (en ? b.left - a.left : a.right - b.right))); }
  function paint() {
   frame = 0;
   if (!window.matchMedia('(max-width:760px)').matches) return;
   if (!snaps) { snaps = []; for (var n = 0; n < dots.length; n++) snaps.push(target(n)); }
   var at = logical(), distance = Infinity, next = 0, i;
   for (i = 0; i < dots.length; i++) { var d = Math.abs(snaps[i] - at); if (d < distance) { next = i; distance = d; } }
   if (next === selected) return; selected = next;
   for (i = 0; i < dots.length; i++) { if (i === selected) dots[i].setAttribute('aria-current', 'true'); else dots[i].removeAttribute('aria-current'); if (project) cards.children[i].setAttribute('data-active', String(i === selected)); }
  }
  function requestPaint() { if (!frame) frame = window.requestAnimationFrame(paint); }
  function move(i) {
   if (!window.matchMedia('(max-width:760px)').matches) return;
   var value = target(i), m = max();
   track.scrollLeft = en ? value : rtlMode() === 'negative' ? -value : rtlMode() === 'descending' ? m - value : value;
   requestPaint();
  }
  for (var i = 0; i < dots.length; i++) (function (index) {
   dots[index].addEventListener('click', function (event) { event.preventDefault(); event.stopImmediatePropagation(); resume = Date.now() + 10000; move(index); }, true);
  })(i);
  track.addEventListener('scroll', requestPaint, {passive:true});
  track.addEventListener('touchend', requestPaint, {passive:true});
  root.addEventListener('touchstart', function () { held = true; resume = Date.now() + 10000; }, {passive:true});
  function release() { held = false; resume = Date.now() + 10000; requestPaint(); }
  root.addEventListener('touchend', release, {passive:true}); root.addEventListener('touchcancel', release, {passive:true});
  function schedule() {
   window.clearTimeout(timer);
   if (!document.documentElement.contains(root) || document.hidden || held || !window.matchMedia('(max-width:760px)').matches || window.matchMedia('(prefers-reduced-motion:reduce)').matches) return;
   var b = root.getBoundingClientRect(); if (b.bottom <= 0 || b.top >= window.innerHeight) return;
   timer = window.setTimeout(function () { if (Date.now() >= resume && !held && !root.contains(document.activeElement)) move((selected + 1) % dots.length); schedule(); }, 6000);
  }
  var observer; if (window.IntersectionObserver) { observer = new IntersectionObserver(function () { schedule(); }); observer.observe(root); }
  document.addEventListener('visibilitychange', schedule);
  function resize() { snaps = null; requestPaint(); schedule(); }
  window.addEventListener('resize', resize, {passive:true});
  root._laCardsDispose = function () { window.clearTimeout(timer); window.cancelAnimationFrame(frame); if (observer) observer.disconnect(); document.removeEventListener('visibilitychange', schedule); window.removeEventListener('resize', resize); }; 
  root.addEventListener('touchend', schedule, {passive:true}); root.addEventListener('touchcancel', schedule, {passive:true});
  paint(); schedule();
 }
 function bindDocument(sheet) {
  if (sheet._laDocumentBound) return;
  var image = sheet.querySelector('img'), retry = sheet.querySelector('.la-document-retry');
  if (!image) return;
  sheet._laDocumentBound = true;
  var original = sheet.getAttribute('data-document-source'), attemptedOriginal = false;
  function state(value) { sheet.setAttribute('data-document-state', value); }
  function loadOriginal(force) {
   attemptedOriginal = true; state('loading'); image.removeAttribute('srcset');
   image.src = original + (force ? (original.indexOf('?') < 0 ? '?' : '&') + 'la_retry=' + Date.now() : '');
  }
  image.addEventListener('load', function () { state('ready'); });
  function failed() { if (!attemptedOriginal && original) loadOriginal(false); else state('error'); }
  image.addEventListener('error', failed);
  if (retry) retry.addEventListener('click', function (event) { event.preventDefault(); event.stopImmediatePropagation(); loadOriginal(true); }, true);
  if (image.complete) { if (image.naturalWidth > 0) state('ready'); else failed(); }
 }
 function scan() { queued = false; for (var n = bound.length - 1; n >= 0; n--) if (!document.documentElement.contains(bound[n])) { bound[n]._laCardsDispose(); bound.splice(n, 1); } var roots = document.querySelectorAll('.la-mobile-cards,.la-work-carousel'); for (var i = 0; i < roots.length; i++) bind(roots[i]); var sheets = document.querySelectorAll('[data-document-source]'); for (var j = 0; j < sheets.length; j++) bindDocument(sheets[j]); }
 function init() { scan(); if (window.MutationObserver) new MutationObserver(function () { if (!queued) { queued = true; window.requestAnimationFrame(scan); } }).observe(document.body, {childList:true,subtree:true}); }
 if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
