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
- `hovedkomponenter/`: én side per hovedkomponent.
- `retningslinjer.md`: felles regler for arbeidet.

Oppgaver, milepæler og nyheter ligger i `data/`. Hver hovedkomponent har en side under `hovedkomponenter/`, med egne steg og status i front matter. Nye sider lages med:

```sh
npm run ny:uke 2027-2
npm run ny:mote 2027-02-25
npm run ny:komponent "Drivstoffanlegg"
```

Se `content/no/docs/prosjekt-no/nytt.md` for hele veiledningen. Lister som avhenger av dagens dato, beregnes når nettstedet bygges.

Hold observasjoner atskilt fra foreslått og utført arbeid.

## Bilder

Originalbildene ligger i `static/start/` og er utelatt fra filene som publiseres. Optimaliserte JPEG-filer (maks. 1 600 piksler) og miniatyrbilder (maks. 640 piksler) ligger i `static/images/skrei/`. De er laget med `sips` på macOS, med JPEG-kvalitet på henholdsvis 78 og 75. Ikke overskriv originalbildene. Legg til bekreftede datoer, komponentnavn og fotografkrediteringer når de er tilgjengelige.

## Tema og avhengigheter

Docsy er låst til v0.19.0 i `go.mod`. For å oppdatere temaets npm-avhengigheter etter en bevisst temaoppdatering kjører du `hugo mod npm pack` og deretter `npm install`. Sjekk inn den nye låsefilen sammen med endringene i avhengighetene.

Apache-2.0-lisensen er beholdt for startkoden. Avklar publiseringstillatelser og krediteringer for bilder og bidratte dokumenter før du legger til lisensopplysninger for dette materialet.
