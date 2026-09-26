export type DietTag = "vegan" | "gf";

export type MenuItem = {
  name: string;
  description?: string;
  price: string;
  tags?: DietTag[];
  /** Multiple sizes, e.g. 12 oz. / 28 oz. */
  sizes?: { label: string; price: string }[];
};

export type MenuGroup = { title: string; items: MenuItem[] };

export const food: MenuGroup[] = [
  {
    title: "Small Plates",
    items: [
      { name: "Crispy Fried Chickpeas", description: "cumin salt", price: "3.50" },
      { name: "Warm Marinated Olives", price: "9", tags: ["vegan"] },
      { name: "Marcona Almonds", price: "8" },
      {
        name: "Zalouk",
        description: "roasted tomato and eggplant compote with papadam-lentil crackers",
        price: "12",
        tags: ["vegan", "gf"],
      },
      { name: "Blistered Shishito Peppers", description: "miso-sesame vinaigrette", price: "10", tags: ["vegan"] },
      { name: "Crinkle Cut French Fries", description: "\u201cgoose & elder\u201d fry sauce", price: "6.50" },
      {
        name: "Harissa Roasted Carrots",
        description: "local salad greens, chickpeas, chermoula vinaigrette",
        price: "14",
      },
      {
        name: "Charcuterie Plate",
        description:
          "tuscan salami, drunken goat cheese & parmesan cheese, served with lavosh crackers, seasonal jam & pickled veggies",
        price: "21",
      },
      {
        name: "\u201cGoose & Elder\u201d Burger",
        description:
          "1/4# eckerlin\u2019s blend, american cheese, lettuce, tomato, onion, pickle, dijonaise, martin\u2019s potato roll",
        price: "12",
      },
      {
        name: "Confit & Fried Chicken Wings (6)",
        description: "harissa buffalo sauce, cucumber dill yogurt",
        price: "15",
      },
      {
        name: "Warm Chocolate Brownie",
        description: "red wine poached cherries, whipped cream",
        price: "12",
        tags: ["gf"],
      },
    ],
  },
];

export const drinks: MenuGroup[] = [
  {
    title: "Cocktails",
    items: [
      { name: "Safi Manhattan", description: "elijah craig small batch, cynar, px sherry, bitters", price: "16" },
      { name: "Aperi-tif or -tivo", description: "alpine strawberry, aperol, sparkling wine", price: "15" },
      {
        name: "False Spring",
        description: "watershed bourbon barrel gin, apricot, spicy ginger, lemon",
        price: "16",
      },
      { name: "Best Picture", description: "casablanca infused vodka, lillet blanc, licor 43, lemon", price: "14" },
      { name: "Paloma", description: "dulce vida reposado, grapefruit soda, lime", price: "14" },
    ],
  },
  {
    title: "Beer",
    items: [
      { name: "Mellotone Gold", description: "helles lager | 5.0% | cincinnati, ohio", price: "7" },
      { name: "Madtree Seeing Colors", description: "hazy IPA | 6.5% | cincinnati, ohio", price: "7" },
    ],
  },
  {
    title: "NA",
    items: [
      { name: "Copenhagen Sparkling Tea Company", description: "lysegron", price: "12" },
      { name: "St. Agrestis \u2018Phony Negroni\u2019", price: "11" },
      { name: "Rhinegeist Ghost Pils", description: "NA pilsner | cincinnati, ohio", price: "6" },
      { name: "Deeper Roots Coffee", description: "cold brew or espresso beverages | cincinnati, ohio", price: "5" },
      {
        name: "Saratoga Sparkling Water",
        description: "12 oz. or 28 oz. | saratoga springs, new york",
        price: "4",
        sizes: [
          { label: "12 oz.", price: "4" },
          { label: "28 oz.", price: "9" },
        ],
      },
    ],
  },
];

export type WineStyle = "sparkling" | "white" | "orange" | "rose" | "red";

export type Wine = {
  producer: string;
  cuvee?: string;
  grapes: string;
  region: string;
  country: string;
  price: number;
  format?: string;
  style: WineStyle;
};

const w = (
  style: WineStyle,
  producer: string,
  cuvee: string | undefined,
  grapes: string,
  place: string,
  price: number,
  format?: string,
): Wine => {
  const [region, country] = place.split(",").map((part) => part.trim());
  return { style, producer, cuvee, grapes, region, country, price, format };
};

export const wines: Wine[] = [
  w("sparkling", "Langlois", "Cremant de Loire Brut", "chenin blanc, chardonnay +", "loire valley, france", 53),
  w("sparkling", "Gaston Chiquet", "Tradition 1er Cru Brut", "pinot meunier, chardonnay +", "champagne, france", 77),
  w("sparkling", "Pioppa", "Lambrusco di Modena", "lambrusco salamino", "emilia-romagna, italy", 37),
  w("sparkling", "Krasno", "Rebula Sparkling", "rebula", "goriška brda, slovenia", 37),
  w("sparkling", "Lubanzi", "Rosé Bubbles", "cinsault", "western cape, south africa", 35),
  w("sparkling", "Field Recordings", "Pet Nat Rosé", "cabernet franc, chardonnay", "california, united states", 40),
  w("sparkling", "CHO", "Bubbles", "pinot gris", "oregon, united states", 60),

  w("white", "Sattlerhof", undefined, "sauvignon blanc", "südsteiermark, austria", 45),
  w("white", "Domitia", "Picpoul de Pinet", "picpoul", "languedoc-roussillon, france", 38),
  w("white", "Lamonthe de Haux", "Bordeaux Blanc", "sauvignon blanc, semillon +", "bordeaux, france", 35),
  w("white", "Les Fontenelles", "Sancerre", "sauvignon blanc", "sancerre, france", 62),
  w("white", "Landwein Rhein", "Haus Weiss", "pinot blanc, sylvaner", "nahe, germany", 43, "1L"),
  w("white", "Richter", "Wehlener Sonnenuhr Kabinett", "riesling", "mosel, germany", 50),
  w("white", "Kvaszinger", "Muskotaly", "sárga muskotály", "tokaji, hungary", 40),
  w("white", "La Giustiniana", "Lugarara", "cortese", "piedmont, italy", 41),
  w("white", "Terenzuola", "Vigne Basse", "vermentino", "tuscany, italy", 45),
  w("white", "Alessandro Viola", "Note di Bianco", "grillo", "sicily, italy", 48),
  w("white", "Cantine Barbera", "Tivitti", "inzolia", "sicily, italy", 41),
  w("white", "Adega Ponte de Barcas", "Las Lilas Vinho Verde", "loureiro, treixadura +", "vinho verde, portugal", 35),
  w("white", "FAAA!", "Albariño", "albariño", "canelones, uruguay", 36),
  w("white", "Ravines", "Dry Riesling", "riesling", "new york, united states", 45),
  w("white", "Florez", "Shangra-Li", "sauvignon blanc", "california, united states", 45),
  w("white", "LIOCO", "Sonoma County", "chardonnay", "california, united states", 46),
  w("white", "Enfield Wine Co.", "Citrine Chardonnay", "chardonnay", "california, united states", 54),

  w("orange", "Christina", "Orange", "chardonnay, sauvignon blanc +", "carnuntum, austria", 45),
  w("orange", "Tschida", "Himmel Auf Erden II Maischevergoren", "golden muscat, yellow muscat +", "burgenland, austria", 65),
  w("orange", "Jean Aubron", "Contact!", "melon de bourgogne", "loire valley, france", 40),
  w("orange", "FUSO", "Cala Bianco", "cataratto extra lucido", "sicily, italy", 39),
  w("orange", "Herdade do Rocim", "Branco Amphora", "antão vaz, perrum +", "alentejo, portugal", 45),
  w("orange", "Myburgh Bros", "Kaalgat Steen", "chenin blanc", "paarl, south africa", 39),
  w("orange", "Wonderwerk", "Big Orange", "symphony, muscat canelli +", "california, united states", 42, "1L"),

  w("rose", "Benjamin Taillandier", "Six Roses", "cinsault, syrah", "languedoc-roussillon, france", 40),
  w("rose", "Château de Campuget", "1753 Rosé", "syrah, vermentino", "rhône valley, france", 41),
  w("rose", "Alta Alella", "GX Rosé", "garnatxa, garnatxa peluda", "catalonia, spain", 40),
  w("rose", "Can Sumoi", "La Rosa", "sumoll, xarel-lo", "penedès, spain", 45),
  w("rose", "Marioni", "Nina", "cabernet sauvignon, chardonnay", "california, united states", 40),
  w("rose", "Martha Stoumen", "Post Flirtation Rosé", "nero d\u2019avola, vermentino", "california, united states", 45),

  w("red", "Matías Riccitelli", "KungFu", "malbec", "mendoza, argentina", 47),
  w("red", "Marcel Deiss", "Alsace Rouge", "pinot noir", "alsace, france", 60),
  w("red", "La Porte d\u2019Or", "Bourgogne Pinot Noir", "pinot noir", "burgundy, france", 50),
  w("red", "Timothee Delalle", "La Burette", "gamay, cabernet franc", "loire valley, france", 38),
  w("red", "Domaine de la Piffaudière", "Mon Tout Rouge", "pineau d\u2019aunis", "loire valley, france", 48),
  w("red", "Monte Bernardi", "Retromarcia", "sangiovese", "tuscany, italy", 50),
  w("red", "Ampeleia", "UnLitro", "alicante nero, carignano +", "tuscany, italy", 45, "1L"),
  w("red", "Juan Gil", "Atteca", "garnacha", "calatayud, spain", 40),
  w("red", "Espelt", "Pla de Gates", "garnatxa negra", "catalunya, spain", 47),
  w("red", "Cati Ribot", "Son Llebre Negre", "escursac, callet +", "mallorca, spain", 65),
  w("red", "Esentia", "Rioja", "tempranillo", "rioja, spain", 36),
  w("red", "Chehalem", "Pinot Noir", "pinot noir", "oregon, united states", 41),
  w("red", "Iruai", "Bloom Phase", "grenache, gamay +", "oregon, united states", 46),
  w("red", "Day", "Infinite Air Castles", "gamay, dolcetto", "oregon, united states", 48),
  w("red", "Ruth Lewandowski", "Boaz", "carignan, grenache +", "california, united states", 58),
  w("red", "Gail", "Moon Mountain Barbera", "barbera", "california, united states", 47),
  w("red", "Emme Wines", "You\u2019re Lucky You\u2019re So Cute", "zinfandel", "california, united states", 58),
  w("red", "Les Lunes", "Cosmic Blend", "merlot, zinfandel +", "california, united states", 42),
];

export const bottleNote = "Want to take a bottle home? Take $20 off the listed price.";

export type StyleInfo = {
  id: WineStyle;
  label: string;
  grape: string;
  image: string;
  note: string;
};

export const wineStyles: StyleInfo[] = [
  {
    id: "sparkling",
    label: "Sparkling",
    grape: "Chardonnay",
    image: "/images/safitone-chardonnay.webp",
    note: "Crémant, grower Champagne, pét-nat, and a Slovenian rebula for the curious.",
  },
  {
    id: "white",
    label: "White",
    grape: "Sauvignon Blanc",
    image: "/images/safitone-sauvignon.webp",
    note: "Bright and mineral, from Sancerre and the Mosel to Sicily and Uruguay.",
  },
  {
    id: "orange",
    label: "Orange",
    grape: "Muscat",
    image: "/images/safitone-muscat.webp",
    note: "White grapes left on their skins. Amber, textured, a little wild.",
  },
  {
    id: "rose",
    label: "Rosé",
    grape: "Cinsault",
    image: "/images/safitone-cinsault.webp",
    note: "Pale, pink, and never only for summer.",
  },
  {
    id: "red",
    label: "Red",
    grape: "Garnacha",
    image: "/images/safitone-garnacha.webp",
    note: "Loire gamay to Mallorcan callet. Chillable, earthy, juicy.",
  },
];

export const winesByStyle = (style: WineStyle) => wines.filter((wine) => wine.style === style);

export const wineStats = {
  bottles: wines.length,
  countries: new Set(wines.map((wine) => wine.country)).size,
  styles: wineStyles.length,
};
