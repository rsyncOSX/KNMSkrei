---
title: "Dokumentasjon av restaureringen"
weight: 10
menu:
  main:
    weight: 10
description: "Prosjektdokumentasjon, bilder og bakgrunnsreferanser."
---

{{% alert title="Restaureringen av maskinrommet på **KNM Skrei**" color="info" %}}
Dette nettstedet er et privat dokumentasjonsprosjekt. Offisiell dokumentasjon av KNM Skrei finnes hos [Marinens Veteranskip](https://www.marinensveteranskip.no).
{{% /alert %}}


## Prosjektsider

- [Restaureringsprosjektet](prosjekt-no/): planer, møter og oppgaver i prosjektet.

## Engelsk Napier Deltic T18-37K-manual

- [Napier Deltic T18-37K-manual]({{< relref "/docs/T18_37K/_index.md" >}}) (på engelsk), scannet og digitalisert

## Håndbok Tjeld-klassen

- [Den norske håndboken for Tjeld-klassen]({{< relref "/docs/haandbok-Tjeld/_index.md" >}}) scannet og digitalisert
- [Tekniske data fra håndboken for Tjeld-klassen]({{< relref "/docs/haandbok-Tjeld-tekniskedata/_index.md" >}}) scannet og digitalisert

## Referanser og bilder 

- [Hovedmotorer](main-engines/): Napier Deltic T18-37K.
- [Noen bilder fra november 2026](images/): bilder av Skrei før restaureringen.
- [Referanser og videre lesning](references/): bakgrunn om fartøyet og motorene, lenker til Napier-historien, andre Deltic-restaureringer og alle øvrige nettreferanser.

## Slik virker Napier Deltic

Skissene viser veivakselfasingen og totaktssyklusen med motgående stempler i Napier Deltic T18-37K. De bygger på håndboken og [Napiers kursnotater fra 1967]({{< relref "/docs/T18_37K/_index.md" >}}).

### Luften strømmer én vei gjennom hver sylinder

Deltic-motoren bruker **langsspyling** (*uniflow scavenging*): Luft fra blåseren kommer inn gjennom innsugsportene nær den ene enden av hver sylinder, skyver forbrent gass mot den andre enden og går ut gjennom eksosportene. Stemplene avdekker disse åpningene i sylinderveggen når de beveger seg fra hverandre. Enveisstrømmen går gjennom hver enkelt sylinder; gassen sirkulerer ikke rundt trekanten.

Sett fra den frie enden veksler innsugs- og eksosendene rundt trekanten: **innsug / eksos / innsug / eksos / innsug / eksos**. Mønsteret gjentar seg etter 120° dreining. Veivakselen i hvert hjørne betjener et innsugsstempel i den ene tilstøtende sylinderrekken og et eksosstempel i den andre.

![Sylindrene A1, B1 og C1 sett fra den frie enden, med eksosstempelet i C1 i øvre dødpunkt. Begge de øvre veivakslene roterer med klokken, den nedre veivakselen roterer mot klokken, og alle seks portbeltene er lukket.](/images/deltic/t18-37k-phasing-verified.svg)

*Veivakselfasing med eksosstempelet i C1 i øvre dødpunkt (ØD). Hvert hjørne viser den felles veivtappen for de to tilstøtende sylindrene.*

Tannhjulene låser vinklene mellom veivakslene og dermed rekkefølgen på stempelbevegelsene. I øyeblikket som vises, er eksosstemplene i B1 og A1 henholdsvis 40° og 80° før sitt eget ØD. I hver sylinder når innsugsstempelet ØD 20° etter eksosstempelet. De fem andre sylindrene langs hver rekke er på andre stadier i syklusen.

I snittegninger er de større, pæreformede kanalene eksosmanifoldene, som samler gassen langs hver sylinderrekke; de mindre kanalene er innsugsluftkanaler. Figuren over bruker enkle portsymboler i stedet for å gjengi formen på manifoldene.

### Hvorfor blåseren og stempelfasingen er viktige

Motoren har ikke noe eget innsugsslag og er derfor avhengig av at blåseren leverer luftstrømmen som trengs til spyling og ny luftfylling. På T18-37K er turboblåseren mekanisk drevet fra veivakslene via tannhjul, med hjelp fra en eksosturbin.

Eksosstempelet ligger **20° veivakseldreining** foran innsugsstempelet. Eksosportene åpner først, slik at sylindertrykket faller før innsugsportene åpner. Mens begge er åpne, strømmer luft fra blåseren gjennom sylinderen. Eksosportene lukker også først; innsugsportene er åpne en kort stund etterpå, slik at blåseren kan fortsette å fylle sylinderen. Rekkefølgen er beskrevet i manualens [avsnitt om fasing og porttider]({{< relref "/docs/T18_37K/_index.md" >}}#figure-4-2).

![Fem stadier i syklusen med motgående stempler: ekspansjon, eksosutslipp, spyling, fylling og kompresjon. Portdiagrammet viser at eksosportene åpner og lukker før innsugsportene.](/images/deltic/t18-37k-cycle-verified.svg)

*Porttider gjennom én omdreining, målt fra eksosstempelets ØD. Begge kildene viser at eksosportene åpner ved 112° og lukker ved 248°. Håndboken viser innsugsportene åpne fra 145° til 255°, mens Napiers kursnotater fra 1967 oppgir 146,5° til 253,5°.*
