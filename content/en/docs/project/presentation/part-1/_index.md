---
title: "Part 1: Background and facts"
linkTitle: "Part 1"
weight: 10
description: "Project resources, main engines, power transmission, auxiliary sets and electrical system."
aliases:
  - /docs/project/part-1/
---

## Project resources

**People.** The engine and electrical detail (the 5th detail) has participants in Horten and Mandal. See [Participants]({{< relref "/docs/prosjekt-no/_index.md" >}}#deltakere) (in Norwegian).

**Spare engine.** The project has one spare engine, a Napier Deltic kept at the Royal Norwegian Navy Museum (Marinemuseet, MMU).

**Documentation.** The manuals are being copied and digitised, in the same way as the [T18-37K manual](/docs/t18_37k/).

**Specialist communities and cooperation.**

- Isegran Fartøyvernsenter (vessel conservation centre): asbestos removal and new insulation mats. Main responsibility for the hull work, which is not part of this project.
- Engelsviken Slipp AS (slipway): meeting and inspection on 7 January 2027.
- Deltic communities in the United Kingdom: visit to England on 4–7 March 2027 for competence and experience.

## Two Napier Deltic T18-37K engines

**Performance data per engine**

- **High-speed, powerful diesel engines** with a high power output relative to their weight and size.
- Maximum continuous rating is **2,400 bhp at 1,800 rpm**.
- Maximum power is **3,100 bhp at 2,100 rpm**, with a limit of 15 minutes above 1,800 rpm.
- Operating limits for Skrei’s engines must be established after trial running.

Both are liquid-cooled two-stroke diesel engines with a mechanically assisted turbo-blower and compressed-air starting.

![Side of a main engine aboard, with pipework and cables](/images/skrei/IMG_2392.jpg)

*Port main engine.*

Power is given in British brake horsepower (bhp) in the course notes of December 1967. One photographed gearbox casing plate shows T18-37K and serial number 534. Clarify its location, the engine’s own serial number and which modifications apply. Record the second engine separately. See [Main engines]({{< relref "/docs/main-engines/_index.md" >}}).

## From Napier Deltic to propeller shaft

The 18 cylinders are arranged in three cylinder banks. A gear train combines the power from the three crankshafts and transmits it to the gearbox. The gear ratio is **1.8574 : 1**.

![Crankshaft phasing viewed from the engine’s free end, with the exhaust piston in C1 at top dead centre](/images/deltic/t18-37k-phasing-verified.svg)

*Crankshaft phasing for A1, B1 and C1.*

![Side view of a Napier Deltic](/images/project/napier_deltic_engine_left.jpg)

*Side view of a Napier Deltic.*

At 2,100 rpm on the engine, the ratio corresponds to about 1,131 rpm on the gearbox output shaft. Follow the shaft line onwards through couplings, bearings and shaft seals to the propeller.

## When the inlet and exhaust ports open and close

![Five stages of the two-stroke cycle: expansion, exhaust release, scavenging, charging with boost air and compression. The exhaust ports open and close before the inlet ports.](/images/deltic/t18-37k-cycle-verified.svg)

*Crank angles are measured from exhaust-piston top dead centre. Historical data differ somewhat for the inlet ports. Clarify which values apply to the engines aboard.*

## 18 cylinders and 36 pistons per engine

- **Two pistons in each cylinder** move towards each other. The combustion space lies between them.
- **Neither cylinder heads nor valves.** The pistons open and close ports in the cylinder walls.
- **Three crankshafts** at the corners of the triangle give the engine its name: delta, **Δ**.
- **18 × 20° = 360°:** one firing every **20° of crank rotation**. At **2,100 rpm** this gives **630 firings per second** per engine, and the characteristic sound of the Napier Deltic.

The lower crankshaft rotates in the opposite direction to the two upper ones.

Calculation: 360° / 18 = 20° and 2,100 / 60 × 18 = 630 firings per second. This is the firing frequency, not a claim that the whole engine sound is a single 630 Hz tone. Exhaust, intake, turbo-blower and mechanical noise also contribute. Within each cylinder, the exhaust piston also has its own 20° phase lead. Keep the 20° firing interval distinct from this phase lead.

## Auxiliary engines and electrical system

- **Auxiliary engines:** two four-cylinder, four-stroke, fresh-water-cooled Perkins diesels, **38 BHP at 1,800 rpm**. Each has a 24 V electric starter, a 24 V DC dynamo, fresh-water and sea-water pumps and a pressure regulator.
- **Mounting:** each set stands on six anti-vibration mounts on an aluminium foundation, secured to longitudinal girder “C” and the side frames.
- **HANSA generator SG 25 4:** driven directly by the auxiliary engine. Self-regulating three-phase AC generator, 440 V, 60 Hz, **27.4 kVA** according to the handbook. One nameplate aboard reads **26 kVA · 1,800 rpm**.
- **Voltage regulator:** on bulkhead 49 above each generator; choke coil, transformer, rectifier and capacitor (see Fig. 5.1.2).
- **Compressor:** a Poppe **WP 2340 S** on each generator, driven by three V-belts and a Conax clutch from the generator’s through shaft. Single-cylinder two-stage high-pressure compressor, **0.127 m³/min at 30 kg/cm²**, cooled by sea water from the auxiliary engine’s cooling system.
- **Starting-air receivers:** one per compressor, mounted in foundations on the frames above the auxiliary engines.
- **440 V · 60 Hz:** the generators supply the main switchboard, with fuses and rotary switches.
- **220 V and 115 V AC:** via transformers from the 440 V network.
- **24 V DC:** rectifier and battery, used among other things for emergency lighting, navigation lights and alarms.
- **Isolated networks:** earth voltmeters for 440, 220 and 115 V.
- **Shore power:** inlets for both 440 V and 220 V.

Details are on the [Electrical installation]({{< relref "/docs/electrical-installation/index.md" >}}) page.

![Auxiliary diesel, generator and belt-driven equipment in the engine room](/images/skrei/IMG_2410.jpg)

*The auxiliary set with the compressor above the generator.*

![HANSA generator nameplate showing 26 kVA, 440 volts and 60 hertz](/images/skrei/IMG_2409.jpg)

*HANSA generator nameplate.*

The belt-driven unit above the generator is the starting-air compressor. The compressor was made in West Germany by Wilhelm Poppe GmbH, and the generator by Hansa-Motoren Fabrik. The V-belts are Continental 13 × 1250. For the auxiliary engines the handbook refers to the “Workshop Manual for Perkins Diesel”, and for compressor spare parts to the Poppe brochure. Starting air is covered under [Starting air and start-up]({{< relref "/docs/project/presentation/part-2/_index.md#starting-air-and-start-up" >}}) in Part 2.

The generator plate also shows 34.1 A and a power factor of 0.8, corresponding to 20.8 kW at the stated power factor. The discrepancy with the handbook’s 27.4 kVA (27.5 kVA in Chapter 5) is to be resolved, and rating data recorded for each set.

The handbook gives two 12 V batteries in series, 200 Ah, and 24 V starter motors for the auxiliary engines. These are historical installation data, not confirmation of every component aboard today.
