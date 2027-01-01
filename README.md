# Dokumentasjon av restaureringen av KNM Skrei

Norsk dokumentasjon av prosjektet for restaurering av maskin- og elektrodetaljen på KNM Skrei. T18-37K-manualen er på engelsk.

## Bygging og forhåndsvisning

Installer Hugo 0.173.1 eller nyere, Go og Node.js 22 eller nyere. Kjør deretter:

```sh
npm ci
npm run build
npm run serve
```

npm-skriptene legger den lokale Dart Sass-kompilatoren i PATH. Det ferdige nettstedet havner i `public/`; lokal forhåndsvisning er på http://localhost:1313/.

Sett `baseURL` i `hugo.yaml` til den bekreftede offentlige adressen før publisering. For lokal utvikling brukes foreløpig `/`. Forhåndsvisninger på Netlify bruker adressen til den enkelte utrullingen. Det er ikke lagt til grunn noe offentlig domene eller noen adresse til kildekoden.

## Automatisk bygg

Lister som «Kommende» og «Hva skjer videre» regnes ut når nettstedet bygges. Netlify sjekker derfor hver natt kl. 03:00 UTC om dagens dato endrer noen av listene, og bygger bare når det trengs. Det er dagen etter et møte, en milepæl eller en ukeplan, og på nyttårsdag. Slik brukes ikke kvoten hos Netlify opp av bygg som ikke endrer noe. Blir et bygg ikke publisert, prøver Netlify høyst tre netter på rad.

- `layouts/home.bygg.json` lager `/bygg.json`, med byggedatoen og dagene listene endrer seg.
- `netlify/functions/nattbygg.mjs` leser filen og bestiller bygget.
- Tidspunktet står i `netlify.toml`.

Dette må settes opp én gang på Netlify:

1. Åpne prosjektet, gå til **Project configuration** og finn **Build hooks** (under Developer settings eller Continuous deployment). Velg **Add build hook**, lag en krok med navnet `Nattbygg` for grenen `main`, og kopier adressen.
2. Lag en miljøvariabel under **Project configuration → Environment variables**. Navnet er `BYGG_HOOK`, og verdien er adressen.
3. Publiser `main` på nytt, slik at funksjonen får variabelen.
4. Åpne `nattbygg` under **Functions**, og velg **Run now**. Loggen skal si «ingen lister endrer seg» eller «nytt bygg er bestilt».

Adressen til kroken er hemmelig, for alle som har den, kan starte bygg. Ikke legg den i kildekoden, som er offentlig.

## Oppdatere innholdet

**[oppdateringer.md](oppdateringer.md)** viser steg for steg hvordan du legger til og endrer oppgaver, planer, møter, referater, milepæler, nyheter og status. Der står også hvordan endringene sjekkes og publiseres.

## Slik er innholdet ordnet

Innholdet ligger i `content/no/`. Prosjektsidene ligger i `docs/prosjekt-no/`:

- `planer/`: ukeplaner og planer for periodene framover.
- `moter/`: møter og befaringer, ordnet etter dato. Agenda, oppgaver og referat står på samme side.
- `hovedkomponenter/`: én side for hver av de 12 hovedkomponentene, inndelt etter Tjeld-håndboken. Nytt utstyr (STK) ligger under Kontrollrom og STK.
- `_index.md`: Om prosjektet, som er forsiden: fartøyet og målet, samarbeidspartnere, deltakere, asbestprøver og retningslinjer.
- `status.md`: hva som skjer videre, åpne oppgaver, status per hovedkomponent og siste nytt.

Oppgaver, milepæler og nyheter ligger i `data/`. Bildetekstene i galleriet ligger i `data/project_photos.json`.

### Ukeplaner og planer framover

Begge ligger i `planer/`, men har hver sin liste på siden Planer:

- **Ukeplan:** hva som skjer og skal gjøres i en bestemt uke. Møter og oppgaver hentes inn av seg selv.
- **Plan framover:** hvordan et større arbeid eller en reise skal gjennomføres, uansett uke.

Feltet `loggslutt` øverst i filen skiller dem. En side med `loggslutt` er en ukeplan, og en side uten er en plan framover. Se [oppdateringer.md](oppdateringer.md#ukeplan-eller-plan-framover).

### Andre faner

De andre fanene endres sjelden:

- `docs/haandbok-Tjeld/`: Tjeld-håndboken, skannet. Teksten skal følge originalen og ikke rettes språklig.
- `docs/haandbok-Tjeld-tekniskedata/`: tallene fra håndboken, samlet i tabeller.
- `docs/T18_37K/`: Napier-manualen på engelsk.
- `docs/main-engines/`, `docs/images/` og `docs/references/`: om Deltic-motorene, bilder og referanser.

Hold observasjoner atskilt fra foreslått og utført arbeid.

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

## Bilder

Originalbildene ligger i `static/start/` og er utelatt fra filene som publiseres. Optimaliserte JPEG-filer (maks. 1 600 piksler) og miniatyrbilder (maks. 640 piksler) ligger i `static/images/skrei/`. De er laget med `sips` på macOS, med JPEG-kvalitet på henholdsvis 78 og 75. Ikke overskriv originalbildene. Legg til bekreftede datoer, komponentnavn og fotografkrediteringer når de er tilgjengelige.

## Tema og avhengigheter

Docsy er låst til v0.19.0 i `go.mod`. For å oppdatere temaets npm-avhengigheter etter en bevisst temaoppdatering kjører du `hugo mod npm pack` og deretter `npm install`. Sjekk inn den nye låsefilen sammen med endringene i avhengighetene.

Apache-2.0-lisensen er beholdt for startkoden. Avklar publiseringstillatelser og krediteringer for bilder og bidratte dokumenter før du legger til lisensopplysninger for dette materialet.
