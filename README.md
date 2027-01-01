# Dokumentasjon av restaureringen av KNM Skrei

Norsk dokumentasjon av prosjektet for restaurering av maskinrommet på KNM Skrei. T18-37K-manualen er på engelsk.

## Bygging og forhåndsvisning

Installer Hugo 0.173.1 eller nyere, Go og Node.js 22 eller nyere. Kjør deretter:

```sh
npm ci
npm run build
npm run serve
```

npm-skriptene legger den lokale Dart Sass-kompilatoren i PATH. Det ferdige nettstedet havner i `public/`; lokal forhåndsvisning er på http://localhost:1313/.

Sett `baseURL` i `hugo.yaml` til den bekreftede offentlige adressen før publisering. For lokal utvikling brukes foreløpig `/`. Forhåndsvisninger på Netlify bruker adressen til den enkelte utrullingen. Det er ikke lagt til grunn noe offentlig domene eller noen adresse til kildekoden.

## Legge til dokumentasjon

Innholdet ligger i `content/no/`. Prosjektsidene ligger i `docs/prosjekt-no/`:

- `planer/`: ukeplaner og planer for periodene framover.
- `moter/`: møter og befaringer, ordnet etter dato.
- `hovedkomponenter/`: én side for hver av de 12 hovedkomponentene, inndelt etter Tjeld-håndboken. Nytt utstyr (STK) ligger under Kontrollrom og STK.
- `retningslinjer.md`: felles regler for arbeidet.

Oppgaver, milepæler og nyheter ligger i `data/`. Bildetekstene i galleriet ligger i `data/project_photos.json`.

De andre fanene endres sjelden:

- `docs/haandbok-Tjeld/`: Tjeld-håndboken, skannet. Teksten skal følge originalen og ikke rettes språklig.
- `docs/haandbok-Tjeld-tekniskedata/`: tallene fra håndboken, samlet i tabeller.
- `docs/T18_37K/`: Napier-manualen på engelsk.
- `docs/main-engines/`, `docs/images/` og `docs/references/`: om Deltic-motorene, bilder og referanser.

Hold observasjoner atskilt fra foreslått og utført arbeid.

## Slik legger du inn nytt i Prosjektet

| Jeg vil legge til | Gjør dette |
| --- | --- |
| Oppgave | Ny blokk i `data/oppgaver.yaml` |
| Milepæl | Ny blokk i `data/milepaeler.yaml` |
| Nyhet | Ny blokk i `data/nytt.yaml` |
| Ukeplan | `npm run ny:uke 2027-2` |
| Møte eller befaring | `npm run ny:mote 2027-02-25` |
| Annen plan | Ny fil i `planer/` |
| Status for en hovedkomponent | Endre `status` øverst i komponentens fil |

Skriv hver ting ett sted. Status, oppgavelisten, ukeplanene og møtesidene henter den derfra. Stier uten `content/` eller `data/` foran er under `content/no/docs/prosjekt-no/`.

### Ny oppgave

Legg til en blokk i `data/oppgaver.yaml`. Når noe er gjort, endrer du bare `status`.

```yaml
- oppgave: Foreslå hvem som overhaler generatorene
  hvem: Leif Rune Olsen
  status: åpen          # åpen, pågår, venter eller utført
  tema: [Elektrisk anlegg, Hjelpemotorer]   # én eller flere hovedkomponenter
  fra: 2026-12-10       # datoen for møtet, eller mandagen i ukeplanen
```

Oppgaven vises på Oppgaver, på sidene for hovedkomponentene, og på siden for møtet eller ukeplanen den kom fra. Oppgaver som pågår, følger med fra uke til uke.

Har teksten et kolon, må den stå i anførselstegn: `oppgave: "Kopiere manualer: tre av hver"`.

### Ny ukeplan

```bash
npm run ny:uke 2027-2
```

Kommandoen lager siden med tittel, datoer og overskrifter. Du skriver målene for uken. Møter og oppgaver kommer av seg selv.

### Ny plan

Lag en fil i `planer/`, for eksempel `planer/sommer-2027.md`. Den vises i menyen og på Planer-siden.

```yaml
---
title: "Sommer 2027"
weight: 30
description: "Kort om hva planen gjelder."
tema: [Hjelpemotorer]
---
```

### Nytt møte

```bash
npm run ny:mote 2027-02-25
```

Fyll inn sted, deltakere og agenda. Etter møtet skriver du referatet på samme side, og legger oppgavene i `data/oppgaver.yaml`. Dagen etter flyttes møtet fra Kommende til Gjennomført.

### Koble noe til en hovedkomponent

Skriv navnet på komponenten i `tema`, nøyaktig som i tittelen på siden. Det gjelder møter, ukeplaner, planer, oppgaver, milepæler og nyheter.

```yaml
tema: [Hovedmotorer, Propellarrangement]
```

Da vises det på komponentens side. Andre tema, som Asbest og Manualer, kan brukes i tillegg.

### Ny hovedkomponent

```bash
npm run ny:komponent "Ventilasjon"
```

Navnet kan ikke ha komma, for da virker ikke `tema`-listene. Sett `weight` for plassen i menyen, og legg komponenten inn i tabellen i `hovedkomponenter/_index.md` med artikkelen i Tjeld-håndboken. Bytter du navn på en komponent, må navnet også endres i `tema` der det er brukt.

### Ny milepæl

Legg til en blokk i `data/milepaeler.yaml`, for ting som ikke er møter.

```yaml
- dato: 2027-03-04
  slutt: 2027-03-07
  tittel: Besøk hos Deltic-miljøet i England
  tema: Hovedmotorer
```

### Status for en hovedkomponent

Endre `status` øverst i filen for komponenten, for eksempel `hovedkomponenter/hjelpemotorer/_index.md`. Statusen vises på Status, Hovedkomponenter og komponentens egen side.

```yaml
status: planlegges    # ikke startet, planlegges, pågår, venter eller utført
merknad: "Løft i april eller mai."   # vises bare på komponentens side, kan være tom
```

### Annen status

- **Kort status øverst på Status-siden:** endre `description` i `content/no/docs/prosjekt-no/_index.md`.
- **Siste nytt:** legg til en blokk i `data/nytt.yaml`.

Datoene regnes ut når nettstedet bygges. Lister som avhenger av dagens dato, endres derfor først ved neste bygg.

## Fagord

Bruk ordene fra Tjeld-håndboken i all tekst:

| Bruk | Ikke |
| --- | --- |
| V-gear | V-gir, V-drev |
| reverseringsgear, reduksjonsgear, fase-gear | reverseringsgir, reduksjonsgir, girhus, girkasse, fasingsgir |
| ekshaust, ekshausttermometer | eksos, pyrometer |
| brenselolje | drivstoff, diesel |
| kjølevæske (hovedmotorene), sjøvann | kjølevann |
| systemtank (i bruk), lagringstank (beholdning) | oljetank, lagertank |
| varmeveksler, oljekjøler, ferskvannskjøler | kjøler |
| startluft, startluftbeholder, luftkompressor | trykkluft, trykktank |
| clutch, clutchkobling, kileremmer | kobling, remdrift |
| kardanaksel, propellaksel | drivaksel, aksellinje |
| fundamentlabb | motorfeste |
| oppretting, rette opp | opplinjering, linjere |
| hovedtavle, kontrolltavle, instrumenttavle | panel |
| landtilkobling | landstrøm |
| akkumulator | batteri |
| maskinromsluke | maskinluke |
| brannslukning | brannslukking |
| sylinderblokk | bank, sylinderrekke |
| BHK | bhp, hk |

Unntak: det som står på skilt og instrumenter gjengis som det er («V-drive trykk», «Diesel trykk»). Det samme gjelder titler, sitater og tag-navn i STK. Ord som ikke finnes i håndboken, for eksempel turboblåser, følger Napier-manualen.

## Sjekk og publisering

1. Arbeid på en egen gren, og se på sidene lokalt med `npm run serve`.
2. Kjør `npm run build`. Bygget stopper hvis en `relref`-lenke peker på en side som ikke finnes.
3. Commit og push grenen. Flett til `main` først når sidene er sett gjennom.

## Bilder

Originalbildene ligger i `static/start/` og er utelatt fra filene som publiseres. Optimaliserte JPEG-filer (maks. 1 600 piksler) og miniatyrbilder (maks. 640 piksler) ligger i `static/images/skrei/`. De er laget med `sips` på macOS, med JPEG-kvalitet på henholdsvis 78 og 75. Ikke overskriv originalbildene. Legg til bekreftede datoer, komponentnavn og fotografkrediteringer når de er tilgjengelige.

## Tema og avhengigheter

Docsy er låst til v0.19.0 i `go.mod`. For å oppdatere temaets npm-avhengigheter etter en bevisst temaoppdatering kjører du `hugo mod npm pack` og deretter `npm install`. Sjekk inn den nye låsefilen sammen med endringene i avhengighetene.

Apache-2.0-lisensen er beholdt for startkoden. Avklar publiseringstillatelser og krediteringer for bilder og bidratte dokumenter før du legger til lisensopplysninger for dette materialet.
