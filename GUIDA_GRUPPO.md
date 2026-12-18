# Guida per il gruppo — come iniziare a lavorare sul sito

Sito online: https://fiorefabrimarinelli16-dev.github.io/adi-gruppo3/
Repository: https://github.com/fiorefabrimarinelli16-dev/adi-gruppo3

## 1. Accetta l'invito (una volta sola)

1. Accedi a https://github.com con il tuo account.
2. Apri la mail "fiorefabrimarinelli16-dev invited you to fiorefabrimarinelli16-dev/adi-gruppo3" e clicca **View invitation**.
   Se non trovi la mail, apri direttamente: https://github.com/fiorefabrimarinelli16-dev/adi-gruppo3/invitations
3. Clicca **Accept invitation**. L'invito scade dopo 7 giorni: se è scaduto, chiedi a Fiorenzo di rimandarlo.

## 2. Prepara il computer (una volta sola)

1. Installa Claude: l'app desktop da https://claude.ai/download (scheda **Code**), oppure Claude Code da terminale (https://claude.com/claude-code). Accedi con il **tuo** account Claude.
2. Installa Git e GitHub CLI:
   - **Mac**: apri il Terminale e scrivi `xcode-select --install`, poi installa Homebrew da https://brew.sh e scrivi `brew install gh`.
   - **Windows**: installa Git da https://git-scm.com/download/win e GitHub CLI da https://cli.github.com.
3. Installa Node.js (versione LTS) da https://nodejs.org: serve per installare le skill.
4. Collega GitHub al computer. Nel terminale scrivi:

   ```bash
   gh auth login
   ```

   Scegli: GitHub.com → HTTPS → Yes (autentica Git) → Login with a web browser. Copia il codice e conferma nel browser.

## 3. Scarica la cartella del sito (una volta sola)

**Non usare una cartella copiata o mandata via WhatsApp/Drive/zip**: non sarebbe collegata a GitHub e le tue modifiche non arriverebbero agli altri. Scaricala così:

```bash
cd ~/Desktop
gh repo clone fiorefabrimarinelli16-dev/adi-gruppo3
```

Ora sul Desktop c'è la cartella `adi-gruppo3`. Aprila in Claude (app: **Code** → scegli la cartella; terminale: `cd ~/Desktop/adi-gruppo3` e poi `claude`).
Claude legge da solo il file `CLAUDE.md` con le regole del progetto (Git, struttura, griglia Bootstrap).

## 4. Installa le skill per fare un buon sito (una volta sola)

Le skill sono istruzioni extra che rendono Claude più bravo in un compito. Si installano una volta e valgono in tutte le chat.
Lancia questi comandi nel terminale (non dentro Claude). Dopo, chiudi e riapri Claude.

**Plugin ufficiali Anthropic**

```bash
claude plugin install frontend-design@claude-plugins-official
```

```bash
claude plugin install superpowers@claude-plugins-official
```

- `frontend-design`: scelte grafiche curate, evita l'aspetto "fatto con l'AI". Si attiva da sola quando chiedi interfacce.
- `superpowers`: metodo di lavoro (progettare prima di scrivere codice, verificare prima di dire "fatto"). Si attiva da sola.

**Skill per design, accessibilità e animazioni**

```bash
npx skills add pbakaus/impeccable --skill impeccable -g -a claude-code -y
```

```bash
npx skills add vercel-labs/agent-skills --skill web-design-guidelines -g -a claude-code -y
```

```bash
npx skills add emilkowalski/skill --skill emil-design-eng -g -a claude-code -y
```

```bash
npx skills add greensock/gsap-skills --skill gsap-core -g -a claude-code -y
```

```bash
npx skills add greensock/gsap-skills --skill gsap-scrolltrigger -g -a claude-code -y
```

```bash
npx skills add microsoft/playwright-cli --skill playwright-cli -g -a claude-code -y
```

```bash
npx skills add vercel-labs/skills --skill find-skills -g -a claude-code -y
```

| Skill | A cosa serve | Come si usa |
|---|---|---|
| `impeccable` | Progettare, criticare e rifinire pagine e componenti | `/impeccable` oppure "rifinisci la pagina museo.html" |
| `web-design-guidelines` | Controllo di accessibilità e buone pratiche UI | `/web-design-guidelines` oppure "controlla museo.html con le linee guida web" |
| `emil-design-eng` | Dettagli di interazione: hover, transizioni, micro-animazioni | "migliora le interazioni dei pulsanti" |
| `gsap-core`, `gsap-scrolltrigger` | Animazioni GSAP e animazioni allo scroll (il sito usa GSAP) | "anima questa sezione allo scroll con GSAP" |
| `playwright-cli` | Claude apre il sito in un browser, fa screenshot e controlla che funzioni | "apri il sito in locale e fai uno screenshot della home" |
| `find-skills` | Trova altre skill quando servono | "c'è una skill per…?" |

Se un comando `npx` chiede conferma, rispondi `y`. In alternativa puoi dire al tuo Claude: "installa a livello utente le skill elencate in GUIDA_GRUPPO.md".

## 5. Ogni volta che lavori

1. Apri la cartella `adi-gruppo3` in Claude e scrivi: **"scarica gli aggiornamenti"** (Claude esegue `git pull`).
2. Chiedi le modifiche che vuoi, per esempio: "nella pagina museo.html aggiungi una sezione a tre colonne con la griglia Bootstrap".
3. Controlla in locale: "avvia il sito in locale" (oppure `python3 -m http.server 8000` e apri http://localhost:8000).
4. Quando hai finito: **"carica le mie modifiche su GitHub"** (Claude fa commit e push).
5. Dopo 1–2 minuti la modifica è sul sito online, per tutti.

## Regole del gruppo

- Prima di iniziare scarica sempre gli aggiornamenti; alla fine carica subito le modifiche.
- Dividetevi le pagine: due persone sulla stessa pagina nello stesso momento creano conflitti.
- `css/main.css` e `js/main.js` valgono per tutto il sito: avvisa il gruppo prima di cambiarli. Le regole nuove vanno in `css/style.css`.
- Layout nuovi con la griglia Bootstrap (`container` → `row` → `col-*`).
- Cambi un testo in italiano? Aggiorna anche la pagina inglese (`en-…html`).
