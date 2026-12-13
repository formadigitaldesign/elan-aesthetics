# ÉLAN Aesthetics: static website

A self-initiated concept project by Forma Digital. ÉLAN is a fictional studio, not a real business. Imagery is custom AI-generated concept photography. The consultation and contact forms are demonstrations: nothing is sent or stored.

## What's inside
Plain static files, with no build step, no framework, no dependencies and no external requests (fonts and images are self-hosted).

```
index.html          page shell, meta tags, links to css/js
css/styles.css      all styles, responsive breakpoints, animations
css/fonts.css       @font-face for the self-hosted fonts
js/data.js          treatments, FAQs and copy
js/app.js           hash router, catalog filter/search, forms, menus, scroll reveals
img/*.webp          the 15 custom images (hero plus 14), 1122x1402 (corridor 1536x1024)
fonts/*.woff2       Bodoni Moda (normal, italic; wght axis) and Albert Sans, with SIL OFL licences
favicon.svg  robots.txt  vercel.json
```
Routing uses URL hashes (`/#treatments`, `/#t-microneedling`, ...), so no server rewrites are needed.

## Deploy on Vercel
1. Put this folder in a GitHub repo (or run `npx vercel` inside it).
2. In Vercel: Add New > Project > import the repo. Framework Preset: **Other**. Build command: none. Output directory: `.` (leave default).
3. Deploy. Check the generated `*.vercel.app` URL first.
4. Project > Settings > Domains > add `elan.formadigital.design`.

Netlify, Cloudflare Pages and GitHub Pages also work: publish the folder as-is.

## DNS (only one record, at whoever hosts formadigital.design DNS)
Add a record for the subdomain only:

| Type | Name / Host | Value |
|---|---|---|
| CNAME | `elan` | the value Vercel shows after you add the domain (currently `cname.vercel-dns.com`) |

- Do not edit the root/apex (`@`) records, `www`, MX, SPF/DKIM/DMARC TXT records or nameservers. A single new `elan` record leaves your Framer site and email untouched.
- If your DNS panel wants the full name, enter `elan.formadigital.design`. If it already has a wildcard (`*`) record or an existing `elan` record, tell me before adding anything.
- If your domain's nameservers are managed by Framer, add the CNAME in the DNS settings of the registrar or DNS provider that holds the zone, not by moving nameservers.
- Vercel issues the HTTPS certificate automatically once the record resolves (usually minutes, up to a few hours).

## After it's live
Point the "View live website" buttons on the Forma case-study page and the card at `https://elan.formadigital.design`.
