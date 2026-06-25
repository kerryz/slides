# Situation

- Ekovent har produktion i två olika fabriker, där en kundorder kan vara beroende av både tillverkning och materialflöden mellan fabrikerna
- Säljarna behöver redan när kundordern registreras kunna bedöma när hela ordern tidigast kan vara färdig för leverans
  - Tidiga leveransdatum är bra för försäljningen, men man ska inte kunna lägga in leveransdatum där beläggningen redan är full
- Flera slutprodukter använder samma ingående detaljer, vilket innebär att olika kundordrar kan konkurrera om samma framtida materialtillgång
- För att planera rätt behöver produktionsplaneringen ha kontroll över vilka detaljer som
  - finns tillgängliga i respektive fabrik
  - redan behövs av andra kundordrar
  - först måste tillverkas i den ena fabriken och därefter förflyttas till den andra
    - tillverkningskapacitet och beläggning i respektive fabrik, för att kunna beräkna färdigställandedatum för ny tillverkning
  - riskerar att bli en begränsning för orderns leveransdatum
- Idag behövs manuella kontroller av detaljerna i slutprodukterna för att säkerställa att materialet räcker till rätt order vid rätt tidpunkt

# Complication

- Informationen finns till stor del i Monitor, men presenteras inte som en samlad leveranstidskontroll (LTK) över båda fabrikerna
- Ekovent behöver växla mellan bolagen i Monitor, vilket gör det svårt för säljarna att förstå hela produktions- och materialflödet bakom ett möjligt leveransdatum
- Enligt Ekovents erfarenhet visar LTK förflyttningen mellan fabrikerna, men tar inte fullt hänsyn till att detaljen först kan behöva tillverkas i den första fabriken, vilket i sin tur beror på den fabrikens kapacitet och beläggning
- Materialklarering används för att skydda material till ordrar, men görs vanligtvis bara ungefär en vecka framåt eftersom en tidigare klarering riskerar att låsa material som andra ordrar behöver
- Kundordrar kan därför konkurrera om samma framtida material utan att sambandet blir tydligt
- Orderknutna detaljer försvårar bilden ytterligare, eftersom material kan se tillgängligt ut för en order trots att det i praktiken redan är bundet till en annan
- Allt detta leder till att orderträngning måste upptäckas manuellt, att säljarna kan lägga in ordrar trots att det redan är full beläggning i produktionen, och att konflikter mellan ordrar riskerar att upptäckas för sent

# Solution

- För att adressera dessa problem föreslår Digital Edge ett nytt webbgränssnitt, Delivery Flow, för att skapa kundordrar med en leveranstidskontroll anpassad till Ekovents flöde över __båda fabrikerna__
- Leveranstidskontrollen beräknar orderns tidigast möjliga färdigdatum utifrån
  - aktuella och framtida lagersaldon i båda fabrikerna
  - materialbehov från befintliga och nya kundordrar
  - tillverkningstid för samtliga nödvändiga operationer
  - kapacitet och beläggning i berörda produktionsgrupper
  - nödvändiga förflyttningar mellan fabrikerna
- Systemet hindrar att en order bekräftas med ett färdigdatum som ligger före det tidigast genomförbara datumet
- Orderträngningslogiken körs kontinuerligt i bakgrunden och analyserar även kundordrar som ännu saknar tillverkningsorder eller materialklarering
- När en ny eller ändrad order orsakar trängning får relevanta personer en notis i systemet eller via e-post med information om vilka ordrar och material som påverkas
- Delivery Flow ger en gemensam översikt över samtliga ordrar och gör det möjligt att se
  - när en order tidigast kan bli färdig
  - vilka material eller operationer som styr leveransdatumet
  - om en order tränger undan eller blir undanträngd av en annan order
  - vilka personer som behöver samordna en åtgärd
- Målet är att ge försäljning och produktionsplanering en gemensam och framåtblickande lägesbild, så att realistiska leveransdatum kan lämnas direkt och orderkonflikter kan hanteras innan de påverkar produktionen
