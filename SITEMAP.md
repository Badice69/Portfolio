# Sitemap & Architecture - Portfolio Badice Chaalane

## Arborescence du site

```
/                           → Accueil (Hero + Proposition de valeur + CTA)
├── /a-propos              → À propos (Parcours, motivations, objectifs)
├── /competences           → Compétences (Électrique, Automatisme, Logiciel)
├── /experiences           → Expériences professionnelles
├── /projets               → Liste des projets
│   └── /projets/[slug]    → Page projet détaillée (case study)
├── /cv                    → Page CV + téléchargement PDF
└── /contact               → Formulaire contact + liens
```

## Pages détaillées

### 1. Accueil `/`
- Hero section avec photo (placeholder) + tagline
- Proposition de valeur claire (alternant GTB/automatisme → futur ingénieur)
- 3 points forts (automatisme, informatique industrielle, projets concrets)
- Aperçu des projets phares
- CTA : Contact + Télécharger CV

### 2. À propos `/a-propos`
- Parcours académique (BAC → BUT GEII → échange Québec)
- Motivations et objectifs (école d'ingénieur en apprentissage)
- Valeurs professionnelles

### 3. Compétences `/competences`
- **Automatisme/GTB** : PME/EBO, Unity Pro, TIA Portal, LD/ST/SFC (IEC 61131-3)
- **Protocoles** : Modbus TCP/RTU, OPC, Zigbee, LoRaWAN, MQTT
- **Informatique** : Python, PHP/SQL, JavaScript, bases de données
- **Soft skills** : Travail terrain, rédaction technique, gestion projet

### 4. Expériences `/experiences`
- Alternance ABC Automation (Oct 2025 - Août 2026)
- Stage ASPI - Groupe SIT (Juin 2025 - Août 2025)
- Échange universitaire Québec (Janv 2025 - Mai 2025)

### 5. Projets `/projets`
Liste des projets avec aperçu (image, titre, stack, résumé)

### 6. Page Projet `/projets/[slug]`
Structure case study :
1. Contexte & Objectif
2. Architecture (diagramme mermaid)
3. Stack & Choix techniques
4. Difficultés / Arbitrages
5. Résultats & Améliorations possibles

### 7. CV `/cv`
- Visualisation du CV intégré
- Bouton téléchargement PDF
- Lien vers LinkedIn/GitHub

### 8. Contact `/contact`
- Formulaire (mailto fallback)
- Téléphone, email, adresse
- Liens sociaux (LinkedIn, GitHub)

---

## Arborescence fichiers Next.js

```
portfolio-refonte/
├── app/
│   ├── layout.tsx                 # Layout principal (header, footer)
│   ├── page.tsx                   # Accueil
│   ├── a-propos/
│   │   └── page.tsx
│   ├── competences/
│   │   └── page.tsx
│   ├── experiences/
│   │   └── page.tsx
│   ├── projets/
│   │   ├── page.tsx               # Liste projets
│   │   └── [slug]/
│   │       └── page.tsx           # Page projet dynamique
│   ├── cv/
│   │   └── page.tsx
│   └── contact/
│       └── page.tsx
├── components/
│   ├── ui/                        # shadcn/ui components
│   ├── layout/
│   │   ├── Header.tsx
│   │   ├── Footer.tsx
│   │   └── Navigation.tsx
│   ├── home/
│   │   ├── Hero.tsx
│   │   ├── ValueProposition.tsx
│   │   └── FeaturedProjects.tsx
│   ├── projects/
│   │   ├── ProjectCard.tsx
│   │   ├── ProjectGrid.tsx
│   │   └── MermaidDiagram.tsx
│   └── shared/
│       ├── Section.tsx
│       ├── SkillCard.tsx
│       └── ExperienceCard.tsx
├── content/
│   └── projects/
│       ├── gestion-parc-materiel.mdx
│       └── ...
├── lib/
│   ├── utils.ts
│   └── projects.ts                # Fonctions de chargement projets
├── public/
│   ├── cv/
│   │   └── CV_BadiceChaalane.pdf
│   └── images/
│       └── projects/
├── styles/
│   └── globals.css
├── _sources/                      # Sources analysées (non publiées)
│   ├── cv_extracted.txt
│   └── gestion_parc/
├── tailwind.config.ts
├── next.config.js
├── package.json
├── tsconfig.json
└── README.md
```

---

## Données extraites du CV

### Informations personnelles
- Nom : Badice Chaalane
- Email : badicechaalane@gmail.com
- Téléphone : +33 6 68 56 78 50
- Adresse : 112 rue des Écorchats, 01120 Montluel
- Permis : B & A2 + Véhiculé

### Formation
1. BUT GEII - Parcours Automatisme & Informatique industrielle (IUT Lyon 1, depuis Sept. 2023)
2. Échange universitaire - Collège Lionel Groulx, Québec (Janv. - Mai 2025)
3. BAC Général - Spécialités Math et NSI (Lycée de La Côtière, Sept. 2020 - Juin 2023)

### Expériences
1. **Alternant Intégrateur GTB** - ABC Automation (Oct. 2025 - Août 2026)
   - Intégration d'équipements terrain
   - Configuration et programmation GTB/supervision/EMS
   - Diagnostic et fiabilisation des équipements
   - Rédaction technique (DOE, AF...)

2. **Stagiaire Automaticien** - ASPI / Groupe SIT (Juin 2025 - Août 2025)
   - Rédaction analyse fonctionnelle à partir de P&IDs
   - Programmation séquences de process (NEP/CIP)
   - Intégration supervision
   - Optimisation via scripts Python

3. **Échange Universitaire** - Collège Lionel Groulx (Janv. 2025 - Mai 2025)
   - Architecture end-to-end
   - Pipeline 3D automatisé
   - Développement embarqué ESP32
   - Gestion de projet "industrielle"

### Compétences techniques
- **Logiciels** : PME / EBO (GTB/EMS), Unity Pro / ControlExpert, TIA Portal
- **Langages** : LD / ST / SFC (IEC 61131-3), MQTT (IoT), Python, PHP/SQL
- **Protocoles** : Modbus TCP/RTU, OPC, Zigbee, LoRaWAN
- **Langues** : Anglais courant, Espagnol notions

---

## Projet "Gestion Parc Matériel" - Synthèse technique

### Contexte
Application web de gestion du matériel pour le département GEII de l'IUT Lyon 1.
SAE Bases de Données Avancées - BUT3 GEII - Janvier 2026.

### Stack technique
- **Backend** : Python 3.12, Flask 3.0, MySQL 8.0
- **Frontend** : HTML5, CSS3, JavaScript, Chart.js
- **Sécurité** : bcrypt (hachage mots de passe), Sessions Flask
- **Exports** : openpyxl (Excel), reportlab (PDF)
- **Emails** : Flask-Mail, Gmail SMTP

### Architecture BDD
- 5 tables : users, materiel, emprunts, maintenances, photos_materiel
- 3 vues SQL : vue_materiel_complet, vue_emprunts_utilisateur, vue_maintenances_complet
- 3 triggers automatiques pour création emprunt/maintenance

### Fonctionnalités clés
- Dashboard admin avec statistiques et graphiques Chart.js
- Gestion CRUD matériel avec photos
- Gestion utilisateurs multi-rôles (admin, élève, enseignant, technicien)
- Système d'emprunts avec suivi des retards
- Système de maintenances avec deadline et rapports
- Exports Excel et PDF
- Emails automatiques de rappel (J-1, J+3, J+7, J+14)

### API REST
- 25+ endpoints (authentification, matériel, utilisateurs, emprunts, maintenances, exports)
