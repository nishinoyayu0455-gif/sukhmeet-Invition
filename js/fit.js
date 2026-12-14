/* ─────────────────────────────────────────────────────────────────────────
   Fit — an invitation drawn for a phone, shown at the right size on a tablet,
   a laptop and a large monitor.

     <script src="/_fit/v1/fit.js"            first script in <head>, NOT deferred
             data-height="520"                 the screen height the design is drawn for (CSS px)
             data-width="600"                  the narrowest screen the design may be given (its own wide layout starts here)
             data-max="2.4"                    the largest magnification
             data-bg="#3a0d14"></script>       colour shown while the invitation loads

   On a phone it does nothing. On a larger screen the invitation is opened inside
   /_fit/v1/frame.html, which shows the same address in a frame magnified as one
   piece (lettering, art, spacing, buttons: everything by the same factor), so the
   page itself always sees a phone-sized screen and nothing in it has to change.
   One file for every invitation, so a change here reaches all of them.
   ───────────────────────────────────────────────────────────────────────── */
(function () {
  var w = window, d = document, me = d.currentScript;
  if (!me) return;

  /* Inside the frame: the page is already being shown magnified. */
  var framed = false;
  try { framed = w.top !== w && !!w.top.__invFit; } catch (e) { framed = false; }
  if (framed) {
    d.documentElement.classList.add('inv-fit');
    /* Links that leave the invitation (maps, calendar, WhatsApp, phone, other pages) open in the whole window. */
    d.addEventListener('click', function (e) {
      var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
      if (!a || (a.target && a.target !== '_self')) return;
      var same = a.origin === location.origin && a.pathname === location.pathname && a.search === location.search;
      if (!same) a.target = '_top';
    }, true);
    var title = function () { try { if (d.title) w.top.document.title = d.title; } catch (e) {} };
    d.addEventListener('DOMContentLoaded', title);
    w.addEventListener('load', title);
    return;
  }
  if (w.top !== w) return;                         /* embedded by someone else (catalogue previews): leave as is */
  if (/[?&]nofit\b/.test(location.search)) return;

  var ds = me.dataset;
  var base = +ds.height || 520, min = +ds.width || 600, max = +ds.max || 2.4;
  var W = w.innerWidth, H = w.innerHeight;
  if (!W || !H || Math.min(W, H) < 600) return;    /* phones, upright or turned */
  var k = Math.min(H / base, W / min, max);
  if (k < 1.08) return;

  var cfg = { u: location.pathname + location.search + location.hash, h: base, w: min, m: max, bg: ds.bg || '' };
  try { w.stop(); } catch (e) {}
  location.replace('/_fit/v1/frame.html#' + encodeURIComponent(JSON.stringify(cfg)));
})();
