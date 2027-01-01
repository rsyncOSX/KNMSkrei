---
title: "Hovedtavle"
weight: 110
description: "Produsent fra Kristiansand. Skrusikringer, pakkebrytere og jordvoltmetre for 440, 220 og 115 V."
# Status: planlegges, pågår, venter eller utført. Steg uten status er ikke startet
steg:
  - navn: Fotografere og merke
  - navn: Isolasjonsmåle og inspisere
  - navn: Rengjøre og reparere
  - navn: Kalibrere instrumentene
  - navn: Sette på spenning og prøve
no_list: true
---

{{% komponent %}}

## Tekniske data

*Tallene er fra håndbøker og merkeskilt, og må kontrolleres om bord før de brukes i drift.*

| Opplysning | Verdi |
| :--- | :--- |
| Hovedtavle | Bygget i **Kristiansand S, Norway** (produsentskilt delvis lesbart) |
| Primærnett | **440 V, 3-fase, 60 Hz** |
| Sekundærnett | **220 V** og **115 V** via transformatorer (*Trafo 440/220* og *Trafo 440/115*) |
| Vern i tavlen | Hovedsakelig porselens skrusikringer og pakkebrytere; «Hovedsikringer gen. I/II 50 A» |
| Synkronisering | Synkroniseringsinstrument («langsamer/schneller») og to frekvensmålere |
| Isolasjonsovervåking | **Jordvoltmeter for 440 V, 220 V og 115 V** med velger (R-S, S-T, R-T, R-⏚, S-⏚, T-⏚); 440 V-instrumentet har kΩ-skala. Tyder på **isolerte nett (IT-system)** |
| Røykanlegg | Egen bryter «Røkanlegg» på tavlen. Funksjon avklares |

## Arbeid

* **Hovedtavle:** rengjør (etter asbestprøver; prøvene fra maskinrom og styremaskinrom er negative, se [prøvesvarene]({{< relref "/docs/prosjekt-no/_index.md" >}}#asbestprover)), kontroller sikringsholdere, pakkebrytere, samleskinner og klemmer. Reparer og kalibrer volt-, ampere-, kW- og frekvensmålere og synkroniseringsinstrumentet.
* **Isolasjonsovervåking:** de originale jordvoltmetrene restaureres og brukes. Vurder i tillegg en skjult moderne isolasjonsovervåker (IMD) med signal til STK.
* **Vern:** kartlegg om dagens sikringer gir forsvarlig vern. Der moderne vern kreves, monteres det skjult bak tavlen.
* **Kabler:** isolasjonsmål alle kurser. Kabler som feiler, skiftes med marin kabel. Synlig utseende avklares med vernemyndighet, innenfor brannkravene.

## Sikkerhet

* **Hold anlegget spenningsløst.** Bruk midlertidig 230 V arbeidsstrøm fra land. Ikke sett spenning på 440 V-, 220 V-, 115 V- eller 24 V-anlegget før isolasjonsmåling og inspeksjon er gjort (se [planen]({{< relref "/docs/prosjekt-no/hovedkomponenter/hovedtavle/isolasjonsmaling.md" >}})).
* **Lås og merk (LOTO).** Landstrøm, generatorsikringer og batteribrytere åpnes, låses og merkes. Bekreft spenningsløs tilstand med et CAT III/IV-instrument.
* **Isolerte nett.** Anlegget ser ut til å være bygget som isolerte nett (IT-system) med jordvoltmetre. Ingen midlertidige eller nye installasjoner, heller ikke STK, må koble det til skrog eller jord.
