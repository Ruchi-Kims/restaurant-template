// config/restaurant.config.ts
export const config = {

  // =============================
  // INFOS DU RESTAURANT
  // =============================
  nom: "Chez Claude",
  slogan: "L'Art de la Cuisine du Monde",
  description: "Une expérience culinaire inoubliable au cœur de Paris",
  theme: "rouge", // "noir-or" | "blanc" | "rouge"

  // =============================
  // CONTACT
  // =============================
  adresse: "12 Rue des Saveurs, 75001 Paris",
  telephone: "+33 1 23 45 67 89",
  email: "contact@chezclaude.fr",
  horaires: {
    semaine: "Lun – Ven : 12h – 22h",
    weekend: "Sam – Dim : 11h – 23h",
  },

  // =============================
  // RÉSEAUX SOCIAUX
  // =============================
  reseaux: {
    facebook: "https://facebook.com/chezclaude",
    instagram: "https://instagram.com/chezclaude",
    tiktok: "",
    twitter: "",
  },

  // =============================
  // IMAGES
  // =============================
  images: {
    hero: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=1600&q=80",
    apropos: "https://images.unsplash.com/photo-1600891964092-4316c288032e?w=1600&q=80",
    contact: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1600&q=80",
    reservation: "https://images.unsplash.com/photo-1550966871-3ed3cdb5ed0c?w=1600&q=80",
  },

  // =============================
  // MENU
  // =============================
  menu: [
    {
      categorie: "✦ Entrées",
      items: [
        { nom: "Salade César", description: "Laitue, parmesan, croûtons", prix: "8€", image: "https://images.unsplash.com/photo-1546793665-c74683f339c1?w=400&q=80", tag: "Végétarien" },
        { nom: "Soupe à l'oignon", description: "Gratinée au fromage", prix: "7€", image: "https://images.unsplash.com/photo-1547592166-23ac45744acd?w=400&q=80", tag: "Signature" },
        { nom: "Bruschetta", description: "Tomates fraîches, basilic", prix: "6€", image: "https://images.unsplash.com/photo-1572695157366-5e585ab2b69f?w=400&q=80", tag: "Végétarien" },
        { nom: "Tartare de Saumon", description: "Saumon frais, avocat, citron vert", prix: "12€", image: "https://images.unsplash.com/photo-1534482421-64566f976cfa?w=400&q=80", tag: "Chef's pick" },
      ],
    },
    {
      categorie: "✦ Plats Principaux",
      items: [
        { nom: "Entrecôte grillée", description: "Sauce au poivre, frites maison", prix: "24€", image: "https://images.unsplash.com/photo-1558030006-450675393462?w=400&q=80", tag: "Best-seller" },
        { nom: "Saumon rôti", description: "Légumes de saison, citron", prix: "22€", image: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=400&q=80", tag: "Signature" },
        { nom: "Pasta Carbonara", description: "Lardons, parmesan, œuf", prix: "16€", image: "https://images.unsplash.com/photo-1612874742237-6526221588e3?w=400&q=80", tag: "Classique" },
        { nom: "Poulet Tandoori", description: "Épices indiennes, riz basmati", prix: "18€", image: "https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=400&q=80", tag: "Chef's pick" },
      ],
    },
    {
      categorie: "✦ Desserts",
      items: [
        { nom: "Tiramisu", description: "Mascarpone, café espresso", prix: "7€", image: "https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?w=400&q=80", tag: "Classique" },
        { nom: "Crème brûlée", description: "Vanille de Madagascar", prix: "6€", image: "https://images.unsplash.com/photo-1470124182917-cc6e71b22ecc?w=400&q=80", tag: "Signature" },
        { nom: "Fondant au chocolat", description: "Cœur coulant, glace vanille", prix: "8€", image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=400&q=80", tag: "Best-seller" },
        { nom: "Panna Cotta", description: "Coulis de framboises", prix: "7€", image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=400&q=80", tag: "Végétarien" },
      ],
    },
  ],

  // =============================
  // ÉQUIPE
  // =============================
  equipe: [
    { nom: "Chef Principal", poste: "Chef Fondateur", description: "Expert en cuisine internationale", image: "https://images.unsplash.com/photo-1583394293214-0b3b9bc8e4b4?w=200&q=80" },
    { nom: "Chef Pâtissier", poste: "Chef Pâtissière", description: "Spécialiste des desserts fusion", image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80" },
    { nom: "Chef Cuisine", poste: "Chef Cuisine du Monde", description: "Expert en cuisines du monde", image: "https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=200&q=80" },
  ],

  // =============================
  // CHIFFRES CLÉS
  // =============================
  chiffres: [
    { valeur: "10", label: "Ans d'expérience" },
    { valeur: "30+", label: "Pays représentés" },
    { valeur: "5★", label: "Note moyenne" },
  ],

  // =============================
  // GOOGLE MAPS
  // =============================
  mapsUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2624.9914406081433!2d2.3354!3d48.8606!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47e66e1f06e2b70f%3A0x40b82c3688c9460!2sRue%20de%20Rivoli%2C%2075001%20Paris!5e0!3m2!1sfr!2sfr!4v1680000000000",
};