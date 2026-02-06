# TimeTravel Agency - Webapp Interactive

Webapp pour une agence de voyage temporel fictive de luxe, créée avec IA générative.

**Réalisé par :** Giordana & Alexandre
**Projet pédagogique** — M1/M2 Digital & IA

## Stack Technique

- **Framework :** React 18 + Vite
- **Styling :** Tailwind CSS v4
- **Animations :** Framer Motion
- **Chatbot :** Mistral AI API (mistral-small)
- **Déploiement :** Vercel / Netlify

## Features

- **Landing page interactive** — Hero section avec vidéo teaser en fond, animations d'entrée
- **Galerie de 3 destinations temporelles** — Paris 1889, Crétacé (-65M), Florence 1504
- **Fiches détaillées** — Modal avec vidéo, galerie d'images, description, prix
- **Quiz de recommandation** — 4 questions pour trouver sa destination idéale
- **Formulaire de réservation** — Sélection destination, date, options, validation
- **Chatbot IA conversationnel** — Assistant expert en voyage temporel (Mistral AI)
- **Design responsive** — Mobile-first, adapté tablette et desktop
- **Animations** — Fade-in au scroll, hover effects, transitions fluides

## Installation

```bash
# Cloner le projet
git clone <url-du-repo>
cd ia_time_travel_agency

# Installer les dépendances
npm install

# Configurer la clé API Mistral
cp .env.example .env
# Éditer .env et ajouter votre clé VITE_MISTRAL_API_KEY

# Lancer en développement
npm run dev

# Build de production
npm run build
```

## Configuration du Chatbot

1. Créer un compte sur [console.mistral.ai](https://console.mistral.ai)
2. Générer une clé API
3. Ajouter la clé dans `.env` : `VITE_MISTRAL_API_KEY=votre_clé`

## IA Utilisées

- **Code :** Claude (Anthropic) via Cursor
- **Chatbot :** Mistral Small via API Mistral AI
- **Visuels :** IA générative (Projet 1 — images et vidéos des destinations)

## Structure du Projet

```
src/
├── App.jsx                          # Composant racine
├── main.jsx                         # Point d'entrée
├── index.css                        # Design system Tailwind
├── data/
│   └── destinations.js              # Données des 3 destinations
└── components/
    ├── layout/
    │   ├── Header.jsx               # Navbar fixe
    │   └── Footer.jsx               # Footer
    ├── sections/
    │   ├── Hero.jsx                  # Hero avec vidéo background
    │   ├── Destinations.jsx          # Galerie de cards
    │   ├── DestinationDetail.jsx     # Modal détaillée
    │   ├── Quiz.jsx                  # Quiz 4 questions
    │   └── BookingForm.jsx           # Formulaire réservation
    └── chatbot/
        ├── ChatWidget.jsx            # Widget flottant
        ├── ChatMessage.jsx           # Message individuel
        └── chatService.js            # API Mistral + system prompt
```

## Licence

Projet pédagogique — M1/M2 Digital & IA
