# Övergripande flöde

## Back office

* Skapa utleverans (kundorder -> utleverans)
	* Syfte: omvandla kundordrar (kundorderrader) till utleveranser
	* Kalendervy med alla kundordrar efter leveransdatum
	* En utleverans är en grupp av kundorderrader med samma kund, leveransadress, leveransdatum
* Skapa sändning och boka speditör (utleverans -> sändning)
	* Syfte: omvandla utleveranser till bokade sändningar till speditör
	* Palletering
		* Automatisk förslag på hur artiklarna i utleveransen ska packas på pall, 3D-förslag
	* Flakplanering
		* Automatisk förslag på hur packningen ska lastas i lastbil
	* Registrera sändning
		* Skapar en sändning i Monitor
		* Kan exporteras till speditör via Monitor

## Heijunka

* Kalendervy med registrerade sändningar och deras status
* Den operativa vyn för plocknig, packning, lastning, hämtning

## Plock-app

* Plocklistor
* Palleteringsinstruktioner
* Flakmeterberäkning
* Utskrift av dokument: följesedlar, pallflaggor
	* Fraktsedlar och speditörsetiketter om vi kan få tag på dessa från speditören
* Signering av speditör
* Foton för bekräftelse

# Skapa utleverans (kundorder -> utleverans)

Kalendervy med mål att från kundordrar skapa utleveranser. 
En utleverans är en grupp av kundorderrader, med kravet att kundordrarna tillhör samma kund, med samma leveransadress och leveransdatum. 

* Kalendervy, en kolumn per dag
* Kolumnen innehåller kort
	* Kunderordrar
	* Beställningar av utleveranser som säljare kan skapa via Heijunka-vyn
* Varje kundorderkort innehåller
	* Ordernummer, Kund, Leveransadress, Leveransdatum
	* Färgkodning baserat på kundorderns status, exempelvis: leveransklar, ej leveransklar, delvis leveransklar, delvis levererad, försenad
	* Antal rader, samt antal rader som är leveransklara (saldo överstiger antal att leverera)
* En kryssruta för att välja alla kundordrar som kan samlevereras
	* Krav för samleverans: samma kund och leveransadress
* Varje kundorderkort kan klickas på, som visar en detaljvy med
	* Alla kundorderrader
	* Färgkodning av artiklarna efter status, exempelvis: leveransklar, tillverkning påbörjad med ej leveransklar, tillverkning ej påbörjad, försenad
	* Orderrader från andra kundordrar som kan samlevereras
	* Möjlighet att välja vilka orderrader som ska inkluderas i utleveransen
		* Affärsregler kan sättas, som att alla leveransklara orderrader är ikryssade på förhand
* Varje "Beställning av utleverans" från säljare kan klickas på, som visar en detaljvy med
	* Alla relevanta kundordrar (med samma kund och leveransadress) och deras kundorderrader
	* Möjlighet att välja vilka orderrader som ska inkluderas i utleveransen

* Kundordrar som har blivit utleveranser visas därefter inte i denna vy
* Kundordrar som endast delvis har blivit utleveranser visas fortsatt kvar i denna vy, med en annan färgkodning

# Skapa sändning och boka speditör (utleverans -> sändning)

* Målet med denna vy är att från utleveranser boka sändningar från speditör. 
* När en utleverans skapas så skapas samtidigt ett automatiskt förslag av __palletering__ och __flakmeterberäkning__. 
* Användaren kan då direkt gå till att skapa en sändning och boka speditör. 

__Valfria avancerade inställningar__: om användaren vill så finns även möjligheten att redigera palleteringen och flakmeterberäkningen

## Palletering

Palleteringsförslag genereras automatiskt, men kan modifieras

* 3D-vy av hur många pallar som behövs, vilka mått de har, och hur artiklarna ska staplas på pallen
* Kan lägga till, ta bort, och modifiera pallarna
* Kan flytta artiklar mellan pallarna
* Visar även artiklarna som inte ställs på pall, med kommentar om hur dessa ska packas istället
	* Exempelvis att grindbladen läggs överst på pallarna och kan sticka ut eller ligga över flera pallar

## Flakmeterberäkning

Förslag på flakmeterberäkning genereras automatiskt, men kan modifieras

* 3D-vy av hur pallarna samt artiklarna utan pall kan lastas in i lastbilen
* Automatisk beräkning av hur många flakmeter som behövs, samt typ av lastbil och antal som behöver bokas
* Kan lägga till, ta bort, och modifiera lastbilarna
* Kan flytta pallar och artiklar mellan lastbilarna
* Visar hur artiklarna som inte är på pall lastas med tillhörande kommentar
	* Exempelvis att grindbladen läggs överst på pallarna och kan sticka ut eller ligga över flera pallar

## Förutsättningar

* Alla artiklars dimensioner och vikt finns inlästa i Monitor/vårt system
* Staplingsregler finns definierade i vårt system, exempelvis: Måste alltid ligga längst ner, Får ej ha något över sig, Kan roteras
* Exakta regler definieras under projektets gång och kommer itereras fram över tid

# Exportera Sändning till speditör från Monitor

När palleteringen och flakmeterberäkningen är godkänd så kan en sändning skapas, som innehåller:

* Kolliinformation (antal pallar, vikt, volym, flakmeter) fylls i baserat på valen i palletering och flakmeterberäkningen
* Kundorderraderna som ingår
* Avsändare
* Mottagare
* Allmänt: Transportdatum, Leveranssätt, Speditör, Speditionstjänst, Sändningsmall

Sändningen skapas även upp i Monitor och hittas via "Sändningsförteckning"

* Därifrån kan en sändning exporteras till speditör som vanligt i Monitor
	* Fråga: har Demex EDI-koppling med alla speditörer idag, eller behöver ni maila/manuellt boka transport?
* Dokument från speditören: fraktsedel (en för hela försändning) och speditörsetikett (ett per kolli)
	* Fråga: lagras dessa i Monitor?
	* Om dessa ska vara tillgängliga genom Plock-appen kan de behöva läggas i en OneDrive-mapp eller laddas upp manuellt via vårt webbgränssnitt
* När sändningen har registrerats hos speditören finns möjlighet att systemet skickar en avisering till kund om den planerade leveransen
	* Kan göras tvingande, eller som en pop-up där användaren måste välja ja eller nej

# Heijunka

Den operativa vyn för plockning, packning, lastning och hämtning.

* Kalendervy med en kolumn per dag, varje dag är indelad i tidpunkt för hämtning
* Visar endast bokade sändningar
* Varje sändning visas som ett kort
* Sändningarna färgkodas efter status, exempelvis: Ej påbörjad, Plockning pågår, Färdigplockad, Färdigpackad, Klar för lastning, Hämtad, Avvikelse, Inställd
* Vyn ger en samlad bild av belastningen per dag, så att Demex kan upptäcka fullbokade dagar och flytta sändningar i god tid
* En sändning kan öppnas för att visa tillhörande plocklistor, pallar, dokument och bilder
* När lastbilen hämtar godset kan en Demex-operatör markera en eller flera sändningar som hämtade. Hämtningen kan dokumenteras med:
	* Chaufförens namn och signatur
	* Foto av den färdiglastade leveransen
* Säljarna ska kunna lägga in "Beställning av utleverans" i Heijunkan
	* En beställning består av: kund, leveransadress, leveransdatum
	* Möjlighet att även lägga till önskade kundordrar
	* Dessa beställningar syns därefter även i Back Office-vyn "Skapa utleverans" där de är klickbara och fylls automatiskt med rader från relevanta kundordrar

# Plock-app

Plock-appen används av logistikteamet för att plocka, palletera, packa och lämna ut bokade sändningar.

* Operatören väljer en sändning från mobilanpassad Heijunka-vy och får en digital plocklista för samtliga kundorderrader som ingår.
* Plocklistan sorteras efter den föreslagna palleteringen och packordningen, så att gods som ska placeras längst ner plockas först.
* Artiklar kan checkas av genom:
	* Skanning av artikelns streckkod eller QR-kod (som skapats av Plock-app för inleverans)
	* Manuell avprickning när streckkod saknas, eventuellt med tvingande fotografering
* För varje pall visas en lista och grafisk packinstruktion, samt eventuella särskilda instruktioner
* Operatören kan ändra den föreslagna pallindelningen och flytta artiklar mellan pallar om verkligheten avviker från planeringen.
* När en pall är färdigpackad kan operatören:
	* Kontrollera att samtliga artiklar är packade
	* Registrera vilket emballage som har använts
	* Ta ett eller flera foton
	* Skriva ut en palletikett
* Palletiketten visar kund, sändning, pallnummer och vilka artiklar som finns på pallen. Detta gör det enklare för mottagaren att hitta rätt artikel utan att öppna samtliga pallar.
* När hela sändningen är färdigpackad kan operatören markera den som klar för lastning
* Appen ska även ha stöd för att visa den grafiska flakplaneringen
* Appen kan skriva ut tillgängliga dokument, exempelvis:
	* Palletiketter
	* Följesedlar
	* Beroende på om vi kan få ut dessa från speditören så ska appen även kunna skriva ut:
		* Fraktsedlar och speditörsetiketter
* Appen stöder endast utskrift för Zebra-skrivare
* Genomförda moment, tider, bilder och avvikelser sparas på sändningen för uppföljning och spårbarhet
* När godset hämtas kan operatören registrera hämtningen, låta chauffören signera och fotografera den färdiglastade leveransen.
	* Fråga: ska detta även kunna göras genom en iPad / separat webbvy?

# Inläsning av artikeldimensioner och staplingsregler

För att kunna beräkna palletering och flakmeter behöver lösningen ett strukturerat underlag över artiklarnas storlek och hur de får packas.

* Befintliga uppgifter läses i första hand från Monitor:
	* Artikelnummer och benämning
	* Vikt
	* Längd, bredd och höjd
* Artikeldimensioner kan även tolkas från strukturerade artikelbenämningar
* Automatiskt härledda uppgifter markeras som uppskattade tills de har kontrollerats av Demex
* Inläsningen genomförs stegvis med fokus på:
	* Artiklar i den ordinarie prislistan
	* Vanligt förekommande artiklar
	* Artiklar som ingår i aktuella sändningar
	* Nya artiklar som registreras framöver
* Specialartiklar och sällan använda artiklar behöver inte registreras fullständigt på förhand. De kan kompletteras när de förekommer i en utleverans
* Behöriga administratörer kan komplettera och korrigera dimensioner och packegenskaper direkt i lösningen
* För varje artikel kan bland annat följande staplingsregler anges, exempelvis:
	* Om artikeln måste placeras på pall eller får transporteras löst
	* Om andra artiklar kan läggas ovanpå
	* Om artikeln måste stå eller ligga
* Exakta staplingsregler definieras med Demex under projektets gång och itereras fram
* Systemet stöder Demex olika pallformat, EU-pall och gods som packas utan pall
* Saknade, osäkra eller motsägelsefulla uppgifter visas tydligt. Användaren får då en varning om att beräkningen är en uppskattning och behöver kontrolleras av en erfaren medarbetare.
* Manuella korrigeringar sparas och kan återanvändas nästa gång samma artikel förekommer
* Underlaget förbättras därmed successivt i takt med att lösningen används

# Projektets faser

* Kom igång med Skapa utleverans, Skapa sändning, Heijunka och Plock-app först
	* Inklusive en första version av algoritm för palletering och beräkning av flakmeter
	* Målet är att komma igång och testa att systemet och flödet fungerar, och upptäcka anpassningar som behöver göras så tidigt som möjligt
* Parallellt med detta pågår en iterativ process med att förbättra algoritmen för palletering och beräkning av flakmeter
	* I och med att algoritmen används kommer man att upptäcka att vissa artiklars dimensioner behöver justeras, nya staplingsregler behöver läggas till, justering av hur algoritmen prioriterar artiklarna etc.
	* Detta är något som kommer att behöva förfinas iterativt, över tid förslagsvis till slutet av året
