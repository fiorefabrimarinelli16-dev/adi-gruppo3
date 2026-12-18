# NOTE per il cliente — Sito ADI Design Museum (IT/EN)

Sito statico HTML/CSS/JS, senza build. Si pubblica caricando l'intera cartella del repository nella radice del dominio, su qualsiasi hosting.
Per vederlo in locale serve un piccolo server (i link puntano alle cartelle), per esempio: `python3 -m http.server` dentro la cartella del repository.

Nelle pagine i segnaposto sono riconoscibili: testo tra parentesi quadre con la dicitura **DA CONFERMARE** e un bordo tratteggiato magenta (classe `.placeholder`).

## 1. Da confermare prima della pubblicazione

| # | Punto | Dove | Stato attuale |
|---|---|---|---|
| 1 | **Diritti d'uso delle fotografie.** Tutte le foto sono state scaricate dal sito pubblico attuale e convertite in AVIF/WebP (`img/`). Serve conferma scritta dei diritti per il nuovo sito, crediti fotografici compresi (es. EUmies: foto Maxime Delvaux; ritratti 1955: Elio Carmi e Mario Trimarchi). | Tutte le pagine | Usate in attesa di conferma |
| 2 | **URL dello shop online.** Nel sito attuale non è stato trovato nessun link allo shop. | `/shop/`, pulsante "Vai allo shop online" | Segnaposto `href="#"` |
| 3 | **Provider per i form**: newsletter (footer e `/newsletter/`), contatti (`/contatti/`), prenotazioni (`/programma/prenotazioni/`). Tutti hanno `action=""` e `method="post"`. | Form | Da collegare (es. Mailchimp, Brevo, HubSpot, Formspree) |
| 4 | **Logo ufficiale** in formato vettoriale. Ora l'header usa un marchio testuale "ADI Design Museum". Il favicon è provvisorio. | Header, menu, favicon | Segnaposto testuale |
| 5 | **Dominio canonico** usato per canonical, hreflang, sitemap e og:image: `https://www.adidesignmuseum.org`. | `<head>` di ogni pagina, `sitemap.xml` | Da confermare |
| 6 | **Linea bus**: la pagina "Dove siamo" indica 57, 70, **94**, mentre la biglietteria indica 57, 70, **84**. | `/visita/il-luogo/` | Mostrato 94 con avviso |
| 7 | **Orari del bistrot** (nel sito attuale l'accordion è vuoto). | `/visita/spazi-e-servizi/` | Segnaposto |
| 8 | **Unione delle ~10 pagine partner** (Eni, Repower, Fiera Milano, Galvanina, IED, Artemide, ATM, Orbital Cultura, Prosecco DOC, Fondazione TIM) in una sola pagina; servono testi e loghi. | `/museo/partner/` | Elenco nomi |
| 9 | **Link Spotify dei podcast** e **link al portale HORO**. | `/museo/podcast/`, `/collezione/archivio/` | Segnaposto |
| 10 | **Percorsi per le scuole** (età, durata, costi). | `/laboratori/scuole/` | Segnaposto |
| 11 | **Organigramma, documenti di trasparenza, brochure e planimetrie DWG/PDF per eventi.** | `/museo/…` | Da importare |
| 12 | **Archivi completi**: ~397 altre schede premiati, ~190 mostre passate, altre edizioni del Compasso alla carriera, eventi dal 2027. Il modello di pagina è pronto: vanno importati i dati dal CMS. | Collezione, Mostre, Programma | Segnaposto |
| 13 | **Ricerca interna**: il sito attuale ha una ricerca server. Un sito statico richiede un servizio esterno (es. Pagefind, generato in fase di pubblicazione) oppure la ricerca del CMS. | — | Non inclusa |
| 14 | **Banner cookie / analytics**: non inclusi. Se servono (iubenda, GTM), vanno caricati solo dopo il consenso, per non perdere le prestazioni misurate. | `<head>` | Da decidere |

## 2. Link reali già collegati
- Biglietti: https://ticket.adidesignmuseum.org/ (si apre in una nuova scheda; l'avviso è letto dagli screen reader)
- Junior Design Lab: https://www.eventbrite.it/o/junior-lab-adi-design-museum-33408178629 (al posto del vecchio link accorciato bitly)
- Carta dei Servizi (PDF), privacy e cookie policy iubenda, social (Instagram, Facebook, LinkedIn, YouTube), email info@ / support@ / press@.

## 3. Fatti mantenuti invariati
Orari (tutti i giorni 10.30–20.00, ultimo ingresso 19.15, chiuso il venerdì), prezzi (15 € / 12 € / 0 € e convenzioni con le stesse categorie), indirizzo e ingressi, mezzi, titoli e date di mostre ed eventi, schede premiati (designer, azienda, anno, categoria). Le traduzioni inglesi seguono la pagina EN esistente, dove c'era.
Lo stato "Aperto ora / Chiuso" in header, menu e barra mobile è calcolato nel browser sull'ora di Roma. Festività e chiusure straordinarie non sono gestite: vanno aggiunte se il museo le ha.

## 4. Come aggiornare
Le pagine HTML si modificano direttamente (una per lingua: `museo.html` / `en-museum.html`). Le foto nuove vanno in `img/` in formato AVIF e WebP.
In alternativa le pagine HTML generate si possono modificare a mano.

## 5. Licenze
- Font Archivo e Atkinson Hyperlegible Next: SIL Open Font License (`assets/fonts/OFL-*.txt`).
- GSAP 3.15.1 (core, ScrollTrigger, SplitText, Flip): licenza standard gratuita di GSAP, uso commerciale incluso (https://gsap.com/standard-license).
