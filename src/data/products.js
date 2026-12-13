
const categories = [
  {
    category: "Maquillage",
    universe: "Femme",
   items: [
  ["Rouge à Lèvres", 120, "3,5 g"],
  ["Mascara ", 195, "10 ml"],
  ["Blush Rosé", 119, "8 g"],
  ["Fond de Teint ", 360, "30 ml"],
  ["Palette Lumière", 680, "12 teintes"]
]
  },
  {
    category: "Soins de la peau",
    universe: "Femme",
   items: [
  ["Nettoyant Visage", 100, "150 ml"],
  ["Sérum Éclat", 180, "30 ml"],
  ["Crème Visage ", 150, "50 ml"],
  ["Masque Pureté", 120, "75 ml"],
  ["Contour des Yeux", 170, "15 ml"]
]
  },
  {
    category: "Soins des cheveux",
    universe: "Femme",
    items: [
  ["Shampoing Nourrissant", 90, "250 ml"],
  ["Après-Shampoing Douceur", 100, "250 ml"],
  ["Masque Réparateur", 130, "200 ml"],
  ["Huile Capillaire Cheveux", 115, "100 ml"],
  ["Sérum Cheveux", 140, "50 ml"]
]
  },
  {
    category: "Parfums",
    universe: "Femme",
   items: [
  ["Parfum Floral", 390, "50 ml"],
  ["Parfum Vanillé", 420, "50 ml"],
  ["Parfum Fruité", 320, "30 ml"],
  ["Eau de Parfum", 450, "50 ml"],
  ["Brume Parfumée", 350, "50 ml"]
]
  },
  {
    category: "Soins de la barbe",
    universe: "Homme",
   items: [
  ["Huile à Barbe", 120, "50 ml"],
  ["Baume à Barbe", 140, "75 ml"],
  ["Shampoing Barbe", 100, "150 ml"],
  ["Brosse à Barbe", 90, "1 pièce"],
  ["Kit Entretien Barbe", 180, "5 pièces"]
]
  },
  {
    category: "Rasoirs",
    universe: "Homme",
    items: [
  ["Rasoir Manuel", 160, "1 pièce"],
  ["Rasoir de Précision", 190, "1 pièce"],
  ["Rasoir ", 130, "1 pièce"],
  ["Lames de Rasoir", 80, "5 pièces"],
  ["Pack de Voyage", 150, "1 pièce"]
]
  },
  {
    category: "Tondeuse électrique",
    universe: "Homme",
    items: [
  ["Tondeuse Cheveux electrique", 490, "1 pièce"],
  ["Tondeuse Barbe electrique", 350, "1 pièce"],
  ["Tondeuse electrique", 250, "1 pièce"],
  ["Tondeuse Multifonction", 590, "1 pièce"],
  ["Pack de Barbe", 490, "1 pièce"]
]
  },
  {
    category: "Parfums",
    universe: "Homme",
items: [
  ["Parfum Boisé", 490, "50 ml"],
  ["Parfum Frais", 420, "50 ml"],
  ["Parfum Épicé", 550, "50 ml"],
  ["Eau de Toilette", 590, "100 ml"],
  ["Brume Parfumée Homme", 390, "50 ml"]
]
  },
  {
    category: "Nettoyants",
    universe: "Unisexe",
    items: [
  ["Gel Nettoyant", 90, "150 ml"],
  ["Mousse Nettoyante", 110, "150 ml"],
  ["Eau Micellaire", 100, "200 ml"],
  ["Nettoyant Doux", 120, "150 ml"],
  ["Nettoyant Exfoliant", 95, "200 ml"]
]
  },
  {
    category: "Hydratation",
    universe: "Unisexe",
    items: [
  ["Crème Hydratante", 150, "50 ml"],
  ["Lotion Hydratante", 130, "200 ml"],
  ["Gel Hydratant", 120, "50 ml"],
  ["Sérum Hydratant", 170, "30 ml"],
  ["Baume Réparateur", 110, "100 ml"]
]
  },
  {
    category: "Écran solaire",
    universe: "Unisexe",
   items: [
  ["Crème Solaire SPF 50", 180, "50 ml"],
  ["Fluide Solaire SPF 50", 210, "50 ml"],
  ["Spray Solaire SPF 50", 230, "150 ml"],
  ["Lait Solaire SPF 30", 160, "100 ml"],
  ["Stick Solaire SPF 50", 120, "15 g"]
]
  },
  {
    category: "Parfums mixtes",
    universe: "Unisexe",
  items: [
  ["Parfum Unisexe Frais", 350, "50 ml"],
  ["Parfum Unisexe Boisé", 420, "50 ml"],
  ["Parfum Unisexe Floral", 300, "50 ml"],
  ["Eau de Parfum Mixte", 450, "50 ml"],
  ["Brume Mixte", 390, "50 ml"]
]
  }
];

const products = categories.flatMap((group, groupIndex) =>
  group.items.map(([name, price, format], index) => {
    const id = groupIndex * 5 + index + 1;

    return {
      id,
      name,
      category: group.category,
      universe: group.universe,
      price,
      format,
      image: `/images/product-${id}.jpg`,
      description: `${name}, un essentiel de la collection BELLORA. Un produit soigneusement sélectionné pour compléter votre routine beauté.`,
      tag: index === 0 ? "COLLECTION BELLORA" : "",
      colors: [],
      benefits: [
        "Format pratique",
        "Utilisation facile",
        "Un essentiel au quotidien"
      ]
    };
  })
);

export default products;
