# Shapers – website (Next.js App Router + Tailwind v4)

    npm install && npm run dev      # http://localhost:3000
    npm run build && npm start

Routes: `/`, `/laboratori-e-ricerca`, `/corsi-d-inglese`, `/become-a-shaper`, `/privacy-policy`, `/cookie-policy`.
Language: Italian only – texts are plain strings (no translation / language-switch system).

- `src/content/site.ts` – UI strings and all links (Tally, social, email)
- `src/content/spec.json` – Italian copy + legal texts extracted from the client's ODT
  (`python3 scripts/extract-spec.py Specifications_Website.odt` regenerates it)


Layout: every page uses the `.wrap` container (90% of the screen, capped at 110rem) from `globals.css`; header and cards follow the client mockup PDF.
WhatsApp: `links.whatsapp` / `links.whatsappDisplay` in `site.ts` (+39 338 658 4939).
