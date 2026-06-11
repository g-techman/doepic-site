# DOEPIC — Landing Site

Production static landing page for **DOEPIC** — AI automation & content for growing brands.
Dark/red brand identity, founder-led, with a live-bot CTA, AI content video showcase, and a WhatsApp contact modal.

## Stack
Plain HTML / CSS / JS. No build step, no dependencies. Deploy as static files.

## Structure
```
doepic-site/
├── index.html        # markup
├── styles.css        # all styles + responsive breakpoints
├── script.js         # burger menu + WhatsApp modal
├── assets/
│   ├── logo.png              # DOEPIC wordmark (transparent)
│   ├── ai-synth.mp4          # AI-generated showcase video
│   ├── promo-radioshow.mp4   # promo video
│   └── promo-special-guest.mp4
└── README.md
```

## Run locally
Any static server, e.g.:
```bash
python3 -m http.server 8000
# open http://localhost:8000
```
(Opening index.html directly via file:// also works, but a server is recommended so video autoplay behaves correctly.)

## Key things to know
- **Live bot CTA** points to `https://t.me/doepicaisystems_bot` — update if the bot handle changes.
- **WhatsApp number** is set once in `script.js` → `WHATSAPP_NUMBER = '66971482440'`. The "Message me" modal pre-fills a message and opens `wa.me` so the visitor sends from their own WhatsApp.
- **Videos** autoplay muted + loop (showcase style). To add/replace: drop an `.mp4` in `assets/` and add/edit a `.vid` block in the `#content` section of `index.html`. Keep clips web-optimized (~540px wide, H.264, &lt;1.5MB).
- **Fonts** load from Google Fonts (Anton / Archivo / JetBrains Mono).
- Responsive: desktop, tablet (≤960px), mobile (≤760px, burger menu + visible Try-bot button), small phones (≤560px).

## Deploy to Netlify
**Option A — drag & drop (fastest):**
1. Go to app.netlify.com → "Add new site" → "Deploy manually".
2. Drag the whole `doepic-site` folder onto the drop zone. Done.

**Option B — CLI:**
```bash
npm i -g netlify-cli
netlify deploy --dir=doepic-site --prod
```

After deploy, point your custom domain (e.g. doepic.ai) at the Netlify site in Domain settings.

---

## Prompt to hand this to Claude Code
Open this folder in Claude Code and paste:

> This is a static HTML/CSS/JS landing site for DOEPIC. Review index.html, styles.css and script.js.
> Tasks:
> 1. Verify responsive behavior across mobile / tablet / desktop and fix any overflow or spacing issues.
> 2. Run a quick accessibility pass (alt text, button labels, color contrast, focus states).
> 3. Optimize the videos in assets/ further if needed and add `poster` images for faster first paint.
> 4. Add a `netlify.toml` and prepare the site for deployment to Netlify.
> Do not change the brand colors, fonts, copy, the Telegram bot link, or the WhatsApp number/modal logic.
