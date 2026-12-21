# Dokumentasjon av restaureringen av KNM Skrei

Norsk dokumentasjon av prosjektet for restaurering av maskinrommet på KNM Skrei. T18-37K-manualen er på engelsk.

## Bygging og forhåndsvisning

Installer Hugo Extended 0.169.0 (minst 0.164.0), Go og Node.js 22 eller nyere. Kjør deretter:

```sh
npm ci
npm run build
npm run serve
```

npm-skriptene legger den lokale Dart Sass-kompilatoren i PATH. Det ferdige nettstedet havner i `public/`; lokal forhåndsvisning er på http://localhost:1313/.

Sett `baseURL` i `hugo.yaml` til den bekreftede offentlige adressen før publisering. For lokal utvikling brukes foreløpig `/`. Forhåndsvisninger på Netlify bruker adressen til den enkelte utrullingen. Det er ikke lagt til grunn noe offentlig domene eller noen adresse til kildekoden.

## Legge til dokumentasjon

Innholdet ligger i `content/en/`. Mappen har beholdt navnet sitt, selv om innholdet er på norsk. Delen `docs/prosjekt-no/` inneholder foreslått arbeidsomfang og planer. Legg til daterte Markdown-sider under `docs/prosjekt-no/` etter hvert som arbeidet skrider frem, med tittel, dato, beskrivelse og kildebilder eller referanser. Hold observasjoner atskilt fra foreslått og utført arbeid.

## Bilder

Originalbildene ligger i `static/start/` og er utelatt fra filene som publiseres. Optimaliserte JPEG-filer (maks. 1 600 piksler) og miniatyrbilder (maks. 640 piksler) ligger i `static/images/skrei/`. De er laget med `sips` på macOS, med JPEG-kvalitet på henholdsvis 78 og 75. Ikke overskriv originalbildene. Legg til bekreftede datoer, komponentnavn og fotografkrediteringer når de er tilgjengelige.

## Tema og avhengigheter

Docsy er låst til v0.18.1 i `go.mod`. For å oppdatere temaets npm-avhengigheter etter en bevisst temaoppdatering kjører du `hugo mod npm pack` og deretter `npm install`. Sjekk inn den nye låsefilen sammen med endringene i avhengighetene.

Apache-2.0-lisensen er beholdt for startkoden. Avklar publiseringstillatelser og krediteringer for bilder og bidratte dokumenter før du legger til lisensopplysninger for dette materialet.
