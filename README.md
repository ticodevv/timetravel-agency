# TimeTravel Agency - Webapp Interactive

Webapp pour une agence de voyage temporel fictive, avec destinations interactives, chatbot IA et quiz de recommandation personnalisee.

**Projet pedagogique - M1/M2 Digital & IA**

## Membres du Groupe

- [Nom 1] - [Prenom 1]
- [Nom 2] - [Prenom 2]
- [Nom 3] - [Prenom 3]
- [Nom 4] - [Prenom 4]

## Stack Technique

- **Framework**: React 18 + Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **Langage**: JavaScript (JSX)

## Features Implementees

### Phase 1 - Architecture
- Structure de navigation responsive
- Design dark mode elegant avec accents dores
- Architecture composant modulaire

### Phase 2 - Interface
- **Hero Section**: Animation de particules, effets de gradient
- **Section A propos**: Presentation de l'agence avec statistiques
- **Galerie Destinations**: 3 destinations avec cards interactives
  - Paris 1889 (Belle Epoque)
  - Cretace (-65 millions d'annees)
  - Florence 1504 (Renaissance)
- **Modal de destination**: Details complets avec CTA reservation
- **Animations**: Fade-in au scroll, hover effects, transitions fluides

### Phase 3 - Intelligence Artificielle
- **Chatbot IA**: Agent conversationnel integre
  - Reponses contextuelles sur les destinations
  - FAQ automatisee
  - Conseils personnalises
  - Interface de chat moderne
- **Quiz de recommandation**:
  - 4 questions pour determiner la destination ideale
  - Algorithme de scoring
  - Resultat avec pourcentage de compatibilite

### Phase 4 - Formulaire
- **Formulaire de reservation**:
  - Champs: nom, email, destination, date, nombre de voyageurs
  - Validation des champs
  - Animation de confirmation

## IA Utilisees

| Composant | Outil IA |
|-----------|----------|
| Generation de code | Claude Code (Claude Opus 4.5) |
| Chatbot (logique) | Systeme de reponses contextuel base sur mots-cles |
| Visuels destinations | SVG generes procedurallement |

## Installation et Lancement Local

### Prerequis
- Node.js 18+ installe
- npm ou yarn

### Instructions

1. **Ouvrir un terminal** dans le dossier du projet:
```bash
cd timetravel-agency
```

2. **Installer les dependances**:
```bash
npm install
```

3. **Lancer le serveur de developpement**:
```bash
npm run dev
```

4. **Ouvrir dans le navigateur**:
Le site sera accessible a l'adresse affichee (generalement http://localhost:5173)

### Build pour production

```bash
npm run build
```

Les fichiers de production seront generes dans le dossier `dist/`.

## Structure du Projet

```
timetravel-agency/
├── public/
│   ├── favicon.svg
│   └── images/
│       ├── paris-1889.svg
│       ├── cretace.svg
│       └── florence-1504.svg
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Hero.jsx
│   │   ├── About.jsx
│   │   ├── Destinations.jsx
│   │   ├── Quiz.jsx
│   │   ├── Reservation.jsx
│   │   ├── Chatbot.jsx
│   │   └── Footer.jsx
│   ├── styles/
│   │   └── index.css
│   ├── App.jsx
│   └── main.jsx
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## Fonctionnalites du Chatbot

Le chatbot repond aux questions sur:
- Les 3 destinations (details, prix, duree)
- La securite des voyages temporels
- Les paradoxes temporels
- La procedure de reservation
- Conseils pour choisir une destination

### Exemples de questions:
- "Parlez-moi de Paris 1889"
- "Quels sont vos prix?"
- "Est-ce que c'est sur?"
- "Aidez-moi a choisir une destination"

## Deploiement

### Vercel (recommande)
1. Push le code sur GitHub
2. Connecter le repo a Vercel
3. Deploiement automatique

### Netlify
1. `npm run build`
2. Drag & drop du dossier `dist/` sur Netlify

## Licence

Projet pedagogique - Usage educatif uniquement.

---

*Projet realise dans le cadre du cours Digital & IA - 2024/2025*
