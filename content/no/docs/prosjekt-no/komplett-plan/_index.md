---
title: "Plan for maskinrom, instrumentering og skipsteknisk kontrollsystem (STK)"
linkTitle: "Hovedplan"
weight: 10
description: "Hovedplan for kartlegging, restaurering og ny igangkjøring av maskinrommet på KNM Skrei, med instrumentering og nytt skipsteknisk kontrollsystem (STK). Første utkast, 30. november 2026."
---

**Første utkast · 30. november 2026**

{{% alert title="Status" color="warning" %}}
Arbeidsutkast til gjennomgang. Hovedkomponentene er samlet i **Liste hovedkomponenter** bakerst. Ingen grenseverdier, prosedyrer eller måleverdier i denne planen skal brukes i drift før de er verifisert mot Skreis håndbøker og anlegget om bord.
{{% /alert %}}

**Tilhørende dokument:** *Kartleggingsskjema for befaring*, med de åpne punktene fra punkt 13.2.

## 1. Om planen

### 1.1 Formål
Planen beskriver hvordan maskinrommet på KNM Skrei skal kartlegges, restaureres og settes i drift. Den omfatter instrumenteringen og skipsteknisk kontrollsystem (STK).

### 1.2 Omfang
* **Maskinrommet:** to Napier Deltic T18-37K hovedmotorer, gir og V-drev, aksellinjer og propeller.
* **Hjelpemaskineri:** hjelpeaggregater (diesel + HANSA-generator), startluft, pumper og rørsystemer.
* **Elektrisk anlegg:** generatorer, hovedtavle, transformatorer, likeretter, 24 V-anlegg og landstrøm. Det elektriske anlegget får egen detaljplan; her tas med det som angår maskinrommet og STK.
* **Instrumentering:** de originale analoge instrumentene og varsellampene.
* **STK:** et moderne overvåkingssystem som går **parallelt** med det originale, uten å erstatte det.

**Utenfor omfanget:** skrog, dekk, våpen, bro og navigasjon. Arbeidet samordnes med disse i den overordnede prosjektplanen.

### 1.3 Grunnlag
Planen bygger på:
* kursnotater og håndbok for Napier Deltic T18-37K (desember 1967), slik de er gjengitt i presentasjonen *KNM Skrei – maskinrommet*;
* [tekniske data fra *Håndbok for «Tjeld» klasse MTB*]({{< relref "/docs/haandbok-Tjeld-tekniskedata/_index.md" >}}) (juli 1964), omtalt som Tjeld-håndboken;
* presentasjonene *Skipsteknisk kontrollsystem (STK)* og *Elektrisk anlegg*;
* fotografier tatt om bord og i hangaren;
* generell praksis for restaurering og drift av eldre maskinanlegg.

Se Vedlegg B for kildeliste.

## 2. Fartøyet og maskinanlegget

### 2.1 Fartøyet
| Opplysning | Verdi |
| :--- | :--- |
| Navn og nummer | KNM Skrei, **P380**, levert 14. januar 1966 |
| Klasse | Motortorpedobåt (MTB) i **Tjeld-klassen** |
| Verft | A/S Westermoen Båtbyggeri og Mek Verksted, Mandal |
| Konstruktør | Jan Herman Linge |
| Skrog | Tre |
| Lengde / deplasement | 24,5 m (80 ft 5 in) / ca. 80 tonn fullastet |
| Nåværende plassering | På land i flyhangar Karljohansvern |

### 2.2 Hovedmotorer
| Opplysning | Verdi |
| :--- | :--- |
| Type | 2 × **Napier Deltic T18-37K** |
| Identifisert enhet | Phasing gear casing **serienr. 534**, *Modification standard IV plus C308-312-313-319*. Plassering (BB/SB) avklares |
| Den andre motoren | Ikke registrert |
| Oppbygging | 18 sylindre i tre banker (A, B, C), 36 motstående stempler, tre veivaksler |
| Veivaksler | AB og BC roterer med klokka, CA mot klokka (sett fra fri ende) |
| Arbeidsprinsipp | Totakt, væskekjølt, mekanisk drevet turboblåser, trykkluftstart, kaldstartsystem |
| Kontinuerlig effekt | Kildene er uenige. Tjeld-håndboken: **2 200 bhp ved 1 700 o/min** uten tidsgrense, og 2 400 bhp ved 1 800 o/min i maks. 2 timer. Deltic-manualen: 2 400 bhp ved 1 800 o/min uten tidsgrense. Den strengeste grensen brukes til driftsgrensene for Skrei er fastsatt |
| Maksimal effekt | **3 100 bhp ved 2 100 o/min**, maks. 15 min over 1 800 o/min |
| Driftsgrenser for Skrei | Fastsettes etter prøvedrift |
| Innsprøytning | Én innsprøytningspumpe og én dyse per sylinder (18 per motor) |
| Girutveksling | **1,8574 : 1** (ca. 1 131 o/min ut ved 2 100 o/min) |
| Motorvekt | Tørrvekt med girkasse **ca. 6 183 kg** (13 630 lb) ifølge Deltic-manualen. Bekreftes før løfteplanen godkjennes (punkt 6.1) |
| Farge i dag | Kremhvit/beige, «NAPIER DELTIC» i rødt på bankdekslene |
| Opprinnelig farge | Ikke kjent |

### 2.3 Kraftoverføring
* Reverseringsgir med hydrauliske koblinger og oljeforsyning
* V-drev: vinkel 18°, utveksling 1:1
* Kardangaksel mellom gir og V-drev, med tannhjulskobling i hver ende
* To aksellinjer med propell og braketter
* Propeller: diameter 47″, stigning 62,4″, 120 kg per stk. Bladantall er ikke oppgitt

Tallene er fra Tjeld-håndboken og kontrolleres om bord.

### 2.4 Hjelpemaskineri og strøm
| Opplysning | Verdi |
| :--- | :--- |
| Hjelpemotorer | 2 × Perkins, firesylindret firetakts diesel, ferskvannskjølt, 38 BHK ved 1 800 o/min; 24 V elektrisk starter og 24 V dynamo |
| Generator (ett aggregat) | **HANSA SG 25 4**, Motorenfabrik Hamburg-Bahrenfeld. **26 kVA · 440 V · 34,1 A · cos φ 0,8 · 1 800 o/min · 60 Hz**. Gen.nr. 642 7?7. Magnetisering ca. 38 V |
| Generator, historisk oppgitt | 27,4 kVA (27,5 kVA i kapittel 5), selvregulert, 3-fase, 440 V, 60 Hz. Avvik mot merkeskiltet avklares per aggregat |
| Spenningsregulator | På skott 49 over hver generator |
| Kompressor over generatoren | Poppe WP 2340 S, to-trinns, 0,127 m³/min ved 30 kg/cm²; 3 kileremmer Continental 13 × 1250 og Conax-clutch |
| Startluftbeholdere | Én per kompressor, over hjelpemotorene. 126,5 l per stk., arbeidstrykk 30 kg/cm² |
| Hovedtavle | Bygget i **Kristiansand S, Norway** (produsentskilt delvis lesbart) |
| Primærnett | **440 V, 3-fase, 60 Hz** |
| Sekundærnett | **220 V** og **115 V** via transformatorer (*Trafo 440/220* og *Trafo 440/115*) |
| Likestrøm | **24 V** med likeretter (trinnkobler 1–4) og batterilading st.b./b.b. |
| Batterier | 2 × 12 V i serie, 200 Ah |
| Landstrøm | Inntak for 440 V (3 × 10 mm², 35 A) og 220 V (3 × 10 mm², 60 A); velger «1 Land / 2 Trafo» |
| Vern i tavlen | Hovedsakelig porselens skrusikringer og pakkebrytere; «Hovedsikringer gen. I/II 50 A» |
| Synkronisering | Synkroniseringsinstrument («langsamer/schneller») og to frekvensmålere |
| Isolasjonsovervåking | **Jordvoltmeter for 440 V, 220 V og 115 V** med velger (R-S, S-T, R-T, R-⏚, S-⏚, T-⏚); 440 V-instrumentet har kΩ-skala. Tyder på **isolerte nett (IT-system)** |
| Røykanlegg | Egen bryter «Røkanlegg» på tavlen. Funksjon avklares |

## 3. Prinsipper for restaureringen

1. **Kartlegging først.** Arbeidsomfang, ressurser og budsjett fastsettes etter kartlegging av tilstand og historikk, ikke før.
2. **Originalen er primærsystemet.** De originale instrumentene, varsellampene og betjeningsorganene beholdes synlige og i bruk.
3. **Reparer før erstatning.** Originalt utstyr repareres der det er forsvarlig. Erstatninger velges med hensyn til bevaring og utseende.
4. **Reversible tiltak.** Nytt utstyr (STK, sikkerhetsutstyr) monteres slik at det kan fjernes uten varige spor. Ingen boring eller sveising i originale komponenter uten særskilt avklaring.
5. **Skjult montasje.** Moderne utstyr plasseres i eksisterende tavler, bak paneler eller i egne kapslinger utenfor synsfeltet.
6. **Sikkerhet og regelverk går foran utseende.** Der regelverket krever moderne løsninger, velges den minst synlige løsningen som oppfyller kravet.
7. **Dokumentasjon av alt.** Alle funn, inngrep og avvik føres i et utstyrsregister med bilder.
8. **Avklaring med vernemyndighet.** Løsninger som berører originalt utstyr avklares med Riksantikvaren eller den som følger opp vernet, og eventuelt Sjøfartsdirektoratet.

## 4. Sikkerhet før arbeidet starter

### 4.1 Maskineri
* **Ikke dreie hovedmotorene om bord.** På verksted dreies de først når tilstanden er undersøkt med boroskop, oljen er kontrollert og en dreieprosedyre er fastsatt. En fastsatt Deltic kan få skader på fasingsgiret eller sylinderblokkene hvis den tvinges rundt.
* **Ikke trykksett startluftanlegget** før beholdere, rør og sikkerhetsventiler er kontrollert og godkjent.
* **Ikke løft maskineri** før vekten er kjent og løfteutstyret er godkjent for den (punkt 6.1).

### 4.2 Elektrisk
* **Hold anlegget spenningsløst.** Bruk midlertidig 230 V arbeidsstrøm fra land. Ikke sett spenning på 440 V-, 220 V-, 115 V- eller 24 V-anlegget før isolasjonsmåling og inspeksjon er gjort (punkt 9).
* **Lås og merk (LOTO).** Landstrøm, generatorsikringer og batteribrytere åpnes, låses og merkes. Bekreft spenningsløs tilstand med et CAT III/IV-instrument.
* **Isolerte nett.** Anlegget ser ut til å være bygget som isolerte nett (IT-system) med jordvoltmetre. Ingen midlertidige eller nye installasjoner (heller ikke STK) må koble anlegget til skrog eller jord.

### 4.3 Asbest og andre farlige materialer
Behandle følgende som mulig asbest til prøver viser noe annet:
* isolasjon på eksosrør og varme rør (også eldre lag under nyere bekledning). Tjeld-håndboken oppgir asbestmatter på eksosrørene;
* pakninger, flenspakninger og pakkbokser;
* materialer i tavler, sikringsholdere, brytere og kabelisolasjon;
* gammelt skumisolasjonsmateriale i himlingen (avklares).

**Regler:** Ikke blås med trykkluft, ikke tørrbørst eller slip. Bruk HEPA-støvsuger og fuktig tørking. Prøvetaking og sanering utføres av godkjent firma.

### 4.4 Arbeidsmiljø
* Trangt maskinrom: avklar rømningsveier, belysning, ventilasjon og arbeid i trange rom.
* Brannberedskap ved varmt arbeid. Håndtering av olje, drivstoff og oljeholdig vann etter godkjente løsninger.

## 5. Faser og krav

Arbeidet deles i faser. Hver fase har **krav** som må være oppfylt før neste fase starter. STK-arbeidet går som et eget spor parallelt, slik at overvåkingen er klar til første oppstart.

| Fase | Maskinrom og elektro | STK-spor | Krav før neste fase |
| :--- | :--- | :--- | :--- |
| **0. Forarbeid** | Dokumentasjon, løfteutstyr, miljøkontroll, foto og merking | – | Dokumentasjon samlet; løftevurdering ferdig; RF stabil |
| **1. Kartlegging** | Boroskop, oljeprøver, asbestprøver, isolasjonsmåling, utstyrsregister | Kartlegging av alle instrumenter og givere; signalliste fylt ut | Tilstandsrapport per system; signalliste «Kartlagt» |
| **2. Avklaring og plan** | Arbeidsomfang per system: om bord eller på land, overhaling eller reparasjon | Avklaring med vernemyndighet; metode per signal; prosjektering | Godkjent arbeidsplan og budsjett; godkjent STK-konsept |
| **3. Demontering og løft** | Løft av komponenter som må på land; tomt rom inspiseres | Prototyp på benk | Komponenter i land; rom inspisert |
| **4. Overhaling** | Overhaling og benketesting på land og om bord | Benktest med simulerte givere | Komponenter testet og godkjent |
| **5. Montering** | Gjeninstallasjon, oppretting av aksellinjen etter sjøsetting, rør og kabler | Installasjon, én motor av gangen | Mekanisk ferdig; isolasjonsmåling godkjent |
| **6. Igangkjøring** | Trinnvis igangkjøring (punkt 10) og prøvetur | Kalibrering mot originalinstrumentene; logging fra første start | Prøveprotokoll godkjent; driftskort fastsatt |

Hovedmotorene følger en egen plan (punkt 7.1).

## 6. Fase 0: Forarbeid og infrastruktur

### 6.1 Løft og løfteutstyr
* **Tiltak:**
  1. Hovedmotorene (ca. 6,2 tonn tørrvekt, punkt 2.2) løftes én om gangen, etter [hovedplanen for hovedmotorene](../hovedmotorer/hovedplan/).
  2. Velg løfteløsning (for eksempel mobilkran), løftevei og løfteåk.
  3. Bekreft vekten av motor med girkasse (ca. 6 183 kg tørr ifølge Deltic-manualen), og fastsett vekten av V-drevet. Ta med væsker og løfteutstyr i beregningen.
  4. Lag løfteplan med sertifisert løfteansvarlig.
* **Krav:** Dokumentert vekt, godkjent løfteutstyr og løfteplan før noe løftes.

### 6.2 Dokumentasjon
* Samle det som finnes av håndbøker, kursnotater, tegninger, delelister og koblingsskjemaer for Skrei og Tjeld-klassen.
* Prioriter Napiers overhalingsmanual og reservedelskatalog for T18-37K, originale rørskjemaer fra A/S Westermoen Båtbyggeri og Mek Verksted, og koblingsskjemaer for hovedtavlen fra produsenten i Kristiansand.
* Mulige kilder: Marinemuseet, Forsvarets arkiver, Napier Power Heritage Trust, Deltic-miljøer i Storbritannia, og andre bevarte båter av Nasty-typen.
* Utpek en dokumentansvarlig. Lag arbeidskopier for om bord og verksted.

### 6.3 Foto, merking og utstyrsregister
* Fotografer hver tavle, klemme, rørforbindelse, ventilstilling og instrument før noe kobles fra.
* Fest nummererte merker (messing/metall) der originale merker mangler.
* Opprett **utstyrsregisteret**: merkedata, plassering, tilstand, dokumentasjon og historikk for alt vesentlig utstyr. Registrer begge motorer, begge aggregater og alle generatorer separat.

### 6.4 Miljøkontroll
* Avfuktere og midlertidig 230 V arbeidslys fra land i maskinrommet.
* Mål og logg temperatur og relativ fuktighet. Målet er å stoppe kondens og korrosjon før deksler og tavler åpnes. Målverdien (for eksempel under 45–50 % RF) fastsettes.

## 7. Plan per delsystem

### 7.1 Hovedmotorer (2 × Napier Deltic T18-37K)

**Viktigste risiko i prosjektet.** Motorene kan ikke erstattes, det finnes få deler, og vedlikehold krever folk med praktisk Deltic-erfaring.

**Hovedmotorene løftes ut.** Det gjøres ingen statussjekk av hovedmotorene om bord, og alt arbeid på dem gjøres på land. Rekkefølge, reservemotor og prøvestart står i [hovedplanen for hovedmotorene](../hovedmotorer/hovedplan/).

**Om bord før løft:** Registrer skilt, serienumre og modifikasjonsstandard for begge motorer og girhus.

**Kartlegging på verksted:**
1. Demonter innsprøytningsdyser (én per sylinder) og eventuelle startluftventiler etter håndboken. Antall og plassering av startluftventiler kontrolleres i håndboken.
2. Boroskopinspeksjon av alle 18 sylindre per motor: sylinderforinger, stempeltopper og porter. Se etter rust, vann og fremmedlegemer.
3. Tapp prøver av smøreolje, girolje og kjølevæske. Send til analyse (vann, glykol, metaller, slam).
4. Hvis det er tegn på fastsetting: konserverings-/inntrengningsolje i sylindrene etter fagråd, og ventetid før forsøk på dreiing for hånd. Blanding og ventetid fastsettes med Deltic-fagfolk.
5. Prøv forsiktig dreiing for hånd først når fagfolk har godkjent det, og med forsmøring.

**Beslutning etter kartlegging (fase 2):** Hvor omfattende overhaling trenger hver motor? Historisk ble Deltic vedlikeholdt ved å bytte hele enheter. Avklar om det finnes verksted med kompetanse og verktøy.

**Overhaling (fase 4), avhengig av funn:**
* sylinderforinger, tetninger og stempler;
* lagre og veivaksler;
* fasingsgir og hjelpedrifter;
* turboblåser;
* innsprøytningspumper (18 per motor) og dyser, benketest og kalibrering;
* startluftfordeler og startventiler;
* kaldstartsystem og forvarming.

**Bevaring:** Behold originale skilt, rør og deler. Ny maling først når opprinnelig farge er avklart.

**Etter inngrep:** kontroll av fasing, innsprøytningstidspunkt og betjening etter håndboken.

### 7.2 Kraftoverføring: reverseringsgir, V-drev og aksellinjer
* **Reverseringsgir:** tapp og analyser olje; inspiser tannhjul, hydrauliske koblinger, pumpe og kontrollenhet (sperrer og forsinkelse ved girskift).
* **V-drev:** tapp og analyser olje; inspiser tannhjul og trykklagre. Registrer type, og kontroller vinkel (18°) og utvekslingsforhold (1:1) mot Tjeld-håndboken.
* **Koblinger og eventuelle kardangaksler:** registrer type; inspiser ledd, lagre og spor.
* **Aksellinjer:** trekk akslinger ved behov; sprekkontroll (penetrant) av konuser og kilespor; kontroller lagre i braketter og hylse, og akseltetninger.
* **Propeller:** kontroller data mot Tjeld-håndboken (punkt 2.3), og registrer bladantall; kontroller skader og balanse.
* **Oppretting:** endelig oppretting av aksellinjen gjøres **etter sjøsetting**, når treskroget har fått sin naturlige form.

### 7.3 Startluft og hjelpemaskineri
* **Startluft er en forutsetning for å starte hovedmotorene.** Kartlegg hele luftveien: kompressorer, beholdere, reduksjonsventiler, tilbakeslagsventiler, sikkerhetsventiler, luftfordeler og forbrukere.
* **Arbeidstrykk:** 30 kg/cm² (ca. 29,4 bar) ifølge Tjeld-håndboken. Sikkerhetsventilen på beholderen åpner ved 31,5 kg/cm². Kontrolleres mot anlegget om bord.
* **Trykkbeholdere:** Tjeld-håndboken oppgir 126,5 l per beholder og prøvetrykk 41 kg/cm². Kontroller volum, trykk og merking mot beholderne. Avklar sertifiseringskrav; tykkelsesmåling og trykkprøving av godkjent kontrollorgan.
* **Oppbygging fra tomme beholdere:** hjelpemotorene starter med 24 V og driver kompressorene, som fyller beholderne. Batteriet må derfor være ladet; landstrøm og likeretter kan lade det.
* **Hjelpemotorer:** start med 24 V elektrisk starter. Full mekanisk overhaling etter tilstand, etter «Workshop Manual for Perkins Diesel». Behold originale skilt.
* **Kompressorer (Poppe WP 2340 S):** demonter og overhal; kontroller kileremmer og Conax-clutch. Reservedeler etter Poppe-brosjyren.

### 7.4 Rørsystemer
* **Smøreolje:** forsmøring, trykk- og returpumper, filtre, kjølere, trykkreduksjon og oljefordeling til motor, turboblåser, fasingsgir og reverseringsgir.
* **Kjøling:** ferskvannskrets med pumper, termostater og varmevekslere; sjøvannskrets med sjøkister, sjøventiler, siler og pumper. Rengjøring, trykkprøving og nye anoder der det er aktuelt.
* **Drivstoff:** tanker, sirkulasjon, filtre og priming. Rengjør tanker. Vurder diskret vannutskiller foran originale filtre.
* **Eksos:** Tjeld-håndboken oppgir 17″ hovedrør, 8″ utløp gjennom akterspeilet og undervannsutløp med spjeld, med 1″ spylerør for sjøvann i grenrøret. **Isolasjonen er oppgitt som asbestmatter.** Kontroller at eksosen er ført slik på Skrei. Rør kontrolleres for lekkasjer, og isolasjonen behandles som asbest (punkt 4.3). Lekkasje i eksossystemet kan gi sjøvann inn i sylindrene.
* **Sjøventiler og skroggjennomføringer:** overhal alle ventiler og kontroller gjennomføringene mens båten står på land.
* **Lensing og brannvern:** overhal lensepumper, brannpumpe og tilbakeslagsventiler. Tjeld-håndboken oppgir et fast CO₂-anlegg med 4 flasker à 20 kg; kontroller om det finnes om bord. Kartlegg røykanlegget.
* **Bevaring:** Originale ventiler, seglass og målere i messing og bronse repareres og beholdes.

### 7.5 Betjening og original instrumentering
**Betjening:** turtallsregulator og servo, mekaniske overføringer fra bro og maskinrom, hydraulisk kontrollenhet for gir, stoppmekanisme og indikator for drivstoffpådrag. Registrer hva som faktisk er montert og i bruk.

**Original instrumentering per hovedmotor** (motorpanelet, bilde om bord):

| Instrument | Område | Merknad |
| :--- | :--- | :--- |
| Eksostemperatur, **18 pyrometre** A1–A6, B1–B6, C1–C6 | 0–800 °C | Weston-instrumenter; ett per sylinder; trolig termoelementer |
| Omdr./min | 0–2 400 o/min (Smiths, ×100) | |
| Pumpeåpning | Skala 85–155 (Smiths) | Drivstoffpådrag; enhet avklares |
| Smøreolje (varsellampe) | – | Rød lampe |
| Clutch trykk | 0–200 lb/in² | |
| Diesel trykk | 0–50 lb/in² | |
| Boost trykk | 0–25 lb/in² | Ladelufttrykk |
| Sm.olje trykk | 0–200 lb/in² | **Mest kritiske målepunkt** |
| V-drive trykk | 0–50 lb/in² | |
| Kj.veske trykk | 0–50 lb/in² | |
| Sm.olje inn / Sm.olje ut | 0–100 °C | |
| V-drive temp | 0–100 °C | |
| Kj.veske temp | 0–100 °C | |
| Rød lampe nederst på panelet | – | Funksjon avklares |

**Arbeid:**
* Avklar for hvert instrument om det er **mekanisk** (Bourdon-rør, kapillær) eller **elektrisk** (resistiv giver, termoelement, tachogenerator). Dette styrer STK-tilkoblingen (punkt 8).
* Reparer og kalibrer instrumentene hos spesialist før prøvedrift, deretter årlig.
* Prøv varsellamper og alarmer.

### 7.6 Elektrisk anlegg (det som angår maskinrom og STK)
* **Generatorer:** rengjør, tørk og isolasjonsmål viklinger; skift lagre; overhal spenningsregulering. Registrer merkedata for hvert aggregat (punkt 2.4).
* **Hovedtavle:** rengjør (etter asbestprøver), kontroller sikringsholdere, pakkebrytere, samleskinner og klemmer. Reparer og kalibrer volt-, ampere-, kW- og frekvensmålere og synkroniseringsinstrumentet.
* **Isolasjonsovervåking:** de originale jordvoltmetrene restaureres og brukes. Vurder i tillegg en skjult moderne isolasjonsovervåker (IMD) med signal til STK.
* **Vern:** kartlegg om dagens sikringer gir forsvarlig vern. Der moderne vern kreves, monteres det skjult bak tavlen.
* **24 V og lading:** kontroller likeretter og trinnkobler; batteribank og batterikasse med ventilasjon. Ladeampermetrene for st.b./b.b. mangler i dag (blindplater).
* **Kabler:** isolasjonsmål alle kurser. Kabler som feiler, skiftes med marin kabel. Synlig utseende avklares med vernemyndighet, innenfor brannkravene.

## 8. Skipsteknisk kontrollsystem (STK)

### 8.1 Formål
STK er et moderne overvåkingssystem som går **parallelt** med den originale instrumenteringen. Det skal:
* samle inn og logge måledata fra begge hovedmotorer, gir, hjelpeaggregater og fellessystemer;
* vise trender og gi tidlige varsler, slik at motorene beskyttes;
* gi objektiv dokumentasjon av gangtimer, starter, belastning og tilstand;
* gi teknisk gruppe på land tilgang til data.

**Motorene kan ikke erstattes.** Tidlig varsling og full logging er den viktigste beskyttelsen.

### 8.2 Grunnprinsipper
1. **Originalen er primærsystemet.** Alle analoge instrumenter, varsellamper og originale alarmer virker fullt ut uavhengig av STK. Maskinvakten bruker originalinstrumentene.
2. **STK skal aldri kunne svekke originalen.** Alle tilkoblinger er galvanisk isolerte og har egen sikring. En feil i STK skal ikke påvirke visning eller funksjon.
3. **STK er et informasjonssystem**, ikke et sikkerhetssystem. Det har ingen styrefunksjoner og stopper ikke motorene. Om myndighetene krever alarmer (for eksempel lensealarm), avklares det om de skal ligge i STK eller i et eget godkjent system.
4. **Reversibilitet.** Alle inngrep kan fjernes uten varige spor: T-stykker, nye termolommer, klemmer og eksisterende gjennomføringer.
5. **Skjult montasje.** I/O-moduler på DIN-skinne i eksisterende tavler eller i egne kapslinger. Visning på nettbrett eller avtakbar skjerm. Ingen faste moderne skjermer på bro eller i maskinrom.
6. **Isolerte nett respekteres.** STK skal ikke jorde 440/220/115 V- eller 24 V-anlegget. Kontroller med de originale jordvoltmetrene før og etter hver tilkobling.

### 8.3 Tre tilkoblingsmetoder

| Metode | Beskrivelse | Brukes når |
| :--- | :--- | :--- |
| **A – Parallell avlesning** | STK leser signalet fra den eksisterende elektriske giveren, med høy inngangsimpedans og galvanisk isolasjon. Originalinstrumentet påvirkes ikke. | Det finnes en god elektrisk giver (resistiv, termoelement, tachogenerator, bryter). |
| **B – Dublert giver** | En **ny giver** monteres ved siden av den originale, for eksempel med **T-stykke** i trykkledningen eller en ny termolomme. Originalinstrumentet beholder sin egen giver. | Mekaniske instrumenter, eller der parallell avlesning kan påvirke visningen. **Hovedmetoden for trykk.** |
| **C – Ny giver driver originalen** | STK måler og driver det analoge instrumentet via en utgang eller giveremulator. | **Unngås.** Bare der originalgiveren er utslitt og ikke kan repareres, og da med omkobling til originalen (bypass) og feilsikker funksjon. |

### 8.4 Dublering av givere med T-stykker (metode B)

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

### 8.5 Signaltyper og tilkobling (metode A)

| Signaltype | Tilkobling | Merknad |
| :--- | :--- | :--- |
| Resistiv giver (f.eks. 10–180 Ω) | Spenningsmåling med høy impedans over giveren | Originalinstrumentet skal vise det samme før og etter |
| Termoelement (mV, eksos) | Isolert termoelement-transmitter med høy impedans | Unngå jordsløyfer; kompensasjonskabel |
| 4–20 mA | Galvanisk isolert signalsplitter (1 inn, 2 ut) | Kontroller belastningen i sløyfa |
| Tachogenerator (turtall) | Spenningsmåling med høy impedans | Alternativt egen pulsgiver (metode B) |
| Trykk- og temperaturbrytere, lamper | Optoisolert digital inngang eller hjelperelé | Bevar originalens alarmfunksjon |
| Mekanisk instrument | Ingen elektrisk signal | Bruk metode B |

### 8.6 Signalliste for Skrei

**Tag-format:** `<Motor>-<System>-<Parameter>`, der motor er `BB` (babord), `SB` (styrbord) eller `FE` (felles). Eksempel: `BB-LO-P` er smøreoljetrykk på babord hovedmotor.

**Felter i signallisten:** Tag · Parameter · Målested · Originalinstrument · Signaltype · Område · Metode · Ny giver/modul · Alarm lav · Alarm høy · Forsinkelse · Status · Merknad.

**Status:** Ikke kartlagt → Kartlagt → Montert → Testet → Godkjent. Alle signaler er i dag **Ikke kartlagt**.

#### Per hovedmotor (BB og SB): signaler med originalinstrument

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

#### Per hovedmotor: nye målinger uten originalinstrument (forslag)

| Tag | Parameter | Hvorfor |
| :--- | :--- | :--- |
| `SW-P` | Sjøvannstrykk etter pumpe | Tett inntak eller pumpefeil |
| `FW-TI` | Kjølevæske inn (i tillegg til ut) | Varmevekslerens tilstand |

#### Avledede verdier (beregnes i STK)

| Tag | Beregning |
| :--- | :--- |
| `EX-AVG-A/B/C` | Snitt eksostemperatur per bank |
| `EX-DEV` | Største avvik fra snitt; peker på innsprøytning eller forbrenning i én sylinder |
| `RUN` | Motor går (fra turtall); gir gangtimer og antall starter |
| `LOAD-T` | Tid over 1 800 o/min (maks. 15 min) og tid over 1 700 o/min (maks. 2 timer ifølge Tjeld-håndboken, punkt 2.2) |

#### Fellessystemer (FE)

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

### 8.7 Systemarkitektur (forslag)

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

### 8.8 Krav til komponenter
* **Vibrasjon:** kraftig vibrasjon i maskinrommet. Moduler med dokumentert vibrasjonstoleranse, helst marint typegodkjent. Vibrasjonsdempet feste og låste rekkeklemmer.
* **Miljø:** salt, fukt og varme. Konformbelagt elektronikk og minst IP54 for kapslinger i maskinrommet.
* **Strøm:** egen sikret forsyning fra 24 V via **isolert DC/DC-omformer**, slik at STK ikke endrer jordingsprinsippet. UPS eller buffer for logging ved strømbrudd.
* **Kabling:** skjermet kabel, merket med tag-nummer i begge ender. Følg eksisterende kabelføring og gjennomføringer.

### 8.9 Gjennomføring av STK

| Fase | Innhold | Resultat |
| :--- | :--- | :--- |
| 1. Kartlegging | Alle instrumenter og givere: mekanisk/elektrisk, plassering, gjenger, ledninger. Foto. | Utfylt signalliste |
| 2. Avklaring | Vernemyndighet og eventuelt Sjøfartsdirektoratet. Grenseverdier fra motorhåndboken. | Godkjent konsept og grenser |
| 3. Prosjektering | Metode per signal, I/O, PC, tavleplassering, koblingsskjema, kabelliste. | Skjema, materialliste, budsjett |
| 4. Prototyp på land | I/O, PC og programvare på benk; test med simulerte givere. | Fungerende system på benk |
| 5. Installasjon | Én motor av gangen. Originalinstrumentene viser det samme før og etter. | Montert system |
| 6. Idriftsetting | Kalibrering mot originalinstrumentene; varseltest. **Klar før første oppstart, slik at hele igangkjøringen logges.** | Testprotokoll |
| 7. Drift | Logging, sikkerhetskopi, årlig kontroll. | Driftsinstruks |

### 8.10 Sjekkliste for hver tilkobling
- [ ] Originalinstrumentet er avlest og dokumentert før tilkobling.
- [ ] Galvanisk isolasjon er verifisert.
- [ ] Egen sikring er montert.
- [ ] Jordvoltmetrene/isolasjonsovervåkingen er kontrollert før og etter.
- [ ] T-stykker og fittings er trykkprøvd og sikret mot vibrasjon.
- [ ] Originalinstrumentet viser det samme etter tilkobling.
- [ ] Kabelen er merket med tag-nummer i begge ender.
- [ ] Inngrepet er reversibelt og dokumentert med foto og beskrivelse.

## 9. Isolasjonsmåling og inspeksjon av tavler

### 9.1 Før måling
- [ ] Foto og merking av tavlefronter, baksider, klemmer og kabler.
- [ ] Logg temperatur og relativ fuktighet før hver måleøkt.
- [ ] Visuell kontroll: fukt, salt, irr, korrosjon, skadedyr, løse deler.
- [ ] Kontroll av kabelgjennomføringer i skott.
- [ ] Asbestprøver av relevante materialer i tavlene før rengjøring.

### 9.2 Inspeksjon
- [ ] Samleskinner, skjøter og isolatorer: misfarging, oksidering, krypestrømspor, løse bolter.
- [ ] Sikringsholdere og pakkebrytere: kontakter, mekanikk, merking og sikringsstørrelser.
- [ ] Instrumenter: volt-, ampere-, kW-, Hz-målere, synkroniseringsinstrument og jordvoltmetre.
- [ ] Transformatorer 440/220 V og 440/115 V, likeretter og trinnkobler.
- [ ] Batterier, batterikasse og ventilasjon.

### 9.3 Testspenning
Testspenningen fastsettes av elektriker med marin erfaring. Som utgangspunkt brukes vanlig praksis (IEC 60364-6):

| Nett | Foreslått testspenning (DC) | Referanseverdi, minimum |
| :--- | :--- | :--- |
| 24 V DC | 250 V | 0,5 MΩ |
| 115 V og 220 V AC | 500 V | 1,0 MΩ |
| 440 V AC | 500 V | 1,0 MΩ |

Referanseverdiene er minimumskrav for nye anlegg og må vurderes for et gammelt skipsanlegg. Gjeldende krav for Skrei avklares.

**Koble fra følsomme komponenter** før måling: spenningsregulatorer, likeretter, instrumenter og STK-moduler.

### 9.4 Måling
* **Generatorer:** vikling mot ramme, fase mot fase; magnetisering med lav testspenning. Registrer 1-minuttsverdi og eventuelt polarisasjonsindeks.
* **440 V:** alle faser mot jord og mot hverandre, med kursene åpne.
* **220 V og 115 V:** transformatorer primær–sekundær og mot jord; kurser med laster frakoblet.
* **24 V:** pluss og minus mot jord, med batteri og likeretter frakoblet. Kontroller at returen er isolert.

### 9.5 Måleprotokoll og vurdering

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

## 10. Trinnvis igangkjøring og prøvedrift

1. **Forberedelse:** inspeksjon, rengjøring og trykktest av kjølesystem og startluft. Prøveprogram og akseptkriterier avtales med fagfolk. **STK i drift.**
2. **Forsmøring og dreiing:** motoren dreies for hånd med full oljesirkulasjon.
3. **Motoring:** motoren dreies med startluft uten drivstoff; trykk og lekkasjer kontrolleres.
4. **Første start:** kort tomgang ved kai med overvåking av trykk, temperaturer og eksostemperatur per sylinder.
5. **Belastning:** gradvis økt last, først ved kai og deretter på prøvetur.
6. **Logging:** trykk, temperatur, turtall, last og avvik loggføres manuelt og i STK.
7. **Resultat:** prøveprotokoll, driftskort med grenseverdier, og godkjente start-, drifts-, stopp- og nødprosedyrer.

Oppretting av aksellinjen og prøving av fremdrift skjer etter sjøsetting.

## 11. Drift, opplæring og vedlikehold

* **Bemanning:** maskinsjef og vakthavende maskinister med praktisk opplæring før selvstendig vakt. Dokumenter hvem som kan betjene hvert anlegg.
* **Driftskort** ved betjeningsplassen: normalområde, alarmgrense og tiltaksgrense for hvert kritisk målepunkt, med kilde og godkjenning. Samme grenser legges inn i STK.
* **Maskinvakt:** loggrunder (forslag: hver time, oftere ved oppstart og manøvrering). Originalinstrumentene er primære; STK brukes til trender og varsler.
* **Vedlikehold:** etter driftstimer og kalenderfrister. Historiske intervaller (før/etter drift, 50, 250, 500 timer og årlig) kontrolleres mot håndboken før bruk. STK gir gangtimer og starter automatisk.
* **Konservering** ved lengre opphold.
* **Rutinehåndbok** bygd på verifiserte håndbøker, prøvedriftslogger, sertifikater og sikkerhetsstyring.

## 12. Reservedeler og reservemotorer

* Felles oversikt over delenumre, beholdning, lagersted og ansvar. Prioriter etter kritikalitet og leveringstid.
* Mange pakninger og tetninger må trolig lages etter prøver.
* Skill mellom verktøy om bord og verkstedutstyr på land. Avklar hva som skal finnes i **Horten og Mandal**.
* Reservemotorer: se [hovedplanen for hovedmotorene](../hovedmotorer/hovedplan/).

## 13. Risikoer og åpne spørsmål

### 13.1 Største risikoer
| Risiko | Konsekvens | Tiltak |
| :--- | :--- | :--- |
| Hovedmotorenes tilstand ukjent | Omfang og kostnad kan øke kraftig | Kartlegging og overhaling på verksted; reservemotoren settes inn først (punkt 7.1, hovedplan for hovedmotorene) |
| Få fagfolk med Deltic-erfaring | Feil ved overhaling og drift | Knytte til seg eksterne fagmiljøer tidlig |
| Mangel på deler og dokumentasjon | Forsinkelser, spesialtilvirking | Dokumentjakt i fase 0; reservedelsoversikt |
| Hovedmotorene veier ca. 6,2 tonn | Krever egen løfteløsning | Løfteplan, løfteåk og mobilkran (punkt 6.1) |
| Asbest | Helsefare, stans, saneringskostnad | Prøver tidlig; godkjent firma |
| STK påvirker originalen | Feilvisning, oljelekkasje, jordfeil | Prinsippene i punkt 8.2; sjekkliste punkt 8.10 |
| Regelverk og vernestatus uavklart | Krav til brannvern, alarmer, el-anlegg | Avklar tidlig med Sjøfartsdirektoratet og vernemyndighet (punkt 15) |
| Kostnader | Prosjektet stopper | Budsjett etter kartlegging; søknader |

### 13.2 Åpne spørsmål
* Hvilken motor har serienr. 534, og hva er data for den andre motoren?
* Hvilken løfteløsning og løftevei skal brukes når hovedmotorene løftes ut?
* Er instrumentene på motorpanelet mekaniske eller elektriske?
* Hva betyr skalaen 85–155 på «Pumpeåpning»?
* Stemmer arbeidstrykket i startluftanlegget (30 kg/cm² ifølge Tjeld-håndboken) med anlegget om bord?
* Hvilken grense for kontinuerlig effekt gjelder for Skreis motorer? (Se punkt 2.2.)
* Er eksosen ført slik Tjeld-håndboken beskriver, og er asbestmattene fortsatt der?
* Hvilken vernestatus har Skrei, og under hvilket regelverk skal hun seile? (Se punkt 15.)
* Skal STK-data synkroniseres til land, og hvem skal ha tilgang?

## 14. De første 30 dagene

| Uke | Maskin | Elektro, instrumentering og STK |
| :--- | :--- | :--- |
| **1** | Avfuktere; registrer skilt og serienumre på begge motorer, girhus og aggregater; start løfteplan for hovedmotorene (bekreftet vekt, løfteløsning, løfteåk). | Midlertidig 230 V arbeidsstrøm; LOTO på anlegget; foto og merking av tavler og motorpaneler. |
| **2** | Oljeprøver fra gir og V-drev. | Asbestprøver (tavler, eksosisolasjon, himling); start kartlegging av instrumenter (mekanisk/elektrisk) til signallisten. |
| **3** | Inspiser sjøkister, sjøventiler og eksosføring; kartlegg startluftanlegget. | Isolasjonsmåling av hovedkurser; åpne generatorer for inspeksjon; kontroller batterier og likeretter. |
| **4** | Gjennomgang av funn; forslag til arbeidsomfang for rørsystemer og hjelpesystemer. | Signallisten «Kartlagt»; første utkast til STK-prosjektering og avklaring med vernemyndighet. |

Befaringene i uke 1–3 gjennomføres med *kartleggingsskjemaet*. Parallelt avklares organisering og regelverk (punkt 15).

## 15. Regelverk og vernestatus

{{% alert title="Status" color="warning" %}}
Ingen av punktene under er avklart. Kapitlet beskriver **hva som må avklares** og hvorfor. Konkrete regler og krav hentes fra Sjøfartsdirektoratet og vernemyndigheten, ikke fra denne planen.
{{% /alert %}}
### 15.1 Hvorfor dette må avklares tidlig
Regelverket Skrei skal seile under, bestemmer blant annet:
* krav til **brannvern** (deteksjon, fast slokkeanlegg i maskinrommet, brannpumpe);
* krav til **lensing og lensealarmer**;
* krav til **elektrisk anlegg** (vern, isolasjonsovervåking, kabler, nødstrøm);
* om **STK** kan være et rent informasjonssystem, eller om deler av det må typegodkjennes;
* krav til **trykkbeholdere** (startluft) og **maskinmannskapets kvalifikasjoner**;
* hvor mange personer som kan være om bord, og i hvilket fartsområde.

Svarene kan endre arbeidsomfang og budsjett vesentlig, og bør derfor være på plass før fase 2 avsluttes (punkt 5).

## Liste hovedkomponenter

| Komponent | Beskrivelse |
| :--- | :--- |
| **Fartøy** | MTB i Tjeld-klassen, bygget av A/S Westermoen Båtbyggeri og Mek Verksted, Mandal, levert 14. januar 1966. Skrognummer P380. Treskrog, 24,5 m og ca. 80 tonn fullastet |
| **Hovedmotorer** | 2 × Napier Deltic T18-37K. 18 sylindre (3 banker × 6), 36 stempler, 3 veivaksler. Maks. 3 100 bhp ved 2 100 o/min; kontinuerlig effekt, se punkt 2.2. Én innsprøytningspumpe og dyse per sylinder. Trykkluftstart. Tørrvekt med girkasse ca. 6 183 kg |
| **Girhus** | Serienr. 534, modifikasjonsstandard IV + C308-312-313-319. Utveksling 1,8574 : 1 |
| **Reverseringsgir** | Hydrauliske koblinger |
| **V-drev** | Ett per motor, vinkel 18°, utveksling 1:1, med trykk- og temperaturmåling på panelet |
| **Propellaksler** | Braketter og hylse |
| **Propeller** | Diameter 47″, stigning 62,4″, 120 kg per stk. |
| **Hjelpemotorer** | Perkins, firesylindret firetakts diesel, 38 BHK ved 1 800 o/min |
| **Startluftanlegg** | Poppe WP 2340 S-kompressor på hver generator og én startluftbeholder (126,5 l, 30 kg/cm²) per kompressor |
| **Generatorer** | HANSA SG 25 4, 26 kVA, 440 V, 3-fase, 60 Hz |
| **Hovedtavle** | Produsent fra Kristiansand. Skrusikringer, pakkebrytere og jordvoltmetre for 440, 220 og 115 V |
| **Transformatorer** | 440/220 V og 440/115 V |
| **24 V-anlegg** | Likeretter med trinnkobler og batterier 2 × 12 V, 200 Ah |
| **Landstrøm** | 440 V 35 A og 220 V 60 A |
| **Instrumentpanel** | 18 pyrometre per motor (ett per sylinder), måler i lb/in² og °C. Pumpeåpning, clutch-, V-drev- og boosttrykk, varsellampe for smøreolje |
| **Eksosanlegg** | Eksosrør med nyere sølvfarget bekledning. Opprinnelig isolasjon oppgitt som asbestmatter |

## Vedlegg B: Kilder

| Kilde | Innhold | Brukt til |
| :--- | :--- | :--- |
| *KNM Skrei – maskinrommet* (maskinrom.md) | Kursnotater og håndbok T18-37K (des. 1967), effekt, utveksling, innsprøytning, startluft, intervaller | Punkt 2, 7 og 10–12 |
| [Tekniske data fra *Håndbok for «Tjeld» klasse MTB*]({{< relref "/docs/haandbok-Tjeld-tekniskedata/_index.md" >}}) (juli 1964) | Ytelsesgrenser, V-drev, propeller, startluft, eksos, CO₂-anlegg | Punkt 2, 4.3, 7 og 8.6 |
| [Deltic-manualen T18-37K](../../T18_37K/) | Motorvekt, ytelsesgrenser, trykk og temperaturer | Punkt 2.2, 6.1 og 8.6 |
| Deltic-håndbok, art. 1.5, fig. 1.8–1.9, kap. 15 | Veivakselfasing og porttider | Punkt 2.2 |
| *Skipsteknisk kontrollsystem (STK)* (skipsteknisk.md) | STK-konsept, metoder, arkitektur, signalliste, faser | Punkt 8 |
| *Elektrisk anlegg* (elektro.md) | Strømsystem, batterier, startmotorer | Punkt 2.4 og 7.6 |
| Bilder om bord og i hangaren (IMG_2370–2410) | Merkeskilt, tavler, instrumentpanel, skrog | Punkt 2 og 7.5, Liste hovedkomponenter |
| PTF 17–22 Boat Manual, kap. II (ptfnasty.com) | Eksos og kjøling på amerikanske PTF-båter | Bare som sammenligning (punkt 7.4) |
| IEC 60364-6 | Testspenning og minimumsverdier for isolasjonsmåling | Punkt 9.3 |
