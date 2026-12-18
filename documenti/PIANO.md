# Piano — Redesign ADI Design Museum (IT/EN)

Stato: **in attesa di conferma**. Nessuna consegna (sito o Figma) è stata prodotta.
Rilievi completi in `_rilievo/`: crawl di 89 pagine con 178 screenshot (`adi/`), riferimento Van Gogh (`vgm/`), taste (`taste/`), SEO (`seo/audit_seo.md`), accessibilità (`a11y/audit_a11y.md`), performance (`perf/baseline.md`), motion (`motion/catalogo_motion.md`).

## 1. Cosa abbiamo trovato (sintesi dei rilievi)

| Area | Originale | Obiettivo del nuovo sito |
|---|---|---|
| Performance mobile (Lighthouse) | 43–56; LCP 8,7–15,4 s; peso 1,6–5,1 MB; ~1,1 MB di JS; testo non compresso; immagine LCP in `lazy` | ≥ 90; LCP ≤ 2,5 s; home ≤ 800 KB; JS ≤ 80 KB gzip (GSAP incluso); niente terze parti prima del consenso |
| SEO | nessun hreflang; sitemap EN copia di quella IT; 0 meta description; `/homepage/` duplicata; schema solo Breadcrumb | hreflang IT/EN/x-default, sitemap con alternates, description e og:image ovunque, schema Museum / ExhibitionEvent / Event |
| Accessibilità | nessuno skip link; tabindex > 0 sul CTA; contenuti nascosti ma focalizzabili; etichetta "SITE.CERCA.LABEL" esposta; autoplay senza pausa; bersagli 42 px | WCAG 2.1 AA, bersagli ≥ 44 px, focus visibile, motion controllabile |
| Conversione | CTA biglietti assente in home (solo un blob); prezzi dentro accordion; link "Clicca qui"; shop non trovato; newsletter solo in pagina dedicata | Biglietti sempre a un tocco (barra fissa su mobile), prezzi in chiaro, newsletter nel footer di ogni pagina, shop come segnaposto |

## 2. Direzione di design (/impeccable + /design-taste-frontend + /better-typography)

**Tipo di sito:** luogo (un museo: le persone vengono lì). Azione principale: **Acquista il biglietto**. Seconde: prenota visita guidata, iscriviti alla newsletter, scopri le mostre.

**Struttura presa dal Van Gogh Museum** (come chiesto, nessun asset né testo copiato): blocchi di colore pieno come "sale" per ogni mostra, immagine che sborda dal blocco, menu a tutto schermo con titolo di sezione e link grandi su due colonne, pagina visita con orari, prezzo e un solo pulsante nero in apertura.

### Direzione proposta — "Tasto e manifesto"
Il mondo visivo della grafica industriale italiana del dopoguerra, quella dei manifesti a forme piene e delle macchine da scrivere premiate col Compasso d'Oro (la Lettera 22 lo vince nel 1954). Ispirazione di metodo, nessun marchio o manifesto riprodotto.

- **Mondo:** fondo bianco carta; i tre colori del marchio ADI (cyan, giallo, magenta) usati a campiture piene, sempre con testo nero (contrasti 8,7:1 sul cyan, 14,5:1 sul giallo); nero inchiostro per testo e pulsanti. Niente ombre, niente gradienti, niente vetro.
- **Prima schermata (home):** la mostra in corso come blocco di colore pieno a tutta altezza, con l'oggetto fotografato che esce dal blocco. Sopra, un **cartiglio-biglietto**: "Oggi aperto 10.30–20.00 · Intero 15 €" e il pulsante **Acquista il biglietto**. L'indice a cinque voci dell'originale (Il museo, Mostre, Collezione, Eventi, Visita) sopravvive come menu tipografico monumentale nel menu a tutto schermo.
- **Numeri come immagini:** date, orari e prezzi composti a scala monumentale in un carattere geometrico largo, come nei manifesti: "15 €", "10.30", "1954".
- **Interazione firma, il tasto:** i comandi principali sono tasti. Al passaggio il tasto si solleva, al clic scende di 2 px come un tasto meccanico. Il pulsante biglietti è sempre la stessa forma: pillola nell'header, barra fissa su mobile, blocco pieno nella pagina Visita.
- **Percorso del visitatore:** home → mostra (stanza di colore) → visita → biglietto esterno; oppure home → collezione Compasso d'Oro → scheda oggetto.
- **Rinforzi presi dalle direzioni scartate:**
  - dalla segnaletica aeroportuale: la pagina Visita come catena di decisioni, una per riga (Quando? → Quanto? → Come arrivo? → Accessibilità);
  - dalla griglia a moduli quadrati: una griglia modulare rigida, nessun elemento fuori riga;
  - dal quilt della memoria: ogni oggetto della collezione porta sempre la sua "cucitura" di provenienza (designer, azienda, anno del Compasso d'Oro).
- **Rischio onesto:** il riferimento storico può risultare nostalgico; lo bilanciano fotografie attuali delle mostre e una tipografia di testo contemporanea.

**Alternativa (scelta di Impeccable) — "Tavola di progetto":** ogni pagina è un foglio tecnico con cartiglio, quote e viste. Il cartiglio contiene i fatti pratici (orari, prezzo, indirizzo), gli oggetti sono quotati. Si lega bene al "dallo schizzo al prodotto" del museo. Rischio: è il linguaggio più prevedibile per un museo del design. **È un'alternativa da scegliere solo se preferisci questa.**

### Tipografia (proposta, font liberi OFL, self-hosted, 2 famiglie)
- **Display:** Archivo, variabile (larghezza 62–125, peso 100–900). Espanso e nero per numeri e titoli, condensato per le etichette.
- **Testo:** Atkinson Hyperlegible Next. Pensato per la leggibilità, coerente con "Design for All".
- **Scala** (rem, fluida con `clamp`): display 4–9 rem / lh 0.95; H1 3–5 rem / 1.05; H2 2–3 rem / 1.15; H3 1.375 rem / 1.25; testo 1.0625 rem / 1.55; piccolo 0.875 rem / 1.45. Righe di testo 60–72 caratteri, `text-wrap: balance` sui titoli, `pretty` sui paragrafi, `tabular-nums` su orari e prezzi, maiuscole via CSS (il testo resta in minuscolo naturale), input a 16 px su mobile.

## 3. Piano motion (sintesi di `_rilievo/motion/catalogo_motion.md`)
Personalità editoriale, nessun rimbalzo. Easing firma `expo.out`; durate 0,18 s / 0,6 s / 0,9 s.
- Titoli di sezione per righe mascherate (GSAP SplitText, `aria` gestito dal plugin).
- Card che entrano a gruppi una sola volta (`ScrollTrigger.batch`, 24 px + opacità).
- Il fondo pagina cambia colore al passaggio da una "sala" all'altra.
- Leggero zoom dell'immagine nella maschera, solo su desktop.
- Hover: tasto che si alza/scende, foto 1.03, sottolineatura che si traccia.
- Menu a tutto schermo con apertura 0,6 s, Esc per chiudere, focus intrappolato.
- Filtri mostre/eventi con GSAP Flip.
- Transizioni di pagina con View Transitions API (nessun router JS).
- Con `prefers-reduced-motion`: solo dissolvenze brevi o niente, più un interruttore "Riduci movimento" nel footer.
- I contenuti sono visibili anche senza JS, e l'immagine LCP non viene mai animata in opacità.
- Spunti da prompt-motion (morph di un'unica forma, ingresso già in movimento) applicati al pulsante biglietti e agli ingressi.

## 4. Architettura IT/EN (base: mappa e wireframe del Gruppo 3, integrati col sito reale)

Menu principale: **Visita · Mostre ed eventi · Programma · Laboratori · Collezione** + Cerca, IT/EN, **Biglietti**.
Footer: Il museo, Newsletter (form), Shop, Stampa, Contatti, Accessibilità, Privacy, Riduci movimento, social.

| # | Pagina | IT | EN | Fonte |
|---|---|---|---|---|
| 1 | Home | `/` | `/en/` | wf 01 |
| 2 | Visita | `/visita/` | `/en/visit/` | wf 02 |
| 3 | Orari e biglietti | `/visita/orari-e-biglietti/` | `/en/visit/hours-and-tickets/` | wf 03 + biglietteria |
| 4 | Il luogo (come arrivare) | `/visita/il-luogo/` | `/en/visit/getting-here/` | wf 04 + dove-siamo |
| 5 | Spazi e servizi (bistrot, bookshop, accessibilità) | `/visita/spazi-e-servizi/` | `/en/visit/spaces-and-services/` | wf 05 + design-for-all + bistrot |
| 6–9 | Mostre ed eventi / In corso / In arrivo / Passati | `/mostre-ed-eventi/…` | `/en/exhibitions-and-events/…` | wf 06–09 |
| 10–13 | Programma / Calendario / Visite guidate / Prenotazioni | `/programma/…` | `/en/programme/…` | wf 10–13 |
| 14–17 | Laboratori / Junior Design Lab / Scuole / Famiglie | `/laboratori/…` | `/en/workshops/…` | wf 14–17 |
| 18–21 | Collezione / Opere / Compasso d'Oro / Archivio (HORO) | `/collezione/…` | `/en/collection/…` | wf 18–21 |
| 22 | Il museo (chi siamo, organizzazione, trasparenza, amici del museo) | `/museo/` + 3 sottopagine | `/en/museum/…` | sito reale |
| 23 | Organizza il tuo evento | `/museo/organizza-il-tuo-evento/` | `/en/museum/host-your-event/` | sito reale |
| 24 | Stampa · Podcast · Treccani Lab | `/museo/stampa/` ecc. | `/en/museum/press/` ecc. | sito reale |
| 25 | Newsletter · Contatti · Shop (segnaposto) | `/newsletter/` `/contatti/` `/shop/` | `/en/…` | sito reale |
| 26 | Partner e sostenitori (le ~10 pagine partner unite in una) | `/museo/partner/` | `/en/museum/partners/` | sito reale; **da confermare** |
| 27 | 404 localizzata, Privacy/Cookie (link iubenda) | | | |

Template, ognuno con 3–4 schede reali e indice completo:
- **Mostra:** Interazioni giudiziose, Zanuso Sapper e la stilografica moderna, Trincea fragile, EUmies Awards 2026.
- **Evento:** Bookcity 2026, I pomeriggi musicali, Diventare designer 3, Concorso di idee per il design del gusto.
- **Premiato Compasso d'Oro:** Zizì, Valigia 24 ore, Lampada Pipe, Sveglia Sferyclock.
- **Compasso d'Oro alla carriera:** 2 schede.

Totale stimato: circa 45 pagine HTML per lingua, circa 90 in tutto.
**i18n** (@engineering-i18n-engineer): cartelle `/` e `/en/`, slug tradotti, hreflang reciproco + x-default, selettore lingua che porta alla pagina equivalente (non alla home), `lang` corretto, sitemap.xml unica con alternates, 301 suggeriti dai vecchi URL in un file `redirects` per il cliente.

## 5. Testi (/design:ux-copy)
Fatti invariati: orari, prezzi, indirizzi, nomi di mostre ed eventi. Tono editoriale e asciutto, CTA come verbo + oggetto ("Acquista il biglietto", "Prenota la visita guidata", "Ricevi la newsletter"). Nessuna recensione, cifra o citazione inventata.

## 6. Consegne in parallelo dopo la conferma (/superpowers:dispatching-parallel-agents)
- **Sito HTML** (/gsap-core, /gsap-scrolltrigger, /gsap-timeline, /gsap-performance): HTML/CSS/JS statico senza build; foto scaricate e convertite in AVIF + WebP responsive (`srcset` 480/960/1440/1920) con `cwebp`/`ffmpeg`; form con `action=""`; link reali (`ticket.adidesignmuseum.org`, Eventbrite Junior Lab, social); segnaposto marcati `[DA CONFERMARE]` e con classe `.placeholder`; file `NOTE.md` per il cliente.
- **Figma** (/figma:figma-use prima di ogni scrittura, poi /figma:figma-generate-design): nuovo file nel tuo account. Variabili per colori, tipi e spaziature; componenti (header, menu, tasto, card, cartiglio, footer); tutte le pagine e i template IT ed EN, desktop 1440 e mobile 390; note motion su ogni frame (trigger, durata, easing, fallback reduced-motion). Sono circa 160 frame: lavoro lungo.
- **Verifica finale** (@testing-evidence-collector): screenshot desktop/mobile IT/EN, confronto con Figma, Lighthouse con lo stesso metodo della baseline (`--emulated-user-agent=false`), axe sulle stesse pagine, motion on/off.

## 7. Da far confermare al cliente (già noti)
1. Diritti d'uso delle 182 foto del sito.
2. URL dello shop (nessun link trovato nel sito attuale).
3. Provider per newsletter e form contatti/prenotazioni.
4. Logo vettoriale ufficiale (fino ad allora segnaposto testuale).
5. Unione delle pagine partner in una sola.
6. Orari del bistrot (nell'originale sono dentro un accordion vuoto).

## Conflitti tra skill e brief (vince il brief)
- La skill di gusto vieta i reveal allo scroll: il brief li chiede. Li tengo limitati a titoli e gruppi di card, una sola volta.
- La skill di gusto vieta le didascalie sotto le immagini: le etichette degli oggetti (designer, anno, azienda) restano, perché sono contenuto museale.
- La skill di gusto vieta indirizzi con numero civico: l'indirizzo reale resta invariato, perché è un fatto da preservare.
