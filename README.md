# ADI Design Museum — Redesign Gruppo 3

Laboratorio di web design & multimedia (prof. Corrado Loschi).

- **Sito online:** https://fiorefabrimarinelli16-dev.github.io/adi-gruppo3/
- **Repository:** https://github.com/fiorefabrimarinelli16-dev/adi-gruppo3

Ogni modifica caricata su GitHub (`git push`) aggiorna il sito online in 1–2 minuti.

## Struttura (boilerplate del corso)

```
adi-gruppo3/
├── css/
│   ├── bootstrap-grid.css   griglia Bootstrap 5.3.8 — non modificare
│   ├── main.css             design system del sito (colori, font, componenti)
│   └── style.css            nuove regole e correzioni del gruppo
├── js/
│   └── main.js              menu, stato aperto/chiuso, filtri, animazioni
├── assets/
│   ├── fonts/               Archivo e Atkinson (licenza OFL)
│   └── gsap/                libreria GSAP per le animazioni
├── img/                     immagini (AVIF + WebP in più larghezze)
├── documenti/               wireframe, mappa, contenuti, piano, note per il cliente
├── index.html               home italiana
├── museo.html, visita.html, mostre-ed-eventi.html, …   pagine italiane
└── en-index.html, en-museum.html, …                     pagine inglesi (prefisso en-)
```

Tutte le pagine stanno nella radice. I link tra pagine sono semplici: `href="museo.html"`.
Le pagine si modificano a mano: non c'è più uno script che le genera.

## Prima volta (ogni componente del gruppo)

Guida completa passo passo, con le skill da installare: [GUIDA_GRUPPO.md](GUIDA_GRUPPO.md).

1. Crea un account su https://github.com e manda il tuo nome utente a Fiorenzo, che ti invita come collaboratore.
2. Accetta l'invito dalla mail di GitHub (o da https://github.com/notifications).
3. Installa Git (su Mac: `xcode-select --install`) e GitHub CLI (`brew install gh`), poi accedi con `gh auth login`.
4. Scarica il progetto:

   ```bash
   gh repo clone fiorefabrimarinelli16-dev/adi-gruppo3
   ```

5. Apri la cartella `adi-gruppo3` con Claude Code (o il tuo editor). Claude legge da solo il file `CLAUDE.md` con le regole del progetto.

In alternativa a tutti i comandi: chiedi al tuo Claude "scarica il repo fiorefabrimarinelli16-dev/adi-gruppo3 e preparami a lavorarci".

## Ogni volta che lavori

1. **Prima di iniziare**, scarica le modifiche degli altri: `git pull`
2. Modifica i file.
3. Guarda il risultato in locale: `python3 -m http.server 8000` e apri http://localhost:8000
4. **Appena hai finito un pezzo**, carica:

   ```bash
   git add -A
   git commit -m "Cosa hai cambiato"
   git push
   ```

5. Se `git push` viene rifiutato, qualcuno ha caricato prima di te: fai `git pull`, poi di nuovo `git push`.

Con Claude basta dire: "scarica gli aggiornamenti", "carica le mie modifiche su GitHub".

## Regole per lavorare in contemporanea

- Fai `git pull` prima di iniziare e `git push` spesso (commit piccoli).
- Dividetevi le pagine: due persone sulla stessa pagina nello stesso momento creano conflitti.
- `css/main.css` e `js/main.js` valgono per tutto il sito: avvisa il gruppo prima di cambiarli. Le nuove regole vanno in `css/style.css`.
- Per i layout nuovi usa la griglia Bootstrap (`container`, `row`, `col-*`). Vedi `CLAUDE.md`.
- Quando cambi un testo in una pagina italiana, aggiorna anche la pagina inglese corrispondente.
