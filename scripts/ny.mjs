// Lager en ny ukeplan, møteside eller hovedkomponent under content/no/docs/prosjekt-no/.
// Bruk: npm run ny:uke 2027-2   eller   npm run ny:mote 2027-02-25   eller   npm run ny:komponent "Ventilasjon"
import { existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { dirname, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const base = resolve(root, 'content/no/docs/prosjekt-no');
const DAG = 86_400_000;
const MND = ['januar', 'februar', 'mars', 'april', 'mai', 'juni', 'juli', 'august', 'september', 'oktober', 'november', 'desember'];
const UKEDAG = ['Søndag', 'Mandag', 'Tirsdag', 'Onsdag', 'Torsdag', 'Fredag', 'Lørdag'];

const avbryt = (tekst) => { console.error(tekst); process.exit(1); };
const iso = (d) => d.toISOString().slice(0, 10);
const lang = (d) => `${d.getUTCDate()}. ${MND[d.getUTCMonth()]} ${d.getUTCFullYear()}`;
// Nyeste side får lavest vekt og kommer øverst i menyen.
const vekt = (d) => 9999 - Math.round((d - Date.UTC(2026, 0, 1)) / DAG);

function periode(a, b) {
  if (a.getUTCFullYear() !== b.getUTCFullYear()) return `${lang(a)}–${lang(b)}`;
  if (a.getUTCMonth() !== b.getUTCMonth()) return `${a.getUTCDate()}. ${MND[a.getUTCMonth()]}–${lang(b)}`;
  return `${a.getUTCDate()}.–${lang(b)}`;
}

// Mandag i ISO-uken
function mandag(ar, uke) {
  const fjerde = new Date(Date.UTC(ar, 0, 4));
  return new Date(fjerde.getTime() + ((uke - 1) * 7 - ((fjerde.getUTCDay() + 6) % 7)) * DAG);
}

function skriv(mappe, innhold) {
  const fil = resolve(base, mappe, '_index.md');
  if (existsSync(fil)) avbryt(`Finnes allerede, og er ikke endret: ${relative(root, fil)}`);
  mkdirSync(dirname(fil), { recursive: true });
  writeFileSync(fil, innhold);
  console.log(`Laget ${relative(root, fil)}`);
}

const [type, verdi = ''] = process.argv.slice(2);

if (type === 'uke') {
  const m = verdi.match(/^(\d{4})-(?:uke-)?(\d{1,2})$/);
  if (!m) avbryt('Skriv år og ukenummer, for eksempel: npm run ny:uke 2027-2');
  const [ar, uke] = [Number(m[1]), Number(m[2])];
  const fra = mandag(ar, uke);
  if (uke < 1 || fra >= mandag(ar + 1, 1)) avbryt(`${ar} har ikke uke ${uke}.`);
  const til = new Date(fra.getTime() + 6 * DAG);
  skriv(`planer/${ar}-uke-${uke}`, `---
title: "Uke ${uke}, ${periode(fra, til)}"
linkTitle: "Uke ${uke} (${ar})"
weight: ${vekt(fra)}
description: "Plan for uke ${uke}, ${ar}."
loggdato: "${iso(fra)}"
loggslutt: "${iso(til)}"
tema: []
---

## Dette skjer

{{< hendelser >}}

## Mål for uken

- 

## Oppgaver denne uken

{{< oppgaver >}}
`);
} else if (type === 'mote') {
  const d = new Date(`${verdi}T00:00:00Z`);
  if (!/^\d{4}-\d{2}-\d{2}$/.test(verdi) || Number.isNaN(d.getTime()) || iso(d) !== verdi) {
    avbryt('Skriv datoen som ÅÅÅÅ-MM-DD, for eksempel: npm run ny:mote 2027-02-25');
  }
  skriv(`moter/${verdi}`, `---
title: "Prosjektmøte ${lang(d)}"
linkTitle: "${lang(d)}"
weight: ${vekt(d)}
description: "Agenda og referat."
loggdato: "${verdi}"
tema: []
---

| | |
|---|---|
| **Dato** | ${UKEDAG[d.getUTCDay()]} ${lang(d)}, kl. 00:00–00:00 |
| **Sted** |  |
| **Deltakere** |  |

## Agenda

1. 

## Oppgaver fra møtet

{{< oppgaver >}}

## Referat

Skrives etter møtet.

<!-- MAL FOR REFERAT: Etter møtet sletter du «Skrives etter møtet.», denne linjen og linjen med pilen nederst.

*Utkast: Referatet er ikke godkjent ennå.*

### Kort sagt

- Det viktigste som ble bestemt, i to til fire punkter.

### 1. Første punkt på agendaen

Hva som ble tatt opp, i noen få setninger.

**Vedtak:** Hva som ble bestemt.

### Neste møte

Dato, klokkeslett og sted.

-->
`);
} else if (type === 'komponent') {
  const navn = process.argv.slice(3).join(' ').trim();
  const mappe = navn.toLowerCase().replaceAll('æ', 'ae').replaceAll('ø', 'o').replaceAll('å', 'a')
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  if (!mappe || /["\\]/.test(navn)) avbryt('Skriv navnet på komponenten, for eksempel: npm run ny:komponent "Ventilasjon"');
  skriv(`hovedkomponenter/${mappe}`, `---
title: "${navn}"
weight: 500
description: ""
# Status: ikke startet, planlegges, pågår, venter eller utført
status: ikke startet
merknad: ""
no_list: true
---

{{% komponent %}}

## Tekniske data

`);
} else {
  avbryt('Bruk: npm run ny:uke 2027-2 eller npm run ny:mote 2027-02-25, eller npm run ny:komponent "Ventilasjon"');
}
