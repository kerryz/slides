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