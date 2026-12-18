# Stato lavori — Redesign ADI (aggiornato 12/12/2026)

Piano confermato dall'utente: direzione "Tasto e manifesto" (vedi PIANO.md). L'utente ha poco credito: si procede per priorità e ci si ferma quando finisce.

## Fatto
- Rilievi e audit in `_rilievo/` (SEO, a11y, perf baseline, taste, motion).
- Foto: scaricate in `_rilievo/img_raw/` (manifest.json), convertite in AVIF/WebP in `sito/assets/img/` con `python3 _tools/img.py`.
- Font OFL (Archivo var, Atkinson 400/700) e GSAP 3.15.1 (core, ScrollTrigger, SplitText, Flip) in `sito/assets/`.
- `sito/assets/css/site.css` (design system) e `sito/assets/js/main.js` (menu, stato aperto/chiuso, filtri Flip, motion, riduci movimento).

- Sito completo: 90 pagine IT/EN generate da `_tools/build.py`, sitemap, robots, 404, `sito/NOTE.md`.
- Verifiche in `_verifica/` e report in `REPORT.md` (Lighthouse mobile 92–96, axe 0 violazioni).
- ATTENZIONE: alle 17:03 `gsap.min.js` e `ScrollTrigger.min.js` sono spariti da `sito/assets/js/vendor/` (causa ignota); ripristinati. Se mancano ancora, ricopiali dal pacchetto npm `gsap@3.15.1` (`dist/`).

- Figma: https://www.figma.com/design/84izeiQbomFLoGSPuf7sgW — 48 schermate (12 pagine chiave × IT/EN × desktop/mobile) con note motion, importate da `_verifica/figma/*.html` generati da `_tools/figma_export.py`.

## Da fare (in ordine)
1. Figma: aggiungere le altre pagine (lista `PAGES` in `_tools/figma_export.py`, max 20 frame per import); valutare componenti e variabili.
2. Rifinire LCP mobile (2,6–3,1 s): `font-display: optional` su Atkinson, valutare il preload dell'immagine hero.

## Prossimo passo per una nuova chat
Leggi PIANO.md e questo file; esegui `python3 _tools/build.py`, apri `sito/index.html` e continua dalla lista "Da fare".
