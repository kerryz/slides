# 2026-05-29 mötesanteckningar

Attending: KZ, JB
henrik.augustsson@ekovent.se produktionschef
* operations ansvarig sen 3 år sen
* 16 år på bolaget
annika.olsson@ekovent.se Produktionsplanering
* 14 år på bolaget
* produktionsplanerare även tidigare, ca 20 år med detta
* super user i Monitor, väldigt delaktig i G5-uppgraderingen: Henrik också superuser

Om Ekovent
Mötet
* Bytte hela Office till koncernens
* Monitor sen 15 år sen
* Planeringen och orderflödet i produktion
    * Saknar flexibilitet: några är sjuka, några går hem tidigt
    * om man ändrar kapacitet temporärt så ändrar det allt framöver
    * även den övergripande: om det är fullt och man lägger till något, då borde man inte kunna stoppa in 40 h till, den varnar inte
    * då tror säljaren att man kan trycka in mycket
* De har ett eget externt program byggt av Monitor
	* ventilation: bredd och höjd
	* 3000 varianter av längd och bredd, blev jobbigt att få in genom standard produktkonfigurator
* Jobbar mycket i Excel

Slide
* Orderträngning
    * Annika måste ha manuell kontroll på detaljerna i slutprodukter, vissa är samma detaljer för flera slutprodukter
    * Svår för sälj att förstå
    * Monitorklarering: de försöker klarera väldigt mycket, men vill inte göra det för långt fram, gör det oftast en vecka fram
        * Just för att inte sno från andra ordrar
        * Viss material går inte, exempelvis orderknutna detaljer, finns i order, men order B ser inte att detaljen är bunden till order A
    * Monitor: LTK, Leveranstidskontroll: kan göra redan när man registrerar kundordern
        * https://help.monitorerp.com/se-monitor_g5/sv-se/Content/Topics/UserGuide/Using/CheckDeliveryTimes/NewCalcModelCDT.htm
        * Problemet är att de har två fabriker, två olika lagerställen. Man får växla mellan bolagen i Monitor. 
        * Den räknar bara förflyttningen mellan fabriken, tar inte hänsyn till att den måste ju produceras i fabrik 1 först (?)
* Produktionsplanering
* Utleveransplanering
    * Kan komma produkter från många olika avdelningar, tar olika lång tid att packa beroende orderns storlek.
        * Nu avslutar jag denna produkt, men tänk på att den ska packas med ... (?)
    * Deras produkter går från små boxar till stora som husvagnar, byggs mycket specialpallar, specialprodukter packas med stora produkter
        * Mycket volym, lite vikt. Kan vara en hel lastbil men endast 150-300 kg
    * Samma kund kan ha 3-4 ordrar tillsammans
    * Vi kan lägga till tidsplanering, beroende antal lådor att packa
* Flakplanering
    * Om säljare kunde få: det blir 2 bilar
* Plocklista
    * De har CE-krav, behöver veta på batch-nivå vilken produkt som går till vilken order
    * Plocklista: ibland plockar man inte enligt exakt enligt plocklistan utan tar från olika lagerplatser, då försvinner spårbarheten på batch-nivå
    * Ekovent har streckkoder på alla artiklar, innehåller artikelnummer, men kan nog utforma med batchnr
    * De har försökt börja använda Monitors app med streckkodsläsare
        * Deras arbetsledare som gjorde detta är sjukskriven, så om det inte går så hör de av sig
* Foton
    * Annika: de har börjat fota mer, mest för sin egen skull, om kunden återkommer med reklamation så har man bildbevis
    * Ibland kunder: vi beställde 7 men fick bara 5. De går igång att de kan fota allt, ser på bilden att vi packade ju 7
        * Kan lägga till i streckkoden
* Mobilapp för tillverkning
    * Instruktioner, checklistor: kan vi prata med maskiner?
    * Maskin ska ställa in sig efter en viss kantning
    * Finns streckkoder idag som de skriver ut på papper att scanna, vore smidigt digitalt. Någon form av CNC-styrd maskin, finns Windows på dem.
    * Nästa alla maskiner har dator och skrivare i närheten

Nästa steg
* Produktionsplanering, orderträngning är en del
* Sökbara foton på lager
    * Streckkodläsare ska de testa genom Monitors egna app
* Utleverans och flakplanering, men längre fram

# Orderträngning, LTK för flera fabriker

* Nytt GUI att skapa kundordrar från, med LTK som
	* Tar hänsyn till kapacitet, beläggning, saldon och tillverkningstiden (operationerna) i båda fabrikerna
	* Orderträngning även från kundordrar utan tillverkningsordrar, utan materialklarering
	* Går inte att skapa upp ordrar innan tidigast färdigdatum
* Orderträngningslogik körs kontinuerligt i bakgrunden
	* Notis i systemet / mail till relevant person som påverkas när trängning uppstår
* DeliveryFlow kan visualisera alla ordrar och trängningar
* Vi har kapacitetsplanering, med API för när nästa tillgängliga tillverkningstid är - likt LTK (Leveranstidskontroll)
