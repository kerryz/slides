Digital Edge 2025-08-17
En lösning på trängning i orderflödet
Nordic Road Safety tillverkar och säljer vägutrustning för olika typer av infrastruktur, och använder aﬀärssystemet Monitor ERP
för att planera verksamheten.
Vi har tillsammans diskuterat ett bekymmer som vi här kallar för trängning. Illustrativt sagt kan en kundorder som läggs
exempelvis i januari kräva någon viss vara i lager för leverans i november, men en annan kundorder lagd senare, i februari, kan
kräva samma material tidigare, i oktober. På så vis trängs den tidigare lagda ordern, eftersom materialet som fanns när den första
ordern lagts riskerar ha tagits av den andra ordern när det väl är dags att leverera. Vid orderläggning kontrolleras prognosen för
tillgängligt material för den nya ordern, men dagens process tar inte hänsyn till att den gamla ordern räknade med att kunna
förbruka samma material.
Att reservera material i Monitor specifikt för en order vore tänkbart men är av olika skäl inte önskvärt. Medarbetare står
hänvisade att manuellt upptäcka trängning. Om den som orsakar en trängning tidigt uppmärksammas på problemet, finns
möjligheter finns att hantera situationen i samråd med den som drabbas. Men utan systemstöd är det tidskrävande att räkna ut
potentiella trängningar. Ledtiderna hos NRS kan vara långa, ibland omkring ett år, för både kundordrar och inköpsordrar. Det
finns därför mycket att kontrollera, och blir samtidigt kännbart om en trängning inte uppdagas i tid.
Att ändra i hur ordrar läggs är inte heller önskvärt; NRS medarbetare vill fortsätta arbeta som idag i Monitor, både för nya ordrar
och uppdateringar vid förändring. Eftersom trängning inte detekteras direkt i Monitor så söker vi en smart lösning som kan
fungera ovanpå befintlig process.
Vi på Digital Edge har god erfarenhet av att utveckla ovanpå Monitor och vi har flera system i drift som tillför de aviseringar och
vyer som fabriken saknar. Vi är glada att kunna presentera denna oﬀert för en sådan lösning på trängningsproblemet.
Syfte och behov
Vår målbild är att NRS medarbetare medan de arbetar i Monitor som vanligt, ska få en automatisk avisering så fort en order de
lagt riskerar att orsaka trängning.
Kontrollen av trängning görs idag inte när ordrar läggs eller uppdateras i Monitor, så NRS behöver ett system som läser in data
kontinuerligt och upptäcker problemet, efter att order skapats i Monitor.
Med eftertanke inser vi att ett sådant system måste ta hänsyn till flera viktiga detaljer för att fungera väl i praktiken:
• För att kunna åtgärda en trängning snabbt behövs tydlig information om vad som orsakar materialbristen. Systemet ska
identifiera alla ordrar som är ”oﬀer” för trängning, samt respektive ”förövare”, som orsakat trängningen, så att medarbetare vet
vem de behöver koordinera sig med för att hitta en lösning.
• Inte bara nya kundordrar kan orsaka trängning; samma materialbrist kan uppstå även när en befintlig order ändras. Systemet ska
därför upptäcka brister som orsakas av exempelvis en tidigarelagd leveranstid eller en ökning i beställda antal.
• Materialtillgången i framtiden påverkas förstås även av planerade inleveranser. Systemet ska därför övervaka även inköps- och
tillverkningsordrar och upptäcka när förseningar eller minskningar i antal leder till en brist i någon kundorder.
• Eftersom materialbrist egentligen uppstår på artikelnivå, måste analysen ske på artikelnivå först. Systemet ska prognostisera
lager för varje enskild artikel över tid för att hitta bristerna. Därefter ska bristerna sammanställas till berörda kundordrar, då det
är dessa vi vill avisera användarna om.
• Rätt person måste informeras om trängning. Systemet ska som utgångspunkt avisera genom mail direkt till den medarbetare
som orsakat en trängning, dvs. den ansvarige för order som är ”förövare” i sammanhanget, inklusive inköps- eller
tillverkningsorder.
• Analysen är framåtblickande till planerade ordrar, och utgår från data om nuet. Beräkningar måste därför baseras på aktuellt
lagersaldo och om detta uppdateras (t.ex. vid inventering) så behöver brister som därmed uppstår också detekteras.
• För att undvika att medarbetare drunknar i aviseringar behöver systemet komma ihåg vilka problem som redan aviserats.
Systemet ska samla ihop information som hör ihop, och bara skicka ett mail för en ny identifierad brist.
• Aviseringarna bör vara detaljerade men får inte bli långrandiga eller repetitiva. Systemet ska förstå när t.ex. flera artiklar som
blivit trängda hör till samma order, eller trängts av samma orsak, och ska konsolidera det hela till en överskådlig form.
• Över tid kan mailaviseringar blir arbetsamma att leta igenom och sammanställa, så som kan behövas för en god överblick.
Systemet ska därför också ge användarna en översikt on demand över samtliga trängningar, och låta dem gräva djupare i
detaljerna.
• Även andra än den direkt ansvarige kan begagnas av insyn i trängningar. Översikten ovan ska därför ge alla behöriga medarbetare
möjlighet att se ordrar och trängningar som identifierats, och söka fram ordrar av intresse för att kontrollera vid behov.
1 (4)
Digital Edge 2025-08-17
Föreslagen lösning
Vi levererar för detta ändamål vårt system Delivery Flow, ett modulärt verktyg som vi konfigurerar och skräddarsyr för att lösa
problemet med trängning.
Delivery Flow fungerar i enkelhet genom att frekvent dra ut nödvändig data ut ERP-systemet och utföra extra analys, varefter
information presenteras och aviseringar skickas på det sätt som passar fabrikens önskemål. Systemet är fullt kompatibelt med
Monitor ERP och grundfunktionaliteten gör att vi med några anpassningar kan tillmötesgå NRS behov.
Efter genomförd utveckling och installation kommer systemet att vara beskaﬀat med följande funktioner:
• Systemet inhämtar av nödvändig data från NRS instans av Monitor. Detta genom antingen en installation på server hos er, eller
genom en koppling i molnet; vi avgör i samråd vilketdera som är mest lämpligt.
• En modul i systemet detekterar trängningar enligt den behovsbild vi presenterat ovan i oﬀerten. Detektionsprocessen körs varje
gång och så ofta som färska data kan hämtas från Monitor.
• En annan modul i systemet sammanställer upptäckta trängningar och skickar mailaviseringar. Logiken för att bestämma
mottagare och utforma aviseringen tas fram i samråd med NRS, så att detaljnivå och presentation blir lämplig för era behov.
• Systemet visar också en översiktsvy över ordrar, med tillägg av information om trängningar. För varje order kan användaren
enkelt se om det finns andra ordrar som ordern tränger ut och/eller blir utträngd av.
• Systemet låter er expandera detaljerad information för att komma till botten med hur en trängning uppstått, genom att se
prognostiserade saldo för material som ingår i en order och visa de poster som beräknas tillföra resp. förbruka material.
Modulerna i Delivery Flow som verkar i bakgrunden för att upptäcka trängningar och skicka aviseringar körs kontinuerligt,
antingen i molnet eller lokalt på server hos NRS. Trängning upptäcks så fort som data kan inhämtas och bearbetas, vilket lär ge en
notis inom några minuter från att problemet uppstått
Själva översiktsvyn är en webbvy, tillgänglig via internet och skyddat av inloggning. NRS kan själva ge åtkomst till obegränsat
antal användare som ni administrerar i systemet.
Bakomliggande antaganden
Hur vi avsett att utforma lösningen informeras av några antaganden vilka efter diskussion med NRS förfaller rimliga. Vi hoppas
på återkoppling ifall det vi antagit inte verkar riktigt.
Vi har en tydlig idé om hur algoritm för detektion av trängning bör utformas, och den idén grundar sig på vissa förutsättningar:
• Varje skapad eller redigerad order-rad i kundorder och tillverkningsorder behöver kunna ordnas efter tidpunkt, så att material i
lager vigs åt den order som ”kommer först till kvarn”. Där orderdatum är identiskt får vi titta på det faktiska klockslaget. Monitor
innehållet användbara loggtabeller som denna tidsordning grundar sig på.
• Flera skäl i teorin kan leda till brist på samma material, men det räcker för våra ändamål att systemet pekar ut åtminstone den
första i tidsordning som orsakar en trängning. Så snart som utpekad ”förövare” blir åtgärdad och inte längre leder till brist, så kan
systemet då istället avisera nästa ”förövare”.
• Tänkbart kan en trängning förstås anses bero på indirekta orsaker; att för mycket material utlovas är i någon mån lika med att för
lite material levereras/tillverkas. Vårt system bör dock inte ta ställning i den indirekta orsaken, utan markerar bara den händelse i
Monitor som mest direkt orsakat en trängning. Som riktlinje pekar vi ut den senaste ändringen (ny order eller förändring)
varförinnan planeringen skulle ha gått ihop.
• När en artikel prognostiseras att ta slut i lager så behöver analysen fortsätta som om artikeln fortfarande skulle levereras, vilket
innebär att det prognostiserade framtida saldot tidvis kan bli negativt; detta fiktiva negativa saldo krävs bakom kulisserna för att
alla trängningar ska detekteras.
• Vilken faktisk mailadress som avisering skickas till behöver kunna avgöras utifrån data om ordrar från Monitor, så vi förutsätter
att användarkonton i Monitor som används har korrekt mailadress satt, alternativt att de åtminstone kan tillordnas en mailadress
från en separat lista.
Även om vårt arvode för systemet inte varierar baserat på användning, så har vi utifrån diskussion en utgångspunkt om
volymerna hos NRS. Att denna bild stämmer hjälper oss att säkerställa att systemet är snabbt och presterar väl:
• I storleksordningen 20-40 användare kommer att ha tillgång till systemet och motta aviseringar.
• I storleksordningen 20 000-30 000 artiklar i Monitor behöver analyseras för att upptäcka trängning.
Några mer allmänna antaganden har gjorts i valet av teknisk lösning:
• Webbvyer är utvecklade med fokus på användning på persondatorer och vi har inte tagit höjd för anpassning till mobiler eller
surfplattor i detta skede.
2 (4)
Digital Edge 2025-08-17
• En någorlunda modern webbläsare kan förväntas; vi brukar sätta en tröskel vid de webbläsare som åtminstone 95% av användare
kumulativt räknat använder. I vanliga fall uppdateras webbläsare automatiskt.
• Trots att vi har robusta system för att skicka e-post, vet vi att vi tyvärr inte kan garantera att mottagare faktiskt tar emot mail
100% av gångerna; av tekniska skäl kan det falla på mottagares leverantör och program, t.ex. helt enkelt på att mottagaren felaktigt
får aviseringen markerad som spam. Vi kan alltså bara svara alltså för att mail skickas som de ska, och hoppas att i det
undantagsfall hjälper att informationen om trängningar alltid finns tillgänglig i webbvyerna.
Specifikt för en lösning som hämtar all väsentlig data från tredje parts system (Monitor) finns slutligen några naturliga
friskrivningar:
• Kvaliteten på vår analys kommer att vara beroende av kvaliteten på indata; om datum eller antal är fel i Monitor så kommer vårt
system också att räkna motsvarande fel.
• Vi kommer att maximera hastigheten i systemet utifrån vad som är möjligt med rådande Monitor-uppsättning, antingen lokalt
hos NRS eller i molnet. Det antas inte vara ett stort problem om några minuter passerar innan ändringar propageras till vårt
system.
• Under eventuell driftstörning i Monitor måste utgångspunkten vara att även vår tjänst blir otillgänglig, eller i bästa fall
degraderad. Om underhåll eller uppdateringar i Monitor planeras hoppas vi blir informerade i den mån vi förväntas kontrollera
och anpassa vår lösning.
Genomförandeplan
Vårt allmänna åtagande enligt denna oﬀert är att utföra allt utvecklingsarbete för att färdigställa och tillhandahålla beskriven
lösning. Vi kommer att leda och fördela det arbete som krävs och använder vår egen personal för arbetet. NRS medverkan som
beställare fokuseras på att ge feedback som önskas och bistå så att vi kan koppla ihop vårt system med era.
På vårt ansvar faller också att efter installation hålla systemet i drift, i alla delar som så kräver t.ex. bekosta våra molntjänster och
servrar. Vi finns tillgängliga för att åtgärda eventuella driftstörningar och uppdagade brister, så länge som systemet är i bruk.
Så fort som arbetet inleds finns naturliga första steg:
• Vi avgör hur och säkerställer att vi får access till Monitor hos NRS. Vi vill börja med detta genast så att tidsplanen inte äventyras av
den tekniska integrationen. Att få tillgång till data låser upp flera moment i resten av arbetet.
• Parallellt börjar vi att skapa själva detektionsalgoritmen för trängning. Vi vill snabbt komma fram till resultat som vi kan validera
tillsammans med er. När vi bekräftat att logiken håller, så går arbetet vidare med att optimera för prestanda och utforma
gränssnitt.
Den främsta tidskrävande delen i projektet är att utveckla de anpassade modulerna:
• Ett antal SQL-frågor alt. API-frågor mot Monitor behöver skrivas och testas, och sedan optimeras så att data hämtas snabbt.
• Detektionsalgoritmen behöver implementeras noggrant och testas grundligt, med hänsyn till alla slags trängningar som kan
uppstå.
• Såväl mail som webbvy behöver genomarbetas så att informationen om trängningar framställs pedagogiskt.
Vi ser några milstolpar i arbetet där det skulle passa att presentera delresultat för er påsyn och justera efter behov:
• Genomgång av exempel på situationer där en trängning uppstår, särskilt för att se till att vi pekar ut rätt ”förövare” för
trängningen.
• Validering av att data vi läser från Monitor är korrekt t.ex. att saldon och datum och kvantiteter stämmer, särskilt i hantering av
ordrar som uppdateras i Monitor.
• Feedback på våra förslag till utformning av och innehåll i mailaviseringar.
Redan under utveckling kan delar av systemet sättas i drift för att underlätta insamling av data och liknande. Efter att
utvecklingen är klar sker en slutgiltig installation och systemet demonstreras för ert godkännande i samband med detta.
När systemet är installerat planerar vi en period på en månad för testning. Under den perioden står vi till hands för att avhjälpa
fel och säkerställa prestanda. Diverse små justeringar, inom oﬀertens ramar, kan i samband med detta ofta göras utan extra
kostnad.
3 (4)
Digital Edge 2025-08-17
Emotsedd medverkan
Vi arbetar i allmänhet självständigt och tar ansvar för leverans med minsta möjliga anspråk på er tid. På särskilda områden
hoppas vi samtidigt ha kontakt med sakkunniga från NRS. För att underlätta er medverkan har vi några förslag på
kontaktpersoner att involvera:
• När utveckling når en milstolpe vill vi gärna ta emot er feedback innan vi tar nästa steg. Med fördel finns en utsedd person hos
NRS som är insatt i arbetets mål och kan godkänna preliminära resultat, förslagsvis på avstämningsmöten.
• Uppsättnigen av access till Monitor ska göras på ett sätt som passar in i NRS IT-miljö. Vår erfarenhet är att en teknisk
kontaktperson underlättar, gärna någon som kan vägleda vid behov kring t.ex. VPN-access, konton, brandväggsinställningar mm.
• För utformning/innehåll i mailaviseringar och webbvy föreslår vi att ha kontakt direkt med den som är en tilltänkt användare av
systemet. Därför vore det lämpligt med en utsedd kontaktperson på NRS säljavdelning, som kan ge oss ett användarperspektiv.
• Vi lär också ha nytta av inblick i ert arbetssätt i Monitor. Här hoppas vi att en kontaktperson kan svara på t.ex. vilka eventuella
extrafält ni använder till vad, eller vad som avgör hur ni sätter status för en order.
Tidsplan
Förslagsvis förläggs hela arbetet under en kalendertid på cirka 8 veckor, från projektstart till installation. Perioden för testning
omfattar en månad och inleds direkt efter installation.
Vår ambition är att även uppsättning av systemkopplingen till Monitor, samt övrig koordination/informationsutbyte om hur NRS
önskar att systemet ska fungera, ska kunna äga rum inom perioden. Vi hoppas där på er medverkan till att hålla en sådan
tidsplan.
Vi har i skrivande stund möjlighet att påbörja arbetet med kort varsel. Inför eventuell projektstart föreslår vi att komma överens
om en precis tidsplan med måldatum för installation.
Priserbjudande och villkor
Vi erbjuder för ert övervägande pris för våra tjänster enligt denna oﬀert, i form av ett månadsarvode plus startarvode. Moms
tillkommer till samtliga priser.
Startarvode: 60 tkr. Startarvodet hjälper oss att finansiera utvecklingsarbetet avseende anpassningar samt arbetet vi nedlägger för
installation och framdrift i allmänhet. Faktureras 50% vid signering och återstoden vid installation.
Månadsarvode: 5 tkr. Månadsarvodet finansierar drift och löpande tillgång till systemet, och all nödvändig licens till mjukvaran.
Licensen är inte per användare, utan en samlad avgift för hela företaget. Faktureras kvartalsvis från och med månaden efter
slutlig installation.
Vi erbjuder bibehållet månadsarvode med bindningstid om 12 månader. Därefter förnyas tjänsten med en likadan period åt
gången. Inför förnyelse kan vi föreslå smärre justeringar i pris baserat på faktisk användning/belastning och/eller inflation.
Inga andra kostnader för NRS förutses. Vi bekostar arbetet och efter installation svarar vi utan extra kostnad för att systemet
fungerar som det gjorde vid leverans.
Vi åtar oss samtidigt gärna ytterligare arbete om behov och omfattning växer. För större tillägg upprättar vi oftast en
kompletterande oﬀert. Mindre omfattande tillägg och ändringar kan vi utföra på löpande räkning, med en enkel skriftlig
beställning. Om önskvärt kan vi upprätta ett retainer-avtal för att garantera tillgänglighet för löpande förfrågningar.
Innan projektstart upprättar vi gärna ett formellt avtal som preciserar villkoren vid behov.
Priserbjudandet vi lämnar i denna oﬀert är avsett att gälla i tre månader.
Fortsättningsmöjligheter
Vi är övertygade om att den föreslagna lösningen med automatisk detektering, mailaviseringar och översikten i Delivery Flow
kommer att vara en eﬀektiv lösning på NRS bekymmer med trängning i orderflödet.
Arbetet som föreslås här får förstås gärna leda till ett fördjupat samarbete över tid: När uppsättning av system och koppling till
Monitor mm. väl är gjord blir det markant mindre arbetsamt att implementera nya idéer. I Delivery Flow finns möjlighet att sätta
upp många olika användbara vyer och rapporter. Vi diskuterar gärna de behov som systemet kan tillgodose över tid. Om andra
aviseringar skulle vara värdefulla att få, utöver trängning, så finns goda möjligheter att utveckla även denna del.
Vi hoppas att denna oﬀert speglar era förväntningar och gläds åt möjligheten att arbeta tillsammans. Alla synpunkter och frågor
kring detta förslag välkomnas och hänvisas till Joel Brattström joel@digitaledge.se
4 (4)