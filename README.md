# 🍽️ Restaurant Template — Next.js

> Template professionnel et réutilisable pour créer des sites web de restaurants en quelques minutes.

---

## ✨ Présentation

Ce template est conçu pour les **freelances et développeurs web** qui veulent livrer rapidement des sites professionnels à leurs clients restaurateurs.

Il suffit de modifier **un seul fichier** (`config/restaurant.config.ts`) pour personnaliser entièrement le site : nom, couleurs, menu, équipe, images, coordonnées, réseaux sociaux. Tout le reste se met à jour automatiquement.

---

## 🚀 Fonctionnalités

- ✅ **5 pages complètes** — Accueil, Menu, À Propos, Réservation, Contact
- ✅ **3 thèmes intégrés** — Noir & Or, Blanc & Minimaliste, Rouge & Luxueux
- ✅ **Envoi d'emails réels** via Resend (contact + réservation)
- ✅ **Google Maps intégré** sur la page contact
- ✅ **Animations au scroll** sur les cartes du menu
- ✅ **Menu burger responsive** pour le mobile
- ✅ **Images Unsplash** haute qualité
- ✅ **Validation des formulaires** avec messages d'erreur
- ✅ **Déploiement Vercel** en 2 minutes

---

## 🎨 Les 3 thèmes

| Thème | Couleur principale | Ambiance |
|-------|-------------------|----------|
| `noir-or` | Or `#f5c842` | Élégant & Luxueux |
| `blanc` | Rouge `#e63946` | Moderne & Minimaliste |
| `rouge` | Doré `#c9a84c` | Chaleureux & Raffiné |

---

## 📁 Structure du projet

```
restaurant-template/
├── app/
│   ├── page.tsx                  → Page d'accueil
│   ├── menu/page.tsx             → Page menu
│   ├── apropos/page.tsx          → Page à propos
│   ├── contact/page.tsx          → Page contact
│   ├── reservation/page.tsx      → Page réservation
│   ├── layout.tsx                → Layout global
│   └── api/
│       ├── contact/route.ts      → API envoi email contact
│       └── reservation/route.ts  → API envoi email réservation
├── components/
│   ├── Navbar.tsx                → Navigation responsive
│   └── Footer.tsx                → Pied de page
├── config/
│   └── restaurant.config.ts     → ✦ FICHIER DE CONFIGURATION
├── themes/
│   ├── theme-noir-or.ts
│   ├── theme-blanc.ts
│   ├── theme-rouge.ts
│   └── index.ts
└── .env.local                    → Variables d'environnement
```

---

## ⚙️ Installation

### 1. Clone le projet

```bash
git clone https://github.com/TON_USERNAME/restaurant-template.git
cd restaurant-template
```

### 2. Installe les dépendances

```bash
npm install
```

### 3. Configure les variables d'environnement

Crée un fichier `.env.local` à la racine :

```bash
RESEND_API_KEY=re_xxxxxxxxxxxxxxxx
EMAIL_RESTAURANT=email@restaurant.com
```

> Obtiens ta clé API gratuite sur [resend.com](https://resend.com)

### 4. Lance le serveur

```bash
npm run dev
```

Ouvre [http://localhost:3000](http://localhost:3000) dans ton navigateur.

---

## 🛠️ Personnalisation pour un nouveau client

Ouvre `config/restaurant.config.ts` et modifie les valeurs :

```typescript
export const config = {

  // Infos principales
  nom: "Nom du Restaurant",
  slogan: "Le slogan du restaurant",
  description: "Description courte",
  theme: "noir-or", // "noir-or" | "blanc" | "rouge"

  // Contact
  adresse: "Adresse complète",
  telephone: "+XX X XX XX XX XX",
  email: "contact@restaurant.com",
  horaires: {
    semaine: "Lun – Ven : 12h – 22h",
    weekend: "Sam – Dim : 11h – 23h",
  },

  // Réseaux sociaux
  reseaux: {
    facebook: "https://facebook.com/...",
    instagram: "https://instagram.com/...",
    tiktok: "",
    twitter: "",
  },

  // Images (URLs Unsplash ou images locales)
  images: {
    hero: "https://images.unsplash.com/...",
    apropos: "https://images.unsplash.com/...",
    contact: "https://images.unsplash.com/...",
    reservation: "https://images.unsplash.com/...",
  },

  // Menu — ajoute autant de catégories et plats que tu veux
  menu: [
    {
      categorie: "✦ Entrées",
      items: [
        {
          nom: "Nom du plat",
          description: "Ingrédients du plat",
          prix: "10€",
          image: "https://images.unsplash.com/...",
          tag: "Signature", // Végétarien | Signature | Chef's pick | Best-seller | Classique
        },
      ],
    },
  ],

  // Équipe
  equipe: [
    {
      nom: "Nom du chef",
      poste: "Chef Principal",
      description: "Description courte",
      image: "https://images.unsplash.com/...",
    },
  ],

  // Chiffres clés
  chiffres: [
    { valeur: "10", label: "Ans d'expérience" },
    { valeur: "30+", label: "Spécialités" },
    { valeur: "5★", label: "Note moyenne" },
  ],

  // Google Maps — récupère l'URL depuis Google Maps > Partager > Intégrer
  mapsUrl: "https://www.google.com/maps/embed?...",
};
```

---

## 🌐 Déploiement sur Vercel

### 1. Push sur GitHub

```bash
git add .
git commit -m "Nouveau client — Nom du Restaurant"
git push
```

### 2. Importe sur Vercel

1. Va sur [vercel.com](https://vercel.com)
2. Clique sur **"Add New Project"**
3. Sélectionne ton repo GitHub
4. Ajoute les variables d'environnement :
   - `RESEND_API_KEY`
   - `EMAIL_RESTAURANT`
5. Clique sur **"Deploy"**

### 3. Connecte le domaine du client

Dans Vercel → Settings → Domains → ajoute `www.nom-restaurant.com`

---

## 💰 Modèle économique suggéré

| Offre | Prix | Contenu |
|-------|------|---------|
| Site Starter | 200€ | 3 pages, design pro |
| Site Pro | 400€ | 5 pages + réservation |
| Site Premium | 700€ | 5 pages + réservation + SEO |
| Maintenance | 50€/mois | Mises à jour, support |

---

## 🛠️ Technologies utilisées

- [Next.js 15](https://nextjs.org/) — Framework React
- [Tailwind CSS](https://tailwindcss.com/) — Styles
- [TypeScript](https://www.typescriptlang.org/) — Typage
- [Resend](https://resend.com/) — Envoi d'emails
- [Vercel](https://vercel.com/) — Hébergement
- [Unsplash](https://unsplash.com/) — Images gratuites

---

## 📄 Licence

MIT — Libre d'utilisation pour vos projets clients.

---

*Développé avec ❤️ — Template professionnel pour freelances*