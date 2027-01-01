# Slik oppdaterer du Prosjektet

Her står det hvordan du legger til nytt innhold og endrer det som finnes. Bygging og oppbygning av nettstedet står i [README.md](README.md).

- [Finn det du skal gjøre](#finn-det-du-skal-gjøre)
- [Arbeidsgangen](#arbeidsgangen)
- [Oppgaver](#oppgaver)
- [Ukeplan eller plan framover?](#ukeplan-eller-plan-framover)
- [Ukeplaner](#ukeplaner)
- [Planer framover](#planer-framover)
- [Møter og befaringer](#møter-og-befaringer)
- [Referat](#referat)
- [Milepæler](#milepæler)
- [Siste nytt og kort status](#siste-nytt-og-kort-status)
- [Hovedkomponenter](#hovedkomponenter)
- [Tema: koble noe til en hovedkomponent](#tema-koble-noe-til-en-hovedkomponent)
- [Lenker, bilder og vedlegg](#lenker-bilder-og-vedlegg)
- [Når noe ikke vises](#når-noe-ikke-vises)

## Finn det du skal gjøre

| Jeg vil | Gjør dette |
| --- | --- |
| legge til en oppgave | Ny blokk i `data/oppgaver.yaml` |
| melde en oppgave som gjort | Endre `status` på oppgaven til `utført` |
| lage en ukeplan | `npm run ny:uke 2027-2` |
| lage en større plan | Ny fil i `planer/` |
| kalle inn til møte eller befaring | `npm run ny:mote 2027-02-25` |
| skrive referat | Under `## Referat` på siden for møtet |
| legge til en milepæl | Ny blokk i `data/milepaeler.yaml` |
| legge til en nyhet | Ny blokk i `data/nytt.yaml` |
| endre status for en hovedkomponent | Endre `status` øverst i filen for komponenten |
| endre deltakere, samarbeidspartnere eller retningslinjer | Endre Om prosjektet, `content/no/docs/prosjekt-no/_index.md` |
| lage en ny hovedkomponent | `npm run ny:komponent "Ventilasjon"` |

Mappene `planer/`, `moter/` og `hovedkomponenter/` ligger i `content/no/docs/prosjekt-no/`. Mappen `data/` ligger øverst i prosjektet.

**Skriv hver ting ett sted.** En oppgave står bare i `data/oppgaver.yaml`, og et møte bare på sin egen side. Listene på Status, Oppgaver, ukeplanene og komponentsidene lages av dette.

Det som står mellom `---` øverst i en fil, kalles *toppfeltene* her. De styrer tittel, dato og hvor siden vises.

## Arbeidsgangen

1. Arbeid på en egen gren, for eksempel `endringer`.
2. Start forhåndsvisningen med `npm run serve`, og åpne <http://localhost:1313/>. Siden oppdateres når du lagrer.
3. Gjør endringene, og se på sidene de gjelder.
4. Kjør `npm run build`. Les advarslene (`WARN`). Feil (`ERROR`) stopper bygget.
5. Commit grenen, og push når sidene er sett gjennom lokalt. Flett til `main` til slutt.

Datoene regnes ut når nettstedet bygges. Et møte flyttes derfor fra Kommende til Gjennomført først når `main` publiseres etter møtedagen. Har du ikke andre endringer, velger du **Trigger deploy** under **Deploys** på Netlify.

Saml endringene på grenen, og flett til `main` når du er ferdig for dagen. Hver publisering bruker av kvoten på Netlify, som deles av alle nettstedene på kontoen.

## Oppgaver

### Legge til

Legg en blokk i `data/oppgaver.yaml`:

```yaml
- oppgave: Foreslå hvem som overhaler generatorene
  hvem: Leif Rune Olsen
  status: åpen
  tema: [Elektrisk anlegg, Hjelpemotorer]
  fra: 2026-12-10
```

| Felt | Forklaring |
| --- | --- |
| `oppgave` | Hva som skal gjøres. Må fylles ut |
| `hvem` | Ansvarlig. Uten dette står det «Ikke satt» |
| `status` | `åpen`, `pågår`, `venter` eller `utført`. Må fylles ut |
| `tema` | Én eller flere hovedkomponenter, se [Tema](#tema-koble-noe-til-en-hovedkomponent) |
| `fra` | Datoen for møtet, eller første dag i ukeplanen, der oppgaven kom fra |

Datoen i `fra` må være den samme som `loggdato` på en møteside eller ukeplan. Da får oppgaven en lenke dit. Kom oppgaven ikke fra et møte eller en ukeplan, utelater du `fra`.

Har teksten et kolon, må den stå i anførselstegn: `oppgave: "Kopiere manualer: tre av hver"`.

### Oppdatere

Endre `status`, `hvem` eller teksten i den samme blokken. La utførte oppgaver stå, slik at historikken er hel.

### Hvor oppgaven vises

- på Oppgaver
- på sidene for hovedkomponentene i `tema`
- på møtet den kom fra
- på ukeplanen for uken `fra` ligger i
- på ukeplaner som ikke er over, så lenge oppgaven har status `pågår`

## Ukeplan eller plan framover?

Begge ligger i `planer/` og vises på siden Planer.

- **Ukeplan:** Hva skjer, og hva skal gjøres, *denne uken*?
- **Plan framover:** Hvordan skal et større arbeid eller en reise gjennomføres, *uansett uke*?

Eksempel: «Vinter og våren 2027» beskriver steg for steg hvordan propellakslene trekkes. Ukeplanen sier at arbeidet planlegges denne uken, og lenker til planen.

Feltet **`loggslutt`** avgjør hvor siden havner. Har siden `loggslutt`, er den en ukeplan. Har den det ikke, er den en plan framover. Navnet på filen har ingen betydning for dette.

| | Ukeplan | Plan framover |
| --- | --- | --- |
| Lages med | `npm run ny:uke 2027-2` | Ny fil for hånd |
| `loggdato` og `loggslutt` | Begge må være med | Ingen av dem |
| Rekkefølge på Planer | Nyeste først | Lavest `weight` først |
| `{{< hendelser >}}` viser | Møter og milepæler i uken | Alle møter og milepæler framover |
| `{{< oppgaver >}}` viser | Oppgavene for uken | Virker ikke, og stopper bygget |
| Når tiden er ute | Blir stående som logg | Oppdateres til arbeidet er gjort |

## Ukeplaner

### Lage ny

```bash
npm run ny:uke 2027-2
```

Kommandoen lager `planer/2027-uke-2/_index.md` med tittel, datoer og overskrifter. Deretter:

1. Skriv målene under `## Mål for uken`.
2. Fyll ut `tema` med hovedkomponentene uken gjelder.
3. Skriv en kort `description`. Den vises i listen på Planer.
4. Lenk til planen framover når arbeidet er beskrevet der.

Møter, milepæler og oppgaver kommer av seg selv. Ikke skriv dem inn på siden.

### Oppdatere

Endre teksten på siden. Skal planen gjelde to uker, flytter du `loggslutt` til den siste dagen og retter `title`, `linkTitle` og `description`. Ikke endre `loggdato` uten også å endre `fra` på oppgavene som viser til den.

## Planer framover

### Lage ny

Lag en fil i `planer/`, for eksempel `planer/sommer-2027.md`:

```yaml
---
title: "Plan for sommeren 2027"
linkTitle: "Sommeren 2027"
weight: 30
description: "Kort om hva planen gjelder."
tema: [Hjelpemotorer]
---
```

Skriv planen under toppfeltene. `linkTitle` er det korte navnet i menyen. `weight` bestemmer rekkefølgen. Planen vises på Planer og på sidene for komponentene i `tema`.

### Oppdatere

Endre teksten på siden. Nummererte arbeidssteg kan stå i planen. Når noen får ansvaret for et steg, legger du det også inn som oppgave i `data/oppgaver.yaml`, slik at det kan følges opp.

## Møter og befaringer

Alt om et møte står på én side: agenda, oppgaver, referat og vedlegg.

### Før møtet

```bash
npm run ny:mote 2027-02-25
```

Kommandoen lager `moter/2027-02-25/_index.md`. Deretter:

1. Fyll ut klokkeslett, sted og deltakere i tabellen.
2. Skriv agendaen.
3. Fyll ut `tema`.
4. Skriv i `description` hva møtet gjelder, med sted og klokkeslett. Teksten vises i listen over møter.
5. Er det en befaring, retter du `title`, for eksempel til «Befaring med Engelsviken Slipp 7. januar 2027».

Møtet vises på Møter, på ukeplanen for den uken og på sidene for komponentene i `tema`. Ikke legg det inn som milepæl.

### Flytte møtet til en ny dato

1. Gi mappen nytt navn, for eksempel fra `2027-02-25` til `2027-03-11`.
2. Rett `loggdato`, `title`, `linkTitle` og datoen i tabellen.
3. Rett `fra` på oppgaver som viser til den gamle datoen.
4. Kjør `npm run build`. Det stopper hvis andre sider lenker til den gamle adressen med `relref`.

## Referat

Referatet skrives på **samme side som møtet**, under `## Referat`. Da har agenda, oppgaver og referat samme adresse, og møtet kan ikke skilles fra referatet sitt.

1. Åpne siden for møtet, for eksempel `moter/2027-01-28/_index.md`.
2. Rett deltakerlisten til dem som faktisk møtte.
3. Skriv referatet under `## Referat`. Sider laget med `npm run ny:mote` har malen ferdig der, men skjult. Slett «Skrives etter møtet.», linjen som begynner med `<!-- MAL FOR REFERAT`, og linjen `-->` nederst. Da vises malen, og du kan fylle den ut. Mangler siden malen, kopierer du den under.
4. Legg oppgavene i `data/oppgaver.yaml`, med datoen for møtet i `fra`. De kommer da fram under «Oppgaver fra møtet». Ikke gjenta dem i referatet.
5. Endre `description` til det viktigste som ble bestemt. Den vises i listen over møter og i Siste nytt.

Bruk de samme numrene som i agendaen. Skriv hva som ble bestemt, ikke alt som ble sagt:

```markdown
## Referat

*Utkast: Referatet er ikke godkjent ennå.*

### Kort sagt

- Det viktigste som ble bestemt, i to til fire punkter.

### 1. Godkjenning av forrige referat

Godkjent uten merknader.

### 2. Hovedmotorer

Hva som ble tatt opp, i noen få setninger.

**Vedtak:** Hva som ble bestemt.

### Neste møte

Dato, klokkeslett og sted.
```

Slett utkastlinjen når referatet er godkjent, vanligvis på neste møte. Lenk til referatet fra agendaen for det møtet:

```markdown
[referatet fra 28. januar 2027]({{< relref "/docs/prosjekt-no/moter/2027-01-28/_index.md" >}}#referat)
```

**Endringer etter godkjenning:** Ikke skriv om det som ble bestemt. Legg til en datert merknad, for eksempel `*Merknad mars 2027: Løftet er flyttet til mai.*`

**Lange innspill etter møtet** kan stå på en egen side i møtemappen, slik som `moter/2026-12-10/innspill/index.md`. Lenk til den fra møtesiden.

**Signert referat eller andre vedlegg** legges ved som PDF, se [Vedlegg](#vedlegg). Skriv likevel referatet på siden, slik at det kan søkes i.

Ikke publiser telefonnumre, e-postadresser eller andre personlige opplysninger uten samtykke.

## Milepæler

Milepæler er hendelser som ikke er møter. Legg en blokk i `data/milepaeler.yaml`:

```yaml
- dato: 2027-04-01
  slutt: 2027-05-31
  vis: April/mai
  tittel: Løft av hjelpemotorer og generatorer
  tekst: Nordic Crane trenger omtrent én ukes varsel.
  tema: [Hjelpemotorer, Elektrisk anlegg]
  lenke: /docs/prosjekt-no/planer/var-2027.md
```

Bare `dato` og `tittel` må være med. `vis` erstatter datoen når tidspunktet er omtrentlig. Blir tidspunktet endret, retter du `dato`, `slutt` og `vis` i den samme blokken.

## Siste nytt og kort status

Legg nyheten i `data/nytt.yaml`:

```yaml
- dato: 2026-12-28
  tittel: Asbest ikke påvist
  tekst: Prøvene fra maskinrommet og styremaskinrommet er negative.
  tema: [Ekshaust og lufttilførsel, Asbest]
  lenke: /docs/prosjekt-no/_index.md#asbestprover
```

`tekst`, `tema` og `lenke` kan utelates. Siste nytt viser de fire nyeste sakene. Gjennomførte møter kommer med av seg selv.

Den korte statusen øverst på Status-siden er `description` i `content/no/docs/prosjekt-no/status.md`.

## Hovedkomponenter

### Endre status

Endre toppfeltene i filen for komponenten, for eksempel `hovedkomponenter/hjelpemotorer/_index.md`:

```yaml
status: planlegges
merknad: "Løft i april eller mai."
```

`status` er `ikke startet`, `planlegges`, `pågår`, `venter` eller `utført`. Den vises på Status, på Hovedkomponenter og på siden for komponenten. `merknad` vises bare på siden for komponenten, og kan være tom.

### Lage ny

```bash
npm run ny:komponent "Ventilasjon"
```

1. Sett `weight` for plassen i menyen.
2. Skriv `description` og tekniske data.
3. Legg komponenten inn i tabellen i `hovedkomponenter/_index.md`, med artikkelen i Tjeld-håndboken.

Navnet kan ikke ha komma, for da virker ikke `tema`-listene. Bytter du navn på en komponent, må navnet også endres i `tema` alle steder det er brukt.

## Tema: koble noe til en hovedkomponent

Skriv navnet på komponenten i `tema`, nøyaktig som i tittelen på siden for komponenten:

```yaml
tema: [Hovedmotorer, Propellarrangement]
```

Da vises det på siden for komponenten. Det gjelder møter, ukeplaner, planer, oppgaver, milepæler og nyheter. Andre tema, som Asbest og Manualer, kan brukes i tillegg.

## Lenker, bilder og vedlegg

### Lenke til en annen side

```markdown
[planen for våren 2027]({{< relref "/docs/prosjekt-no/planer/var-2027.md" >}})
```

Bygget stopper hvis siden ikke finnes. I `data/` skriver du bare stien i `lenke`, uten `relref`.

### Bilder

Bildene ligger i `static/images/skrei/`, og settes inn slik:

```markdown
![KNM Skrei på land i hangaren](/images/skrei/IMG_2373.jpg)
```

Nytt bilde i galleriet:

1. Legg originalen i `static/start/`. Ikke overskriv originalbilder.
2. Lag et bilde på høyst 1 600 piksler:

   ```bash
   sips -s format jpeg -s formatOptions 78 -Z 1600 static/start/IMG_1234.jpeg --out static/images/skrei/IMG_1234.jpg
   ```

3. Lag et miniatyrbilde på høyst 640 piksler:

   ```bash
   sips -s format jpeg -s formatOptions 75 -Z 640 static/start/IMG_1234.jpeg --out static/images/skrei/IMG_1234-thumb.jpg
   ```

4. Legg `id` og `caption` i `data/project_photos.json`. `id` er filnavnet uten filendelse, for eksempel `IMG_1234`.

### Vedlegg

Legg PDF-en i en mappe under `static/`, for eksempel `static/moter/2027-01-28/referat.pdf`, og lenk til den uten `static`:

```markdown
[Signert referat (PDF)](/moter/2027-01-28/referat.pdf)
```

Alt i `static/`, unntatt originalbildene i `static/start/`, blir offentlig når nettstedet publiseres.

## Når noe ikke vises

| Problem | Årsak |
| --- | --- |
| Ukeplanen står under Planer framover | `loggslutt` mangler |
| Møtet mangler i listene | `loggdato` mangler |
| Møtet står fortsatt under Kommende | Nettstedet er ikke bygget etter møtedagen. Publiser `main` på nytt |
| Oppgaven mangler på møtet | `fra` er ikke lik `loggdato` på møtet |
| Noe mangler på siden for en komponent | Navnet i `tema` er ikke likt tittelen på komponenten |
| «Ukjent status» stopper bygget | Skrivefeil i `status` |
| «trenger «alle» eller «apne»» stopper bygget | `{{< oppgaver >}}` er brukt på en side uten `loggdato` |
| Feil i en fil i `data/` | Ofte et kolon i en tekst uten anførselstegn, eller feil innrykk |
