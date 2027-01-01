---
title: "Slik legger du inn nytt"
weight: 90
description: "Skriv hver ting ett sted. Status, oppgavelisten, ukeplanene og møtesidene henter den derfra."
---

## Ny oppgave

Legg til en blokk i `data/oppgaver.yaml`. Når noe er gjort, endrer du bare `status`.

```yaml
- oppgave: Foreslå hvem som overhaler generatorene
  hvem: Leif Rune Olsen
  frist: 2027-01-15     # kan utelates
  status: åpen          # åpen, pågår, venter eller utført
  tema: [Generatorer, Hjelpemotorer]   # én eller flere hovedkomponenter
  fra: 2026-12-10       # datoen for møtet, eller mandagen i ukeplanen
```

Oppgaven vises på Oppgaver, på sidene for hovedkomponentene, på siden for møtet og i ukeplanen for uken med fristen. Oppgaver som pågår, følger med fra uke til uke.

Har teksten et kolon, må den stå i anførselstegn: `oppgave: "Kopiere manualer: tre av hver"`.

## Ny ukeplan

```bash
npm run ny:uke 2027-2
```

Kommandoen lager siden med tittel, datoer og overskrifter. Du skriver målene for uken. Møter og oppgaver kommer av seg selv.

## Ny plan

Lag en fil i `planer/`, for eksempel `planer/sommer-2027.md`. Den vises i menyen og på Planer-siden.

```yaml
---
title: "Sommer 2027"
weight: 30
description: "Kort om hva planen gjelder."
tema: [Hjelpemotorer]
---
```

## Nytt møte

```bash
npm run ny:mote 2027-02-25
```

Fyll inn sted, deltakere og agenda. Etter møtet skriver du referatet på samme side, og legger oppgavene i `data/oppgaver.yaml`. Dagen etter flyttes møtet fra Kommende til Gjennomført.

## Koble noe til en hovedkomponent

Skriv navnet på komponenten i `tema`, nøyaktig som i tittelen på siden. Det gjelder møter, ukeplaner, planer, oppgaver, milepæler og nyheter.

```yaml
tema: [Hovedmotorer, Propellaksler]
```

Da vises det på komponentens side. Andre tema, som Asbest og Manualer, kan brukes i tillegg.

## Ny hovedkomponent

```bash
npm run ny:komponent "Drivstoffanlegg"
```

## Ny milepæl

Legg til en blokk i `data/milepaeler.yaml`, for ting som ikke er møter.

```yaml
- dato: 2027-03-04
  slutt: 2027-03-07
  tittel: Besøk hos Deltic-miljøet i England
  tema: Hovedmotorer
```

## Status for en hovedkomponent

Hver komponent har sine egne steg, øverst i filen for komponenten, for eksempel `hovedkomponenter/hjelpemotorer/_index.md`. Når noe skjer, endrer du `status` på steget. Du kan legge til, fjerne og flytte steg fritt.

```yaml
steg:
  - navn: Avklare hvem som overhaler
    status: pågår         # planlegges, pågår, venter eller utført
    merknad: Mandal ønsker å overhale dem   # kan utelates
  - navn: Løfte ut        # uten status: ikke startet
```

Samlet status, antall utførte steg, hva som skjer nå, og neste steg regnes ut fra listen og vises på Status og Hovedkomponenter. Bruk stegene til de store milepælene, helst fire til åtte. Det som har ansvarlig og frist, er en oppgave.

## Annen status

- **Kort status øverst på Status-siden:** endre `description` i `content/no/docs/prosjekt-no/_index.md`.
- **Siste nytt:** legg til en blokk i `data/nytt.yaml`.

Datoene regnes ut når nettstedet bygges. Lister som avhenger av dagens dato, endres derfor først ved neste bygg.
