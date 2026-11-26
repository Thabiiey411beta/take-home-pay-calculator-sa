/**
 * AdSense loader — renders NOTHING unless a client ID is configured.
 *
 * Same pattern as the Upskill Mzansi AdSlot: no AdSense script is loaded,
 * no ad request is made, and the slot containers stay hidden until
 * window.SITE_CONFIG.ADSENSE_CLIENT_ID is a non-empty string.
 *
 * To enable ads after the site is approved:
 *   1. Set ADSENSE_CLIENT_ID in config.js (e.g. "ca-pub-XXXXXXXXXXXXXXXX").
 *   2. Optionally set ADSENSE_SLOT_ID for a specific ad unit.
 *   3. Add public/ads.txt with the google.com publisher line.
 *   4. Redeploy. Slots marked data-ad-slot will then fill.
 */
(function () {
  "use strict";

  var cfg = (window.SITE_CONFIG || {});
  var clientId = (cfg.ADSENSE_CLIENT_ID || "").trim();
  if (!clientId) return; // Ads not configured: render nothing.

  var slots = document.querySelectorAll("[data-ad-slot]");
  if (!slots.length) return;

  var s = document.createElement("script");
  s.async = true;
  s.src = "https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=" + encodeURIComponent(clientId);
  s.crossOrigin = "anonymous";
  s.onload = function () {
    slots.forEach(function (slot) {
      var ins = document.createElement("ins");
      ins.className = "adsbygoogle";
      ins.style.display = "block";
      ins.setAttribute("data-ad-client", clientId);
      if (cfg.ADSENSE_SLOT_ID) ins.setAttribute("data-ad-slot", cfg.ADSENSE_SLOT_ID);
      ins.setAttribute("data-ad-format", "auto");
      ins.setAttribute("data-full-width-responsive", "true");
      slot.appendChild(ins);
      slot.classList.add("ad-slot--loaded");
      try {
        (window.adsbygoogle = window.adsbygoogle || []).push({});
      } catch (e) {
        /* AdSense push failed; leave the slot empty. */
      }
    });
  };
  document.head.appendChild(s);
})();
