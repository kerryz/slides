# Skärmidéer

Vill kunna visa: per dag / vecka
* (Per avdelning?)
* Per maskin = produktionsgrupp
* Per artikel = order

Features
* Jämför med historiskt snitt? Förra veckan?

## Skärm: summary

Per vecka, exempel: 2026 v13

KPI boxar ovanför tabell, horisontell (summera över alla produktionsgrupper)
* Klart / Planerat
* Rest antal
* Sent antal
* Släptid
* Beläggning

Tabell till vänster, sortera efter släptid fallande
* Klart / Planerat
* Rest.
* Sent
* Operationer
* Tid
* Körklara op
* Släptid
* Beläggning

En kolumn till höger med rader av kort per order, sorterat efter släptid fallande
* Klart / Planerat
* Rest antal
* Sent antal
* Släptid

## Skärm: detaljerad för en maskin

same layout: KPI boxes on top left, below it is a table (but with concrete orders of that machine/operationsgrupp)
the right side should be information about the current order
table should have columns:
* Ordernr
* Artikelnr
* Benämning
* Op
* Pl. start
* Pl. färdig
* Rest. antal
* Status (väntar på material, väntar på op, redo, påbörjad)
* Sen dagar

# Digitala Rekvisitioner

## Operatör kan göra avrop från mobil/webb-app

* Sök upp material att göra avrop på från Monitors materialregister
* Eller få upp en lista av material att avropa från ordern (tillverknings-, kund-, inköps-order, plocklistor)
* Se kö av pågående avrop
    * Vilken plats i kön mitt avrop har
    * Timer på hur lång tid pågående uppdrag har pågått
* Chatta / kommentera på sitt avrop

## Truckförare kan hantera uppdrag från mobil/webb-app

* Se kön av avrop från operatörer
* Kan ändra i ordningen, valt uppdrag hamnar längst upp i kön
* Kan ställa in när avrapporteringen av material ska göras mot Monitor
* Faktisk hämtad antal och eventuella nya lagerplatser kan registreras

## För ledaren

* All statistik sparas och kan tillgängliggöras i webbgränssnitt
* För att optimera lagerplacering
* Mäta effektivitet av truckförare
