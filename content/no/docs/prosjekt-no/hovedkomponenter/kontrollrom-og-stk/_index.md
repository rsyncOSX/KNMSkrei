---
title: "Kontrollrom og STK"
weight: 110
description: "Instrumenter og fjernregulering. 18 ekshausttermometre per motor (ett per sylinder), målere i lb/in² og °C. Pumpeåpning, clutch-, V-gear- og boosttrykk, og varsellampe for smøreolje. Nytt kontrollsystem (STK) ved siden av det originale."
# Status: ikke startet, planlegges, pågår, venter eller utført
status: ikke startet
merknad: "Ingen signaler er kartlagt."
no_list: true
---

{{% komponent %}}

## Tekniske data

**I Tjeld-håndboken:** [3.2.3 Kontrollrommet]({{< relref "/docs/haandbok-Tjeld/03-hovedarrangement.md" >}}#a-3-2-3), [3.3.1 Fjernregulering]({{< relref "/docs/haandbok-Tjeld/03-hovedarrangement.md" >}}#a-3-3-1).

*Tallene er fra håndbøker og merkeskilt, og må kontrolleres om bord før de brukes i drift.*

**Betjening:** hydraulisk regulator og servo, mekaniske overføringer fra bro og maskinrom, hydraulisk kontrollenhet for gearet, start/stopp-hendler og indikator for pumpeåpning. Registrer hva som faktisk er montert og i bruk. Tjeld-håndboken oppgir fjernregulering med «Teleflex»-kabler fra bro og kontrollrom, for både hovedmotorer og hjelpemotorer.

**Original instrumentering per hovedmotor** (instrumenttavlen, bilde om bord):

| Instrument | Område | Merknad |
| :--- | :--- | :--- |
| Ekshausttemperatur, **18 ekshausttermometre** A1–A6, B1–B6, C1–C6 | 0–800 °C | Weston-instrumenter; ett per sylinder; trolig termoelementer |
| Omdr./min | 0–2 400 o/min (Smiths, ×100) | |
| Pumpeåpning | Skala 85–155 (Smiths) | Enhet avklares |
| Smøreolje (varsellampe) | – | Rød lampe |
| Clutch trykk | 0–200 lb/in² | |
| Diesel trykk | 0–50 lb/in² | |
| Boost trykk | 0–25 lb/in² | Trykk fra turboblåseren |
| Sm.olje trykk | 0–200 lb/in² | **Mest kritiske målepunkt** |
| V-drive trykk | 0–50 lb/in² | Gjelder V-gearet |
| Kj.veske trykk | 0–50 lb/in² | |
| Sm.olje inn / Sm.olje ut | 0–100 °C | |
| V-drive temp | 0–100 °C | Gjelder V-gearet |
| Kj.veske temp | 0–100 °C | |
| Rød lampe nederst på instrumenttavlen | – | Funksjon avklares |

## Arbeid

* Avklar for hvert instrument om det er **mekanisk** (Bourdon-rør, kapillær) eller **elektrisk** (resistiv giver, termoelement, tachogenerator). Dette styrer STK-tilkoblingen ([STK]({{< relref "/docs/prosjekt-no/hovedkomponenter/kontrollrom-og-stk/stk.md" >}})).
* Reparer og kalibrer instrumentene hos spesialist før prøvedrift, deretter årlig.
* Prøv varsellamper og alarmer.
