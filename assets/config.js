/**
 * ThinkFast Lab — Central Monetization & Payment Configuration
 * Edit ONLY this file to activate A-ADS, Google AdSense, or PayPal checkout.
 * Leave values empty ("") to keep those slots hidden automatically.
 */
window.THINKFAST_CONFIG = {
  // 1) A-ADS (crypto ad network, no KYC): paste your numeric Ad Unit ID from a-ads.com (e.g. "2448856")
  aadsUnitId: "2467804",

  // 2) Google AdSense (optional alternative to A-ADS): paste ca-pub-XXXX and data-ad-slot
  adsenseClient: "",
  adsenseSlot: "",

  // 3) PayPal checkout for DP-014 (101 Brain Teasers Ebook):
  // Paste a real PayPal.me link (e.g. "https://www.paypal.me/YourHandle/4.90USD")
  // or a PayPal Hosted Buy Now URL. Keep empty ("") to hide the PayPal option.
  paypalUrl: "https://www.paypal.me/luciansava26/4.90USD",
  paypalLabel: "Pay $4.90 with PayPal",

  // 4) Verified USDC wallets (public receive addresses only)
  usdcEvm: "0xd503F3057419eF3117bfE0C1C1c4182d04484857",
  usdcSol: "3gpNRr4pZqwpsXW6Ta1sFhJxSfdC824foT99fKM6ZEGp",
  orderEmail: "savaeyon@gmail.com",
  youtubeUrl: "https://www.youtube.com/@thinkfastlabshorts",
  productCode: "DP-014",
  priceUsdc: "4.90"
};

/**
 * Hydrates ad slots safely only when an A-ADS ID or AdSense ID is configured.
 * Slots remain hidden (display:none) while unconfigured so visitors never see broken placeholders.
 */
window.initThinkFastAds = function () {
  const cfg = window.THINKFAST_CONFIG || {};
  document.querySelectorAll("[data-ad-slot]").forEach((el) => {
    if (cfg.aadsUnitId && /^\d+$/.test(cfg.aadsUnitId.trim())) {
      const id = cfg.aadsUnitId.trim();
      el.hidden = false;
      el.innerHTML =
        '<div class="ad-label">Sponsored</div>' +
        '<iframe data-aa="' + id + '" src="https://acceptable.a-ads.com/' + id + '/?size=Adaptive" ' +
        'style="border:0;padding:0;width:100%;max-width:728px;height:90px;overflow:hidden;display:block;margin:0 auto;" loading="lazy"></iframe>';
    } else if (cfg.adsenseClient && cfg.adsenseSlot) {
      el.hidden = false;
      el.innerHTML =
        '<div class="ad-label">Advertisement</div>' +
        '<ins class="adsbygoogle" style="display:block" data-ad-client="' + cfg.adsenseClient +
        '" data-ad-slot="' + cfg.adsenseSlot + '" data-ad-format="auto" data-full-width-responsive="true"></ins>';
    } else {
      el.hidden = true;
    }
  });
};

document.addEventListener("DOMContentLoaded", function () {
  window.initThinkFastAds();
});
