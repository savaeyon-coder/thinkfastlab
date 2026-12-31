# ThinkFast Lab — Standalone Puzzle Website & 101 Brain Teasers Ebook

Standalone web hub and digital ebook for the **ThinkFast Lab** YouTube Shorts channel (`https://www.youtube.com/@thinkfastlabshorts`).
Built with **0 € budget** (static HTML/CSS/JS, vanilla SVG, Headless Chrome PDF rendering, GitHub Pages hosting).

---

## Live URLs (GitHub Pages)
- **Homepage (Today's Daily Puzzle):** `https://savaeyon-coder.github.io/thinkfastlab/`
- **Puzzle Archive (53 verified puzzles):** `https://savaeyon-coder.github.io/thinkfastlab/archive.html`
- **Game 1 — Slide 15:** `https://savaeyon-coder.github.io/thinkfastlab/games/slide-15.html`
- **Game 2 — Make 24:** `https://savaeyon-coder.github.io/thinkfastlab/games/make-24.html`
- **Game 3 — 60-Second Sprint:** `https://savaeyon-coder.github.io/thinkfastlab/games/mental-math.html`
- **Ebook Sales Page (DP-014, 4.90 USDC):** `https://savaeyon-coder.github.io/thinkfastlab/ebook.html`
- **Free 10-Puzzle Sample PDF:** `https://savaeyon-coder.github.io/thinkfastlab/assets/thinkfast-lab-10-puzzle-sample.pdf`
- **Legal Pages:** `privacy.html`, `terms.html`, `refunds.html`
- **Sitemap:** `https://savaeyon-coder.github.io/thinkfastlab/sitemap.xml`

---

## Local Source & Fulfillment Files
- `src/build_puzzles.py` — 101 original puzzles + automated Python verification suite (every math/sequence/combinatorics/geometry/logic puzzle is programmatically asserted).
- `src/build_ebooks.py` — Generates both PDFs via Headless Chrome.
- `src/build_site.py` — Generates the standalone static website into `site/` (and verifies all 36 Make-24 hands).
- `ebook/ThinkFast-Lab-101-Brain-Teasers.pdf` — **FULL EBOOK PDF (PRIVATE — NOT published on GitHub Pages)**. Send this file by email to buyers after verifying payment.
- `ebook/thinkfast-lab-10-puzzle-sample.pdf` — Free 10-puzzle sample PDF (also published on the website as a lead magnet).

---

## Ebook Product & Purchase Fulfillment (`DP-014`)
- **Product Code:** `DP-014`
- **Price:** `4.90 USDC` (or `$4.90 USD` when PayPal is enabled)
- **USDC Wallets (public receive addresses only):**
  - Base / Polygon (EVM): `0xd503F3057419eF3117bfE0C1C1c4182d04484857`
  - Solana (SPL): `3gpNRr4pZqwpsXW6Ta1sFhJxSfdC824foT99fKM6ZEGp`
- **Delivery Flow:** Buyer sends 4.90 USDC (or pays via PayPal once enabled) and emails the TX hash / receipt ID + `DP-014` to `savaeyon@gmail.com`. After on-chain/receipt verification, reply with `ebook/ThinkFast-Lab-101-Brain-Teasers.pdf` attached.

---

## How to Enable PayPal Checkout (1 Line)
1. Open `assets/config.js` in the `savaeyon-coder/thinkfastlab` repo.
2. Set `paypalUrl` to your real `https://www.paypal.me/YourHandle/4.90USD` link or a PayPal Hosted "Buy Now" button URL.
3. Commit and push — the PayPal card on `ebook.html` will automatically unhide next to USDC. (While `paypalUrl` is `""`, the PayPal block stays hidden.)

---

## How to Enable Ads (A-ADS or Google AdSense)

### Option A: A-ADS (Crypto Ad Network, No KYC)
1. Go to **https://a-ads.com** and create a publisher account (no KYC required).
2. Click **Earn → Create Ad Unit** and select **Site**.
3. Enter the exact site URL: `https://savaeyon-coder.github.io/thinkfastlab/`.
4. Choose **Adaptive** size, configure content filters (keep clean/family-friendly), and enter your **Bitcoin (BTC)** or supported crypto payout address in your A-ADS account withdrawal settings.
5. Copy the numeric **Ad Unit ID** from the embed code (e.g., `2448856`).
6. Open `assets/config.js`, set `aadsUnitId: "YOUR_NUMERIC_ID"`, and push to `main`.
7. Wait ~1 minute for GitHub Pages to redeploy, then click **Verify embedded HTML code** in the A-ADS dashboard.

### Option B: Google AdSense (Alternative — Owner as Account Holder)
If you prefer fiat payouts (EUR/USD) instead of crypto, the owner can apply for **Google AdSense** (`https://adsense.google.com`):
- **Requirements:** Must be 18+, valid personal/tax/bank details for the account holder, original content with clear navigation & Privacy/Terms pages (already included!), and a site review by Google. Note: Google AdSense generally prefers a custom top-level domain (e.g. `thinkfastlab.com`) over `github.io` subdomains — you can attach a custom domain to GitHub Pages anytime via a `CNAME` file.
- **Activation:** Once approved, add the AdSense loader `<script async src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-XXXX" crossorigin="anonymous"></script>` in `<head>`, and set `adsenseClient` and `adsenseSlot` in `assets/config.js`.

---

## How to Add New Daily Puzzles
1. Add new puzzle entries (with `daily: true`) to `PUZZLES` in `src/build_puzzles.py` and add verification assertions in `verify_all()`.
2. Run:
   ```bash
   python3 src/build_puzzles.py
   python3 src/build_site.py
   ```
3. Push updated `site/assets/puzzles.js` to `savaeyon-coder/thinkfastlab`. Today's puzzle rotates deterministically by UTC date from `window.THINKFAST_PUZZLES`.

---

## Optional Brand-Named Subdomain Hosting (Free Tier)
Currently deployed on **GitHub Pages** (`https://savaeyon-coder.github.io/thinkfastlab/`).
If you later want a cleaner brand subdomain for free without buying a domain (e.g. `thinkfastlab.pages.dev`, `thinkfastlab.netlify.app`, or `thinkfastlab.vercel.app`), you can connect the public GitHub repo `savaeyon-coder/thinkfastlab` directly inside Cloudflare Pages, Netlify, or Vercel (build command: none; output directory: `.`).
