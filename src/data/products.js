// Deutsche Demodaten: Alle Preise sind Beispielpreise in EUR.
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
    "image": "/images/gear-backpack.svg",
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
    "stock": 18
  },
  {
    "id": "terra-boot",
    "name": "Terra Pro Wanderschuhe",
    "en": "TERRA PRO WANDERSCHUHE",
    "category": "footwear",
    "price": 189,
    "rating": 4.8,
    "reviews": 96,
    "image": "/images/gear-boots.svg",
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
    "stock": 12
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
    "image": "/images/gear-tent.svg",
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
    "stock": 9
  },
  {
    "id": "storm-jacket",
    "name": "StormShield Hardshelljacke",
    "en": "STORMSHIELD HARDSHELLJACKE",
    "category": "footwear",
    "price": 159,
    "rating": 4.7,
    "reviews": 114,
    "image": "/images/gear-jacket.svg",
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
    "stock": 20
  },
  {
    "id": "thermal-bottle",
    "name": "Thermo Edelstahlflasche 1 L",
    "en": "THERMO EDELSTAHLFLASCHE",
    "category": "accessories",
    "price": 39,
    "rating": 4.6,
    "reviews": 84,
    "image": "/images/gear-bottle.svg",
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
    "stock": 35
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
    "image": "/images/gear-headlamp.svg",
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
    "stock": 25
  },
  {
    "id": "sleep-10",
    "name": "Expedition -10 Schlafsack",
    "en": "EXPEDITION -10 SCHLAFSACK",
    "category": "camping",
    "price": 139,
    "rating": 4.7,
    "reviews": 48,
    "image": "/images/gear-sleepbag.svg",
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
    "stock": 14
  },
  {
    "id": "trek-poles",
    "name": "Trail Carbon Trekkingstöcke",
    "en": "TRAIL CARBON TREKKINGSTÖCKE",
    "category": "equipment",
    "price": 69,
    "rating": 4.8,
    "reviews": 88,
    "image": "/images/gear-poles.svg",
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
    "stock": 29
  },
  {
    "id": "peak-stove",
    "name": "Peak Micro Campingkocher",
    "en": "PEAK MICRO CAMPINGKOCHER",
    "category": "camping",
    "price": 74,
    "rating": 4.5,
    "reviews": 57,
    "image": "/images/gear-stove.svg",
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
    "stock": 34
  },
  {
    "id": "summit-gloves",
    "name": "Summit Pro Handschuhe",
    "en": "SUMMIT PRO HANDSCHUHE",
    "category": "accessories",
    "price": 35,
    "rating": 4.6,
    "reviews": 32,
    "image": "/images/gear-gloves.svg",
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
    "stock": 27
  },
  {
    "id": "trail-cap",
    "name": "Trail 5-Panel Cap",
    "en": "TRAIL 5-PANEL CAP",
    "category": "accessories",
    "price": 27,
    "rating": 4.7,
    "reviews": 40,
    "image": "/images/gear-cap.svg",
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
    "stock": 42
  },
  {
    "id": "ridge-glasses",
    "name": "Ridge Sport-Sonnenbrille",
    "en": "RIDGE SPORT-SONNENBRILLE",
    "category": "accessories",
    "price": 95,
    "rating": 4.9,
    "reviews": 29,
    "image": "/images/gear-glasses.svg",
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
    "stock": 17
  }
];

export const formatPrice = (price) => new Intl.NumberFormat("de-DE", { style: "currency", currency: "EUR", maximumFractionDigits: 2 }).format(price);
export const formatNumber = (value) => new Intl.NumberFormat("de-DE").format(value);
