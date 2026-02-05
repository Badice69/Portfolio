# Portfolio Badice Chaalane

Portfolio professionnel développé avec Next.js 15, TypeScript et Tailwind CSS.

## Aperçu

Ce portfolio présente mon parcours d'étudiant BUT GEII en alternance, spécialisé en automatisme, GTB et informatique industrielle.

### Pages disponibles

- `/` - Accueil avec proposition de valeur et aperçu des compétences
- `/a-propos` - Présentation personnelle et formation
- `/competences` - Compétences techniques détaillées
- `/experiences` - Parcours professionnel
- `/projets` - Liste des projets avec pages détaillées
- `/cv` - CV en ligne avec téléchargement PDF
- `/contact` - Informations de contact

## Stack technique

- **Framework** : Next.js 15 (App Router)
- **Langage** : TypeScript
- **Styles** : Tailwind CSS
- **Composants** : shadcn/ui patterns
- **Icons** : Lucide React

## Installation

### Prérequis

- Node.js 18+
- npm ou yarn

### Commandes

```bash
# Installation des dépendances
npm install

# Lancement en développement
npm run dev

# Build de production
npm run build

# Linting
npm run lint
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000).

## Structure du projet

```
portfolio/
├── src/
│   ├── app/                    # Pages Next.js (App Router)
│   ├── components/
│   │   ├── ui/                 # Composants UI réutilisables
│   │   ├── layout/             # Header, Footer
│   │   └── sections/           # Sections de page
│   └── lib/
│       ├── data.ts             # Données du portfolio
│       └── utils.ts            # Utilitaires
├── public/
│   ├── cv/                     # CV PDF
│   └── images/                 # Images
└── package.json
```

## Licence

Projet personnel - Badice Chaalane
