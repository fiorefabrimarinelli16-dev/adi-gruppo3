# Report — ADI Design Museum: originale vs nuovo sito

Data: 12/12/2026. Il nuovo sito è in `sito/` (90 pagine: 45 IT + 45 EN, più la 404 nelle due lingue).
Rilievi dell'originale in `_rilievo/`; verifiche del nuovo sito in `_verifica/` (Lighthouse JSON in `_verifica/lh/`, screenshot desktop e mobile IT/EN in `_verifica/shots/`).

## Metodo di misura
- Lighthouse 12 con `--emulated-user-agent=false`, cioè lo stesso metodo della baseline: il server dell'originale rifiuta gli user agent Chrome standard. Mobile = profilo Lighthouse predefinito (rete 4G lenta simulata, CPU ×4); desktop = `--preset=desktop`.
- Il nuovo sito è stato misurato su un server locale (`python3 -m http.server`), **senza compressione gzip/brotli né HTTP/2**. Online, su un hosting normale, i valori dovrebbero restare uguali o migliorare.
- Accessibilità: axe-core 4.10 (WCAG 2.0/2.1 A e AA) su tutte le 90 pagine, desktop 1440 e mobile iPhone 13.

## Prestazioni (mobile)

| Pagina | Originale: score / LCP / peso | Nuovo: score / LCP / peso |
|---|---|---|
| Home IT | 52–55 / 11,4–11,5 s / 5137 KB | **95 / 3,0 s / 375 KB** |
| Home EN | 56 / 9,1 s / 5077 KB | **95 / 3,0 s / 375 KB** |
| Biglietteria → Orari e biglietti | 43 / 9,0 s / 1638 KB | **96 / 2,6 s / 230 KB** |
| Mostra Trincea fragile | 56 / 9,1 s / 2629 KB | **95 / 2,9 s / 367 KB** |
| Scheda premiato (Pipe) | 56 / 8,7 s / 2209 KB | **94 / 2,7 s / 281 KB** |
| Mostre (indice) | 54 / 15,4 s / 4027 KB | **92 / 3,1 s / 394 KB** |

- **Desktop:** nuovo 100 su tutte le pagine misurate (LCP 0,5–0,6 s); originale 58–70.
- **CLS:** 0 su tutte le pagine nuove.
- **TBT:** 0–100 ms sulle pagine nuove, contro 180–725 ms dell'originale.
- **Richieste:** 10–19 per pagina, contro 39–83.
- **Peso degli script:** JS totale circa 55 KB gzip (GSAP core + ScrollTrigger + SplitText + main.js), contro circa 1,1 MB dell'originale. CSS circa 5 KB gzip, contro 251 KB.
- **LCP mobile ancora sopra 2,5 s:** è 2,6–3,1 s (limite "buono" 2,5 s). L'elemento LCP è un paragrafo di testo, quindi il ritardo viene dal caricamento dei font, simulato su rete lenta e senza compressione. Si può rifinire con un hosting che comprime e con `font-display: optional` sul font del testo; non l'ho ancora fatto.
- **Il motion non peggiora i Core Web Vitals:** le misure sono state prese con GSAP attivo, CLS è 0 e il TBT resta basso. L'immagine LCP non è mai animata e i contenuti sono visibili anche senza JavaScript.

## Accessibilità

| | Originale | Nuovo |
|---|---|---|
| Lighthouse accessibilità | — | 100 su tutte le pagine misurate |
| axe WCAG 2.1 AA | 4 regole violate su 6 pagine (tabindex > 0, contenuto aria-hidden focalizzabile, landmark) | **0 violazioni** su 90 pagine × 2 viewport |
| Skip link | assente | presente su ogni pagina |
| Focus visibile | incoerente (outline 0 su header) | outline 3 px uniforme |
| Bersagli touch | 42 px in header, 16 px nei puntini slider | ≥ 44 px su tutti i comandi |
| Motion | autoplay infinito senza pausa | niente autoplay; `prefers-reduced-motion` rispettato, più l'interruttore "Riduci movimento" nel footer |
| Stringhe | "SITE.CERCA.LABEL" esposta | etichette tradotte, `lang` corretto in IT/EN |
| Overflow orizzontale su mobile | nessuno | nessuno |

Non verificato: test con screen reader reali (VoiceOver/NVDA).

## SEO

| | Originale | Nuovo |
|---|---|---|
| hreflang IT/EN | assente | reciproco + x-default su ogni pagina |
| Sitemap | quella EN è una copia di quella IT | `sitemap.xml` unica con alternates `xhtml:link` |
| Meta description | 0/63 | 90/90, specifiche per pagina |
| Open Graph | senza immagine | og:title, description, image, url, locale |
| Schema | solo BreadcrumbList | Museum (orari, indirizzo), ExhibitionEvent, Event, CreativeWork, BreadcrumbList |
| Home duplicata | `/` e `/homepage/` | una sola home |
| Lighthouse SEO | — | 100 |

## Conversioni
- **Biglietti:** il pulsante "Biglietti" è sempre nell'header su desktop e in una barra gialla fissa su mobile, con lo stato "Aperto ora / Chiuso". In home c'è un cartiglio con orari e prezzi; nella pagina "Orari e biglietti" prezzi e riduzioni sono in chiaro, senza accordion. Il link è `ticket.adidesignmuseum.org` e avvisa che si apre in una nuova scheda.
- **Visite:** la visita guidata gratuita (lunedì e sabato 18.30) è in evidenza in Programma e Orari. C'è un modulo di prenotazione per visita, gruppi, scuole e compleanni (da collegare).
- **Eventi:** calendario con filtro per mese, schede evento con schema Event.
- **Newsletter:** modulo in fondo a ogni pagina, più la pagina dedicata.
- **Shop:** pagina pronta con il bookshop Treccani Lab; l'URL dello shop online è un segnaposto.
- **Junior Design Lab:** link diretto a Eventbrite al posto del vecchio link accorciato bitly.

## Motion (GSAP 3.15)
- **Titoli:** compaiono riga per riga con maschera (SplitText, `aria` gestito dal plugin).
- **Card e righe:** entrano a gruppi una sola volta (`ScrollTrigger.batch`).
- **Immagini:** leggero zoom legato allo scroll, solo su desktop.
- **Menu:** si apre a tutto schermo in 0,6 s (`expo.out`) con voci a scorrimento; il focus resta nel menu ed Esc lo chiude.
- **Filtri:** mostre ed eventi si riordinano con Flip.
- **Pulsanti:** effetto "tasto" (si alza al passaggio, scende al clic).
- **Cambio pagina:** View Transitions in CSS.

Verificato: nessun errore JS e tutti i contenuti visibili dopo lo scroll (0 elementi rimasti nascosti).

## Segnaposto e punti da confermare
L'elenco completo è in `sito/NOTE.md`. In sintesi:
- diritti delle foto;
- URL dello shop online;
- provider dei form;
- logo ufficiale;
- dominio canonico;
- linea bus 84 o 94;
- orari del bistrot;
- unione delle pagine partner;
- link a Spotify e HORO;
- percorsi per le scuole;
- importazione degli archivi (397 premiati, ~190 mostre);
- ricerca interna;
- banner cookie.

## Figma
File: https://www.figma.com/design/84izeiQbomFLoGSPuf7sgW
Una pagina, 48 schermate con livelli modificabili (testi, immagini, font Archivo e Atkinson Hyperlegible Next), più una nota motion sopra ciascuna e un pannello giallo con le specifiche motion:
- 12 schermate × IT/EN × desktop 1440/mobile 390;
- schermate: Home, Visita, Orari e biglietti, Mostre ed eventi, Template mostra, Calendario, Template evento, Collezione, Template opera premiata, Junior Design Lab, Prenotazioni, Menu aperto.

## Non ancora fatto
- In Figma mancano le altre ~33 pagine per lingua (pagine istituzionali, sottopagine e schede ripetute): si aggiungono con `python3 _tools/figma_export.py` (lista `PAGES`) e lo strumento html_to_figma.
- In Figma non ci sono componenti né variabili: le schermate sono livelli importati dal sito.
- Rifinitura dell'LCP mobile sotto 2,5 s.
