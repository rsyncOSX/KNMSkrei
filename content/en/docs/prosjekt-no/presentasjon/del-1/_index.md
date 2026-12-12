---
title: "Del 1: Start og fakta"
linkTitle: "Del 1"
weight: 10
description: "Ressurser i prosjektet, hovedmotorer, kraftoverføring, hjelpeaggregater og strømsystem."
aliases:
  - /docs/prosjekt-no/del-1/
---

## Ressurser i prosjektet

**Folk.** Maskin- og elektrodetaljen (5. detaljen) har deltakere i Horten og Mandal. Se [Deltakere](../../#deltakere) på oversiktssiden.

**Reservemotor.** Prosjektet har én reservemotor, en Napier Deltic som står på Marinemuseet (MMU).

**Dokumentasjon.** Manualene kopieres og digitaliseres, på samme måte som [T18-37K-manualen](/docs/t18_37k/).

**Fagmiljøer og samarbeid.**

- Isegran Fartøyvernsenter: asbestsanering og nye isolasjonsmatter. Har hovedansvaret for skrogarbeidene, som ikke er en del av dette prosjektet.
- Engelsviken Slipp AS: møte og befaring 7. januar 2027.
- Deltic-miljøer i Storbritannia: besøk i England 4.–7. mars 2027 for kompetanse og erfaringer.

## To Napier Deltic T18-37K

**Ytelsesdata per motor**

- **Hurtiggående og kraftige dieselmotorer** med høy effekt i forhold til vekt og størrelse.
- Maksimal kontinuerlig effekt er **2 400 bhp ved 1 800 o/min**.
- Maksimal effekt er **3 100 bhp ved 2 100 o/min**, med en grense på 15 minutter over 1 800 o/min.
- Driftsgrenser for Skreis motorer må fastsettes etter prøvedrift.

Begge er væskekjølte totaktsdieselmotorer med mekanisk assistert turboblåser og trykkluftstart.

![Siden av en hovedmotor om bord, med rør og kabler](/images/skrei/IMG_2392.jpg)

*Babord hovedmotor.*

Effekten er oppgitt i britiske brake horsepower (bhp) i kursnotatene fra desember 1967. Ett fotografert girhusskilt viser T18-37K og serienummer 534. Avklar plassering, motorens eget serienummer og hvilke modifikasjoner som gjelder. Registrer den andre motoren separat.

## Fra Napier Deltic til propellaksel

De 18 sylindrene er fordelt på tre sylinderbanker. Et tannhjulssystem samler kraften fra de tre veivakslene og fører den videre til giret. Girutvekslingen er **1,8574 : 1**.

![Veivakselfasing sett fra motorens frie ende, med eksosstempelet i C1 ved øvre dødpunkt](/images/deltic/t18-37k-phasing-verified.svg)

*Veivakselfasing for A1, B1 og C1.*

![Sidevisning av Napier Deltic](/images/project/napier_deltic_engine_left.jpg)

*Sidevisning av Napier Deltic.*

Med 2 100 o/min på motoren tilsvarer utvekslingen om lag 1 131 o/min på girets utgående aksel. Følg aksellinjen videre gjennom koblinger, lager og akseltetninger til propellen.

## Når innsugs- og eksosportene åpner og lukker

![Fem faser i totaktssyklusen: ekspansjon, eksosutslipp, spyling, etterfylling med ladeluft og kompresjon. Eksosportene åpner og stenger før innsugsportene.](/images/deltic/t18-37k-cycle-verified.svg)

*Veivvinklene er målt fra eksosstempelets øvre dødpunkt. Historiske data spriker noe for innsugsportene. Avklar hvilke verdier som gjelder for motorene om bord.*

## 18 sylindre og 36 stempler per motor

- **To stempler i hver sylinder** beveger seg mot hverandre. Forbrenningsrommet ligger mellom dem.
- **Verken topplokk eller ventiler.** Stemplene åpner og lukker porter i sylinderveggene.
- **Tre veivaksler** i trekantens hjørner gir navnet: delta, **Δ**.
- **18 × 20° = 360°:** én forbrenning hver **20. veivgrad**. Ved **2 100 o/min** gir det **630 forbrenninger per sekund** per motor, og den karakteristiske lyden fra Napier Deltic.

Den nederste veivakselen roterer motsatt vei av de to øverste.

Beregning: 360° / 18 = 20° og 2100 / 60 × 18 = 630 forbrenninger per sekund. Dette er forbrenningsfrekvensen, ikke en påstand om at hele motorlyden har én enkelt tone på 630 Hz. Eksos, innsug, turboblåser og mekaniske lyder bidrar også. I samme sylinder har eksosstempelet dessuten et eget faseforsprang på 20°. Skill derfor tenningsintervallet på 20° fra dette faseforspranget.

## Hjelpeaggregater og strømsystem

- **Hjelpemotorer:** to firesylindrede firetakts dieselmotorer (Perkins), ferskvannskjølt, **38 BHK ved 1 800 o/min**. Hver har 24 V elektrisk starter, 24 V likestrømsdynamo, ferskvanns- og sjøvannspumpe og trykkregulator.
- **Montering:** hvert aggregat står på seks vibrasjonsdempere på et aluminiumsfundament, festet til langskipsdrager «C» og sidespantene.
- **HANSA-generator SG 25 4:** direkte drevet av hjelpemotoren. Selvregulert 3-fase vekselstrømsgenerator, 440 V, 60 Hz, **27,4 kVA** ifølge håndboken. Ett merkeskilt om bord viser **26 kVA · 1 800 o/min**.
- **Spenningsregulator:** på skott 49 over hver generator; drosselspole, transformator, likeretter og kondensator (se fig. 5.1.2).
- **Kompressor:** Poppe **WP 2340 S** på hver generator, drevet med tre kileremmer og Conax-clutch fra generatorens gjennomgående aksel. Ensylindret to-trinns høytrykkskompressor, **0,127 m³/min ved 30 kg/cm²**, sjøvannskjølt fra hjelpemotorens kjølesystem.
- **Startluftbeholdere:** én per kompressor, montert i fundamenter på spantene over hjelpemotorene.
- **440 V · 60 Hz:** generatorene leverer til hovedtavlen, med sikringer og pakkebrytere.
- **220 V og 115 V vekselstrøm:** via transformatorer fra 440 V-nettet.
- **24 V likestrøm:** likeretter og batteri, blant annet til nødlys, lanterner og alarmer.
- **Isolerte nett:** jordvoltmetre for 440, 220 og 115 V.
- **Landstrøm:** inntak for både 440 V og 220 V.

Detaljer på siden [Electrical installation]({{< relref "/docs/electrical-installation/index.md" >}}).

![Hjelpediesel, generator og reimdrevet utstyr i maskinrommet](/images/skrei/IMG_2410.jpg)

*Hjelpeaggregatet med kompressoren over generatoren.*

![HANSA-generatorens merkeskilt med 26 kVA, 440 volt og 60 hertz](/images/skrei/IMG_2409.jpg)

*HANSA-generatorens merkeskilt.*

Den reimdrevne enheten over generatoren er startluftkompressoren. Kompressoren er produsert i Vest-Tyskland av Wilhelm Poppe GmbH, og generatoren av Hansa-Motoren Fabrik. Kileremmene er Continental 13 × 1250. For hjelpemotorene viser håndboken til «Workshop Manual for Perkins Diesel», og for kompressorens reservedeler til Poppe-brosjyren. Startluft er omtalt under «Startluft og oppstart» i [del 2]({{< relref "/docs/prosjekt-no/presentasjon/del-2/_index.md#startluft-og-oppstart" >}}).

Generatorskiltet viser også 34,1 A og effektfaktor 0,8, tilsvarende 20,8 kW ved oppgitt effektfaktor. Avviket mot håndbokens 27,4 kVA (27,5 kVA i kapittel 5) avklares, og merkedata registreres for hvert aggregat.

Håndboken oppgir to 12 V batterier i serie, 200 Ah, og 24 V elektriske startere for hjelpemotorene. Dette er historiske installasjonsdata, ikke bekreftelse på alle komponentene som står om bord i dag.
