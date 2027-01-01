---
title: "Skipsteknisk kontrollsystem (STK)"
linkTitle: "STK"
weight: 10
description: "Formål, tilkobling, signalliste, arkitektur og gjennomføring av STK. Kapittel 8 i maskinromsplanen."
tema: [Instrumentering og STK, Hovedmotorer, Hjelpemotorer]
---

Dette er kapittel 8 i [planen for maskinrommet]({{< relref "/docs/prosjekt-no/planer/maskinrommet/_index.md" >}}). Henvisninger til andre punktnumre gjelder den planen.

## 8.1 Formål
STK skal:
* samle inn og logge måledata fra begge hovedmotorer, gir, hjelpeaggregater og fellessystemer;
* vise trender og gi tidlige varsler, slik at motorene beskyttes;
* gi objektiv dokumentasjon av gangtimer, starter, belastning og tilstand;
* gi teknisk gruppe på land tilgang til data.

Siden motorene ikke kan erstattes, er tidlig varsling og full logging den viktigste beskyttelsen.

## 8.2 Grunnprinsipper
1. **Originalen er primærsystemet.** Analoge instrumenter, varsellamper og alarmer virker uavhengig av STK, og maskinvakten bruker dem.
2. **STK skal aldri kunne svekke originalen.** Alle tilkoblinger er galvanisk isolerte og har egen sikring. Feil i STK skal ikke påvirke visning eller funksjon.
3. **STK er et informasjonssystem**, ikke et sikkerhetssystem. Det har ingen styrefunksjoner og stopper ikke motorene. Krever myndighetene alarmer (for eksempel lensealarm), avklares det om de skal ligge i STK eller i et eget godkjent system.
4. **Reversibilitet.** Alle inngrep kan fjernes uten varige spor: T-stykker, nye termolommer, klemmer og eksisterende gjennomføringer.
5. **Skjult montasje.** I/O-moduler på DIN-skinne i eksisterende tavler eller i egne kapslinger. Visning på nettbrett eller avtakbar skjerm. Ingen faste moderne skjermer på bro eller i maskinrom.
6. **Isolerte nett respekteres.** STK skal ikke jorde 440/220/115 V- eller 24 V-anlegget. Kontroller med de originale jordvoltmetrene før og etter hver tilkobling.

## 8.3 Tre tilkoblingsmetoder

| Metode | Beskrivelse | Brukes når |
| :--- | :--- | :--- |
| **A – Parallell avlesning** | STK leser signalet fra den eksisterende elektriske giveren, med høy inngangsimpedans og galvanisk isolasjon. Originalinstrumentet påvirkes ikke. | Det finnes en god elektrisk giver (resistiv, termoelement, tachogenerator, bryter). |
| **B – Dublert giver** | En **ny giver** monteres ved siden av den originale, for eksempel med **T-stykke** i trykkledningen eller en ny termolomme. Originalinstrumentet beholder sin egen giver. | Mekaniske instrumenter, eller der parallell avlesning kan påvirke visningen. **Hovedmetoden for trykk.** |
| **C – Ny giver driver originalen** | STK måler og driver det analoge instrumentet via en utgang eller giveremulator. | **Unngås.** Bare der originalgiveren er utslitt og ikke kan repareres, og da med omkobling til originalen (bypass) og feilsikker funksjon. |

## 8.4 Dublering av givere med T-stykker (metode B)

**Trykk (smøreolje, clutch, V-drev, diesel, kjølevæske, ladeluft, startluft):**
* Monter et **T-stykke** i den eksisterende trykkledningen til originalinstrumentet. Det ene løpet går til originalinstrumentet som før, det andre til en ny **trykktransmitter** (4–20 mA).
* Sett en **instrumentventil (stengeventil/nålventil)** foran transmitteren, slik at den kan skiftes eller kobles ut uten å påvirke originalinstrumentet.
* Bruk **pulsdemper (snubber)** der trykket pulserer.
* Kartlegg **gjengetypen** på eksisterende forbindelser før innkjøp. Utstyret er britisk; regn med BSP/BSPT eller andre britiske gjenger.
* **Smøreolje og drivstoff krever ekstra omhu.** Et brudd i et T-stykke eller en slange kan tømme motoren for olje på sekunder. Bruk godkjente høytrykksfittings, sikre mot vibrasjon, og trykkprøv etter montering. Vurder plassering (ved motoruttaket eller ved panelet) ut fra vibrasjon og tilkomst.
* Velg transmittere med område som dekker originalskalaen (for eksempel 0–15 bar for 0–200 lb/in²) og vis verdiene i STK i **lb/in²**, slik at de kan sammenlignes direkte med originalinstrumentene. Vis bar i tillegg.

**Temperatur (smøreolje inn/ut, kjølevæske, V-drev):**
* Hvis originalen er **kapillærtermometer**: monter ny **termolomme** i et T-stykke eller en ledig studs i samme rør, med ny Pt100-føler og transmitter.
* Hvis originalen har **elektrisk giver**: bruk metode A.

**Eksostemperatur (18 pyrometre per motor):**
* Pyrometrene er trolig termoelementer med Weston-instrumenter (millivoltmetre). Bruk metode A med **isolerte termoelement-transmittere med høy inngangsimpedans**, koblet parallelt over hvert originalinstrument. Kontroller at visningen er uendret etter tilkobling.
* Alternativ (metode B): **doble termoelementer** (to elementer i samme føler), der det ene går til originalinstrumentet og det andre til STK. Dette krever at originale følere skiftes, og avklares med vernemyndighet.
* Bruk riktig kompensasjonskabel og unngå jordsløyfer.

**Turtall:**
* Metode A over tachogeneratoren (spenning, høy impedans), eller metode B med ny induktiv pulsgiver mot et tannhjul eller svinghjul, montert med klemme.

**Pumpeåpning (drivstoffpådrag):**
* Hvis det finnes en elektrisk giver: metode A. Ellers en ny lineær posisjonsgiver festet med klemme på reguleringsstangen, uten å bore.

**Brytere og lamper (smøreolje varsellampe m.fl.):**
* Les lampesignalet via optoisolert digital inngang eller hjelperelé. Originalens funksjon skal være uendret.

## 8.5 Signaltyper og tilkobling (metode A)

| Signaltype | Tilkobling | Merknad |
| :--- | :--- | :--- |
| Resistiv giver (f.eks. 10–180 Ω) | Spenningsmåling med høy impedans over giveren | Originalinstrumentet skal vise det samme før og etter |
| Termoelement (mV, eksos) | Isolert termoelement-transmitter med høy impedans | Unngå jordsløyfer; kompensasjonskabel |
| 4–20 mA | Galvanisk isolert signalsplitter (1 inn, 2 ut) | Kontroller belastningen i sløyfa |
| Tachogenerator (turtall) | Spenningsmåling med høy impedans | Alternativt egen pulsgiver (metode B) |
| Trykk- og temperaturbrytere, lamper | Optoisolert digital inngang eller hjelperelé | Bevar originalens alarmfunksjon |
| Mekanisk instrument | Ingen elektrisk signal | Bruk metode B |

## 8.6 Signalliste for Skrei

**Tag-format:** `<Motor>-<System>-<Parameter>`, der motor er `BB` (babord), `SB` (styrbord) eller `FE` (felles). Eksempel: `BB-LO-P` er smøreoljetrykk på babord hovedmotor.

**Felter i signallisten:** Tag · Parameter · Målested · Originalinstrument · Signaltype · Område · Metode · Ny giver/modul · Alarm lav · Alarm høy · Forsinkelse · Status · Merknad.

**Status:** Ikke kartlagt → Kartlagt → Montert → Testet → Godkjent. Alle signaler er i dag **Ikke kartlagt**.

### Per hovedmotor (BB og SB): signaler med originalinstrument

| Tag | Parameter | Original | Foreslått metode |
| :--- | :--- | :--- | :--- |
| `LO-P` | Smøreoljetrykk **(kritisk)** | Sm.olje trykk 0–200 lb/in² | B (T-stykke) |
| `LO-TI` / `LO-TU` | Smøreoljetemperatur inn / ut | Sm.olje inn/ut 0–100 °C | A eller B |
| `LO-ALM` | Smøreolje varsellampe | Rød lampe | A (digital) |
| `FW-P` | Kjølevæsketrykk | Kj.veske trykk 0–50 lb/in² | B |
| `FW-T` | Kjølevæsketemperatur | Kj.veske temp 0–100 °C | A eller B |
| `FO-P` | Drivstofftrykk | Diesel trykk 0–50 lb/in² | B |
| `CA-P` | Ladelufttrykk | Boost trykk 0–25 lb/in² | B |
| `CL-P` | Clutchtrykk | Clutch trykk 0–200 lb/in² | B |
| `VD-P` / `VD-T` | V-drev trykk / temperatur | V-drive trykk / temp | B / A eller B |
| `RPM` | Turtall | Omdr./min 0–2 400 | A eller B |
| `RACK` | Pumpeåpning (drivstoffpådrag) | Pumpeåpning 85–155 | A eller B |
| `EX-A1`…`EX-C6` | Eksostemperatur per sylinder (18) | Pyrometre 0–800 °C | A |

### Per hovedmotor: nye målinger uten originalinstrument (forslag)

| Tag | Parameter | Hvorfor |
| :--- | :--- | :--- |
| `SW-P` | Sjøvannstrykk etter pumpe | Tett inntak eller pumpefeil |
| `FW-TI` | Kjølevæske inn (i tillegg til ut) | Varmevekslerens tilstand |

### Avledede verdier (beregnes i STK)

| Tag | Beregning |
| :--- | :--- |
| `EX-AVG-A/B/C` | Snitt eksostemperatur per bank |
| `EX-DEV` | Største avvik fra snitt; peker på innsprøytning eller forbrenning i én sylinder |
| `RUN` | Motor går (fra turtall); gir gangtimer og antall starter |
| `LOAD-T` | Tid over 1 800 o/min (maks. 15 min) og tid over 1 700 o/min (maks. 2 timer ifølge Tjeld-håndboken, [punkt 2.2 i maskinromsplanen]({{< relref "/docs/prosjekt-no/planer/maskinrommet/_index.md" >}}#22-hovedmotorer)) |

### Fellessystemer (FE)

| Tag | Parameter | Original |
| :--- | :--- | :--- |
| `GEN1-` / `GEN2-` `U`, `I`, `P`, `F` | Spenning, strøm, effekt, frekvens per generator | Volt-, ampere-, kW- og Hz-målere på hovedtavlen |
| `ISO-440` / `ISO-220` / `ISO-115` | Isolasjonstilstand | Jordvoltmetre (vurder IMD med utgang) |
| `DC-U` / `DC-I` | 24 V spenning og strøm | Voltmeter og ampermeter 24 V |
| `RECT-U` / `RECT-I` | Likeretter | Voltmeter og ampermeter likeretter |
| `AIR-P1` / `AIR-P2` | Startlufttrykk i beholderne | Manometre ved beholderne (kartlegges) |
| `AUX1-` / `AUX2-` | Hjelpemotorer: oljetrykk, temperatur, gangtimer | Kartlegges |
| `BILGE-MR` | Lensealarm maskinrom | Ny eller original (kartlegges) |
| `ER-T` | Temperatur i maskinrommet | Ny |
| `FO-L1` / `FO-L2` | Nivå i drivstofftankene | Kartlegges |
| `SHORE` | Landstrøm tilkoblet | Velger på tavlen |

**Grenseverdier** (alarm lav/høy og forsinkelse) fylles ut fra motorhåndboken og godkjennes av teknisk ansvarlig. De fylles **ikke** ut med antakelser. Kildene er uenige om clutchtrykket ved 2 100 o/min: Tjeld-håndboken oppgir 125–130 lb/in², Deltic-manualen 165–175 lb/in². Dette må avklares før grensen settes.

## 8.7 Systemarkitektur (forslag)

```text
Givere (originale + nye)
   │  galvanisk isolert, egen sikring
   ▼
Isolerte I/O-moduler (Modbus TCP) i tavle
   │  Ethernet
   ▼
Industri-PC (vifteløs, 24 V DC via isolert DC/DC)
   ├─ Signal K    datamodell og server
   ├─ InfluxDB    tidsserielagring
   ├─ Grafana     visning, trender, varsler
   └─ Varsellogikk lys/lyd + varsel til telefon
   │
   ├─ Wi-Fi → nettbrett (bro og maskinrom)
   └─ Mobilnett/VPN → teknisk gruppe på land
```

* **Omfang:** ca. 18 termoelementer + ca. 13 analoge og digitale signaler per hovedmotor, pluss fellessignaler. Regn med i størrelsesorden **70–80 signaler** totalt. Antallet fastsettes etter kartleggingen.
* **Alternativ:** marine moduler som gjør om analoge motorgivere til NMEA 2000 (for eksempel Actisense EMU-1 eller Maretron), koblet til samme Signal K-server. Vurder også marint typegodkjent PLS hvis myndighetene krever det.

## 8.8 Krav til komponenter
* **Vibrasjon:** kraftig vibrasjon i maskinrommet. Bruk moduler med dokumentert vibrasjonstoleranse, helst marint typegodkjent. Vibrasjonsdempet feste og låste rekkeklemmer.
* **Miljø:** salt, fukt og varme. Konformbelagt elektronikk og minst IP54 for kapslinger i maskinrommet.
* **Strøm:** egen sikret forsyning fra 24 V via **isolert DC/DC-omformer**, slik at STK ikke endrer jordingsprinsippet. UPS eller buffer for logging ved strømbrudd.
* **Kabling:** skjermet kabel, merket med tag-nummer i begge ender. Følg eksisterende kabelføring og gjennomføringer.

## 8.9 Gjennomføring av STK

| Fase | Innhold | Resultat |
| :--- | :--- | :--- |
| 1. Kartlegging | Alle instrumenter og givere: mekanisk/elektrisk, plassering, gjenger, ledninger. Foto. | Utfylt signalliste |
| 2. Avklaring | Vernemyndighet og eventuelt Sjøfartsdirektoratet. Grenseverdier fra motorhåndboken. | Godkjent konsept og grenser |
| 3. Prosjektering | Metode per signal, I/O, PC, tavleplassering, koblingsskjema, kabelliste. | Skjema, materialliste, budsjett |
| 4. Prototyp på land | I/O, PC og programvare på benk; test med simulerte givere. | Fungerende system på benk |
| 5. Installasjon | Én motor om gangen. Originalinstrumentene viser det samme før og etter. | Montert system |
| 6. Idriftsetting | Kalibrering mot originalinstrumentene; varseltest. **Klar før første oppstart, slik at hele igangkjøringen logges.** | Testprotokoll |
| 7. Drift | Logging, sikkerhetskopi, årlig kontroll. | Driftsinstruks |

## 8.10 Sjekkliste for hver tilkobling
- [ ] Originalinstrumentet er avlest og dokumentert før tilkobling.
- [ ] Galvanisk isolasjon er verifisert.
- [ ] Egen sikring er montert.
- [ ] Jordvoltmetrene/isolasjonsovervåkingen er kontrollert før og etter.
- [ ] T-stykker og fittings er trykkprøvd og sikret mot vibrasjon.
- [ ] Originalinstrumentet viser det samme etter tilkobling.
- [ ] Kabelen er merket med tag-nummer i begge ender.
- [ ] Inngrepet er reversibelt og dokumentert med foto og beskrivelse.
