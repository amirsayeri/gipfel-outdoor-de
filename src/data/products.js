// Reale Produktmodelle mit zugehörigen Produktfotos. Stand: 29.11.2026.
// Preise, Bewertungen und Bestände sind weiterhin Daten des Demo-Shops.
// productSource dokumentiert die Modell- und Bildquelle; remoteImage dient der erneuten Bildpflege.
export const categories = [
  {
    "id": "all",
    "label": "Alle Produkte",
    "en": "ALLE PRODUKTE",
    "icon": "LayoutGrid"
  },
  {
    "id": "backpack",
    "label": "Rucksäcke",
    "en": "RUCKSÄCKE",
    "icon": "Backpack"
  },
  {
    "id": "footwear",
    "label": "Schuhe & Bekleidung",
    "en": "SCHUHE & BEKLEIDUNG",
    "icon": "Footprints"
  },
  {
    "id": "camping",
    "label": "Camping",
    "en": "CAMPING",
    "icon": "Tent"
  },
  {
    "id": "equipment",
    "label": "Outdoor-Ausrüstung",
    "en": "AUSRÜSTUNG",
    "icon": "Compass"
  },
  {
    "id": "accessories",
    "label": "Accessoires",
    "en": "ACCESSOIRES",
    "icon": "MountainSnow"
  }
];

const catalog = [
  {
    "id": "alpine-45",
    "name": "Osprey Talon 22 Wanderrucksack",
    "en": "OSPREY / TALON 22",
    "brand": "Osprey",
    "model": "Talon 22",
    "category": "backpack",
    "price": 149.95,
    "rating": 4.9,
    "reviews": 128,
    "sizes": [
      "22 L"
    ],
    "colors": [
      "#587b56"
    ],
    "desc": "Leichter Tagesrucksack für sportliche Wanderungen mit körpernahem AirScape-Tragesystem.",
    "features": [
      "22 Liter Volumen",
      "AirScape-Rückenpanel",
      "Hüftgurttaschen",
      "Befestigung für Wanderstöcke"
    ],
    "stock": 18,
    "remoteImage": "https://amp.sportscheck.com/i/sportscheck/D1000010013628115?%24productimage_square%24=&fmt=jpg&w=600",
    "productSource": "https://www.sportscheck.ch/osprey/osprey-talon-22-wanderrucksack-in-green-belt-black/387946d9dd428a.html?bvstate=pg%3A2%2Fct%3Ar",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "terra-boot",
    "name": "Salomon X Ultra 4 Mid GORE-TEX Wanderschuhe",
    "en": "SALOMON / X ULTRA 4 MID GORE-TEX",
    "brand": "Salomon",
    "model": "X Ultra 4 Mid GORE-TEX",
    "category": "footwear",
    "price": 179.95,
    "rating": 4.8,
    "reviews": 96,
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "colors": [
      "#777650"
    ],
    "desc": "Mittelhoher Wanderschuh mit GORE-TEX-Membran und stabilisierendem ADV-C Chassis.",
    "features": [
      "GORE-TEX-Membran",
      "ADV-C Chassis",
      "Contagrip-Außensohle",
      "Verstärkter Zehenbereich"
    ],
    "stock": 12,
    "remoteImage": "https://photo.i-run.fr/salomon-x-ultra-4-mid-gore-tex-m-chaussures-homme-684088-1-sz.jpg",
    "productSource": "https://www.i-run.de/herren/schuhe/wanderung/salomon/X-Ultra-4-Mid-Gore-Tex-Herren_fiche_124294.html",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "sky-tent",
    "name": "MSR Hubba Hubba NX Trekkingzelt",
    "en": "MSR / HUBBA HUBBA NX",
    "brand": "MSR",
    "model": "Hubba Hubba NX",
    "category": "camping",
    "price": 449.95,
    "rating": 4.9,
    "reviews": 73,
    "sizes": [
      "2 Personen"
    ],
    "colors": [
      "#b9bcb3"
    ],
    "desc": "Freistehendes Zweipersonenzelt mit zwei Eingängen für Trekkingtouren.",
    "features": [
      "Für zwei Personen",
      "Freistehende Konstruktion",
      "Zwei Eingänge und Apsiden",
      "Aluminiumgestänge"
    ],
    "stock": 9,
    "remoteImage": "https://sewel.pl/hpeciai/33d4b40d89e7eee4ad18b2e210b67a3f/pol_pl_Namiot-MSR-HUBBA-HUBBA-NX-41570_2.jpg",
    "productSource": "https://sewel.pl/product-pol-41570-Namiot-MSR-HUBBA-HUBBA-NX.html",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "storm-jacket",
    "name": "Patagonia Torrentshell 3L Regenjacke",
    "en": "PATAGONIA / TORRENTSHELL 3L",
    "brand": "Patagonia",
    "model": "Torrentshell 3L",
    "category": "footwear",
    "price": 199.95,
    "rating": 4.7,
    "reviews": 114,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#d6b649"
    ],
    "desc": "Dreilagige Regenjacke mit H2No-Membran und Belüftung für wechselhaftes Wetter.",
    "features": [
      "Dreilagige H2No-Konstruktion",
      "Verstellbare Kapuze",
      "Unterarmbelüftung",
      "In eigener Tasche verstaubar"
    ],
    "stock": 20,
    "remoteImage": "https://content.backcountry.com/images/items/1200/PAT/PATZ9H1/CABGOL.jpg",
    "productSource": "https://www.backcountry.com/patagonia-torrentshell-3l-jacket-mens",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "thermal-bottle",
    "name": "Nalgene Wide Mouth Sustain 1 L Trinkflasche",
    "en": "NALGENE / WIDE MOUTH SUSTAIN 1 L",
    "brand": "Nalgene",
    "model": "Wide Mouth Sustain 1 L",
    "category": "accessories",
    "price": 19.95,
    "rating": 4.6,
    "reviews": 84,
    "sizes": [
      "1 L"
    ],
    "colors": [
      "#6f997f"
    ],
    "desc": "Robuste wiederverwendbare Trinkflasche mit weiter Öffnung und gut lesbarer Skala.",
    "features": [
      "1 Liter Volumen",
      "Weithalsöffnung",
      "BPA- und BPS-frei",
      "Befestigter Schraubdeckel"
    ],
    "stock": 35,
    "remoteImage": "https://www.valhallatactical.com.au/cdn/shop/files/32oz-WM-Jade-Front-1.jpg?v=1738814618&width=800",
    "productSource": "https://www.valhallatactical.com.au/products/nalgene-wide-mouth-sustain-bottle-1l",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "lumen-500",
    "name": "Petzl ACTIK CORE Stirnlampe",
    "en": "PETZL / ACTIK CORE",
    "brand": "Petzl",
    "model": "ACTIK CORE",
    "category": "equipment",
    "price": 74.95,
    "rating": 4.8,
    "reviews": 61,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#282d2b"
    ],
    "desc": "Vielseitige Stirnlampe mit aufladbarem CORE-Akku und Hybrid-Stromversorgung.",
    "features": [
      "CORE-Akku enthalten",
      "Auch mit AAA-Batterien nutzbar",
      "Rotlichtmodus",
      "Reflektierendes Kopfband"
    ],
    "stock": 25,
    "remoteImage": "https://i1.t4s.cz/products/E99ABA/petzl-actik-core-hybrid-135501-e99aba.jpeg",
    "productSource": "https://top4running.com/p/petzl-actik-core-e99aba",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "sleep-10",
    "name": "deuter Orbit 0° L Schlafsack",
    "en": "DEUTER / ORBIT 0° L",
    "brand": "deuter",
    "model": "Orbit 0° L",
    "category": "camping",
    "price": 119.95,
    "rating": 4.7,
    "reviews": 48,
    "sizes": [
      "L"
    ],
    "colors": [
      "#53828a"
    ],
    "desc": "Pflegeleichter Kunstfaserschlafsack in langer Ausführung mit konturierter Kapuze.",
    "features": [
      "Kunstfaserfüllung",
      "Lange Ausführung",
      "Konturierte Kapuze",
      "Kompressionspacksack"
    ],
    "stock": 14,
    "remoteImage": "https://static.insales-cdn.com/images/products/1/4810/432476874/3701521-3387-Orbit0_L-bay-steel-D-00.jpg",
    "productSource": "https://www.deuter-shop.ru/collection/deuter-orbit/product/spalnik-deuter-orbit-0-l-2021",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "trek-poles",
    "name": "Black Diamond Trail Wanderstöcke",
    "en": "BLACK DIAMOND / TRAIL",
    "brand": "Black Diamond",
    "model": "Trail",
    "category": "equipment",
    "price": 109.95,
    "rating": 4.8,
    "reviews": 88,
    "sizes": [
      "Paar"
    ],
    "colors": [
      "#a43e38"
    ],
    "desc": "Verstellbare Aluminium-Wanderstöcke mit FlickLock-Klemmung.",
    "features": [
      "Aluminiumschäfte",
      "FlickLock-Verstellung",
      "Verstellbare Handschlaufen",
      "Austauschbare Teller"
    ],
    "stock": 29,
    "remoteImage": "https://dks.scene7.com/is/image/GolfGalaxy/18BDIATRLTRKPLSXXCAC?fmt=pjpeg&qlt=70&wid=600",
    "productSource": "https://www.publiclands.com/p/black-diamond-trail-trekking-poles-18bdiatrltrkplsxxcac/18bdiatrltrkplsxxcac",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "peak-stove",
    "name": "MSR PocketRocket 2 Campingkocher",
    "en": "MSR / POCKETROCKET 2",
    "brand": "MSR",
    "model": "PocketRocket 2",
    "category": "camping",
    "price": 54.95,
    "rating": 4.5,
    "reviews": 57,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#777b73"
    ],
    "desc": "Kleiner Gaskartuschenkocher mit klappbaren Topfauflagen für Touren mit leichtem Gepäck.",
    "features": [
      "Klappbare Topfauflagen",
      "Regulierbare Flamme",
      "WindClip-Windschutz",
      "Kompaktes Transportformat"
    ],
    "stock": 34,
    "remoteImage": "https://cdn.idealo.com/folder/Product/5356/3/5356371/s1_produktbild_max_1/msr-pocketrocket-2.jpg",
    "productSource": "https://www.idealo.de/preisvergleich/OffersOfProduct/5356371_-pocketrocket-2-msr.html",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "summit-gloves",
    "name": "Black Diamond Midweight ScreenTap Handschuhe",
    "en": "BLACK DIAMOND / MIDWEIGHT SCREENTAP",
    "brand": "Black Diamond",
    "model": "Midweight ScreenTap",
    "category": "accessories",
    "price": 39.95,
    "rating": 4.6,
    "reviews": 32,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#262b29"
    ],
    "desc": "Stretch-Fleecehandschuhe mit leitfähigen Handflächen für Touchscreens.",
    "features": [
      "Stretch-Fleece",
      "Touchscreen-kompatibel",
      "Lederverstärkte Handflächen",
      "Elastische Passform"
    ],
    "stock": 27,
    "remoteImage": "https://eu.blackdiamondequipment.com/cdn/shop/files/801871_0002_MIDWEIGHT_SCREENTAP_GLOVES_BLACK_01.jpg?v=1745427931&width=800",
    "productSource": "https://eu.blackdiamondequipment.com/products/midweight-screentap-gloves",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "trail-cap",
    "name": "Patagonia P-6 Label Trad Cap Kappe",
    "en": "PATAGONIA / P-6 LABEL TRAD CAP",
    "brand": "Patagonia",
    "model": "P-6 Label Trad Cap",
    "category": "accessories",
    "price": 39.95,
    "rating": 4.7,
    "reviews": 40,
    "sizes": [
      "One Size"
    ],
    "colors": [
      "#252a28"
    ],
    "desc": "Klassische Sechs-Panel-Kappe aus Bio-Baumwolle mit verstellbarem Verschluss.",
    "features": [
      "Bio-Baumwoll-Canvas",
      "Sechs-Panel-Konstruktion",
      "NetPlus-Schirm",
      "Verstellbarer Verschluss"
    ],
    "stock": 42,
    "remoteImage": "https://www.patagonia.co.nz/cdn/shop/files/38296_BLK_1780x.png?v=1723683050&width=800",
    "productSource": "https://www.patagonia.co.nz/products/p-6-label-trad-cap-38296-blk",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "ridge-glasses",
    "name": "Julbo Shield Sonnenbrille",
    "en": "JULBO / SHIELD",
    "brand": "Julbo",
    "model": "Shield",
    "category": "accessories",
    "price": 159.95,
    "rating": 4.9,
    "reviews": 29,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#7c5b43"
    ],
    "desc": "Technische Bergsportbrille mit abnehmbaren Seitenteilen und rutschfestem Sitz.",
    "features": [
      "Abnehmbare Seitenteile",
      "Air-Flow-Belüftung",
      "Grip-Tech-Bügel",
      "Grip-Nose-Nasenauflage"
    ],
    "stock": 17,
    "remoteImage": "https://media.cdnws.com/_i/16981/51422/2002/26/shield-j5065051-main.jpeg",
    "productSource": "https://www.acheter-lunettes.com/solaire-julbo/homme-2/lunettes-julbo-shield-j5065051-reactiv-polarise-cat-2-a-4.html",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "trail-daypack-24",
    "name": "Osprey Stratos 36 Wanderrucksack",
    "en": "OSPREY / STRATOS 36",
    "brand": "Osprey",
    "model": "Stratos 36",
    "category": "backpack",
    "price": 219.95,
    "rating": 4.7,
    "reviews": 18,
    "sizes": [
      "36 L"
    ],
    "colors": [
      "#486e75"
    ],
    "desc": "Belüfteter Wanderrucksack mit AirSpeed-Netzrücken und integriertem Regenschutz.",
    "features": [
      "36 Liter Volumen",
      "AirSpeed-Netzrücken",
      "Integrierte Regenhülle",
      "Trinksystemfach"
    ],
    "stock": 12,
    "remoteImage": "https://www.backcountry.com/images/items/1200/OSP/OSPZ1RZ/NIRBLU.jpg",
    "productSource": "https://www.backcountry.com/osprey-packs-stratos-36l-backpack",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "forest-pack-32",
    "name": "Osprey Atmos AG 65 Trekkingrucksack",
    "en": "OSPREY / ATMOS AG 65",
    "brand": "Osprey",
    "model": "Atmos AG 65",
    "category": "backpack",
    "price": 329.95,
    "rating": 4.8,
    "reviews": 21,
    "sizes": [
      "65 L"
    ],
    "colors": [
      "#536347"
    ],
    "desc": "Mehrtagestourenrucksack mit AntiGravity-Tragesystem und vielen zugänglichen Fächern.",
    "features": [
      "65 Liter Volumen",
      "AntiGravity-Tragesystem",
      "Seitliche Reißverschlusszugänge",
      "Integrierte Regenhülle"
    ],
    "stock": 13,
    "remoteImage": "https://cdn-general.cybassets.com/media/W1siZiIsIjMwNTgwL3Byb2R1Y3RzLzUwNTkzODcyLzE3Mjk3NDE2NTBfYWE0ZWM3M2UxMGUzZDA1OTMyMmIuanBlZyJdLFsicCIsInRodW1iIiwiMjA0OHgyMDQ4Il1d.jpeg?sha=2777b3fff58928a0",
    "productSource": "https://tianlan.cyberbiz.co/products/m84448610",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "summit-pack-55",
    "name": "deuter Futura 32 Wanderrucksack",
    "en": "DEUTER / FUTURA 32",
    "brand": "deuter",
    "model": "Futura 32",
    "category": "backpack",
    "price": 189.95,
    "rating": 4.6,
    "reviews": 24,
    "sizes": [
      "32 L"
    ],
    "colors": [
      "#477a87"
    ],
    "desc": "Technischer Wanderrucksack mit Aircomfort-Netzrücken für längere Tagestouren.",
    "features": [
      "32 Liter Volumen",
      "Aircomfort-Rückensystem",
      "Separates Bodenfach",
      "Elastische Fronttasche"
    ],
    "stock": 14,
    "remoteImage": "https://shop-lagazoi.com/cdn/shop/products/3400821-1358-Futura_32_reef-D-00_1__46541.png?v=1716481579&width=800",
    "productSource": "https://shop-lagazoi.com/products/deuter-futura-32",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "wander-daypack-18",
    "name": "deuter Aircontact Core 50+10 Trekkingrucksack",
    "en": "DEUTER / AIRCONTACT CORE 50+10",
    "brand": "deuter",
    "model": "Aircontact Core 50+10",
    "category": "backpack",
    "price": 279.95,
    "rating": 4.9,
    "reviews": 27,
    "sizes": [
      "50 + 10 L"
    ],
    "colors": [
      "#a78b46"
    ],
    "desc": "Verstellbarer Trekkingrucksack mit zusätzlichem Volumen und großer Frontöffnung.",
    "features": [
      "50 plus 10 Liter Volumen",
      "Verstellbares Rückensystem",
      "U-förmige Frontöffnung",
      "Bewegliche VariFlex-Hüftflossen"
    ],
    "stock": 15,
    "remoteImage": "https://www.deuter.com/media/1a/46/b4/1772735893/aircontact-core-50-10-0-savanna-nori-3774685f5d796cf9039df7457c1b3d15.png",
    "productSource": "https://www.deuter.com/us-en/aircontact-core-50-10/4046051191430",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "ridge-pack-40",
    "name": "Gregory Baltoro 65 Trekkingrucksack",
    "en": "GREGORY / BALTORO 65",
    "brand": "Gregory",
    "model": "Baltoro 65",
    "category": "backpack",
    "price": 349.95,
    "rating": 4.5,
    "reviews": 30,
    "sizes": [
      "65 L"
    ],
    "colors": [
      "#45647a"
    ],
    "desc": "Geräumiger Trekkingrucksack für mehrtägige Touren mit belüftetem Tragesystem.",
    "features": [
      "65 Liter Volumen",
      "AirCushion-Rückenpolster",
      "Schlafsackfach",
      "Regenhülle enthalten"
    ],
    "stock": 16,
    "remoteImage": "https://www.backcountry.com/images/items/1200/GRE/GREZ0CC/STEBLU.jpg",
    "productSource": "https://www.backcountry.com/gregory-baltoro-65l-backpack",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "photo-trail-30",
    "name": "Fjällräven Kajka 65 Trekkingrucksack",
    "en": "FJÄLLRÄVEN / KAJKA 65",
    "brand": "Fjällräven",
    "model": "Kajka 65",
    "category": "backpack",
    "price": 399.95,
    "rating": 4.7,
    "reviews": 33,
    "sizes": [
      "65 L"
    ],
    "colors": [
      "#78805c"
    ],
    "desc": "Robuster Trekkingrucksack mit Holzrahmen und großzügigen Zugriffsmöglichkeiten.",
    "features": [
      "65 Liter Volumen",
      "Holzrahmen-Tragesystem",
      "Front- und Deckelzugang",
      "Integrierte Regenhülle"
    ],
    "stock": 17,
    "remoteImage": "https://content.backcountry.com/images/items/1200/FJR/FJRZ0V9/GRE.jpg",
    "productSource": "https://www.backcountry.com/fjallraven-kajka-65l-backpack",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "heritage-pack-20",
    "name": "Quechua NH Arpenaz 100 20 L Wanderrucksack",
    "en": "QUECHUA / NH ARPENAZ 100 20 L",
    "brand": "Quechua",
    "model": "NH Arpenaz 100 20 L",
    "category": "backpack",
    "price": 24.95,
    "rating": 4.8,
    "reviews": 36,
    "sizes": [
      "20 L"
    ],
    "colors": [
      "#242927"
    ],
    "desc": "Kompakter Tagesrucksack mit leicht zugänglichen Fächern für kurze Wanderungen.",
    "features": [
      "20 Liter Volumen",
      "Gepolsterte Schultergurte",
      "Seitliche Netztaschen",
      "Brustgurt"
    ],
    "stock": 18,
    "remoteImage": "https://contents.mediadecathlon.com/p2039842/f0b187a77cc1578c96f122cbeeee6143/p2039842.jpg",
    "productSource": "https://www.decathlon.in/p/8529024/hiking-backpack-20-l-nh-arpenaz-100",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "canyon-mid",
    "name": "Salomon Quest 4 GORE-TEX Trekkingstiefel",
    "en": "SALOMON / QUEST 4 GORE-TEX",
    "brand": "Salomon",
    "model": "Quest 4 GORE-TEX",
    "category": "footwear",
    "price": 229.95,
    "rating": 4.6,
    "reviews": 39,
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "colors": [
      "#71664e"
    ],
    "desc": "Stützender Trekkingstiefel für Touren mit Gepäck und anspruchsvolle Wege.",
    "features": [
      "GORE-TEX-Membran",
      "ADV-C 4D Chassis",
      "Nubukleder-Obermaterial",
      "All Terrain Contagrip"
    ],
    "stock": 19,
    "remoteImage": "https://shop.gohunt.com/cdn/shop/files/Salomon-Quest-4---2.jpg?v=1741115324&width=800",
    "productSource": "https://shop.gohunt.com/products/salomon-quest-4-gtx?variant=44982272426178",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "rocky-trek",
    "name": "Merrell Moab 3 Mid Waterproof Wanderschuhe",
    "en": "MERRELL / MOAB 3 MID WATERPROOF",
    "brand": "Merrell",
    "model": "Moab 3 Mid Waterproof",
    "category": "footwear",
    "price": 149.95,
    "rating": 4.9,
    "reviews": 42,
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "colors": [
      "#786b55"
    ],
    "desc": "Bewährter mittelhoher Wanderschuh mit wasserdichter Membran und griffiger Vibram-Sohle.",
    "features": [
      "Wasserdichte Membran",
      "Veloursleder und Mesh",
      "Vibram-Außensohle",
      "Schützende Zehenkappe"
    ],
    "stock": 20,
    "remoteImage": "https://thekit.wolverineworldwide.com/match/media_lookup/MRLM-J035839Z-010626-F26-000/?preset=dw-large",
    "productSource": "https://www.merrell.com/US/en/moab-3-mid-waterproof/195020621875.html?reviews=true",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "forest-hike",
    "name": "LOWA Renegade GTX Mid Wanderschuhe",
    "en": "LOWA / RENEGADE GTX MID",
    "brand": "LOWA",
    "model": "Renegade GTX Mid",
    "category": "footwear",
    "price": 219.95,
    "rating": 4.5,
    "reviews": 45,
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "colors": [
      "#675343"
    ],
    "desc": "Vielseitiger Wanderstiefel aus Nubukleder mit GORE-TEX-Futter und MONOWRAP-Unterstützung.",
    "features": [
      "Nubukleder-Obermaterial",
      "GORE-TEX-Futter",
      "MONOWRAP-Rahmen",
      "Vibram-EVO-Laufsohle"
    ],
    "stock": 21,
    "remoteImage": "https://www.bremmerschoenen.nl/pimages/cache/813000002_2.crop-663-750.jpg",
    "productSource": "https://www.bremmerschoenen.nl/lowa-wandelschoen-hoog-bruin-00000109-30-outdoor-outdoor-schoenen-hoog-heren-lm310945-0442-renegade-gtx-mid",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "sandstone-boot",
    "name": "Meindl Kansas GTX Trekkingstiefel",
    "en": "MEINDL / KANSAS GTX",
    "brand": "Meindl",
    "model": "Kansas GTX",
    "category": "footwear",
    "price": 249.95,
    "rating": 4.7,
    "reviews": 48,
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "colors": [
      "#72624d"
    ],
    "desc": "Trekkingstiefel aus Leder mit wasserdichtem Futter und anpassbarer Schnürung.",
    "features": [
      "GORE-TEX-Membran",
      "Leder-Obermaterial",
      "DIGAfix-Schnürsystem",
      "Meindl-Multigrip-Laufsohle"
    ],
    "stock": 22,
    "remoteImage": "https://media.globetrotter.de/detail/177850026_b_kansas_gtx_meindl.jpg",
    "productSource": "https://www.globetrotter.de/meindl-trekkingstiefel-herren-kansas-gtx-altloden-1075993/",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "creek-walker",
    "name": "SCARPA Rush TRK GTX Wanderschuhe",
    "en": "SCARPA / RUSH TRK GTX",
    "brand": "SCARPA",
    "model": "Rush TRK GTX",
    "category": "footwear",
    "price": 219.95,
    "rating": 4.8,
    "reviews": 51,
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44",
      "45"
    ],
    "colors": [
      "#8b6544"
    ],
    "desc": "Stabiler Wanderstiefel mit GORE-TEX-Futter und bewegungsfreundlichem Schaftabschluss.",
    "features": [
      "GORE-TEX-Futter",
      "3D Auto-Fit-Kragen",
      "PRESA-TRK-01-Laufsohle",
      "Stabilisierender DST-Rahmen"
    ],
    "stock": 23,
    "remoteImage": "https://www.sportsonline.ch/media/a3/7f/12/1652085927/scarpa-rush-trek-gtx-wanderschuhe-braun-63140g-m-743-2.jpg",
    "productSource": "https://www.sportsonline.ch/scarpa-rush-trek-gtx-herren-wanderschuhe-390831-63140g-m-743-420",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "rainline-shell",
    "name": "Columbia Watertight II Regenjacke",
    "en": "COLUMBIA / WATERTIGHT II",
    "brand": "Columbia",
    "model": "Watertight II",
    "category": "footwear",
    "price": 89.95,
    "rating": 4.6,
    "reviews": 54,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#24292b"
    ],
    "desc": "Leichte, verstaubare Regenjacke mit Omni-Tech-Membran und vollständig versiegelten Nähten.",
    "features": [
      "Omni-Tech-Membran",
      "Versiegelte Nähte",
      "Verstellbare Kapuze",
      "Reißverschlusstaschen"
    ],
    "stock": 24,
    "remoteImage": "https://www.columbia.mx/cdn/shop/files/1533891_012_f_om-0.jpg?v=1744645668&width=800",
    "productSource": "https://www.columbia.mx/products/chamarra-hombre-columbia-watertight-ii-jacket",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "forest-raincoat",
    "name": "Rab Microlight Alpine Daunenjacke",
    "en": "RAB / MICROLIGHT ALPINE",
    "brand": "Rab",
    "model": "Microlight Alpine",
    "category": "footwear",
    "price": 249.95,
    "rating": 4.9,
    "reviews": 57,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#436785"
    ],
    "desc": "Kompakte Daunenjacke mit Kapuze für kühle Tage am Berg und unterwegs.",
    "features": [
      "700-FP-Daunenfüllung",
      "Pertex-Quantum-Außenmaterial",
      "Angeschnittene Kapuze",
      "Reißverschlusstaschen"
    ],
    "stock": 25,
    "remoteImage": "https://www.trekitt.co.uk/images/products/M/Mi/Microlight_Alpine_Jacket_OrionBlue_QDB_12_ORB.jpg?format=jpg&width=800",
    "productSource": "https://www.trekitt.co.uk/outdoor-jackets/insulated-jackets/rab-mens-microlight-alpine-jacket-orion-blue__47424",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "alpine-puffer",
    "name": "The North Face Quest Regenjacke",
    "en": "THE NORTH FACE / QUEST",
    "brand": "The North Face",
    "model": "Quest",
    "category": "footwear",
    "price": 129.95,
    "rating": 4.5,
    "reviews": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#71725b"
    ],
    "desc": "Regenjacke mit zweilagigem DryVent-Material und verstellbarer Kapuze.",
    "features": [
      "DryVent-Material",
      "Verschweißte Nähte",
      "Verstellbarer Saum",
      "Zwei Reißverschlusstaschen"
    ],
    "stock": 26,
    "remoteImage": "https://cdn.plutosport.com/a/ProductMedia/The%20North%20Face/P.TNF.JACK.2162/The-North-Face-Quest-Jas-Heren_10-2210281200.jpg?33=&profile=product_page_image_medium",
    "productSource": "https://www.plutosport.nl/the-north-face-quest-jas-heren-nf00a8az-uxe",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "cloud-fleece",
    "name": "Patagonia Better Sweater Fleecejacke",
    "en": "PATAGONIA / BETTER SWEATER",
    "brand": "Patagonia",
    "model": "Better Sweater",
    "category": "footwear",
    "price": 149.95,
    "rating": 4.7,
    "reviews": 63,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#292e2c"
    ],
    "desc": "Fleecejacke in Strickoptik mit durchgehendem Reißverschluss und praktischer Brusttasche.",
    "features": [
      "Recyceltes Polyester",
      "Strickoptik außen",
      "Stehkragen",
      "Brusttasche mit Reißverschluss"
    ],
    "stock": 27,
    "remoteImage": "https://www.bfgcdn.com/1500_1500_90/005-2893-0111/patagonia-better-sweater-jacket-fleecejacke.jpg",
    "productSource": "https://www.bergfreunde.de/patagonia-better-sweater-jacket-fleecejacke/",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "trail-fleece",
    "name": "Jack Wolfskin Taunus 200 FZ M Fleecejacke",
    "en": "JACK WOLFSKIN / TAUNUS 200 FZ M",
    "brand": "Jack Wolfskin",
    "model": "Taunus 200 FZ M",
    "category": "footwear",
    "price": 89.95,
    "rating": 4.8,
    "reviews": 66,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#b8af9e"
    ],
    "desc": "Vielseitige Fleecejacke mit hohem Kragen als warme Schicht für Wanderungen.",
    "features": [
      "Recyceltes Polyesterfleece",
      "Durchgehender Reißverschluss",
      "Zwei Seitentaschen",
      "3-in-1-Zipsystem"
    ],
    "stock": 28,
    "remoteImage": "https://img01.ztat.net/article/spp-media-p1/b93e63d7eab64840bb726fa72f60220e/f1301661ee4348b2a6c19cff472359e8.jpg?imwidth=762",
    "productSource": "https://www.zalando.de/jack-wolfskin-fleecejacke-oyster-ja442g05j-b11.html",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "ridge-dome",
    "name": "MSR Elixir 2 Campingzelt",
    "en": "MSR / ELIXIR 2",
    "brand": "MSR",
    "model": "Elixir 2",
    "category": "camping",
    "price": 329.95,
    "rating": 4.6,
    "reviews": 69,
    "sizes": [
      "2 Personen"
    ],
    "colors": [
      "#b9bcb5"
    ],
    "desc": "Geräumiges Zweipersonenzelt mit farbcodiertem Gestänge und zwei Eingängen.",
    "features": [
      "Für zwei Personen",
      "Farbcodierter Aufbau",
      "Zwei Apsiden",
      "Footprint enthalten"
    ],
    "stock": 29,
    "remoteImage": "https://shop.militaryrange.eu/Content/custom/img_products/10311msr-1.jpg?v=20230110140844",
    "productSource": "https://shop.militaryrange.eu/product/tent-elixir-2-grey-red",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "forest-camp",
    "name": "NEMO Dagger OSMO 2P Trekkingzelt",
    "en": "NEMO / DAGGER OSMO 2P",
    "brand": "NEMO",
    "model": "Dagger OSMO 2P",
    "category": "camping",
    "price": 649.95,
    "rating": 4.9,
    "reviews": 72,
    "sizes": [
      "2 Personen"
    ],
    "colors": [
      "#9caa56"
    ],
    "desc": "Leichtes Zweipersonenzelt mit geräumigen Apsiden und OSMO-Außengewebe.",
    "features": [
      "OSMO-Gewebe",
      "Für zwei Personen",
      "Zwei Eingänge",
      "Geräumige Apsiden"
    ],
    "stock": 30,
    "remoteImage": "https://cdn.absolute-snow.co.uk/fullsize/Nemo_Dagger_Osmo_Tents_Birch_Bud_Midnight_Grey_516265-1-1.jpg",
    "productSource": "https://www.absolute-snow.co.uk/nemo-dagger-osmo-tents%2C-bivvys--extensions?v=516287",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "coast-dome",
    "name": "Naturehike Cloud Up 2 Trekkingzelt",
    "en": "NATUREHIKE / CLOUD UP 2",
    "brand": "Naturehike",
    "model": "Cloud Up 2",
    "category": "camping",
    "price": 159.95,
    "rating": 4.5,
    "reviews": 75,
    "sizes": [
      "2 Personen"
    ],
    "colors": [
      "#9aab83"
    ],
    "desc": "Kompaktes zweilagiges Zelt für zwei Personen mit Aluminiumgestänge.",
    "features": [
      "Für zwei Personen",
      "20D-Nylon",
      "Aluminiumgestänge",
      "Doppellagige Konstruktion"
    ],
    "stock": 31,
    "remoteImage": "https://content1.rozetka.com.ua/goods/images/big/342725319.jpg",
    "productSource": "https://rozetka.com.ua/277909138/p277909138/",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "dawn-trek",
    "name": "Quechua 2 Seconds Easy Fresh & Black Campingzelt",
    "en": "QUECHUA / 2 SECONDS EASY FRESH & BLACK",
    "brand": "Quechua",
    "model": "2 Seconds Easy Fresh & Black",
    "category": "camping",
    "price": 159.95,
    "rating": 4.7,
    "reviews": 78,
    "sizes": [
      "2 Personen"
    ],
    "colors": [
      "#658579"
    ],
    "desc": "Schnell aufstellbares Zweipersonenzelt mit abdunkelnder Fresh-&-Black-Technologie.",
    "features": [
      "Für zwei Personen",
      "Easy-Aufbausystem",
      "Fresh-&-Black-Gewebe",
      "Belüftungsöffnungen"
    ],
    "stock": 32,
    "remoteImage": "https://contents.mediadecathlon.com/p2579590/k%243a45835c60d271eed886b117a8a4c318/l%E1%BB%81u-c%E1%BA%AFm-tr%E1%BA%A1i-2-ng%C6%B0%E1%BB%9Di-d%E1%BB%B1ng-nhanh-fresh-black-2-seconds-easy-xanh-tr%E1%BA%AFng-quechua-8553541.jpg?f=1920x0&format=auto",
    "productSource": "https://www.decathlon.vn/p/l%E1%BB%81u-c%E1%BA%AFm-tr%E1%BA%A1i-2-ng%C6%B0%E1%BB%9Di-d%E1%BB%B1ng-nhanh-fresh-black-2-seconds-easy-xanh-tr%E1%BA%AFng-quechua-8553541.html",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "basecamp-bell",
    "name": "Coleman Darwin 3 Plus Campingzelt",
    "en": "COLEMAN / DARWIN 3 PLUS",
    "brand": "Coleman",
    "model": "Darwin 3 Plus",
    "category": "camping",
    "price": 129.95,
    "rating": 4.8,
    "reviews": 81,
    "sizes": [
      "3 Personen"
    ],
    "colors": [
      "#66725b"
    ],
    "desc": "Kuppelzelt für drei Personen mit zusätzlichem Vorraum für Gepäck.",
    "features": [
      "Für drei Personen",
      "Vorraum mit Boden",
      "Glasfibergestänge",
      "Belüftungsöffnungen"
    ],
    "stock": 33,
    "remoteImage": "https://image.ceneostatic.pl/data/products/30167984/i-coleman-darwin-3-plus.jpg",
    "productSource": "https://www.ceneo.pl/30167984",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "forest-sleep",
    "name": "Sea to Summit Trek TkII Daunenschlafsack",
    "en": "SEA TO SUMMIT / TREK TKII",
    "brand": "Sea to Summit",
    "model": "Trek TkII",
    "category": "camping",
    "price": 279.95,
    "rating": 4.6,
    "reviews": 84,
    "sizes": [
      "Regular"
    ],
    "colors": [
      "#67774b"
    ],
    "desc": "Geräumiger Daunenschlafsack für Trekking und Camping über mehrere Jahreszeiten.",
    "features": [
      "650+-Loft-Daunen",
      "Ultra-Dry-Behandlung",
      "Zwei-Wege-Reißverschluss",
      "Als Decke nutzbar"
    ],
    "stock": 34,
    "remoteImage": "https://www.naturzeit.com/media/g0/fa/af/1698308215/ee255079-8fd3-4942-8059-367138c1245d-1_71bcc66f7b24bc00.jpg?ts=1698308215",
    "productSource": "https://www.naturzeit.com/sea-to-summit-trek-tkii/17495",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "camp-air-mat",
    "name": "Therm-a-Rest NeoAir XLite NXT Isomatte",
    "en": "THERM-A-REST / NEOAIR XLITE NXT",
    "brand": "Therm-a-Rest",
    "model": "NeoAir XLite NXT",
    "category": "camping",
    "price": 239.95,
    "rating": 4.9,
    "reviews": 87,
    "sizes": [
      "Regular"
    ],
    "colors": [
      "#d7b246"
    ],
    "desc": "Leichte aufblasbare Isomatte mit WingLock-Ventil für Trekkingtouren.",
    "features": [
      "Aufblasbare Isomatte",
      "WingLock-Ventil",
      "Triangular Core Matrix",
      "Kompaktes Packmaß"
    ],
    "stock": 12,
    "remoteImage": "https://images.snowleader.com/media/catalog/product/cache/1/image/0dc2d03fe217f8c83829496872af24a0/T/H/THEA00276_01.jpg",
    "productSource": "https://www.snowleader.ch/de/neoair-xlite-nxt-THEA00276.html",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "trail-air-pillow",
    "name": "Sea to Summit Aeros Premium Pillow Campingkissen",
    "en": "SEA TO SUMMIT / AEROS PREMIUM PILLOW",
    "brand": "Sea to Summit",
    "model": "Aeros Premium Pillow",
    "category": "camping",
    "price": 44.95,
    "rating": 4.5,
    "reviews": 90,
    "sizes": [
      "Regular"
    ],
    "colors": [
      "#64844c"
    ],
    "desc": "Leichtes aufblasbares Campingkissen mit weicher Oberseite und ergonomischer Form.",
    "features": [
      "Aufblasbare Konstruktion",
      "Weiches Polyester-Obermaterial",
      "Ergonomische Form",
      "Kleiner Packsack"
    ],
    "stock": 13,
    "remoteImage": "https://cdn.barrabes.com/product/XLarge/532623.jpg",
    "productSource": "https://www.barrabes.com/en/sea-to-summit-aeros-premium-pillow/product-44557",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "sunset-stove",
    "name": "Jetboil Flash 1.0 L Kochsystem",
    "en": "JETBOIL / FLASH 1.0 L",
    "brand": "Jetboil",
    "model": "Flash 1.0 L",
    "category": "camping",
    "price": 149.95,
    "rating": 4.7,
    "reviews": 93,
    "sizes": [
      "1 L"
    ],
    "colors": [
      "#333735"
    ],
    "desc": "Kompaktes Kochsystem mit isoliertem Einlitertopf und integrierter Zündung.",
    "features": [
      "1-Liter-Kochtopf",
      "Isolierende Topfhülle",
      "Integrierte Zündung",
      "Farbwechsel-Wärmeindikator"
    ],
    "stock": 14,
    "remoteImage": "https://scandinavianoutdoor.imgix.net/dynamic/productimages/sizes/full/830c56ed-5cae-46b2-96b5-c20302c5fcbd.jpeg?w=800&fm=jpg&q=85",
    "productSource": "https://scandinavianoutdoor.fr/jetboil/equipement/cuisine-outdoor/rechauds/flash-pcs-10l-blk/",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "night-trail-light",
    "name": "Petzl TIKKA Stirnlampe",
    "en": "PETZL / TIKKA",
    "brand": "Petzl",
    "model": "TIKKA",
    "category": "equipment",
    "price": 34.95,
    "rating": 4.8,
    "reviews": 96,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#4d7999"
    ],
    "desc": "Kompakte Stirnlampe mit einfacher Bedienung für Camping und Touren.",
    "features": [
      "Mehrere Leuchtmodi",
      "Rotlichtfunktion",
      "Verstellbares Kopfband",
      "Kompaktes Gehäuse"
    ],
    "stock": 15,
    "remoteImage": "https://content.backcountry.com/images/items/900/PTZ/PTZ009D/BL.jpg",
    "productSource": "https://www.backcountry.com/petzl-tikka-headlamp",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "alpine-walk-poles",
    "name": "LEKI Makalu Lite Wanderstöcke",
    "en": "LEKI / MAKALU LITE",
    "brand": "LEKI",
    "model": "Makalu Lite",
    "category": "equipment",
    "price": 119.95,
    "rating": 4.6,
    "reviews": 99,
    "sizes": [
      "Paar"
    ],
    "colors": [
      "#333735"
    ],
    "desc": "Leichte dreiteilige Trekkingstöcke mit ergonomischen Griffen und Längenverstellung.",
    "features": [
      "Dreiteiliger Aluminiumschaft",
      "Aergon-Air-Griff",
      "Speed Lock Plus",
      "Verstellbare Handschlaufen"
    ],
    "stock": 16,
    "remoteImage": "https://images.snowleader.com/cdn-cgi/image/f%3Dauto%2Cfit%3Dscale-down%2Cq%3D85/https%3A/images.snowleader.com/media/catalog/product/cache/1/image/0dc2d03fe217f8c83829496872af24a0/l/e/leki00431_01.jpg",
    "productSource": "https://www.snowleader.it/it/makalu-lite-LEKI00431.html?srsltid=AfmBOooRWqMr1bS1JbUYsicanp6dipbobRY7MTh2fU2ljpinBMq1DuaO",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "forest-lantern",
    "name": "Black Diamond Moji Campinglaterne",
    "en": "BLACK DIAMOND / MOJI",
    "brand": "Black Diamond",
    "model": "Moji",
    "category": "equipment",
    "price": 24.95,
    "rating": 4.9,
    "reviews": 102,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#4a4d4d"
    ],
    "desc": "Kompakte Campinglaterne mit gleichmäßigem Licht und praktischem Aufhängehaken.",
    "features": [
      "Mattierter Leuchtkörper",
      "Dimmbare Helligkeit",
      "Aufhängehaken",
      "Dual-Fuel-Stromversorgung"
    ],
    "stock": 17,
    "remoteImage": "https://blackdiamondequipment.com/cdn/shop/files/620683_0004_Moji_Lantern_Graphite_02.jpg?v=1742402507&width=800",
    "productSource": "https://blackdiamondequipment.com/products/moji-lantern",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "dusk-lantern",
    "name": "Goal Zero Lighthouse 600 Campinglaterne",
    "en": "GOAL ZERO / LIGHTHOUSE 600",
    "brand": "Goal Zero",
    "model": "Lighthouse 600",
    "category": "equipment",
    "price": 89.95,
    "rating": 4.5,
    "reviews": 105,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#8f9b42"
    ],
    "desc": "Wiederaufladbare Campinglaterne mit faltbaren Standfüßen und einstellbarer Beleuchtung.",
    "features": [
      "Bis zu 600 Lumen",
      "Einstellbare Rundumbeleuchtung",
      "Faltbare Standfüße",
      "USB-Ladefunktion"
    ],
    "stock": 18,
    "remoteImage": "https://static-data2.manualslib.com/product-images/aca/3802727/goalzero-lighthouse-600-portable-generator.jpg",
    "productSource": "https://www.manualslib.com/manual/3802727/Goalzero-Lighthouse-600.html",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "explorer-compass",
    "name": "SILVA Ranger Kompass",
    "en": "SILVA / RANGER",
    "brand": "SILVA",
    "model": "Ranger",
    "category": "equipment",
    "price": 34.95,
    "rating": 4.7,
    "reviews": 108,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#526c43"
    ],
    "desc": "Grundplattenkompass mit Kartenmaßstäben und Lupe für die Navigation.",
    "features": [
      "Transparente Grundplatte",
      "Kartenmaßstäbe",
      "Integrierte Lupe",
      "Leuchtmarkierungen"
    ],
    "stock": 19,
    "remoteImage": "https://www.outsidesports.co.nz/cdn/shop/files/Silva-Ranger-Compass-Outside-Sports-8007.jpg?v=1727911221&width=800",
    "productSource": "https://www.outsidesports.co.nz/products/silvaranger",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "trail-compass",
    "name": "Suunto MC-2 Spiegelkompass",
    "en": "SUUNTO / MC-2",
    "brand": "Suunto",
    "model": "MC-2",
    "category": "equipment",
    "price": 69.95,
    "rating": 4.8,
    "reviews": 111,
    "sizes": [
      "NH"
    ],
    "colors": [
      "#dfd6a7"
    ],
    "desc": "Spiegelkompass mit einstellbarer Deklination für präzise Kartenarbeit.",
    "features": [
      "Peilspiegel",
      "Einstellbare Deklination",
      "Integrierte Lupe",
      "Leuchtmarkierungen"
    ],
    "stock": 20,
    "remoteImage": "https://us.suunto.com/cdn/shop/files/SS004247001_MC-2_360_IN_D_NH_COMPASS_perspective_f71f91be-585b-496a-a5f4-6ef4af3b43a0.png?v=1719978187&width=800",
    "productSource": "https://us.suunto.com/products/suunto-mc-2-360-in-d-nh-compass",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "trail-straw-bottle",
    "name": "CamelBak eddy+ 750 ml Trinkflasche",
    "en": "CAMELBAK / EDDY+ 750 ML",
    "brand": "CamelBak",
    "model": "eddy+ 750 ml",
    "category": "accessories",
    "price": 19.95,
    "rating": 4.6,
    "reviews": 114,
    "sizes": [
      "750 ml"
    ],
    "colors": [
      "#557c99"
    ],
    "desc": "Trinkflasche mit ausklappbarem Beißventil und integriertem Trinkhalm.",
    "features": [
      "750 ml Volumen",
      "Ausklappbares Beißventil",
      "Integrierter Trinkhalm",
      "Tragegriff am Deckel"
    ],
    "stock": 21,
    "remoteImage": "https://intersport-de.imgdn.net/fsi/server?effects=Pad%28cc%2Cffffff%29%2CMatte%28FFFFFF%29&height=800&source=marktplatz%2Fproduktiv%2FJ16%2F08294225%2F08294225_0_BILD01_20221103.jpg&type=image&width=800",
    "productSource": "https://www.intersport.de/p/camelbak-trinkflasche-eddy-p1101996",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "citrus-bottle",
    "name": "Klean Kanteen Classic 800 ml Loop Cap Trinkflasche",
    "en": "KLEAN KANTEEN / CLASSIC 800 ML LOOP CAP",
    "brand": "Klean Kanteen",
    "model": "Classic 800 ml Loop Cap",
    "category": "accessories",
    "price": 29.95,
    "rating": 4.9,
    "reviews": 117,
    "sizes": [
      "800 ml"
    ],
    "colors": [
      "#a9aea7"
    ],
    "desc": "Schlichte Edelstahl-Trinkflasche mit verschraubbarem Loop-Cap-Deckel.",
    "features": [
      "800 ml Volumen",
      "Edelstahlgehäuse",
      "Loop-Cap-Schraubdeckel",
      "Wiederverwendbar"
    ],
    "stock": 22,
    "remoteImage": "https://cdn.idealo.com/folder/Product/5950/1/5950129/s1_produktbild_max_1/klean-kanteen-classic-800-ml-loop-cap-brushed-stainless.jpg",
    "productSource": "https://www.idealo.de/preisvergleich/OffersOfProduct/5950129_-classic-800-ml-loop-cap-brushed-stainless-klean-kanteen.html",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "winter-knit-gloves",
    "name": "Forclaz MT500 Trekkinghandschuhe",
    "en": "FORCLAZ / MT500",
    "brand": "Forclaz",
    "model": "MT500",
    "category": "accessories",
    "price": 24.95,
    "rating": 4.5,
    "reviews": 120,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#262b29"
    ],
    "desc": "Leichte Trekkinghandschuhe mit verstärkten Handflächen und Touchscreen-Funktion.",
    "features": [
      "Verstärkte Handflächen",
      "Touchscreen-kompatibel",
      "Elastisches Material",
      "Für kühle Bedingungen"
    ],
    "stock": 23,
    "remoteImage": "https://www.decathlon.com/cdn/shop/files/8655824-product_image-p2264343.jpg?v=1704284106&width=800",
    "productSource": "https://www.decathlon.com/products/forclaz-mt500-trekking-gloves-335238",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "alpine-beanie",
    "name": "BUFF Original EcoStretch Multifunktionstuch",
    "en": "BUFF / ORIGINAL ECOSTRETCH",
    "brand": "BUFF",
    "model": "Original EcoStretch",
    "category": "accessories",
    "price": 19.95,
    "rating": 4.7,
    "reviews": 123,
    "sizes": [
      "Erwachsene / One Size"
    ],
    "colors": [
      "#363a37"
    ],
    "desc": "Nahtloses Multifunktionstuch mit Vier-Wege-Stretch für vielseitige Outdoor-Einsätze.",
    "features": [
      "Vier-Wege-Stretch",
      "Nahtlose Schlauchform",
      "Recyceltes Polyester",
      "Vielseitig tragbar"
    ],
    "stock": 24,
    "remoteImage": "https://i1.adis.ws/i/jpl/go_754262_d?h=638&w=638",
    "productSource": "https://www.gooutdoors.co.uk/19678574/buff-original-ecostretch-buff-19678574",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "ridge-black-glasses",
    "name": "Oakley Radar EV Path Prizm Road Sportbrille",
    "en": "OAKLEY / RADAR EV PATH PRIZM ROAD",
    "brand": "Oakley",
    "model": "Radar EV Path Prizm Road",
    "category": "accessories",
    "price": 189.95,
    "rating": 4.8,
    "reviews": 126,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#252b2a"
    ],
    "desc": "Sportbrille mit großem Sichtfeld und Prizm-Road-Glas für kontrastreiche Wahrnehmung.",
    "features": [
      "Prizm-Road-Glas",
      "O-Matter-Rahmen",
      "Unobtainium-Kontaktflächen",
      "Großes oberes Sichtfeld"
    ],
    "stock": 25,
    "remoteImage": "https://assets2.oakley.com/cdn-record-files-pi/118859ce-0557-4364-8f65-a60c00378802/1b16401b-caeb-4f2c-87f5-ad79015defdb/0OO9208__920846__P21__shad__qt.png",
    "productSource": "https://www.oakleysi.com/en-us/product/W0OO9208?variant=888392243683",
    "sourceCheckedAt": "2026-11-29"
  },
  {
    "id": "urban-trail-glasses",
    "name": "Quechua MH570 Kategorie 4 Sonnenbrille",
    "en": "QUECHUA / MH570 KATEGORIE 4",
    "brand": "Quechua",
    "model": "MH570 Kategorie 4",
    "category": "accessories",
    "price": 39.95,
    "rating": 4.6,
    "reviews": 129,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#747a76"
    ],
    "desc": "Umschließende Wanderbrille der Kategorie 4 für sehr helle Bergumgebungen.",
    "features": [
      "Gläser der Kategorie 4",
      "Seitlicher Schutz",
      "Umschließender Rahmen",
      "Nicht für den Straßenverkehr geeignet"
    ],
    "stock": 26,
    "remoteImage": "https://contents.mediadecathlon.com/p1600893/10daef761a82b516c542f50a8ad45303/p1600893.jpg",
    "productSource": "https://www.decathlon.in/p/8548898/hiking-sunglasses-mh570-category-4-grey",
    "sourceCheckedAt": "2026-11-29"
  }
];

export const products = catalog.map((product) => ({
  ...product,
  image: `/images/products/${product.id}.jpg`,
  imageSource: product.productSource,
}));

export const catalogPriceMax = Math.ceil(Math.max(...products.map((product) => product.price)) / 10) * 10;
export const formatPrice = (price) => new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 2 }).format(price);
export const formatNumber = (value) => new Intl.NumberFormat("de-DE").format(value);
