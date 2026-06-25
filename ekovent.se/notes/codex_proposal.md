# Orderträngning, LTK för flera fabriker

* Nytt GUI att skapa kundordrar från, med LTK som
	* Tar hänsyn till kapacitet, beläggning, saldon och tillverkningstiden (operationerna) i båda fabrikerna
	* Orderträngning även från kundordrar utan tillverkningsordrar, utan materialklarering
	* Går inte att skapa upp ordrar innan tidigast färdigdatum
* Orderträngningslogik körs kontinuerligt i bakgrunden
	* Notis i systemet / mail till relevant person som påverkas när trängning uppstår
* DeliveryFlow kan visualisera alla ordrar och trängningar
* Vi har kapacitetsplanering, med API för när nästa tillgängliga tillverkningstid är - likt LTK (Leveranstidskontroll)

# Produktionsplanering - omplanering

```
* Planeringen och orderflödet i produktion
	* Saknar flexibilitet: några är sjuka, några går hem tidigt
	* om man ändrar kapacitet temporärt så ändrar det allt framöver
```

?

# Codex Analys och rekommendation

### Slutsats

Ekovents problem beror inte främst på att Monitor helt saknar stöd för kapacitetsplanering. Monitor G5 kan visa beläggning och överbeläggning, registrera kapacitetsundantag för enskilda dagar, väga in planerad personalfrånvaro och med LTK beräkna ett realistiskt tidigaste leveransdatum.

Det praktiska gapet är i stället att funktionerna är utspridda över flera rutiner och huvudsakligen fungerar som beräkningar, varningar och manuella planeringsverktyg. De ger inte Ekovent ett sammanhållet arbetsflöde där en tillfällig kapacitetsförändring kan simuleras, följderna för alla order förklaras och ett ogenomförbart leveranslöfte stoppas innan säljaren accepterar ordern.

Digital Edge bör därför positionera en lösning som ett kompletterande besluts- och planeringslager ovanpå Monitor, inte som en ersättare för ERP-systemet.

### Ekovents behov jämfört med Monitor

| Ekovents situation och önskemål | Vad Monitor G5 kan göra | Kvarstående gap |
| --- | --- | --- |
| Några är sjuka eller går hem tidigt. | Produktionskalendern kan ange avvikande grundtid, schema eller antal personer/maskiner för bestämda datum. Personer kan också kopplas som kapacitet för en produktionsgrupp, varvid planerad frånvaro räknas in. | Akut, faktisk bemanning behöver fortfarande registreras korrekt. Det saknas en enkel operativ vy där arbetsledaren ändrar dagens bemanning och omedelbart ser vilka order och leveranslöften som påverkas. |
| En tillfällig kapacitetsändring ska inte ändra allt framöver. | Datumstyrda undantag kan göras för enskilda eller flera utvalda dagar. En korrekt registrerad avvikelse behöver alltså inte ändra grundkapaciteten framåt. | Om Ekovent i stället ändrar grundvärde, schemacykel eller omplanerar order kan ändringen få bredare följder. Systemet gör inte skillnaden mellan tillfällig avvikelse, permanent ändring och simulering tillräckligt tydlig i ett gemensamt flöde. |
| En ny order på 40 timmar ska inte läggas in som om kapacitet fanns. | Beläggningsplanen visar beläggningsgrad och överbeläggning. Vid registrering av tillverkningsorder kan inställningen **Kontrollera överbeläggning** ge en varningssymbol. LTK kan på kundorderraden visa ett senare tidigaste leveransdatum och en röd differens. | Kontrollerna är i huvudsak rådgivande. Det föreslagna datumet är valfritt att använda och en användare kan fortfarande acceptera ett orealistiskt datum. Det är inte samma sak som ett centralt, behörighetsstyrt kapacitetslöfte. |
| Säljaren behöver veta vad som faktiskt går att lova. | LTK tar hänsyn till material, befintliga behov och reservationer, produktionsgruppernas kapacitet och beläggning. Den kan också föreslå alternativ produktionsgrupp. | Resultatet kräver korrekt konfiguration och aktuell data. Förklaringen är planeringsteknisk och ger inte nödvändigtvis säljaren ett enkelt besked med orsak, risk och godkännandeprocess. |
| Planeraren behöver hantera följdeffekter när kapaciteten ändras. | Beläggningsplan, körplanering och körplansgraf visar problem och tillåter manuell omplanering, prioritering och byte av produktionsgrupp. | Monitor identifierar problem men lämnar mycket av pusselläggningen till planeraren. Det saknas ett isolerat scenario där man jämför alternativ och godkänner en samlad omplanering först när konsekvenserna är kända. |
| Närtid måste kunna anpassas efter verkligheten utan att hela huvudplanen blir instabil. | Monitor skiljer mellan huvudplanering och kortsiktig körplanering. Körplanen kan prioriteras och sekvenseras för de närmaste dagarna. | Det saknas ett tydligt fryst planeringsfönster med regler för vilka order som får flyttas, vem som får göra det och vilka kundlöften som kräver nytt godkännande. |

### Varför scenarierna ändå blir svåra i Monitor

1. **Kapacitet är modellbaserad, inte automatiskt samma sak som faktisk närvaro.** Resultatet blir bara korrekt om produktionsgrupper, personer, tillgänglighetsgrader, frånvaro, scheman och undantag hålls uppdaterade.
2. **Huvudplan och körplan är olika lager.** Beläggningen kan visa att veckan är överbelagd samtidigt som planeraren fortfarande måste avgöra exakt vilka operationer som ska flyttas, prioriteras eller byta produktionsgrupp.
3. **Omplanering får kedjeeffekter.** En operation ingår i ett orderflöde med föregående och efterföljande operationer, materialbehov och utlovat leveransdatum. En lokal flytt kan därför påverka resten av ordern eller skapa motsägande datum.
4. **Varning är inte samma sak som spärr.** Monitor kan signalera överbeläggning och föreslå ett senare datum, men verksamheten måste själv bestämma om användaren får ignorera beskedet.
5. **Simuleringsstödet är begränsat som beslutsprocess.** Simuleringsfaktor kan visa en alternativ effektivitet i körplanen, men är inte ett fullständigt scenario med separat bemanning, orderstock, prioriteringar och jämförbara konsekvenser innan publicering.
6. **Funktionerna är utspridda.** Produktionskalender, produktionsgruppsregister, beläggningsplan, körplanering, körplansgraf, LTK och orderregistrering visar olika delar av samma problem. Det ökar beroendet av en erfaren planerare och gör situationen svår för sälj att förstå.

### Rekommenderad lösning från Digital Edge

Bygg en webbaserad planeringsyta som läser order, operationer, produktionsgrupper, kapacitet och relevanta datum från Monitor. Monitor ska fortsätta vara master för order och grunddata. Den kompletterande lösningen ska göra planeringsbeslut begripliga, simulerbara och styrbara.

Funktionerna bör omfatta:

- **Dagens faktiska kapacitet:** arbetsledaren anger frånvaro, tidig hemgång, övertid eller tillfällig omfördelning av personal. Kapaciteten ändras endast för valt datum och vald produktionsgrupp.
- **Tidsbegränsade avvikelser:** varje ändring har start, slut, orsak, ansvarig och revisionshistorik. En tillfällig ändring får aldrig oavsiktligt bli ny grundkapacitet.
- **Vad händer om-scenarier:** simulera exempelvis två sjuka, en extra order på 40 timmar eller övertid på en flaskhals utan att först ändra Monitor.
- **Finit kapacitetsplanering:** planförslaget får inte lägga mer arbete på en resurs och period än tillgänglig kapacitet. Överskjutande arbete flyttas eller markeras som olöst.
- **Konsekvensanalys:** visa vilka operationer, order och kundlöften som blir sena, hur många timmar som saknas och vilken produktionsgrupp som är flaskhals.
- **Förklarbara förslag:** föreslå nytt datum, alternativ produktionsgrupp, övertid eller ändrad prioritet och visa varför förslaget hjälper.
- **Säljkontroll:** ge säljaren ett enkelt besked: kan lovas, kan lovas med villkor eller kan inte lovas. Ett rött besked kräver ett senare datum eller godkännande från ansvarig planerare.
- **Fryst närtid:** operationer inom ett bestämt planeringsfönster flyttas inte automatiskt. Avsteg kräver ett aktivt beslut och visar vilka andra order som påverkas.
- **Kontrollerad publicering:** scenariot skrivs tillbaka till Monitor först efter godkännande. Ändringarna ska kunna granskas innan publicering och loggas efteråt.

### Rekommenderat MVP

Avgränsa första versionen till de produktionsgrupper som Ekovent betraktar som flaskhalsar och en kort planeringshorisont, exempelvis de närmaste två till fyra veckorna.

MVP:n bör innehålla:

1. Inläsning av öppna operationer, planerade tider, produktionsgrupper och kapacitet från Monitor.
2. En gemensam tidslinje som visar faktisk kapacitet, beläggning och överbeläggning per dag.
3. Registrering av tillfällig frånvaro och andra datumavgränsade kapacitetsändringar.
4. Simulering utan direkt påverkan på Monitor.
5. Lista över order som blir sena samt förslag på nytt realistiskt färdig- och leveransdatum.
6. En enkel kapacitetskontroll för sälj där en orderkvantitet kan provas innan den lovas.
7. Godkänd återföring av valda datum- och prioriteringsändringar till Monitor, förutsatt att tillgängligt integrationsgränssnitt stöder detta på ett säkert sätt.

Automatisk optimering av hela fabriken, utleveransplanering och flakplanering bör inte ingå i första versionen. De kan utvärderas efter att kapacitetsmodellen och datakvaliteten har verifierats.

### Måste verifieras hos Ekovent före offert

- Vilken exakt Monitor-version använder de, och har de den nya LTK-modellen från version 25.6 eller senare?
- Är LTK aktiverad på kundorder och används dess föreslagna datum av säljarna?
- Är **Kontrollera överbeläggning** aktiverad vid registrering av tillverkningsorder?
- Använder produktionsgrupperna dagplanering, timplanering eller kapacitet via schema?
- Är personer kopplade som kapacitet för produktionsgrupper och registreras planerad frånvaro i Monitor?
- Ändrar de i dag produktionskalenderns datumundantag, produktionsgruppens grundkapacitet, schemacykeln eller själva orderdatumen när någon är frånvarande?
- Vad menar de konkret med att en temporär ändring "ändrar allt framöver": ändras visad kapacitet, planerade operationsdatum, ny färdig eller prioriteringen i körplanen?
- Ska en kapacitetskonflikt vara en absolut spärr för sälj eller kunna godkännas av produktionsplanerare?
- Vilka produktionsgrupper är verkliga flaskhalsar, och vilka alternativa grupper eller kompetenser kan utföra samma operationer?
- Vilka läs- och skrivmöjligheter finns i Ekovents Monitor-installation för en extern integration?

### Källor i Monitor G5 26.4

- [Produktionskalender](https://help.monitorerp.com/se-monitor_g5/sv-se/Content/Topics/Manufacturing/WorkCenters/ProductionCalendar/wProductionCalendar.htm) – avvikande kapacitet per datum och produktionsgrupp.
- [Undantag från produktionskalender](https://help.monitorerp.com/se-monitor_g5/sv-se/Content/Topics/Manufacturing/WorkCenters/WorkCenterRegister/bExceptionFromProductionCalendar.htm) – undantag för grundtid och antal personer eller maskiner.
- [Beläggningsinformation](https://help.monitorerp.com/se-monitor_g5/sv-se/Content/Topics/Manufacturing/WorkCenters/WorkCenterRegister/bPlanningInformation.htm) – kapacitetsmodell, personkoppling, planerad frånvaro och simuleringsfaktor.
- [Beläggningsplan](https://help.monitorerp.com/se-monitor_g5/sv-se/Content/Topics/Manufacturing/Planning/LoadingPlan/wLoadingPlan.htm) – beläggning, kapacitet och manuell omplanering.
- [Leveranstidskontroll](https://help.monitorerp.com/se-monitor_g5/sv-se/Content/Topics/UserGuide/Using/CheckDeliveryTimes/CheckDeliveryTimes.htm) – kontroll av material, kapacitet, reservationer och tidigaste leveransdatum.
- [Ny beräkningsmodell för LTK](https://help.monitorerp.com/se-monitor_g5/sv-se/Content/Topics/UserGuide/Using/CheckDeliveryTimes/NewCalcModelCDT.htm) – hantering av tillgänglig kapacitet och befintlig överbeläggning från version 25.6.
- [Kundorderrader och LTK](https://help.monitorerp.com/se-monitor_g5/sv-se/Content/Topics/Sales/Orders/RegisterCustomerOrder/tRows.htm) – färgmarkering, differens och valfritt föreslaget datum på orderraden.
- [Registrera tillverkningsorder](https://help.monitorerp.com/se-monitor_g5/sv-se/Content/Topics/Manufacturing/Orders/RegisterManufacturingOrder/bOrders.htm) – varning när en ny order orsakar överbeläggning.
