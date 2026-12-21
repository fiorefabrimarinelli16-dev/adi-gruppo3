# Istruzioni per Claude — Redesign ADI Design Museum (Gruppo 3)

Rispondi in italiano. Su questo repository lavorano più studenti in contemporanea, ognuno con il proprio Claude sul proprio PC. Il sito è pubblicato con GitHub Pages: ogni push su `main` va online.

## Git: regole obbligatorie

- All'inizio di ogni sessione, e prima di ogni modifica, esegui `git pull --rebase`.
- Lavora direttamente su `main`, con commit piccoli e messaggi in italiano che dicono cosa è cambiato.
- Quando l'utente finisce un pezzo di lavoro, proponi di fare commit e push. Prima del push esegui di nuovo `git pull --rebase`.
- Se ci sono conflitti, risolvili tenendo le modifiche di entrambi. Se non è chiaro quale versione tenere, chiedi all'utente.
- Mai `git push --force`, mai `git reset --hard` su commit già pubblicati, mai riscrivere la storia di `main`.
- Non committare file di sistema (`.DS_Store`), cartelle `node_modules` o file con password.

## Struttura (boilerplate del corso: non cambiarla)

- `css/bootstrap-grid.css`: Bootstrap Grid 5.3.8. Non modificarlo.
- `css/main.css`: design system (variabili `--…`, font, componenti). Cambialo solo se l'utente lo chiede: vale per tutto il sito.
- `css/style.css`: qui vanno le nuove regole e le correzioni, con un commento (chi, cosa, quale pagina).
- `js/main.js`: unico file JS del sito. Librerie in `assets/gsap/`, font in `assets/fonts/`.
- `img/`: immagini. Ogni foto esiste in AVIF e WebP in più larghezze (`nome-480.avif`, `nome-960.webp`, …), usate con `<picture>` e `srcset`.
- Pagine HTML tutte nella radice. Italiano: `museo.html`; inglese: prefisso `en-` (`en-museum.html`). Home: `index.html` / `en-index.html`.
- Ogni pagina linka la sua gemella nell'altra lingua (`<link rel="alternate" hreflang>` nel `<head>` e il pulsante EN/IT nell'header). Se cambi un testo, aggiorna anche la pagina gemella.
- Header, menu e footer sono ripetuti in ogni pagina: se li cambi, cambiali in tutte le pagine della stessa lingua.
- Se rinomini o elimini una pagina, aggiorna tutti i link che la puntano (`grep -l "vecchio-nome.html" *.html`), `sitemap.xml` e i `hreflang`.

## Griglia Bootstrap: usala per i layout nuovi

Ordine dei CSS in ogni pagina: `bootstrap-grid.css` → `main.css` → `style.css`.

- Struttura: `<div class="container">` → `<div class="row">` → `<div class="col-12 col-md-6 col-lg-4">`.
- Breakpoint: `sm` ≥576px, `md` ≥768px, `lg` ≥992px, `xl` ≥1200px, `xxl` ≥1400px. Scrivi mobile first (`col-12` poi `col-md-*`).
- Spazi tra colonne: `g-0` … `g-5`, `gx-*`, `gy-*`. Allineamenti: `justify-content-*`, `align-items-*`. Ordine: `order-*`. Spostamenti: `offset-*`.
- Utility disponibili: `d-none`, `d-md-block`, `d-flex`, margini `m-*`/`mt-*`/`mb-*` e padding `p-*` (0–5).
- La classe `row` è riservata a Bootstrap. Le liste eventi del sito usano `ev-row` / `ev-rows`: non rinominarle in `row`.
- Le pagine esistenti usano ancora le classi di layout di `main.css` (`wrap`, `grid`, `grid--2`, `split`, `room`). Funzionano: non convertirle senza che l'utente lo chieda.

## Contenuti

- I segnaposto sono testo tra parentesi quadre con "DA CONFERMARE" e classe `.placeholder`. Non inventare dati reali (orari, prezzi, nomi, link): chiedi all'utente.
- Documenti di progetto in `documenti/`: wireframe (`wireframe_pagine/`), mappa del sito, contenuti, `PIANO.md`, `NOTE_cliente.md`.
- Accessibilità: mantieni `alt` sulle immagini, gerarchia dei titoli (un solo `h1`), etichette sui form, contrasto dei colori.

## Skill del progetto

In `.claude/skills/` ci sono le skill condivise dal gruppo (impeccable, GSAP, animazioni, playwright-cli, seo-audit, find-skills); i plugin `frontend-design` e `superpowers` sono dichiarati in `.claude/settings.json`. Usale quando il compito lo richiede. Non modificare i file delle skill: se ne serve una nuova, aggiungila in `.claude/skills/` solo se la sua licenza lo permette e indicala in `GUIDA_GRUPPO.md`.

## Anteprima locale

Dalla cartella del repository: `python3 -m http.server 8000` (su Windows `python -m http.server 8000`: lì `python3` apre il Microsoft Store), poi apri http://localhost:8000.
