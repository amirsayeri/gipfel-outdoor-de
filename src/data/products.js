// Deutsche Demodaten: 50 Produkte. Preise, Bewertungen und Bestände sind Beispiele.
// Echte Symbolfotos: Pexels. Lizenz: https://www.pexels.com/license/
// imageSource verweist auf die jeweilige Originalaufnahme; Bilder sind keine Lieferantenfotos.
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

export const products = [
  {
    "id": "alpine-45",
    "name": "Alpin 45 Trekkingrucksack",
    "en": "ALPIN 45 L RUCKSACK",
    "category": "backpack",
    "price": 149,
    "oldPrice": 169,
    "rating": 4.9,
    "reviews": 128,
    "image": "https://images.pexels.com/photos/2452391/pexels-photo-2452391.jpeg?auto=compress&cs=tinysrgb&w=960",
    "badge": "Bestseller",
    "sizes": [
      "45 L",
      "55 L"
    ],
    "colors": [
      "#596746",
      "#252b26",
      "#b68b66"
    ],
    "desc": "Dein zuverlässiger Begleiter für lange Touren: leicht, bequem und robust.",
    "features": [
      "Wasserabweisendes Material",
      "Belüftetes Rückensystem",
      "Integrierte Regenhülle",
      "Ergonomisch verstellbare Gurte"
    ],
    "stock": 18,
    "imageSource": "https://www.pexels.com/photo/photo-of-backpack-on-grass-2452391/"
  },
  {
    "id": "terra-boot",
    "name": "Terra Pro Wanderschuhe",
    "en": "TERRA PRO WANDERSCHUHE",
    "category": "footwear",
    "price": 189,
    "rating": 4.8,
    "reviews": 96,
    "image": "https://images.pexels.com/photos/10433248/pexels-photo-10433248.jpeg?auto=compress&cs=tinysrgb&w=960",
    "badge": "Neu",
    "sizes": [
      "40",
      "41",
      "42",
      "43",
      "44"
    ],
    "colors": [
      "#a67a4e",
      "#404342"
    ],
    "desc": "Sicherer Halt auf steinigen und unebenen Wegen mit stabiler Knöchelstütze.",
    "features": [
      "Rutschfeste Außensohle",
      "Wasserabweisende Konstruktion",
      "Stabiler Knöchelhalt",
      "Herausnehmbare Einlegesohle"
    ],
    "stock": 12,
    "imageSource": "https://www.pexels.com/photo/close-up-of-hiking-boots-10433248/"
  },
  {
    "id": "sky-tent",
    "name": "SkyPeak 2-Personen-Zelt",
    "en": "SKYPEAK 2-PERSONEN-ZELT",
    "category": "camping",
    "price": 229,
    "oldPrice": 259,
    "rating": 4.9,
    "reviews": 73,
    "image": "https://images.pexels.com/photos/2609954/pexels-photo-2609954.jpeg?auto=compress&cs=tinysrgb&w=960",
    "badge": "-12 %",
    "sizes": [
      "2 Personen",
      "3 Personen"
    ],
    "colors": [
      "#b4a577",
      "#5f7656"
    ],
    "desc": "Leichtes, wetterfestes Zelt für Nächte unter freiem Himmel.",
    "features": [
      "Schneller Aufbau",
      "Wasserdichtes Außenzelt",
      "Gute Belüftung",
      "Kompakte Tragetasche"
    ],
    "stock": 9,
    "imageSource": "https://www.pexels.com/photo/photo-of-tent-in-forest-2609954/"
  },
  {
    "id": "storm-jacket",
    "name": "StormShield Hardshelljacke",
    "en": "STORMSHIELD HARDSHELLJACKE",
    "category": "footwear",
    "price": 159,
    "rating": 4.7,
    "reviews": 114,
    "image": "https://images.pexels.com/photos/8765790/pexels-photo-8765790.jpeg?auto=compress&cs=tinysrgb&w=960",
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#bd773b",
      "#343e37",
      "#c5bca8"
    ],
    "desc": "Schutz vor Wind und Regen bei voller Bewegungsfreiheit.",
    "features": [
      "Winddicht und wasserabweisend",
      "Verstellbare Kapuze",
      "Belüftungsreißverschlüsse",
      "Zwei geschützte Taschen"
    ],
    "stock": 20,
    "imageSource": "https://www.pexels.com/photo/woman-in-yellow-raincoat-hiking-through-the-forest-8765790/"
  },
  {
    "id": "thermal-bottle",
    "name": "Thermo Edelstahlflasche 1 L",
    "en": "THERMO EDELSTAHLFLASCHE",
    "category": "accessories",
    "price": 39,
    "rating": 4.6,
    "reviews": 84,
    "image": "https://images.pexels.com/photos/7879841/pexels-photo-7879841.jpeg?auto=compress&cs=tinysrgb&w=960",
    "sizes": [
      "750 ml",
      "1 L"
    ],
    "colors": [
      "#abb7b2",
      "#252b2c",
      "#c48c65"
    ],
    "desc": "Ob warm oder kalt: Dein Getränk bleibt unterwegs genau richtig temperiert.",
    "features": [
      "Doppelwandiger Edelstahl",
      "Auslaufsicherer Verschluss",
      "Lange Temperaturhaltung",
      "BPA-frei"
    ],
    "stock": 35,
    "imageSource": "https://www.pexels.com/photo/a-person-holding-stainless-bottle-7879841/"
  },
  {
    "id": "lumen-500",
    "name": "Lumen 500 Stirnlampe",
    "en": "LUMEN 500 STIRNLAMPE",
    "category": "equipment",
    "price": 55,
    "oldPrice": 69,
    "rating": 4.8,
    "reviews": 61,
    "image": "https://images.pexels.com/photos/12106791/pexels-photo-12106791.jpeg?auto=compress&cs=tinysrgb&w=960",
    "badge": "Tipp",
    "sizes": [
      "500 Lumen"
    ],
    "colors": [
      "#323b35",
      "#d4b05e"
    ],
    "desc": "Zuverlässiges Licht für die Momente, in denen der Weg dunkel wird.",
    "features": [
      "500 Lumen Lichtleistung",
      "Mehrere Leuchtmodi",
      "Spritzwassergeschützt",
      "Verstellbares Kopfband"
    ],
    "stock": 25,
    "imageSource": "https://www.pexels.com/photo/man-in-a-winter-jacket-and-a-headlamp-next-to-a-tent-in-the-forest-12106791/"
  },
  {
    "id": "sleep-10",
    "name": "Expedition -10 Schlafsack",
    "en": "EXPEDITION -10 SCHLAFSACK",
    "category": "camping",
    "price": 139,
    "rating": 4.7,
    "reviews": 48,
    "image": "https://images.pexels.com/photos/6615999/pexels-photo-6615999.jpeg?auto=compress&cs=tinysrgb&w=960",
    "sizes": [
      "Standard",
      "Lang"
    ],
    "colors": [
      "#b78358",
      "#5d6e58"
    ],
    "desc": "Warm und gemütlich schlafen, selbst wenn die Temperaturen fallen.",
    "features": [
      "Mehrlagige Isolierung",
      "Leicht und komprimierbar",
      "Verstellbare Kapuze",
      "Zwei-Wege-Reißverschluss"
    ],
    "stock": 14,
    "imageSource": "https://www.pexels.com/photo/a-man-lying-down-in-a-sleeping-bag-6615999/"
  },
  {
    "id": "trek-poles",
    "name": "Trail Carbon Trekkingstöcke",
    "en": "TRAIL CARBON TREKKINGSTÖCKE",
    "category": "equipment",
    "price": 69,
    "rating": 4.8,
    "reviews": 88,
    "image": "https://images.pexels.com/photos/7625250/pexels-photo-7625250.jpeg?auto=compress&cs=tinysrgb&w=960",
    "sizes": [
      "Paar"
    ],
    "colors": [
      "#353a36",
      "#c3a06b"
    ],
    "desc": "Mehr Stabilität bergauf und Entlastung für die Knie bergab.",
    "features": [
      "Höhenverstellbar",
      "Ergonomische Griffe",
      "Schnellverschlüsse",
      "Leichte Bauweise"
    ],
    "stock": 29,
    "imageSource": "https://www.pexels.com/photo/close-up-view-of-a-person-holding-two-trekking-poles-7625250/"
  },
  {
    "id": "peak-stove",
    "name": "Peak Micro Campingkocher",
    "en": "PEAK MICRO CAMPINGKOCHER",
    "category": "camping",
    "price": 74,
    "rating": 4.5,
    "reviews": 57,
    "image": "https://images.pexels.com/photos/36696294/pexels-photo-36696294.jpeg?auto=compress&cs=tinysrgb&w=960",
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#b8b4a8"
    ],
    "desc": "Kompakter und stabiler Kocher für unkomplizierte Mahlzeiten draußen.",
    "features": [
      "Regulierbare Flamme",
      "Robustes Metallgehäuse",
      "Klappbar und kompakt",
      "Einfach zu transportieren"
    ],
    "stock": 34,
    "imageSource": "https://www.pexels.com/photo/a-portable-camping-stove-in-action-outdoors-36696294/"
  },
  {
    "id": "summit-gloves",
    "name": "Summit Pro Handschuhe",
    "en": "SUMMIT PRO HANDSCHUHE",
    "category": "accessories",
    "price": 35,
    "rating": 4.6,
    "reviews": 32,
    "image": "https://images.pexels.com/photos/35591365/pexels-photo-35591365.jpeg?auto=compress&cs=tinysrgb&w=960",
    "sizes": [
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#323b38",
      "#9a715c"
    ],
    "desc": "Angenehme Wärme und sicherer Griff bei kaltem Wetter.",
    "features": [
      "Rutschfeste Handflächen",
      "Wärmendes Innenmaterial",
      "Verstellbarer Handgelenkverschluss",
      "Flexible Passform"
    ],
    "stock": 27,
    "imageSource": "https://www.pexels.com/photo/close-up-of-black-glove-holding-snowflakes-35591365/"
  },
  {
    "id": "trail-cap",
    "name": "Trail 5-Panel Cap",
    "en": "TRAIL 5-PANEL CAP",
    "category": "accessories",
    "price": 27,
    "rating": 4.7,
    "reviews": 40,
    "image": "https://images.pexels.com/photos/18277115/pexels-photo-18277115.jpeg?auto=compress&cs=tinysrgb&w=960",
    "sizes": [
      "Verstellbar"
    ],
    "colors": [
      "#c5b583",
      "#555f4c",
      "#252a27"
    ],
    "desc": "Leicht, atmungsaktiv und ideal für sonnige Tage auf dem Trail.",
    "features": [
      "Atmungsaktives Gewebe",
      "Verstellbarer Verschluss",
      "Sehr geringes Gewicht",
      "Schützender Schirm"
    ],
    "stock": 42,
    "imageSource": "https://www.pexels.com/photo/portrait-of-a-young-woman-wearing-a-baseball-cap-18277115/"
  },
  {
    "id": "ridge-glasses",
    "name": "Ridge Sport-Sonnenbrille",
    "en": "RIDGE SPORT-SONNENBRILLE",
    "category": "accessories",
    "price": 95,
    "rating": 4.9,
    "reviews": 29,
    "image": "https://images.pexels.com/photos/25389284/pexels-photo-25389284.jpeg?auto=compress&cs=tinysrgb&w=960",
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#262c27",
      "#a27d50"
    ],
    "desc": "Leichte Sportbrille mit zuverlässigem Schutz bei starker Sonneneinstrahlung.",
    "features": [
      "UV400-Schutz",
      "Leichter, stabiler Rahmen",
      "Sportlicher Sitz",
      "Schützende Aufbewahrungstasche"
    ],
    "stock": 17,
    "imageSource": "https://www.pexels.com/photo/brown-sunglasses-against-a-white-background-25389284/"
  },
  {
    "id": "trail-daypack-24",
    "name": "Trail 24 Tagesrucksack",
    "en": "TRAIL 24 TAGESRUCKSACK",
    "category": "backpack",
    "price": 89,
    "rating": 4.7,
    "reviews": 18,
    "sizes": [
      "24 L"
    ],
    "colors": [
      "#6f7558",
      "#303b32"
    ],
    "desc": "Kompakter Tagesrucksack für Waldwege und spontane Ausflüge.",
    "features": [
      "Übersichtliches Hauptfach",
      "Verstellbare Schultergurte",
      "Platz für Trinkflasche und Proviant",
      "Praktische Außentaschen"
    ],
    "stock": 12,
    "image": "https://images.pexels.com/photos/9303525/pexels-photo-9303525.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/photo-of-a-rucksack-beside-a-rope-9303525/"
  },
  {
    "id": "forest-pack-32",
    "name": "Forest 32 Wanderrucksack",
    "en": "FOREST 32 WANDERRUCKSACK",
    "category": "backpack",
    "price": 119,
    "rating": 4.8,
    "reviews": 21,
    "sizes": [
      "32 L"
    ],
    "colors": [
      "#526b45",
      "#454b3e"
    ],
    "desc": "Vielseitiger Wanderrucksack für ausgedehnte Tage im Grünen.",
    "features": [
      "Gepolsterte Schultergurte",
      "Seitliche Kompression",
      "Befestigungsmöglichkeiten außen",
      "Zugängliches Deckelfach"
    ],
    "stock": 13,
    "image": "https://images.pexels.com/photos/20446195/pexels-photo-20446195.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/backpack-hanging-on-a-tree-20446195/"
  },
  {
    "id": "summit-pack-55",
    "name": "Summit 55 Trekkingrucksack",
    "en": "SUMMIT 55 TREKKINGRUCKSACK",
    "category": "backpack",
    "price": 199,
    "rating": 4.6,
    "reviews": 24,
    "sizes": [
      "55 L"
    ],
    "colors": [
      "#40473c",
      "#8a805d"
    ],
    "desc": "Geräumiger Begleiter für mehrtägige Touren mit umfangreicher Ausrüstung.",
    "features": [
      "Großes Hauptfach",
      "Anpassbares Tragesystem",
      "Hüftgurt mit Polsterung",
      "Seitliche Aufbewahrungsfächer"
    ],
    "stock": 14,
    "image": "https://images.pexels.com/photos/31841571/pexels-photo-31841571.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/lonely-backpack-in-grassy-field-at-dusk-31841571/"
  },
  {
    "id": "wander-daypack-18",
    "name": "Wander 18 Tagesrucksack",
    "en": "WANDER 18 TAGESRUCKSACK",
    "category": "backpack",
    "price": 69,
    "rating": 4.9,
    "reviews": 27,
    "sizes": [
      "18 L"
    ],
    "colors": [
      "#aa493f",
      "#383f3a"
    ],
    "desc": "Ein leichter Rucksack für kurze Wanderungen und den Alltag unterwegs.",
    "features": [
      "Kompakte Form",
      "Handlicher Tragegriff",
      "Verstellbare Gurte",
      "Praktisches Frontfach"
    ],
    "stock": 15,
    "image": "https://images.pexels.com/photos/21693976/pexels-photo-21693976.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/a-backpack-hanging-on-a-tree-trunk-21693976/"
  },
  {
    "id": "ridge-pack-40",
    "name": "Ridge 40 Tourenrucksack",
    "en": "RIDGE 40 TOURENRUCKSACK",
    "category": "backpack",
    "price": 139,
    "rating": 4.5,
    "reviews": 30,
    "sizes": [
      "40 L"
    ],
    "colors": [
      "#3f6b86",
      "#374039"
    ],
    "desc": "Tourenrucksack mit Platz für Kleidung, Verpflegung und deine Wanderausrüstung.",
    "features": [
      "Vielseitige Fächeraufteilung",
      "Seitliche Netztaschen",
      "Kompressionsriemen",
      "Befestigung für Wanderstöcke"
    ],
    "stock": 16,
    "image": "https://images.pexels.com/photos/31454477/pexels-photo-31454477.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/blue-backpack-and-hiking-gear-against-wall-31454477/"
  },
  {
    "id": "photo-trail-30",
    "name": "Photo Trail 30 Outdoor-Rucksack",
    "en": "PHOTO TRAIL 30 OUTDOOR-RUCKSACK",
    "category": "backpack",
    "price": 159,
    "rating": 4.7,
    "reviews": 33,
    "sizes": [
      "30 L"
    ],
    "colors": [
      "#424b3e",
      "#7b715e"
    ],
    "desc": "Für Ausflüge, bei denen Kamera, Proviant und zusätzliche Kleidung mitkommen.",
    "features": [
      "Gut zugängliches Hauptfach",
      "Außenliegende Befestigungsschlaufen",
      "Gepolsterter Rücken",
      "Verstellbarer Brustgurt"
    ],
    "stock": 17,
    "image": "https://images.pexels.com/photos/18352960/pexels-photo-18352960.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/a-backpack-standing-on-a-rock-18352960/"
  },
  {
    "id": "heritage-pack-20",
    "name": "Heritage 20 Freizeitrucksack",
    "en": "HERITAGE 20 FREIZEITRUCKSACK",
    "category": "backpack",
    "price": 79,
    "rating": 4.8,
    "reviews": 36,
    "sizes": [
      "20 L"
    ],
    "colors": [
      "#813b43",
      "#574338"
    ],
    "desc": "Klassischer Freizeitrucksack für gemütliche Wege und kleine Reisen.",
    "features": [
      "Rollbarer Verschluss",
      "Klassische Riemenoptik",
      "Handliches Tagesformat",
      "Übersichtliche Innentasche"
    ],
    "stock": 18,
    "image": "https://images.pexels.com/photos/8266907/pexels-photo-8266907.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/a-backpack-beside-tree-logs-8266907/"
  },
  {
    "id": "canyon-mid",
    "name": "Canyon Mid Wanderschuhe",
    "en": "CANYON MID WANDERSCHUHE",
    "category": "footwear",
    "price": 169,
    "rating": 4.6,
    "reviews": 39,
    "sizes": [
      "38",
      "39",
      "40",
      "41",
      "42",
      "43",
      "44"
    ],
    "colors": [
      "#71533b",
      "#333c35"
    ],
    "desc": "Wanderschuhe für wechselhafte Waldwege und abwechslungsreiche Tagestouren.",
    "features": [
      "Profilierte Laufsohle",
      "Mittelhoher Schaft",
      "Gepolsterter Einstieg",
      "Anpassbare Schnürung"
    ],
    "stock": 19,
    "image": "https://images.pexels.com/photos/7624977/pexels-photo-7624977.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/low-angle-shot-of-a-person-wearing-hiking-shoes-7624977/"
  },
  {
    "id": "rocky-trek",
    "name": "Rocky Trek Outdoor-Stiefel",
    "en": "ROCKY TREK OUTDOOR-STIEFEL",
    "category": "footwear",
    "price": 149,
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
      "#91754f",
      "#5b5a4a"
    ],
    "desc": "Stabile Outdoor-Stiefel für steinige Pfade und trockene Landschaften.",
    "features": [
      "Griffiges Sohlenprofil",
      "Verstärkter Zehenbereich",
      "Hohe Schnürung",
      "Gepolsterte Zunge"
    ],
    "stock": 20,
    "image": "https://images.pexels.com/photos/11280664/pexels-photo-11280664.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/person-wearing-hiking-shoes-11280664/"
  },
  {
    "id": "forest-hike",
    "name": "Forest Hike Wanderschuhe",
    "en": "FOREST HIKE WANDERSCHUHE",
    "category": "footwear",
    "price": 159,
    "rating": 4.5,
    "reviews": 45,
    "sizes": [
      "37",
      "38",
      "39",
      "40",
      "41",
      "42"
    ],
    "colors": [
      "#806c4b",
      "#43483c"
    ],
    "desc": "Bequeme Wanderschuhe für lange Spaziergänge und herbstliche Waldtouren.",
    "features": [
      "Strukturierte Außensohle",
      "Stützender Schaft",
      "Textiler Innenbereich",
      "Robuste Schnürösen"
    ],
    "stock": 21,
    "image": "https://images.pexels.com/photos/20446203/pexels-photo-20446203.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/close-up-of-a-person-wearing-outdoor-shoes-standing-in-a-forest-20446203/"
  },
  {
    "id": "sandstone-boot",
    "name": "Sandstone Mid Trekkingstiefel",
    "en": "SANDSTONE MID TREKKINGSTIEFEL",
    "category": "footwear",
    "price": 179,
    "rating": 4.7,
    "reviews": 48,
    "sizes": [
      "39",
      "40",
      "41",
      "42",
      "43",
      "44"
    ],
    "colors": [
      "#c0a77d",
      "#645643"
    ],
    "desc": "Trekkingstiefel in natürlichen Farben für deine nächste Tour.",
    "features": [
      "Mittelhoher Schnitt",
      "Verstärkter Fersenbereich",
      "Profilierte Sohle",
      "Gepolsterter Knöchelbereich"
    ],
    "stock": 22,
    "image": "https://images.pexels.com/photos/8868319/pexels-photo-8868319.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/close-up-of-shoes-8868319/"
  },
  {
    "id": "creek-walker",
    "name": "Creek Walker Outdoor-Schuhe",
    "en": "CREEK WALKER OUTDOOR-SCHUHE",
    "category": "footwear",
    "price": 139,
    "rating": 4.8,
    "reviews": 51,
    "sizes": [
      "38",
      "39",
      "40",
      "41",
      "42",
      "43"
    ],
    "colors": [
      "#63705d",
      "#3d473b"
    ],
    "desc": "Vielseitige Outdoor-Schuhe für Touren zwischen Wald und Bachlauf.",
    "features": [
      "Griffiges Profil",
      "Schnürung mit Ösen",
      "Gepolsterte Ferse",
      "Robuster Obermaterial-Mix"
    ],
    "stock": 23,
    "image": "https://images.pexels.com/photos/4923342/pexels-photo-4923342.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/hiking-boots-in-close-up-4923342/"
  },
  {
    "id": "rainline-shell",
    "name": "Rainline Outdoor-Regenjacke",
    "en": "RAINLINE OUTDOOR-REGENJACKE",
    "category": "footwear",
    "price": 119,
    "rating": 4.6,
    "reviews": 54,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#2d3432",
      "#566357"
    ],
    "desc": "Eine unkomplizierte Regenjacke für wechselhafte Tage draußen.",
    "features": [
      "Kapuze mit Anpassung",
      "Durchgehender Reißverschluss",
      "Verstellbare Ärmelabschlüsse",
      "Praktische Seitentaschen"
    ],
    "stock": 24,
    "image": "https://images.pexels.com/photos/10799617/pexels-photo-10799617.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/person-in-black-hoodie-jacket-standing-near-the-waterfalls-10799617/"
  },
  {
    "id": "forest-raincoat",
    "name": "Forest Trail Regenmantel",
    "en": "FOREST TRAIL REGENMANTEL",
    "category": "footwear",
    "price": 99,
    "rating": 4.9,
    "reviews": 57,
    "sizes": [
      "XS",
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#d3b539",
      "#434e3b"
    ],
    "desc": "Länger geschnittener Regenmantel für ruhige Wege bei grauem Wetter.",
    "features": [
      "Längere Passform",
      "Schützende Kapuze",
      "Druckknopfleiste",
      "Bewegungsfreundlicher Schnitt"
    ],
    "stock": 25,
    "image": "https://images.pexels.com/photos/23174984/pexels-photo-23174984.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/back-view-of-a-person-in-a-yellow-coat-walking-in-a-forest-23174984/"
  },
  {
    "id": "alpine-puffer",
    "name": "Alpine Loft Steppjacke",
    "en": "ALPINE LOFT STEPPJACKE",
    "category": "footwear",
    "price": 149,
    "rating": 4.5,
    "reviews": 60,
    "sizes": [
      "S",
      "M",
      "L",
      "XL",
      "XXL"
    ],
    "colors": [
      "#282f2f",
      "#65705a"
    ],
    "desc": "Steppjacke für kühle Morgen und Pausen nach einer langen Wanderung.",
    "features": [
      "Gesteppte Kammern",
      "Hoher Kragen",
      "Seitliche Taschen",
      "Bequemer Schnitt"
    ],
    "stock": 26,
    "image": "https://images.pexels.com/photos/7625306/pexels-photo-7625306.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/man-in-black-bubble-jacket-walking-on-wooden-pathway-in-the-middle-of-forest-7625306/"
  },
  {
    "id": "cloud-fleece",
    "name": "Cloud Fleece Outdoor-Jacke",
    "en": "CLOUD FLEECE OUTDOOR-JACKE",
    "category": "footwear",
    "price": 89,
    "rating": 4.7,
    "reviews": 63,
    "sizes": [
      "XS",
      "S",
      "M",
      "L"
    ],
    "colors": [
      "#e1d9cb",
      "#a8a28f"
    ],
    "desc": "Weiche Fleecejacke als zusätzliche Schicht an kühlen Tagen.",
    "features": [
      "Weiche Fleeceoberfläche",
      "Hoher Kragen",
      "Durchgehender Frontzipper",
      "Entspannte Passform"
    ],
    "stock": 27,
    "image": "https://images.pexels.com/photos/6712069/pexels-photo-6712069.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/woman-in-fleece-jacket-on-snow-covered-ground-6712069/"
  },
  {
    "id": "trail-fleece",
    "name": "Trail Zip Fleecejacke",
    "en": "TRAIL ZIP FLEECEJACKE",
    "category": "footwear",
    "price": 79,
    "rating": 4.8,
    "reviews": 66,
    "sizes": [
      "S",
      "M",
      "L",
      "XL"
    ],
    "colors": [
      "#9c987e",
      "#535d4c"
    ],
    "desc": "Vielseitige Fleecejacke für den Alltag und gemütliche Outdoor-Momente.",
    "features": [
      "Frontreißverschluss",
      "Angenehme Materialstruktur",
      "Hoher Halsabschluss",
      "Als Zwischenschicht tragbar"
    ],
    "stock": 28,
    "image": "https://images.pexels.com/photos/15759558/pexels-photo-15759558.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/closeup-of-a-woman-wearing-a-khaki-fleece-tracksuit-closing-a-zipper-15759558/"
  },
  {
    "id": "ridge-dome",
    "name": "Ridge Dome Trekkingzelt",
    "en": "RIDGE DOME TREKKINGZELT",
    "category": "camping",
    "price": 249,
    "rating": 4.6,
    "reviews": 69,
    "sizes": [
      "2 Personen"
    ],
    "colors": [
      "#d37931",
      "#7a7752"
    ],
    "desc": "Kompaktes Zelt für Abenteuer zwischen Wald und felsigem Gelände.",
    "features": [
      "Kuppelkonstruktion",
      "Kompaktes Packformat",
      "Belüftungsöffnung",
      "Abspannmöglichkeiten"
    ],
    "stock": 29,
    "image": "https://images.pexels.com/photos/27524830/pexels-photo-27524830.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/tent-on-top-of-a-mountain-27524830/"
  },
  {
    "id": "forest-camp",
    "name": "Forest Camp Campingzelt",
    "en": "FOREST CAMP CAMPINGZELT",
    "category": "camping",
    "price": 199,
    "rating": 4.9,
    "reviews": 72,
    "sizes": [
      "2 Personen"
    ],
    "colors": [
      "#3e7391",
      "#5b6c63"
    ],
    "desc": "Ein unkompliziertes Zelt für entspannte Übernachtungen im Grünen.",
    "features": [
      "Geschützter Eingangsbereich",
      "Kuppelform",
      "Innenliegende Ablagefächer",
      "Transportbeutel"
    ],
    "stock": 30,
    "image": "https://images.pexels.com/photos/37406166/pexels-photo-37406166.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/cozy-camping-tent-set-up-near-rustic-cabin-37406166/"
  },
  {
    "id": "coast-dome",
    "name": "Coast Dome Outdoor-Zelt",
    "en": "COAST DOME OUTDOOR-ZELT",
    "category": "camping",
    "price": 219,
    "rating": 4.5,
    "reviews": 75,
    "sizes": [
      "2 Personen"
    ],
    "colors": [
      "#c4c5b5",
      "#737d6d"
    ],
    "desc": "Dein Rückzugsort für Campingwochenenden mit weitem Blick.",
    "features": [
      "Kuppelgestänge",
      "Zweiwandiger Aufbau",
      "Befestigungspunkte für Abspannleinen",
      "Übersichtlicher Innenraum"
    ],
    "stock": 31,
    "image": "https://images.pexels.com/photos/13622597/pexels-photo-13622597.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/white-dome-tent-on-black-rock-formation-near-body-of-water-during-sunset-13622597/"
  },
  {
    "id": "dawn-trek",
    "name": "Dawn Trek Tourenzelt",
    "en": "DAWN TREK TOURENZELT",
    "category": "camping",
    "price": 239,
    "rating": 4.7,
    "reviews": 78,
    "sizes": [
      "2 Personen"
    ],
    "colors": [
      "#c2aa48",
      "#6c7552"
    ],
    "desc": "Tourenzelt für frühe Starts und ruhige Nächte in der Natur.",
    "features": [
      "Kompakte Grundfläche",
      "Belüfteter Innenbereich",
      "Leicht verstaubar",
      "Stabile Abspannpunkte"
    ],
    "stock": 32,
    "image": "https://images.pexels.com/photos/33102174/pexels-photo-33102174.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/scenic-mountain-camping-with-tent-at-dawn-33102174/"
  },
  {
    "id": "basecamp-bell",
    "name": "Basecamp Bell Campingzelt",
    "en": "BASECAMP BELL CAMPINGZELT",
    "category": "camping",
    "price": 249,
    "rating": 4.8,
    "reviews": 81,
    "sizes": [
      "4 Personen"
    ],
    "colors": [
      "#c0ad8b"
    ],
    "desc": "Geräumiges Zelt für entspannte Campingtage mit Freunden.",
    "features": [
      "Großzügiger Innenraum",
      "Hoher Mittelbereich",
      "Breiter Eingang",
      "Rundum-Abspannung"
    ],
    "stock": 33,
    "image": "https://images.pexels.com/photos/2376989/pexels-photo-2376989.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/camping-tent-on-grass-lawn-2376989/"
  },
  {
    "id": "forest-sleep",
    "name": "Forest Comfort Schlafsack",
    "en": "FOREST COMFORT SCHLAFSACK",
    "category": "camping",
    "price": 99,
    "rating": 4.6,
    "reviews": 84,
    "sizes": [
      "Standard"
    ],
    "colors": [
      "#7a8a70",
      "#596756"
    ],
    "desc": "Gemütlicher Schlafsack für entspannte Nächte auf dem Campingplatz.",
    "features": [
      "Weiches Innenmaterial",
      "Seitlicher Reißverschluss",
      "Kompakt verstaubar",
      "Inklusive Packsack"
    ],
    "stock": 34,
    "image": "https://images.pexels.com/photos/5994750/pexels-photo-5994750.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/photo-of-a-woman-sleeping-in-a-tent-5994750/"
  },
  {
    "id": "camp-air-mat",
    "name": "Camp Air Isomatte",
    "en": "CAMP AIR ISOMATTE",
    "category": "camping",
    "price": 69,
    "rating": 4.9,
    "reviews": 87,
    "sizes": [
      "183 × 55 cm"
    ],
    "colors": [
      "#6e8262",
      "#515f4c"
    ],
    "desc": "Eine praktische Schlafunterlage für mehr Komfort im Zelt.",
    "features": [
      "Aufblasbare Konstruktion",
      "Platzsparend verstaubar",
      "Strukturierte Liegefläche",
      "Ventil zum Befüllen"
    ],
    "stock": 12,
    "image": "https://images.pexels.com/photos/31443014/pexels-photo-31443014.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/cozy-camping-tent-setup-with-cookware-31443014/"
  },
  {
    "id": "trail-air-pillow",
    "name": "Trail Air Campingkissen",
    "en": "TRAIL AIR CAMPINGKISSEN",
    "category": "camping",
    "price": 29,
    "rating": 4.5,
    "reviews": 90,
    "sizes": [
      "40 × 30 cm"
    ],
    "colors": [
      "#beb397",
      "#687459"
    ],
    "desc": "Kompaktes Campingkissen für entspannte Pausen und Nächte unterwegs.",
    "features": [
      "Aufblasbare Form",
      "Kleines Packmaß",
      "Angenehme Oberfläche",
      "Einfaches Luftventil"
    ],
    "stock": 13,
    "image": "https://images.pexels.com/photos/31443013/pexels-photo-31443013.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/camping-gear-inflatable-pillow-on-sleeping-pad-31443013/"
  },
  {
    "id": "sunset-stove",
    "name": "Sunset Trail Campingkocher",
    "en": "SUNSET TRAIL CAMPINGKOCHER",
    "category": "camping",
    "price": 89,
    "rating": 4.7,
    "reviews": 93,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#535b50",
      "#a19c8e"
    ],
    "desc": "Ein kompakter Kocher für warme Mahlzeiten nach einem langen Tag.",
    "features": [
      "Kompakte Bauform",
      "Topfauflage",
      "Regulierbare Flamme",
      "Gut transportierbar"
    ],
    "stock": 14,
    "image": "https://images.pexels.com/photos/13207659/pexels-photo-13207659.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/cooking-pot-on-a-camping-stove-13207659/"
  },
  {
    "id": "night-trail-light",
    "name": "Night Trail Stirnlampe",
    "en": "NIGHT TRAIL STIRNLAMPE",
    "category": "equipment",
    "price": 49,
    "rating": 4.8,
    "reviews": 96,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#3e4641",
      "#6a785d"
    ],
    "desc": "Freie Hände für deinen Weg bei Dämmerung und Dunkelheit.",
    "features": [
      "Verstellbares Kopfband",
      "Mehrere Leuchtstufen",
      "Neigbarer Lampenkopf",
      "Kompaktes Gehäuse"
    ],
    "stock": 15,
    "image": "https://images.pexels.com/photos/762420/pexels-photo-762420.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/a-person-wearing-a-lighted-headlamp-standing-outdoors-762420/"
  },
  {
    "id": "alpine-walk-poles",
    "name": "Alpine Walk Wanderstöcke",
    "en": "ALPINE WALK WANDERSTÖCKE",
    "category": "equipment",
    "price": 79,
    "rating": 4.6,
    "reviews": 99,
    "sizes": [
      "Paar"
    ],
    "colors": [
      "#3f5967",
      "#353b36"
    ],
    "desc": "Wanderstöcke für gleichmäßigen Rhythmus auf langen Touren.",
    "features": [
      "Anpassbare Länge",
      "Handschlaufen",
      "Ergonomische Griffe",
      "Kompakt transportierbar"
    ],
    "stock": 16,
    "image": "https://images.pexels.com/photos/8366914/pexels-photo-8366914.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/a-man-in-blue-jacket-standing-on-mountain-while-holding-a-trekking-poles-8366914/"
  },
  {
    "id": "forest-lantern",
    "name": "Forest Camp Laterne",
    "en": "FOREST CAMP LATERNE",
    "category": "equipment",
    "price": 49,
    "rating": 4.9,
    "reviews": 102,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#7a735a",
      "#3e493e"
    ],
    "desc": "Laterne im klassischen Stil für gemütliche Abende am Zelt.",
    "features": [
      "Tragebügel",
      "Standfeste Form",
      "Geschützter Leuchtenbereich",
      "Klassisches Outdoor-Design"
    ],
    "stock": 17,
    "image": "https://images.pexels.com/photos/22669473/pexels-photo-22669473.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/lamp-on-tent-on-camping-22669473/"
  },
  {
    "id": "dusk-lantern",
    "name": "Dusk Outdoor-Laterne",
    "en": "DUSK OUTDOOR-LATERNE",
    "category": "equipment",
    "price": 59,
    "rating": 4.5,
    "reviews": 105,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#4b5547",
      "#9a8766"
    ],
    "desc": "Stimmungsvolles Licht für dein Lager nach Sonnenuntergang.",
    "features": [
      "Praktischer Aufhängebügel",
      "Kompakte Bauweise",
      "Geschützter Leuchtkörper",
      "Als Tischlicht verwendbar"
    ],
    "stock": 18,
    "image": "https://images.pexels.com/photos/26611510/pexels-photo-26611510.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/camping-lamp-hanging-on-stick-26611510/"
  },
  {
    "id": "explorer-compass",
    "name": "Explorer Taschenkompass",
    "en": "EXPLORER TASCHENKOMPASS",
    "category": "equipment",
    "price": 39,
    "rating": 4.7,
    "reviews": 108,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#9d8e68",
      "#535d4b"
    ],
    "desc": "Klassischer Taschenkompass für Orientierung und Kartenarbeit.",
    "features": [
      "Übersichtliches Zifferblatt",
      "Schützender Deckel",
      "Handliches Format",
      "Öse zur Befestigung"
    ],
    "stock": 19,
    "image": "https://images.pexels.com/photos/8231152/pexels-photo-8231152.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/a-compass-on-a-map-8231152/"
  },
  {
    "id": "trail-compass",
    "name": "Trail Map Kompass",
    "en": "TRAIL MAP KOMPASS",
    "category": "equipment",
    "price": 29,
    "rating": 4.8,
    "reviews": 111,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#555d4d",
      "#3e4941"
    ],
    "desc": "Ein kompakter Begleiter zum Planen und Erkunden neuer Wege.",
    "features": [
      "Gut ablesbare Markierungen",
      "Kompakte Grundfläche",
      "Für Kartenarbeit geeignet",
      "Einfach mitzunehmen"
    ],
    "stock": 20,
    "image": "https://images.pexels.com/photos/8828457/pexels-photo-8828457.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/compass-lying-on-map-8828457/"
  },
  {
    "id": "trail-straw-bottle",
    "name": "Trail Edelstahl-Trinkflasche",
    "en": "TRAIL EDELSTAHL-TRINKFLASCHE",
    "category": "accessories",
    "price": 34,
    "rating": 4.6,
    "reviews": 114,
    "sizes": [
      "750 ml"
    ],
    "colors": [
      "#a7aaa4",
      "#565e55"
    ],
    "desc": "Wiederverwendbare Trinkflasche mit Trinkhalm für deine tägliche Auszeit.",
    "features": [
      "Edelstahlgehäuse",
      "Wiederverwendbarer Trinkhalm",
      "Schraubdeckel",
      "Pflegeleichte Form"
    ],
    "stock": 21,
    "image": "https://images.pexels.com/photos/7879955/pexels-photo-7879955.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/a-close-up-shot-of-a-stainless-steel-container-with-a-straw-7879955/"
  },
  {
    "id": "citrus-bottle",
    "name": "Citrus Edelstahlflasche",
    "en": "CITRUS EDELSTAHLFLASCHE",
    "category": "accessories",
    "price": 29,
    "rating": 4.9,
    "reviews": 117,
    "sizes": [
      "750 ml"
    ],
    "colors": [
      "#b6b9ad",
      "#6c7667"
    ],
    "desc": "Eine schlichte Trinkflasche für Wasser und frische Getränke unterwegs.",
    "features": [
      "Wiederverwendbares Gefäß",
      "Edelstahloberfläche",
      "Breite Öffnung",
      "Handliches Tagesformat"
    ],
    "stock": 22,
    "image": "https://images.pexels.com/photos/7880016/pexels-photo-7880016.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/a-person-holding-a-sliced-lemon-7880016/"
  },
  {
    "id": "winter-knit-gloves",
    "name": "Winter Knit Handschuhe",
    "en": "WINTER KNIT HANDSCHUHE",
    "category": "accessories",
    "price": 29,
    "rating": 4.5,
    "reviews": 120,
    "sizes": [
      "S",
      "M",
      "L"
    ],
    "colors": [
      "#9c9b91",
      "#595e56"
    ],
    "desc": "Weiche Strickhandschuhe für kalte Tage und gemütliche Winterspaziergänge.",
    "features": [
      "Angenehme Strickstruktur",
      "Elastische Bündchen",
      "Flexible Passform",
      "Leicht verstaubar"
    ],
    "stock": 23,
    "image": "https://images.pexels.com/photos/6500565/pexels-photo-6500565.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/person-putting-on-winter-gloves-6500565/"
  },
  {
    "id": "alpine-beanie",
    "name": "Alpine Knit Mütze",
    "en": "ALPINE KNIT MÜTZE",
    "category": "accessories",
    "price": 24,
    "rating": 4.7,
    "reviews": 123,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#3b617c",
      "#7a8271"
    ],
    "desc": "Eine klassische Strickmütze für kühle Morgen und entspannte Tage draußen.",
    "features": [
      "Weiches Strickmaterial",
      "Umschlagbund",
      "Elastische Passform",
      "Kompaktes Packformat"
    ],
    "stock": 24,
    "image": "https://images.pexels.com/photos/11630887/pexels-photo-11630887.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/blue-knitted-cap-on-wooden-table-11630887/"
  },
  {
    "id": "ridge-black-glasses",
    "name": "Ridge Classic Sonnenbrille",
    "en": "RIDGE CLASSIC SONNENBRILLE",
    "category": "accessories",
    "price": 69,
    "rating": 4.8,
    "reviews": 126,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#292e2b"
    ],
    "desc": "Schlichte Sonnenbrille für entspannte Ausflüge und den Alltag.",
    "features": [
      "Dunkler Rahmen",
      "Getönte Gläser",
      "Klassische Bügelform",
      "Leichtes Design"
    ],
    "stock": 25,
    "image": "https://images.pexels.com/photos/12568013/pexels-photo-12568013.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/black-framed-eyeglasses-on-white-wall-12568013/"
  },
  {
    "id": "urban-trail-glasses",
    "name": "Urban Trail Sonnenbrille",
    "en": "URBAN TRAIL SONNENBRILLE",
    "category": "accessories",
    "price": 59,
    "rating": 4.6,
    "reviews": 129,
    "sizes": [
      "Einheitsgröße"
    ],
    "colors": [
      "#303530",
      "#7c715e"
    ],
    "desc": "Unkomplizierter Begleiter für helle Tage zwischen Stadt und Natur.",
    "features": [
      "Markanter Rahmen",
      "Getönte Gläser",
      "Faltbare Bügel",
      "Alltagstaugliche Form"
    ],
    "stock": 26,
    "image": "https://images.pexels.com/photos/31259698/pexels-photo-31259698.jpeg?auto=compress&cs=tinysrgb&w=960",
    "imageSource": "https://www.pexels.com/photo/modern-sunglasses-and-camera-on-desk-surface-31259698/"
  }
];

export const formatPrice = (price) => new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 2 }).format(price);
export const formatNumber = (value) => new Intl.NumberFormat("de-DE").format(value);
