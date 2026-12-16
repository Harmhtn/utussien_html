# Ut Kunstige Vissers Ussien

Website voor het beleefhuis op Urk, gebouwd met [Astro](https://astro.build) en Tailwind CSS.
De site wordt automatisch gebouwd en gepubliceerd op GitHub Pages bij elke push naar `master`.

## Lokaal draaien

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # bouwt de site naar dist/
```

## Teksten aanpassen

| Wat                                   | Waar                    |
|---------------------------------------|-------------------------|
| Prijzen, workshops, contact, socials  | `src/data/site.ts`      |
| Teksten op de homepage                | `src/pages/index.astro` |
| Pagina Janneke Kunst in Opdracht      | `src/pages/kunst.astro` |
| Kleuren en lettertypes                | `src/styles/global.css` |
| Foto's                                | `src/assets/`           |

Foto's in `src/assets/` worden bij het bouwen automatisch verkleind en omgezet naar WebP.

## Eenmalig instellen op GitHub

1. Repo → **Settings → Pages → Source**: kies **GitHub Actions**.
2. **Custom domain**: `utkunstigevissersussien.nl` en vink **Enforce HTTPS** aan.
3. Repo → **Settings → Code security**: zet **Dependabot alerts** en **security updates** aan.
4. Optioneel: verifieer het domein onder je GitHub-account (**Settings → Pages → Verified domains**), dan kan niemand anders het domein aan een eigen repo koppelen.

## Security

- Geen externe scripts: geen jQuery, Bootstrap, Font Awesome, Google Fonts of trackers. Alles wordt vanaf het eigen domein geladen.
- Strikte Content Security Policy (in `src/layouts/Base.astro`): de browser voert alleen code van de site zelf uit.
- YouTube laadt pas na een klik, via `youtube-nocookie.com` en in een sandbox-iframe. Daardoor is er geen cookiebanner meer nodig.
- Alle externe links hebben `rel="noopener noreferrer"`.
- Deploy-workflow met minimale rechten; Dependabot houdt pakketten en Actions bij.
- `/.well-known/security.txt` met contactadres.

GitHub Pages kan geen HTTP-headers zetten. Headers als `X-Frame-Options` / `frame-ancestors` (tegen clickjacking) en HSTS zijn alleen mogelijk via een proxy zoals Cloudflare (gratis). Voor een informatieve site zonder formulieren of inlog is dat risico klein.
