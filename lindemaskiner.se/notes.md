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

## TODO Skärm: summary

Same as above but with more graphs

## Skärm: detaljerad för en maskin

same layout: KPI boxes on top left, below it is a table (but with concrete orders of that machine/operationsgrupp)
the right side should be information about the next order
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