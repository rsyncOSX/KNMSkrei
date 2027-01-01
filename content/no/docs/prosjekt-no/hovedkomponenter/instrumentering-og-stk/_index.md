---
title: "Instrumentering og STK"
weight: 150
description: "18 pyrometre per motor (ett per sylinder), målere i lb/in² og °C. Pumpeåpning, clutch-, V-drev- og boosttrykk, og varsellampe for smøreolje. Nytt kontrollsystem (STK) ved siden av det originale."
# Status: planlegges, pågår, venter eller utført. Steg uten status er ikke startet
steg:
  - navn: Kartlegge instrumenter og givere
    merknad: Ingen signaler er kartlagt
  - navn: Reparere og kalibrere originalinstrumentene
  - navn: Avklare konsept og grenseverdier for STK
  - navn: Prosjektere STK
  - navn: Bygge og teste prototyp på land
  - navn: Installere STK
  - navn: Sette STK i drift
    merknad: Før første oppstart av motorene
no_list: true
---

{{% komponent %}}

## Tekniske data

*Tallene er fra håndbøker og merkeskilt, og må kontrolleres om bord før de brukes i drift.*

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

## Arbeid

* Avklar for hvert instrument om det er **mekanisk** (Bourdon-rør, kapillær) eller **elektrisk** (resistiv giver, termoelement, tachogenerator). Dette styrer STK-tilkoblingen ([STK]({{< relref "/docs/prosjekt-no/hovedkomponenter/instrumentering-og-stk/stk.md" >}})).
* Reparer og kalibrer instrumentene hos spesialist før prøvedrift, deretter årlig.
* Prøv varsellamper og alarmer.
