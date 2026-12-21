# Guida per il gruppo — come iniziare a lavorare sul sito

Sito online: https://fiorefabrimarinelli16-dev.github.io/adi-gruppo3/
Repository: https://github.com/fiorefabrimarinelli16-dev/adi-gruppo3

## 1. Accetta l'invito (una volta sola)

1. Accedi a https://github.com con il tuo account.
2. Apri la mail "fiorefabrimarinelli16-dev invited you to fiorefabrimarinelli16-dev/adi-gruppo3" e clicca **View invitation**.
   Se non trovi la mail, apri direttamente: https://github.com/fiorefabrimarinelli16-dev/adi-gruppo3/invitations
3. Clicca **Accept invitation**. L'invito scade dopo 7 giorni: se è scaduto, chiedi a Fiorenzo di rimandarlo.

## 2. Prepara il computer (una volta sola)

1. Installa Claude Code: l'app desktop da https://claude.ai/download (scheda **Code**), oppure da terminale (https://claude.com/claude-code). Accedi con il **tuo** account Claude. La chat di claude.ai e l'estensione per Chrome non bastano.
2. Installa Git e GitHub CLI:
   - **Mac**: apri il Terminale e scrivi `xcode-select --install`, poi installa Homebrew da https://brew.sh e scrivi `brew install gh`.
   - **Windows**: installa Git da https://git-scm.com/download/win e GitHub CLI da https://cli.github.com.
3. Installa Node.js (versione LTS) da https://nodejs.org: serve ad alcune skill (`impeccable`, `playwright-cli`).
   **Solo Windows:** installa anche Python da https://www.python.org/downloads/ (serve per vedere il sito in locale). Nella prima schermata dell'installazione spunta **Add python.exe to PATH**. Su Mac non serve: arriva con `xcode-select --install`.
4. **Chiudi e riapri Claude e il terminale** (su Windows chiudi proprio l'app, non solo la finestra). Finché non lo fai, `git`, `gh` e `node` risultano "non trovati" anche se sono installati.
5. Collega GitHub al computer. Nel terminale scrivi:

   ```bash
   gh auth login
   ```

   Rispondi alle domande con le frecce e Invio, in quest'ordine:
   1. **GitHub.com**
   2. **Login with a web browser**
   3. **HTTPS**
   4. Se compare "How would you like to proceed?": **Set up gh as your Git credential helper** (la prima opzione). Altrimenti dopo qualche ora gli upload su GitHub smettono di funzionare. (Nelle versioni più vecchie di GitHub CLI al suo posto c'è una domanda a cui rispondere **Yes**.)

   **Il codice compare nel terminale**, tipo `ABCD-1234`: non arriva per email né nell'app. Premi Invio nel terminale, si apre il browser su github.com/login/device: accedi a GitHub, incolla il codice, poi **Continue** e **Authorize GitHub CLI**. Se accanto a un'organizzazione vedi "Request", ignoralo. Nel terminale deve comparire "Logged in as …".

   Se durante l'accesso a GitHub ti chiede un altro codice, è la verifica in due passaggi del tuo account: lo trovi nell'app GitHub Mobile, nella tua app di autenticazione o nella mail (guarda anche nello spam).
6. Dai a Git il tuo nome, che compare accanto alle tue modifiche. Senza questo passaggio "carica le mie modifiche su GitHub" non funziona. Nel terminale:

   ```bash
   git config --global user.name "Nome Cognome"
   ```

   ```bash
   git config --global user.email "TUOID+TUONOMEUTENTE@users.noreply.github.com"
   ```

   L'indirizzo `noreply` evita di pubblicare la tua mail: lo trovi su https://github.com/settings/emails. Oppure chiedi a Claude: "configura nome ed email di Git con il mio account GitHub".

## 3. Scarica la cartella del sito (una volta sola)

**Non usare una cartella copiata o mandata via WhatsApp/Drive/zip**: non sarebbe collegata a GitHub e le tue modifiche non arriverebbero agli altri. Scaricala così:

```bash
cd ~/Desktop
gh repo clone fiorefabrimarinelli16-dev/adi-gruppo3
```

Ora sul Desktop c'è la cartella `adi-gruppo3`. Aprila in Claude (app: **Code** → scegli la cartella; terminale: `cd ~/Desktop/adi-gruppo3` e poi `claude`).
Claude legge da solo il file `CLAUDE.md` con le regole del progetto (Git, struttura, griglia Bootstrap).

## 4. Le skill: sono già nella cartella

Le skill sono istruzioni extra che rendono Claude più bravo in un compito. **Non devi installarle**: sono già dentro il progetto, nella cartella `.claude/skills/`, e arrivano con `gh repo clone` e `git pull`.

**Importante: funzionano solo con Claude Code**, cioè l'app desktop Claude nella scheda **Code** oppure il comando `claude` nel terminale, con la cartella `adi-gruppo3` aperta.
Non funzionano nella chat normale di claude.ai, né nell'estensione Claude per Chrome: lì Claude non vede le cartelle del tuo computer.

**Controlla che funzionino:** apri la cartella in Claude Code e scrivi `/` nella casella dei messaggi. Nell'elenco devi vedere `impeccable`, `gsap-core`, `seo-audit` e le altre. Se non le vedi, chiudi e riapri la sessione sulla cartella `adi-gruppo3` (non su una cartella sopra o sotto).

La prima volta Claude Code chiede se ti fidi della cartella: rispondi di sì. Poi propone di installare due plugin ufficiali Anthropic, `frontend-design` e `superpowers`: accetta. Se non lo propone, scrivi a Claude: **"installa i plugin frontend-design e superpowers"**. Se hai installato anche Claude da terminale, puoi farlo tu con questi comandi (con la sola app desktop il comando `claude` nel terminale non esiste):

```bash
claude plugin install frontend-design@claude-plugins-official
```

```bash
claude plugin install superpowers@claude-plugins-official
```

| Skill | A cosa serve | Esempio di richiesta |
|---|---|---|
| `frontend-design` (plugin) | Scelte grafiche curate, niente aspetto "fatto con l'AI" | si attiva da sola quando chiedi interfacce |
| `superpowers` (plugin) | Metodo: progettare prima, verificare prima di dire "fatto" | si attiva da sola |
| `impeccable` | Progettare, criticare e rifinire pagine e componenti | `/impeccable` oppure "rifinisci la pagina museo.html" |
| `emil-design-eng` | Dettagli di interazione: hover, transizioni, micro-animazioni | "migliora le interazioni dei pulsanti" |
| `improve-animations`, `review-animations` | Migliorare e controllare le animazioni esistenti | "controlla le animazioni della home" |
| `find-animation-opportunities` | Trovare dove un'animazione aiuterebbe | "dove aggiungeresti animazioni in visita.html?" |
| `apple-design` | Movimento fluido e tipografia in stile Apple | "rendi più fluido il menu" |
| `fix-layout-shift` | Eliminare i salti della pagina mentre carica | "la pagina salta quando carica, sistemala" |
| `break-ui` | Mettere alla prova una pagina con testi lunghi, schermi piccoli, casi limite | "prova a rompere contatti.html" |
| `gsap-core`, `gsap-timeline`, `gsap-scrolltrigger`, `gsap-plugins`, `gsap-performance` | Animazioni GSAP (il sito usa GSAP) | "anima questa sezione allo scroll con GSAP" |
| `playwright-cli` | Claude apre il sito in un browser, fa screenshot e verifica | "apri il sito in locale e fai uno screenshot della home" |
| `seo-audit` | Controllo SEO: titoli, descrizioni, struttura | "fai un controllo SEO di museo.html" |
| `find-skills` | Trovare altre skill quando servono | "c'è una skill per…?" |

**Facoltativa:** `web-design-guidelines` (controlli di accessibilità di Vercel) non si può includere nel progetto per motivi di licenza. Se la vuoi, installala con Node.js:

```bash
npx skills add vercel-labs/agent-skills --skill web-design-guidelines -g -a claude-code -y
```

Su Windows, se PowerShell risponde "L'esecuzione di script è disabilitata nel sistema", scrivi una volta questo comando e poi riprova:

```powershell
Set-ExecutionPolicy -Scope CurrentUser RemoteSigned
```

In alternativa chiedi a Claude di eseguire il comando per te: a lui non viene bloccato.

**`playwright-cli`** ha bisogno anche del programma omonimo. Di solito Claude lo installa da solo la prima volta; se non lo fa, chiedi "installa playwright-cli" (il comando è `npm install -g @playwright/cli@latest`).

## 5. Ogni volta che lavori

1. Apri la cartella `adi-gruppo3` in Claude e scrivi: **"scarica gli aggiornamenti"** (Claude esegue `git pull`).
2. Chiedi le modifiche che vuoi, per esempio: "nella pagina museo.html aggiungi una sezione a tre colonne con la griglia Bootstrap".
3. Controlla in locale: "avvia il sito in locale" (oppure, dalla cartella `adi-gruppo3`, `python3 -m http.server 8000` su Mac e `python -m http.server 8000` su Windows, poi apri http://localhost:8000). Su Windows `python3` apre il Microsoft Store: usa `python`.
4. Quando hai finito: **"carica le mie modifiche su GitHub"** (Claude fa commit e push).
5. Dopo 1–2 minuti la modifica è sul sito online, per tutti.

## Regole del gruppo

- Prima di iniziare scarica sempre gli aggiornamenti; alla fine carica subito le modifiche.
- Dividetevi le pagine: due persone sulla stessa pagina nello stesso momento creano conflitti.
- `css/main.css` e `js/main.js` valgono per tutto il sito: avvisa il gruppo prima di cambiarli. Le regole nuove vanno in `css/style.css`.
- Layout nuovi con la griglia Bootstrap (`container` → `row` → `col-*`).
- Cambi un testo in italiano? Aggiorna anche la pagina inglese (`en-…html`).
