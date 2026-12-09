// The "Privacy and cookie settings" link on the text pages.
// Same job as src/ui/consent.ts in the calculator: reopens Google's consent
// banner so a visitor can change their answer. Hidden until the AdSense code
// is in the page, because before that there is no banner to reopen.
(function () {
  var adsCodePresent = document.querySelector('script[src*="adsbygoogle.js"]') !== null;
  if (!adsCodePresent) return;          // leave the links hidden
  var links = document.querySelectorAll(".consent-link");
  for (var i = 0; i < links.length; i++) { links[i].hidden = false; links[i].addEventListener("click", reopenBanner); }

  function reopenBanner(e) {
    e.preventDefault();
    // Google's script loads in the background, so queue the request;
    // Google runs it as soon as it is ready.
    window.googlefc = window.googlefc || {};
    window.googlefc.callbackQueue = window.googlefc.callbackQueue || [];
    window.googlefc.callbackQueue.push(function () { window.googlefc.showRevocationMessage(); });
  }
})();
