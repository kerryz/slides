# Missing points in slides, exist in Plockapp.key

* Innan klarmarkering stämmer appen av att alla artiklar plockats och dokumenterats på rätt sätt

* Vissa artiklar är snarlika eller krångliga att hitta. Appen visar referensbilder, produktblad och animerade montageanvisningar.

* På vissa stationer är en separat handhållen eller monterad skanner mer lämpligt. Ansluts direkt till appen via bluetooth.

Guidning: appen visar en artikel i taget, sorterat efter plockplats

Suddiga bilder måste undvikas. Appen har bildstabilisering och kontroll av bildkvalitet och kamerarörelser inbyggt.

När en order plockas bara delvis kan den sparas och återupptas. Artiklar som fattas kan rest-markeras i ERP direkt från appen.

Ibland behövs en ren papperskopia på slutgiltig plocklista. Appen kan skapa en PDF och automatisk utskrift i orderns slutskede.


# DelFlow values

```json
[
    // order is OK
    {
        "Rad": 1,
        "Ordernummer": 1001,
        "Kund": "Kund1",
        "Tillv. start": "25-06-10",
        "Tillv. färdig": "25-06-20",
        "Fraktdaum": "25-06-22",
        "Kundorderdatum": "25-06-01",
        "Kundorderstatus": 9
    },
    // order is OK
    {
        "Rad": 2,
        "Ordernummer": 1002,
        "Kund": "Kund2",
        "Tillv. start": "25-06-10",
        "Tillv. färdig": "25-06-20",
        "Fraktdaum": "25-06-22",
        "Kundorderdatum": "25-06-01",
        "Kundorderstatus": 9
    },
    // order is OK
    {
        "Rad": 3,
        "Ordernummer": 1003,
        "Kund": "Kund3",
        "Tillv. start": "25-06-10",
        "Tillv. färdig": "25-06-20",
        "Fraktdaum": "25-06-22",
        "Kundorderdatum": "25-06-01",
        "Kundorderstatus": 9
    },
    // order is not OK
    {
        "Rad": 4,
        "Ordernummer": 1004,
        "Kund": "Kund4",
        "Tillv. start": "25-06-10",
        "Tillv. färdig": "25-06-20",
        "Fraktdaum": "25-06-22",
        "Kundorderdatum": "25-06-01",
        "Kundorderstatus": 2
    },
    // order is not OK
    {
        "Rad": 5,
        "Ordernummer": 1005,
        "Kund": "Kund5",
        "Tillv. start": "25-06-10",
        "Tillv. färdig": "25-06-20",
        "Fraktdaum": "25-06-22",
        "Kundorderdatum": "25-06-01",
        "Kundorderstatus": 2
    },
]
```

# Utleverensplanering: Webbdashboard med Kundorderstatus

// box-border-left

* Komplett översikt
    * Se alla relevanta ordrar och alla artiklar samt deras status i en enda vy
* Automatisk status-beräkning
    * Slipp öppna varenda order och räkna tillgängligheten av alla artiklar manuellt
* Samlasta kundordrar
    * Se övriga ordrar från samma kund som är redo att plockas och kan samlastas
* Färgkodning
    * Färgkodning på alla artiklar i ordern baserat på tillgängligt saldo
* Automatiska notifikationer
    * Kan notifikatiera (sms/mail/Teams) exempelvis när en order blir redo eller har blivit försenad
* Generera plocklistor
    * Slå ihop flera ordrar på samma plocklista. Kan skrivas ut på papper, eller skickas till Plock-appen

// text-box-highlight

* Spara tid
    * Idag behöver man klicka in på varje order och gå igenom varje artikel, rad för rad, och beräkna om det finns tillräckligt med saldo. Lösningen automatiserar detta. 
* Missa inte ordrar som är redo
    * Idag upptäcks ofta inte att en order är klar för leverans förrän vid sitt fraktdatum, även om den var klar långt tidigare. Med denna lösning upptäcks ordrar som är redo för samlastning

# Flakplanering för transport

// box-border-left

* Automatisk beräkning av flakmeter
    * Systemet beräknar flakmeter, vikt och volym utifrån artiklarnas mått och definierade staplingsregler – helt utan manuella kalkyler.
* Smart lastningsförslag (2D/3D)
    * Få en 2D- eller 3D-visualisering som visar exakt hur du lastar för maximal fyllnadsgrad och stabilitet. Kan delas med åkeriet. 
* Transportbokningsunderlag
    * Se direkt om du behöver 1 eller 10 flak/lastbilar innan bokningen görs – undvik dyr överbokning eller onödiga extrakörningar.
* Frigör experttiden
    * Idag sitter kunskapen om artikelmått hos några få experter – med automatiska måtextraktioner kan senior personal istället fokusera på mer värdeskapande arbete.
* Dimensionera artikeldatabas med AI
    * Databasen kompletteras med längd, bredd, höjd och staplingsbarhet, som underlag för ovan beräkningar. Grovjobbet kan göras av en AI-tolkningsmotor.

// text-box-highlight

* Sänk transportkostnaderna
    * Bättre fyllnadsgrad leder till färre överbokningar och färre onödiga extrakörningar

# Flakplanering svg

We have a system that

* Flakplanering, hur packas mest optimalt
* Automatisk beräkning av flakmeter
    * Systemet beräknar flakmeter, vikt och volym utifrån artiklarnas mått och definierade staplingsregler – helt utan manuella kalkyler.
* Smart lastningsförslag (2D/3D)
    * Få en 2D- eller 3D-visualisering som visar exakt hur du lastar för maximal fyllnadsgrad och stabilitet. Kan delas med åkeriet. 
* Varje artikel: hur mycket plats => hur mycket plats behöver man beställa
    * Den artikeln är staplingsbar etc
    * Vikten finns ju, men inga dimensioner
        * Nedan första rad: EGT 2000x1000: 2x1 m
        * A= anslag, 90=90x90mm stolpe, 2900
    * Vill också veta om det är staplingsbar
    * Vissa måste alltid vara stående
* har lagt många timmar på Excel-snurran för detta, gick inte hela vägen, väldigt komplicerad
* Lättare att göra från leverantörer
    * Gjorde en lastbil i Excel, kan fylla i 2D längst på golvet, sen skickar de screenshot till leverantören på hur de ska staplas och lasta

Your task is to generate an example of this 2D-visualization of the following order, containing articles:

* 2 st. A4017: EGT 2000x1000 c-lås 90 bom 90° SV (EGT = Enkel Grind med Taggtråd)  // turns out this is an "imagniary" article, only used as a placeholder for the entire product
* 2 st. A4171: Grind 2000x1000 c-lås H 90° Svart (Bara grindblad utan detaljer)
* 4 st. A4280: Grindstolpe A 90 L2900 c-lås SV
* 2 st. A7083: Bom 50x30 L=1140 Svart

Details and images of these articles can be found in the attached pdf, downloaded from https://www.demex.se/wp-content/uploads/2024/11/Gånggrind-SV-24.pdf

Generate an SVG for the 2D flakplanering. 
Show the width and height of the flak (rectangle) and its area (flakmeter)

## Table

```json
[
    {
        "Artikelnummer": "A4017",
        "Benämning": "EGT 2000x1000 c-lås 90 bom 90° SV",
        "Längd (mm)": 2000,
        "Bred (mm)": 1000,
        "Höjd (mm)": 60
    },
    {
        "Artikelnummer": "A4171",
        "Benämning": "Grind 2000x1000 c-lås H 90° Svart",
        "Längd (mm)": 2000,
        "Bred (mm)": 1000,
        "Höjd (mm)": 60
    },
    {
        "Artikelnummer": "A4280",
        "Benämning": "Grindstolpe A 90° L2900 c-lås SV",
        "Längd (mm)": 2900,
        "Bred (mm)": 90,
        "Höjd (mm)": 90
    },
    {
        "Artikelnummer": "A7083",
        "Benämning": "Bom 50x30 L=1140 Svart",
        "Längd (mm)": 1140,
        "Bred (mm)": 50,
        "Höjd (mm)": 30
    }
]
```

# Flakplanering Monitor ERP article fields

https://help.monitorerp.com/se-monitor_g5/en-us/Content/Topics/Stock/Parts/PartList/tStandard.htm
Shipping -> Length, Width, and Height
In these columns you see measures used to specify how large the packaging will be.

https://api.monitor.se/api/Monitor.API.Inventory.Part.html?utm_source=chatgpt.com
Length  Decimal?    The physical length of the part in metres.
Width   Decimal?    The physical width of the part in metres.
Height  Decimal?    The physical height of the part in metres.
WeightPerUnit   Decimal?    The weight of the part per unit in kilograms.
PackagingWeightPerPackage   Decimal?    The packaging weight per package.
IsFixedWeight   Boolean Information whether the part has a fixed weight.
Introduced in version 23.2