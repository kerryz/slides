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

### Truck.html mockup

* Kö av materialavrop
    * Ta bort "Flytta ett uppdrag längst upp i kön, se väntetid och avgör snabbt vad som ska hämtas härnäst."
    * Titel av varje avrop ska endast vara materialnamnet, inte MO, KO etc. Under titeln kan man sätta "För huvudartikel: ..." för att visa att det materialavrop man gör (som oftast är en liten subkomponent), görs för huvudartikeln ...
    * Ta bort alla taggar längst ner på kortet och till höger
    * visa loggan med tre horisontella streck längst på höger, för att visa att man kan ändra ordning på korten
    * gör det tydligare att korten är kort, annan bakgrundsfärg

## För ledaren

* All statistik sparas och kan tillgängliggöras i webbgränssnitt
* För att optimera lagerplacering
* Mäta effektivitet av truckförare

# OmniView för skiftledare

## Bakgrund

* Linde Maskiner har skiftledare i produktionen som ansvarar för ett flertal avdelningar, där varje avdelning har flera maskiner
* Flera skiftledare jobbar parallellt och de behöver kontinuerligt se till att rätt personal jobbar på rätt order i rätt maskin vid rätt tillfälle
* Personal delas mellan avdelningarna och behöver fördelas där behovet är störst
* För att planera rätt behöver skiftledarna snabbt kunna för en överblick av bl.a. vilka ordrar som
    * är planerade att köras idag i vilka maskiner
    * faktiskt är redo att köras eller egentligen är blockerad av någon anledning
    * släpar och ligger efter leveransplanen
    * redan är bemannad eller saknar personal

## Complication

* Informationen finns i Monitor, men presenteras inte i en samlad och tydlig operativ vy
* En order kan ligga i körplanen men ändå inte vara möjlig att köra, till exempel eftersom material eller verktyg saknas, eller andra förutsättningar inte är uppfyllda
* Informationen är begravd i klick, då man behöver klicka sig in i varje enskild order och operation för att se många av de blockerande faktorerna och bemanningen per ordrer
* Systemet är inte helt utformat för hur man faktiskt jobbar, exempelvis förväntas man klarera materialet innan man påbörjar jobbet, vilket inte är praktiskt och därmed inte görs

* Allt detta leder till att planeringen blir svår att styra och prioriteringen av vad som körs kan bli fel
* Personalen delas mellan avdelningar och ibland uppstår situationer där en avdelning har satt personal på nästa veckas ordrar medan en annan avdelning har brist på personal för redan släpande ordrar

## Lösning: OmniView för Skiftledare

* För att adressera dessa problem har Linde Maskiner bett Digital Edge anpassa sin lösning, OmniView, för skiftledarna
* Lösningen samlar all information som skiftledarna behöver för den operativa körplaneringen i en enda webbvy
* Vyn utformas för att stödja de dagliga frågorna:
    * Vad ska vi köra idag?
    * Vad är försenat eller riskerar att bli försenat?
    * Var ska vi sätta personalen nu?
* Fokus flyttas från enbart maskinplanering till operativ bemannings- och körbarhetsplanering
* Målet är att ge en gemensam lägesbild över flera avdelningar samtidigt

## Lösning - Överblick

* En rad per maskin eller resursgrupp
* Varje order visas som en box i tidsordning
* Färgkodning visar direkt status, exempelvis:
    * pågående
    * redo att köras
    * blockerad av saknad material
    * verktygsrelaterad spärr
    * om den är sen
    * om den riskerar att bli sen baserat på rest-tiden
* Visa vilka ordrar som redan har personal instämplad och lyfter fram de som saknar bemanning
* Viktig data kan lyftas fram direkt i order-boxen
    * Planerad färdigdatum
    * Resterande tid
    * Kund
* Skiftledaren får direkt en överblick över vad som är möjligt att starta utan att klicka in på varje order

## Lösning - Detaljvy

* Klick på ordern expanderar detaljvyn som kan innehålla all information som man vill om ordern, exempelvis
    * Alla artiklar
    * Alla operationer
    * Rest antal, tid
    * Släptid
    * Redan producerad antal
    * Data från kundorder: orderdatum, leveransdatum
    * Planerad start- och slutdatum
    * etc.

## Stöder affärsregler anpassade efter hur fabriken faktiskt fungerar

* Lösningen tar hänsyn till att kunden inte fullt ut arbetar med materialklarering i Monitor
* I stället bedöms körbarhet utifrån tillgängliga signaler, exempelvis:
    * saldo på material
    * status på föregående operation
    * pågående instämpling
    * spärrar eller verktygsinformation
* Artiklar som inte är saldohanterade, exempelvis vissa förbrukningsartiklar, kan undantas via mappning så att de inte blockerar körbarhet i onödan
* Lösningen kan också ta hänsyn till undantag i operationsordning, där vissa operationer kan köras parallellt

# Hur lösningarna tillhandahålls och förutsättningar

* Åtkomst till Monitors API krävs för att lösningarna ska integreras med Monitor
* Finns det möjlighet till databas-koppling via ODBC så är det fördelaktigt, men inte ett krav
* Lösningarna driftas och underhålls via Digital Edges molntjänst
* Ingen begränsning på antal användare, datorer eller skärmar
* För lösningen "Skärmar i fabriken" stöds upp till 5 olika vyer

# Tidslinje

* Tar gärna kontakt med IT-ansvarig så fort som möjligt, koppling till Monitor, nätverkskonfiguration etc. kan dra ut på tiden
* Ca 8 veckors implementationstid från att vi får tillgång till Monitors API tills att första lösningen kan vara på plats
* Därefter ca 6 veckors implementationstid för varje ny lösning
* Bilderna i denna presentation kan ses som förslag - slutgiltig utformning bestäms under projektets första två veckor
* Efter en lösning lanseras inleds en testperiod på 3 veckor där Linde Maskiner kan komma med feedback

# Budget

* 50 tkr startarvode per lösning
    * Finansierar utvecklingsarbetet avseende anpassningar samt arbetet vi nedlägger för installation och framdrift i allmänhet
* Baslicensavgift inkl en lösning: 5 tkr / månad
    * Därefter ytterligare 1 tkr / månad för varje extra lösning
    * Finansierar drift och löpande tillgång till systemet, och all nödvändig licens till mjukvaran

* Kostnader för eventuell hårdvara ingår inte i priset
* Alla priser anges exkl moms





















