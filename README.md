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

### Installation des dépendances

```bash
npm install
```

### Lancement en développement

```bash
npm run dev
```

Le site sera accessible sur [http://localhost:3000](http://localhost:3000).

### Build de production

```bash
npm run build
```

### Vérification du code

```bash
npm run lint
npm run typecheck
```

## Personnalisation

### Données personnelles

Toutes les données du portfolio sont centralisées dans `src/lib/data.ts` :

- `personalInfo` - Nom, email, téléphone, adresse, liens sociaux
- `formations` - Parcours académique
- `experiences` - Expériences professionnelles
- `skillCategories` - Compétences techniques
- `projects` - Liste des projets

### CV PDF

Placez votre CV au format PDF dans `public/cv/CV_BadiceChaalane.pdf`.

### Images

Les images des projets doivent être placées dans `public/images/projects/`.

### Liens sociaux

Mettez à jour les liens LinkedIn et GitHub dans `src/lib/data.ts` :

```typescript
export const personalInfo = {
  // ...
  linkedin: "https://linkedin.com/in/votre-profil",
  github: "https://github.com/votre-profil",
};
```

## Déploiement

### Vercel (Recommandé)

1. Créez un compte sur [Vercel](https://vercel.com)
2. Importez votre repository GitHub
3. Le déploiement est automatique à chaque push

```bash
# Installation CLI Vercel (optionnel)
npm i -g vercel

# Déploiement
vercel
```

### GitHub Pages (Export statique)

1. Modifiez `next.config.ts` :

```typescript
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  basePath: "/nom-repo", // Si déployé sur username.github.io/nom-repo
};
```

2. Build et export :

```bash
npm run build
```

3. Le dossier `out/` contient les fichiers statiques à déployer.

### Netlify

1. Créez un compte sur [Netlify](https://netlify.com)
2. Connectez votre repository
3. Configuration :
   - Build command : `npm run build`
   - Publish directory : `.next`

## Structure du projet

```
portfolio-refonte/
├── src/
│   ├── app/                    # Pages Next.js (App Router)
│   │   ├── page.tsx            # Accueil
│   │   ├── a-propos/
│   │   ├── competences/
│   │   ├── experiences/
│   │   ├── projets/
│   │   │   └── [slug]/         # Pages projets dynamiques
│   │   ├── cv/
│   │   ├── contact/
│   │   ├── layout.tsx          # Layout principal
│   │   ├── globals.css         # Styles globaux
│   │   ├── sitemap.ts          # Sitemap SEO
│   │   └── robots.ts           # Robots.txt SEO
│   ├── components/
│   │   ├── ui/                 # Composants UI réutilisables
│   │   ├── layout/             # Header, Footer
│   │   └── sections/           # Sections de page
│   └── lib/
│       ├── data.ts             # Données du portfolio
│       └── utils.ts            # Utilitaires
├── public/
│   └── cv/                     # CV PDF
├── _sources/                   # Sources analysées (non publiées)
└── package.json
```

## Checklist de personnalisation

- [ ] Mettre à jour `src/lib/data.ts` avec vos informations
- [ ] Ajouter votre CV PDF dans `public/cv/`
- [ ] Mettre à jour les liens LinkedIn et GitHub
- [ ] Ajouter des images de projets si disponibles
- [ ] Mettre à jour l'URL du site dans les métadonnées (`layout.tsx`, `sitemap.ts`, `robots.ts`)
- [ ] Personnaliser les couleurs dans `globals.css` si souhaité
- [ ] Ajouter vos propres projets dans `data.ts`

## Ajout d'un nouveau projet

1. Ajoutez les informations basiques dans `src/lib/data.ts` > `projects` :

```typescript
{
  slug: "mon-nouveau-projet",
  title: "Mon Nouveau Projet",
  subtitle: "Description courte",
  description: "Description complète...",
  tags: ["Python", "Flask"],
  featured: true,
  date: "Janvier 2026",
  context: "SAE / Projet personnel",
  team: "Projet individuel",
  duration: "2 semaines",
}
```

2. Pour une page détaillée, créez un objet similaire à `gestionParcProject` avec les sections :
   - `context` - Contexte et objectif
   - `architecture` - Diagramme mermaid
   - `stack` - Technologies et justifications
   - `difficulties` - Problèmes et solutions
   - `results` - Réalisations et améliorations

## Performance

Le site est optimisé pour de bonnes performances Lighthouse :

- **Performance** : Images optimisées, lazy loading
- **Accessibilité** : Navigation clavier, contrastes, aria labels
- **SEO** : Métadonnées, sitemap, robots.txt
- **Best Practices** : HTTPS, pas de vulnérabilités connues

## Licence

Projet personnel - Badice Chaalane

---

Développé avec Next.js et beaucoup de passion.
