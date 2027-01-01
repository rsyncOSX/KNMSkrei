---
title: "Elektrisk anlegg"
weight: 60
description: "Generatorer, hovedtavle, kontrolltavle, transformatorer, 24 V-anlegg og landtilkobling. 440, 220 og 115 V vekselstrøm og 24 V likestrøm."
# Status: ikke startet, planlegges, pågår, venter eller utført
status: planlegges
merknad: "Generatorene skal løftes i april eller mai. Vi avklarer hvem som skal overhale dem."
no_list: true
---

{{% komponent %}}

## Tekniske data

**I Tjeld-håndboken:** [5.1 Elektrisk anlegg]({{< relref "/docs/haandbok-Tjeld/05-elektrisk-anlegg.md" >}}#a-5-1), [8.5 Elektrisk anlegg i bruk]({{< relref "/docs/haandbok-Tjeld/08-rettledning-i-bruk.md" >}}#a-8-5).

*Tallene er fra håndbøker og merkeskilt, og må kontrolleres om bord før de brukes i drift.*

### Generatorer

| Opplysning | Verdi |
| :--- | :--- |
| Generator (én av to) | **HANSA SG 25 4**, Motorenfabrik Hamburg-Bahrenfeld. **26 kVA · 440 V · 34,1 A · cos φ 0,8 · 1 800 o/min · 60 Hz**. Gen.nr. 642 7?7. Magnetisering ca. 38 V |
| Generator, historisk oppgitt | 27,4 kVA (27,5 kVA i kapittel 5), selvregulert, 3-fase, 440 V, 60 Hz. Avvik mot merkeskiltet avklares per generator |
| Spenningsregulator | På skott 49 over hver generator |

### Hovedtavle og kontrolltavle

| Opplysning | Verdi |
| :--- | :--- |
| Hovedtavle | Bygget i **Kristiansand S, Norway** (produsentskilt delvis lesbart) |
| Primærnett | **440 V, 3-fase, 60 Hz** |
| Sekundærnett | **220 V** og **115 V** via transformatorer (*Trafo 440/220* og *Trafo 440/115*) |
| Vern i hovedtavlen | Hovedsakelig porselens skrusikringer og pakkebrytere; «Hovedsikringer gen. I/II 50 A» |
| Synkronisering | Synkroniseringsinstrument («langsamer/schneller») og to frekvensmetre |
| Isolasjonsovervåking | **Jordvoltmeter for 440 V, 220 V og 115 V** på kontrolltavlen, med vender (R-S, S-T, R-T, R-⏚, S-⏚, T-⏚); 440 V-instrumentet har kΩ-skala. Tyder på **isolerte nett (IT-system)** |
| Røykanlegg | Egen bryter «Røkanlegg» på tavlen. Funksjon avklares |

### Transformatorer

| Opplysning | Verdi |
| :--- | :--- |
| Trafo 440/220 V | 3-fase tørrtransformator, A/S Rich. Pheiffer, type KT-TS, 30 kVA |
| Trafo 440/115 V | 3-fase tørrtransformator, A/S Rich. Pheiffer, type KT-TS-5, 5 kVA |

### 24 V-anlegg

| Opplysning | Verdi |
| :--- | :--- |
| Likestrøm | **24 V** med likeretter (trinnkobler 1–4 på kontrolltavlen) og lading av akkumulator st.b./b.b. |
| Blyakkumulatorer | 2 × 12 V i serie, 200 Ah |

### Landtilkobling

| Opplysning | Verdi |
| :--- | :--- |
| Landtilkobling | Inntak for 440 V (3 × 10 mm², 35 A) og 220 V (3 × 10 mm², 60 A); vender «1 Land / 2 Trafo» |

## Arbeid

* **Generatorer:** rengjør, tørk og isolasjonsmål viklinger; skift lagre; overhal spenningsregulatorene. Registrer merkedata for hver generator.
* **Hovedtavle og kontrolltavle:** rengjør (etter asbestprøver; prøvene fra maskinrom og styremaskinrom er negative, se [prøvesvarene]({{< relref "/docs/prosjekt-no/om-prosjektet.md" >}}#asbestprover)), kontroller sikringsholdere, pakkebrytere, samleskinner og klemmer. Reparer og kalibrer volt-, ampere-, kW- og frekvensmetre og synkroniseringsinstrumentet.
* **Isolasjonsovervåking:** de originale jordvoltmetrene restaureres og brukes. Vurder i tillegg en skjult moderne isolasjonsovervåker (IMD) med signal til STK.
* **Vern:** kartlegg om dagens sikringer gir forsvarlig vern. Der moderne vern kreves, monteres det skjult bak tavlen.
* **Kabler:** isolasjonsmål alle kurser. Kabler som feiler, skiftes med marin kabel. Synlig utseende avklares med vernemyndighet, innenfor brannkravene.
* **Transformatorer:** isolasjonsmål og inspiser.
* **24 V og lading:** kontroller likeretter, trinnkobler, akkumulator og batterikasse med ventilasjon. Ladeampermetrene for st.b./b.b. mangler i dag (blindplater).
* **Isolasjonsmåling:** se [egen plan]({{< relref "/docs/prosjekt-no/hovedkomponenter/elektrisk-anlegg/isolasjonsmaling.md" >}}) for hele anlegget.

## Sikkerhet

* **Hold anlegget spenningsløst.** Bruk midlertidig 230 V arbeidsstrøm fra land. Ikke sett spenning på 440 V-, 220 V-, 115 V- eller 24 V-anlegget før isolasjonsmåling og inspeksjon er gjort (se [planen]({{< relref "/docs/prosjekt-no/hovedkomponenter/elektrisk-anlegg/isolasjonsmaling.md" >}})).
* **Lås og merk (LOTO).** Landtilkobling, generatorsikringer og nødbryteren for 24 V åpnes, låses og merkes. Bekreft spenningsløs tilstand med et CAT III/IV-instrument.
* **Isolerte nett.** Anlegget ser ut til å være bygget som isolerte nett (IT-system) med jordvoltmetre. Ingen midlertidige eller nye installasjoner, heller ikke STK, må koble det til skrog eller jord.
