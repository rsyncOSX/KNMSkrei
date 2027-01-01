---
title: "Isolasjonsmåling og inspeksjon av tavler"
linkTitle: "Isolasjonsmåling"
weight: 10
description: "Sjekklister, testspenning og måleprotokoll for det elektriske anlegget."
tema: [Hovedtavle, Generatorer, Transformatorer, 24 V-anlegg]
---

## Før måling
- [ ] Foto og merking av tavlefronter, baksider, klemmer og kabler.
- [ ] Logg temperatur og relativ fuktighet før hver måleøkt.
- [ ] Visuell kontroll: fukt, salt, irr, korrosjon, skadedyr, løse deler.
- [ ] Kontroll av kabelgjennomføringer i skott.
- [ ] Asbestprøver av relevante materialer i tavlene før rengjøring. Asbestprøvene er negative, se [prøvesvarene]({{< relref "/docs/prosjekt-no/_index.md" >}}#asbestprover).

## Inspeksjon
- [ ] Samleskinner, skjøter og isolatorer: misfarging, oksidering, krypestrømspor, løse bolter.
- [ ] Sikringsholdere og pakkebrytere: kontakter, mekanikk, merking og sikringsstørrelser.
- [ ] Instrumenter: volt-, ampere-, kW-, Hz-målere, synkroniseringsinstrument og jordvoltmetre.
- [ ] Transformatorer 440/220 V og 440/115 V, likeretter og trinnkobler.
- [ ] Batterier, batterikasse og ventilasjon.

## Testspenning
Testspenningen fastsettes av elektriker med marin erfaring. Som utgangspunkt brukes vanlig praksis (IEC 60364-6):

| Nett | Foreslått testspenning (DC) | Referanseverdi, minimum |
| :--- | :--- | :--- |
| 24 V DC | 250 V | 0,5 MΩ |
| 115 V og 220 V AC | 500 V | 1,0 MΩ |
| 440 V AC | 500 V | 1,0 MΩ |

Referanseverdiene gjelder nye anlegg og må vurderes for et gammelt skipsanlegg. Gjeldende krav for Skrei avklares.

**Koble fra følsomme komponenter** før måling: spenningsregulatorer, likeretter, instrumenter og STK-moduler.

## Måling
* **Generatorer:** vikling mot ramme, fase mot fase; magnetisering med lav testspenning. Registrer 1-minuttsverdi og eventuelt polarisasjonsindeks.
* **440 V:** alle faser mot jord og mot hverandre, med kursene åpne.
* **220 V og 115 V:** transformatorer primær–sekundær og mot jord; kurser med laster frakoblet.
* **24 V:** pluss og minus mot jord, med batteri og likeretter frakoblet. Kontroller at returen er isolert.

## Måleprotokoll og vurdering

| Kurs / utstyr | Nett | Testspenning | Temp. / % RF | MΩ etter 1 min | Vurdering |
| :--- | :--- | :--- | :--- | :--- | :--- |
| `GEN-1 (HANSA)` | 440 V | | | | |
| `GEN-2 (HANSA)` | 440 V | | | | |
| `HOVEDSKINNE-440` | 440 V | | | | |
| `TRAFO-440/220` | 220 V | | | | |
| `TRAFO-440/115` | 115 V | | | | |
| `DC-24V` | 24 V | | | | |

* **Godkjent og stabil:** behold og restaurer.
* **Svak / fuktpåvirket:** tørk under kontroll og mål på nytt. Planlegg utskifting hvis verdiene ikke tar seg opp.
* **Feilet, eller sprø/sprukken kappe:** merk for utskifting eller overhaling.
