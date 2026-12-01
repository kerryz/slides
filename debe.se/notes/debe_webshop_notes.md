# Multi-Tenant B2B e-handel och PIM för Debe Flow Group

2026-12-02
PumpSoft

# Bakgrund

- Debe Flow Group använder PumpSoft för sökning och dimensionering av pumpar
- PumpSoft har läst in alla Debes pumpar och har även börjat läsa in:
	- Tillbehör
	- Reservdelar
	- Ersättningsartiklar
- PumpSoft har ett PIM-system där ovan data och relationer kan administreras
- Som en möjlig vidareutveckling av samarbetet har Debe skickat över en kravspecifikation för att se om PumpSoft kan utökas till att även hantera B2B e-handel och PIM för koncernens övriga produkter och företag

# Multi-Tenant B2B e-handel och PIM

- Debe Flow Group består av flera separata bolag, varje bolag har egna artiklar, kunder, priser, rabatter, lager och order
- För att hantera detta erbjuder PumpSoft en Multi-Tenant B2B e-handel och PIM
- En tenant är ett bolag inom Debe Flow Group
- Varje tenant har egen
	- Affärssystemkoppling, med sina egna artiklar, kunder, etc.
	- PIM, för att berika produktdata på artiklar hämtade från affärssystemet
- Varje tenant kan även
	- Kopiera över PIM-data från en annan tenant
	- Skapa delade "globala" produkter, om man önskar synca ändringar från en tenant till en annan
- Interna Debe-användare kan få tillgång till en eller flera tenants
- Externa användare ges förslagsvis tillgång till en enda kund hos en enda tenant

# B2B-portal

# Säljarportal

# Publik webb (Shopify)

# Pyramid-integration

- PumpSoft har redan integrerat med Pyramids saldon
- Men vi är väldigt ödmjuka för att det kommer krävas tät dialog med Tom och er Pyramid-leverantör
- Toms erfarenhet med tidigare webbshopen och fallgroparna med Pyramid är av yttersta vikt att ta i beaktning

Läsa data från Pyramid

- Arbetshypotsen är att, som med lagersaldon, ska vi läsa data från Pyramid genom filexporter som görs med jämna mellanrum
- Data som ska läsas är: kunder, priser, rabatter, order (både öppna och historiska), artiklar, lagersaldo per lager, fakturor, leveransinformation.
- Mindre filer kan exporteras i sin helhet, mer frekvent
- Större filer, som kunder priser där hela filen kan överstiga 1.5 GB behöver hanteras på smartare sätt, exempelvis
	- Exportera endast rader med nya ändrade datum
	- Web service, som givet kundnummer och artikelnummer returnerar priser


Skriva data till Pyramid
- Pyramid stöder skapande av order via fil
- PumpSoft genererar kundordrar som beställts via e-handeln på rätt filformat och ansvarar för att filen följer formatet, för import till Pyramid
- Filen innehåller orderdata med orderrader, artiklar, antal, lagerkod, ordertyp, kundnummer, etc.

# Pris

- Engångskostnad för uppstart och integration: 50 tkr
	- Publik webbshop inbyggt i PumpSoft ingår
- Shopify-integration prissätts separat: 25 tkr
- Månadsavgift
	- Standardpris: <strikethrough>15 tkr / månad</strikethrough>
	- Mängdrabatt eftersom ni redan köpt "PumpSoft Customer": 3 tkr / månad
	- Börjar vid go live
- Tillägg för ett nytt bolag
	- Engångskostnad för uppstart och integration
		- För bolag som använder Pyramid: 25 tkr
		- För övriga affärssystem: 50 tkr
	- Extra månadskostnad: 2 tkr
- Vidareutveckling erbjuds via offert, eller ett löpande timpris om 900 kr / h
- Priserna inkluderar inte externa parters avgifter, exempelvis från er Pyramid-leverantör


Övriga kommersiella villkor

- 100% pengarna-tillbaka-garanti (första 3 månaderna)
- 1 månads uppsägningstid

Alla priser anges exklusive moms.

# Tidsplan

- En månad efter projektstart är PIM fylld med en statisk, engångsexport från Pyramid, så att Debe kan börja lägga till texter, bilder, dokument, egna fält.
- Två månader efter projektstart är B2B e-handeln och Säljarportalen redo för intern testning.
- Tre månader efter projektstart är Pyramid-integration färdigställd.
	- Detta är det moment vi påbörjar först och förhoppningsvis även slutför mycket tidigare än 3 månader.
	- Men här har vi minst kontroll, då det finns störst beroende av externa aktörer som er Pyramid-leverantör.

# Tidsplan


# Appendix

## Frakt- och lagerhantering

## Språk

## Offertflöde och offertartiklar
