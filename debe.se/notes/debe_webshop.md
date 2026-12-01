# Krav

- Multi-tenant
	- Flera olika bolag med olika
		- Artikelnummer
		- Kunder
		- Priser
		- Lager
		- Order
	- Börja med Debe

- Pyramid-integration
	- READ
		- Kunder
		- Priser
			- Rabatter
		- Avtal
		- Order
			- Öppna
			- Historik
		- Artiklar
			- Lagersaldo per lager
		- Fakturor
		- Leveransinformation
	- WRITE
		- Order och offerter
			- Lager och ordertyp

- PIM
	- Artikeldata från Pyramid, kompletteras med
		- Texter
		- Bilder
		- Dokument
		- Egna fält
	- Tillbehör: finns i PS
	- Reservdelar: finns i PS
		- Finns ej i Pyramid idag
		- Leverantören ska hämta in datan
			- Q: från vad? Produktbladen?
	- Ersättningsartiklar: finns i PS
	- Map mellan artiklar -> reservdelar/tillbehör
	- Sortimentsstruktur
	- Import och export via Excel
	- Localization

- B2B-portal (kund har eget inlogg)
	- Inlogg
		- Per anställd/mailadress
		- Kommer in på företagskundens sida, nedan gäller för företagskunden
	- Kunden ser egna priser och rabatter från Pyramid
	- Produktlista
	- Produktsida
	- Varukurg
	- Kan ändra egen information?
		- Adress
		- Ska det skrivas till Pyramid? antagligen nej
	- Snabborder, favoriter, sparade varukorgar
	- Orderimport från Excel - vad betyder detta?
	- Order
		- Öppna
		- Historik
	- Produktblad, manualer
	- Förbetalda order
	- Rollhantering och obegränsat antal användare per kund
		- Vad ska det finnas för roller?
	- Förbetalda order
		- Kunder med kredit kan köpa mot faktura och betala senare
		- Kunder utan kreditkonto måste betala först innan varan levereras = beställa mot förskottsbetalning
			- Debe hanterar detta i Pyramid genom att registrera det på en och samma kund: W600
			- Q: Hur ska vi lösa det?
	- Offertartiklar: produkter som säljs på offert
		- Varukorg -> Offertbegäran -> Säljare får mail -> Säljare väljer rätt produktvariant, sätter pris -> Offert -> Kan omvandlas till order
		- Visas utan pris
		- Offert automatiskt för ordervärde > X kr
			- X configurable, idag 100 tkr

- Säljarportal
	- Säljare kan lägga order åt kund
	- Order
		- Öppna
		- Historik
	- Fakturor
	- Ta emot offertförfrågnignar -> konvertera till order
	- Detaljerat saldo per lager

- Publik webb (shopify)
	- TODO: research API, how to send data there
	- B2B-portal to Shopify, hur hänger det ihop för kunden?

- Frakt- och lagerhantering
	- 4 lager: Borås D, Borås P, Växjö och Stockholm
	- Algoritm
		- Lägg order på så få lager som möjligt, ett om det går, annars två, tre, etc.
	- Lagerprioritering som Debe kan ändra
		- Per produkt?
	- Kunden kan välja att hämta själv från lager
	- Fraktklasser taggas på artikeln
		- Q: finns dessa redan i Pyramid eller ska det byggas in i PIM?
		- Halvpall, helpall, lastbil -> dyraste i varukorgen styr frakten för hela ordern
		- Utan fraktklass prisas frakt efter vikt

- Språk
	- Börjar i Sverige
	- Antagligen Norge härnäst
	- Ska stödja
		- Svenska, norska, finska, tyska, engelska

- Integration med andra affärssystem
	- Beror på vilka...

- Mobilanpassat

- Drift, support
	- SLA
	- Support: öppettider, svarstider, antal timmar per månad
	- Data
	- PuB-avtal personuppgiftsbiträdesavtal ska ingå

- Pris
	- Avtalstid: ange bindningstid, förlängning och uppsägningstid.
	- Pris: ange hur och hur ofta priset kan höjas.
	- Start för månadsavgift: vi föredrar att den börjar vid go live, inte vid projektstart.
	- Pyramid: ange vilka Pyramid-moduler och API:er som krävs och om de ingår i ert pris.
	- Uppdelat på
		- a. månadsavgift
		- b. engångskostnad för uppstart och integration
		- c. anpassningar, med timmar per del och ett tak för totalen
		- d. support och vidareutveckling efter go live
		- e. tillägg för ett nytt land eller bolag.

- Framtida förbättringar

# Frågor till oss

- Vår publika webb byggs i Shopify. Beskriv hur er lösning levererar produktdata dit och hur B2B-portalen hänger ihop med webben för kunden.
- Beskriv om ni rekommenderar ett gemensamt PIM med full separation per bolag eller ett PIM per bolag.
- Beskriv vad det kostar och vad som krävs för att lägga till ett nytt land eller bolag, även med ett annat affärssystem än Pyramid.
	- Q: vad använder Debe Tyskland för affärssystem?
- Beskriv hur ni bygger lösningen för flera bolag från start, och vad det kostar att ansluta varje nytt bolag.
- Ange vem som äger de anpassningar vi betalar för.
	- PumpSoft

# Tankar

- Gratis prova-på och ångerrätt i 3 månader

# 2026-12-01 kl 14:55 Maria

Nära ett beslut med ett annat bolag nämligen. 
Ledningen/styrelsen vill ha beslut idag/i dagarna. 
Imorgon em möte med IT. 
Tom Karlsson. 

Shopify
- Har Maria redan byggt själv, om de vill köra B2C i framtiden
- kl 14:00 har de mötet på onsdag

- eNode befintlig

# 2026-12-01 Tom Karlsson kl 15:30

Pyramid
- Läsa
- ODBC
	- Native SQL
- Skapa upp order: tar filformat
	- Orderrader
	- Vi lägger fil på SFTP, 5-20 minuter
	- Levererad/Ej utlevererad order
		- 100% deras hemsida-leverantörs fel
- Giza som Pyramid-leverantör, deras befintliga
- Kunderas priser
	- Allt eller inget - mata ut alla priser för alla kunder, 1.5 GB, kan inte få delta
	- Nattlig körning
	- Många typer: stafflade rabatter
	- Associera kund med kund i Pyramid
	- Kanske skapa webservice
		- Kundnr + artikel => pris
	- Kanske delta ändå
		- Kolla på ändringsdatum
- Webbservice-grej
	- Om man har webbshoppen i pyramid
- De som de har pratat med tidigare, har byggt en integration mot Pyramid

- 50-150 tkr, 1 tkr/månad - KZ: förstod inte riktigt vem han menade som tog detta för att bygga Pyramid-integrationen, Pyramid-leverantören eller utvecklare av hemsidan.

- Webbshop: fungerade bra 2021, sen slutade det fungera
- Pyramid on-prem nu
	- De kanske ska gå över till cloud om 1-2 år
		- API för att läsa, men inte skriva

- Pyramids webbshop
	- Webb 1.0, lite responsiv
