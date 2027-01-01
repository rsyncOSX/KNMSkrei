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
  tema: Hjelpemotorer
  fra: 2026-12-10       # datoen for møtet, eller mandagen i ukeplanen
```

Oppgaven vises på Oppgaver, på siden for møtet og i ukeplanen for uken med fristen. Oppgaver som pågår, følger med fra uke til uke.

Har teksten et kolon, må den stå i anførselstegn: `oppgave: "Kopiere manualer: tre av hver"`.

## Ny ukeplan

```bash
npm run ny:uke 2027-2
```

Kommandoen lager siden med tittel, datoer og overskrifter. Du skriver målene for uken. Møter og oppgaver kommer av seg selv.

## Nytt møte

```bash
npm run ny:mote 2027-02-25
```

Fyll inn sted, deltakere og agenda. Etter møtet skriver du referatet på samme side, og legger oppgavene i `data/oppgaver.yaml`. Dagen etter flyttes møtet fra Kommende til Gjennomført.

## Ny milepæl

Legg til en blokk i `data/milepaeler.yaml`, for ting som ikke er møter.

```yaml
- dato: 2027-03-04
  slutt: 2027-03-07
  tittel: Besøk hos Deltic-miljøet i England
```

## Ny status

- **Kort status og fase:** endre `description` og `fase` øverst i `content/no/docs/prosjekt-no/_index.md`.
- **Status per område:** endre teksten i `data/omrader.yaml`.
- **Siste nytt:** legg til en blokk i `data/nytt.yaml`.

Datoene regnes ut når nettstedet bygges. Lister som avhenger av dagens dato, endres derfor først ved neste bygg.
