/* drfionatassoni.store — fbclid pass-through for Typeform CTA links */
(function() {
  if (!window.location.pathname.includes("find-your-fertility-protocol")) return;
  var sp = new URLSearchParams(window.location.search);
  var fbclid = sp.get("fbclid");
  var gclid  = sp.get("gclid");
  if (!fbclid && !gclid) return;
  function patchLinks() {
    document.querySelectorAll("a[href*=\"typeform.com\"]").forEach(function(a) {
      try {
        var url = new URL(a.href.split("#")[0]);
        if (fbclid) url.searchParams.set("fbclid", fbclid);
        if (gclid)  url.searchParams.set("gclid",  gclid);
        a.href = url.toString();
      } catch(e) {}
    });
  }
  patchLinks();
  document.addEventListener("DOMContentLoaded", patchLinks);
  setTimeout(patchLinks, 800);
  setTimeout(patchLinks, 2500);
})();
