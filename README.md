# Portfolio – Amir Zitouna

Portfolio personnel évolutif en **React + TypeScript + Tailwind CSS** (Vite).
Trois pages : **Accueil**, **À propos**, **Portfolio**.

## Fonctionnalités

- Design responsive (mobile, tablette, ordinateur), mode clair/sombre mémorisé
- Accueil : hero animé, cartes d'aperçu vers « À propos » et « Portfolio », formulaire de contact
- À propos : bio, badges de compétences, barres de progression animées, timeline du parcours
- Portfolio : cartes projets, filtres par catégorie, carrousel (flèches, points, clavier, swipe), modale de détails
- Formulaire de contact : champs requis, validation en temps réel, message de confirmation, envoi AJAX optionnel
- API GitHub : dépôts publics récents
- API Unsplash : image de fond aléatoire (optionnelle)
- Animations CSS (apparition au scroll, flottement), respect de `prefers-reduced-motion`

## Installation

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # vérification TypeScript + build de production
npm run preview
```

## Faire évoluer le site

Tout le contenu est dans **`src/data/profile.ts`** : ajoute un projet, une compétence ou une étape de parcours dans les tableaux, l'interface se met à jour toute seule.

- Photo : dépose `photo.jpg` dans `public/images/` et change `profile.photo` en `/images/photo.jpg`.
- Captures de projets : même principe avec le champ `image` de chaque projet.
- Niveaux de compétences : ajuste `skillLevels` (valeurs estimées).

## Variables d'environnement (optionnelles)

Copie `.env.example` en `.env` :

| Variable | Rôle |
| --- | --- |
| `VITE_CONTACT_ENDPOINT` | URL d'un service de formulaire (Formspree, Getform...). Sans elle, l'envoi est simulé. |
| `VITE_UNSPLASH_ACCESS_KEY` | Clé Unsplash pour l'image de fond aléatoire. Sans elle, le fond par défaut est conservé. |

## Déploiement

Compatible Vercel (`vercel.json` redirige toutes les routes vers `index.html`). Ajoute les variables d'environnement dans les réglages du projet.

## Structure

```
src/
  components/   composants réutilisables (Navbar, Carousel, ProjectModal, ContactForm...)
  data/         contenu du portfolio (profile.ts)
  hooks/        useTheme, useInView, useUnsplashImage, usePageTitle
  pages/        Home, About, Portfolio, NotFound
```

## Auteur

Amir Zitouna, étudiant en Master Cloud & DevOps à l'ETNA.
