// Données du portfolio - Badice Chaalane

export const personalInfo = {
  name: "Badice Chaalane",
  title: "Étudiant BUT GEII - Automatisme & Informatique Industrielle",
  subtitle: "Alternant Intégrateur GTB chez ABC Automation",
  email: "badicechaalane@gmail.com",
  phone: "+33 6 68 56 78 50",
  address: "112 rue des Écorchats, 01120 Montluel",
  linkedin: "https://linkedin.com/in/badicechaalane", // À personnaliser
  github: "https://github.com/badicechaalane", // À personnaliser
  permits: "Permis B & A2 + Véhiculé",
};

export const formations = [
  {
    id: "but-geii",
    title: "BUT GEII",
    subtitle: "Parcours Automatisme & Informatique Industrielle",
    institution: "IUT Lyon 1, Villeurbanne",
    period: "Sept. 2023 - Présent",
    description:
      "Formation en génie électrique et informatique industrielle avec spécialisation en automatisme, supervision et informatique industrielle.",
  },
  {
    id: "exchange",
    title: "Échange universitaire",
    subtitle: "Programme d'immersion technique",
    institution: "Collège Lionel Groulx, Québec",
    period: "Janv. - Mai 2025",
    description:
      "Projet type immersion en entreprise avec revues hebdomadaires aux côtés d'ingénieurs. Développement d'un système complet mêlant web + backend + traitement 3D + IoT.",
  },
  {
    id: "bac",
    title: "BAC Général",
    subtitle: "Spécialités Mathématiques et NSI",
    institution: "Lycée de La Côtière, La Boisse",
    period: "Sept. 2020 - Juin 2023",
    description:
      "Baccalauréat général avec spécialités scientifiques et informatique.",
  },
];

export const experiences = [
  {
    id: "abc-automation",
    title: "Alternant Intégrateur GTB",
    company: "ABC Automation",
    period: "Oct. 2025 - Août 2026",
    type: "Alternance",
    description:
      "Participation à de nombreux projets de monitoring énergétique et de supervision GTB, de l'intégration terrain au paramétrage puis à la validation des données.",
    responsibilities: [
      "Intégration d'équipements terrain (capteurs, actionneurs, contrôleurs)",
      "Configuration et programmation GTB/supervision/EMS",
      "Diagnostic et fiabilisation des équipements",
      "Rédaction technique (DOE, AF...)",
    ],
    technologies: ["PME/EBO", "Modbus TCP/RTU", "OPC", "GTB/EMS"],
  },
  {
    id: "aspi",
    title: "Stagiaire Automaticien",
    company: "ASPI - Groupe SIT",
    period: "Juin 2025 - Août 2025",
    type: "Stage",
    description:
      "Simulation d'un projet de l'analyse fonctionnelle à la programmation jusqu'à l'intégration IHM. Travail mené en logique de validation et d'amélioration d'un support de formation interne.",
    responsibilities: [
      "Rédaction d'une analyse fonctionnelle à partir de P&IDs",
      "Programmation de plusieurs séquences de process (NEP/CIP)",
      "Intégration supervision",
      "Proposition d'optimisation des tâches via scripts Python",
    ],
    technologies: ["Unity Pro", "ControlExpert", "Python", "IHM"],
  },
  {
    id: "quebec",
    title: "Échange Universitaire",
    company: "Collège Lionel Groulx",
    period: "Janv. 2025 - Mai 2025",
    type: "Projet académique",
    description:
      "Projet type immersion en entreprise avec des revues hebdomadaires aux côtés d'ingénieurs. Développement d'un système complet mêlant web + backend + traitement 3D + IoT.",
    responsibilities: [
      "Architecture end-to-end",
      "Pipeline 3D automatisé",
      "Développement embarqué ESP32",
      "Gestion de projet \"industrielle\"",
    ],
    technologies: ["ESP32", "IoT", "Web", "3D Pipeline"],
  },
];

export const skillCategories = [
  {
    id: "automation",
    title: "Automatisme & GTB",
    icon: "Cpu",
    skills: [
      {
        name: "PME / EBO",
        description: "Supervision GTB/EMS",
        level: 85,
      },
      {
        name: "Unity Pro / ControlExpert",
        description: "Programmation automates Schneider",
        level: 80,
      },
      {
        name: "TIA Portal",
        description: "Programmation automates Siemens",
        level: 75,
      },
      {
        name: "IEC 61131-3",
        description: "LD / ST / SFC",
        level: 85,
      },
    ],
  },
  {
    id: "protocols",
    title: "Protocoles & Communication",
    icon: "Network",
    skills: [
      {
        name: "Modbus TCP/RTU",
        description: "Communication industrielle",
        level: 90,
      },
      {
        name: "OPC",
        description: "Interopérabilité industrielle",
        level: 75,
      },
      {
        name: "MQTT",
        description: "IoT / M2M",
        level: 80,
      },
      {
        name: "Zigbee / LoRaWAN",
        description: "Réseaux sans fil IoT",
        level: 70,
      },
    ],
  },
  {
    id: "software",
    title: "Développement Logiciel",
    icon: "Code",
    skills: [
      {
        name: "Python",
        description: "Scripts, data, automatisation",
        level: 85,
      },
      {
        name: "PHP / SQL",
        description: "Web backend, bases de données",
        level: 80,
      },
      {
        name: "JavaScript",
        description: "Frontend, applications web",
        level: 75,
      },
      {
        name: "HTML / CSS",
        description: "Interfaces web",
        level: 80,
      },
    ],
  },
  {
    id: "languages",
    title: "Langues",
    icon: "Languages",
    skills: [
      {
        name: "Français",
        description: "Langue maternelle",
        level: 100,
      },
      {
        name: "Anglais",
        description: "Courant (technique)",
        level: 85,
      },
      {
        name: "Espagnol",
        description: "Notions",
        level: 40,
      },
    ],
  },
];

export const projects = [
  {
    slug: "gestion-parc-materiel",
    title: "Gestion de Parc Matériel",
    subtitle: "Application web de gestion pour l'IUT Lyon 1 GEII",
    description:
      "Application web complète permettant la gestion du matériel pédagogique du département GEII : emprunts, maintenances, suivi des retards avec notifications automatiques.",
    thumbnail: "/images/projects/gestion-parc-thumb.png",
    tags: ["Python", "Flask", "MySQL", "JavaScript", "Chart.js"],
    featured: true,
    date: "Janvier 2026",
    context: "SAE Bases de Données Avancées - BUT3 GEII",
    team: "Projet en équipe (4 étudiants)",
    duration: "3 semaines",
  },
];

// Contenu détaillé du projet Gestion Parc Matériel
export const gestionParcProject = {
  slug: "gestion-parc-materiel",
  title: "Gestion de Parc Matériel",
  subtitle: "Application web de gestion pour l'IUT Lyon 1 GEII",

  context: {
    title: "Contexte & Objectif",
    content: `Dans le cadre de la SAE Bases de Données Avancées du BUT3 GEII, nous avons développé une application web complète de gestion du matériel pédagogique pour le département GEII de l'IUT Lyon 1.

**Problématique :** Le département disposait d'un système manuel de suivi du matériel (oscilloscopes, multimètres, composants électroniques...) entraînant des pertes, des retards non suivis et une maintenance désorganisée.

**Objectif :** Créer une solution web permettant de :
- Centraliser l'inventaire du matériel
- Gérer les emprunts avec suivi des retards
- Planifier et suivre les maintenances
- Générer des rapports et exports
- Notifier automatiquement les utilisateurs`,
  },

  architecture: {
    title: "Architecture",
    mermaid: `graph TB
    subgraph "Frontend"
        A[HTML/CSS/JS] --> B[Chart.js]
        A --> C[Vanilla JS Modules]
    end

    subgraph "Backend Flask"
        D[Routes API REST] --> E[Décorateurs Auth]
        D --> F[Gestion Sessions]
        E --> G[Logique Métier]
    end

    subgraph "Base de Données MySQL"
        H[(Tables)] --> I[users]
        H --> J[materiel]
        H --> K[emprunts]
        H --> L[maintenances]
        H --> M[photos_materiel]
        N[Vues SQL] --> O[vue_materiel_complet]
        N --> P[vue_emprunts_utilisateur]
        N --> Q[vue_maintenances_complet]
        R[Triggers] --> S[trigger_emprunt_creation]
        R --> T[trigger_emprunt_retour]
        R --> U[trigger_maintenance_creation]
    end

    subgraph "Services"
        V[Flask-Mail] --> W[Scheduler Emails]
        X[openpyxl] --> Y[Export Excel]
        Z[reportlab] --> AA[Export PDF]
    end

    A --> D
    G --> H
    G --> V
    G --> X
    G --> Z`,
  },

  stack: {
    title: "Stack & Choix Techniques",
    items: [
      {
        category: "Backend",
        technologies: "Python 3.12, Flask 3.0",
        justification:
          "Flask choisi pour sa légèreté et sa flexibilité, adapté à un projet de cette envergure. Python pour sa lisibilité et l'écosystème riche de bibliothèques.",
      },
      {
        category: "Base de données",
        technologies: "MySQL 8.0",
        justification:
          "SGBD relationnel robuste, support natif des vues et triggers, requis par le cadre pédagogique de la SAE.",
      },
      {
        category: "Frontend",
        technologies: "HTML5, CSS3, JavaScript vanilla, Chart.js",
        justification:
          "Pas de framework frontend pour garder le focus sur le backend et la BDD (objectif pédagogique). Chart.js pour les graphiques du dashboard.",
      },
      {
        category: "Sécurité",
        technologies: "bcrypt, Sessions Flask",
        justification:
          "Hachage sécurisé des mots de passe, gestion de sessions côté serveur pour l'authentification.",
      },
      {
        category: "Exports",
        technologies: "openpyxl, reportlab",
        justification:
          "Génération d'exports Excel et PDF natifs sans dépendance externe type Office.",
      },
    ],
  },

  difficulties: {
    title: "Difficultés & Arbitrages",
    items: [
      {
        problem: "Gestion des états du matériel",
        solution:
          "Utilisation de triggers SQL pour automatiser la création des enregistrements d'emprunts et maintenances lors des changements d'état, évitant les incohérences.",
      },
      {
        problem: "Calcul des retards en temps réel",
        solution:
          "Création de vues SQL avec colonnes calculées (DATEDIFF) pour avoir des données toujours à jour sans logique métier dupliquée.",
      },
      {
        problem: "Emails automatiques",
        solution:
          "Implémentation d'un scheduler en thread daemon avec la bibliothèque schedule, envoi quotidien à heure fixe (9h00).",
      },
      {
        problem: "Multi-rôles (admin, élève, enseignant, technicien)",
        solution:
          "Architecture par dashboards séparés avec vérification des rôles via sessions et décorateurs.",
      },
    ],
  },

  results: {
    title: "Résultats & Améliorations",
    achievements: [
      "Application fonctionnelle déployée via ngrok avec ESP32 comme point d'accès",
      "25+ endpoints API REST documentés",
      "5 tables, 3 vues SQL, 3 triggers automatiques",
      "4 types d'emails de rappel automatisés (J-1, J+3, J+7, J+14)",
      "Exports Excel et PDF complets",
      "Documentation technique complète (conception, implémentation, tests)",
    ],
    improvements: [
      "Ajouter un système de réservation en ligne",
      "Intégrer un scan QR code pour identification rapide du matériel",
      "Développer une application mobile compagnon",
      "Implémenter des statistiques prédictives de maintenance",
    ],
  },

  api: {
    title: "API REST",
    endpoints: [
      { method: "POST", route: "/api/auth/login", description: "Connexion" },
      { method: "POST", route: "/api/auth/register", description: "Inscription" },
      { method: "GET", route: "/api/materiels", description: "Liste du matériel" },
      { method: "POST", route: "/api/materiels", description: "Ajouter matériel" },
      { method: "PATCH", route: "/api/materiels/:id", description: "Modifier matériel" },
      { method: "DELETE", route: "/api/materiels/:id", description: "Supprimer matériel" },
      { method: "GET", route: "/api/users/all", description: "Liste utilisateurs (admin)" },
      { method: "GET", route: "/api/mes-emprunts/en-cours", description: "Mes emprunts actifs" },
      { method: "GET", route: "/api/export/inventaire", description: "Export Excel inventaire" },
      { method: "GET", route: "/api/export/rapport-mensuel", description: "Export PDF mensuel" },
    ],
  },

  database: {
    title: "Modèle de données",
    tables: [
      {
        name: "users",
        description: "Utilisateurs (admin, élève, enseignant, technicien)",
        fields: "id, nom, prenom, email, password_hash, role, email_verifie, actif...",
      },
      {
        name: "materiel",
        description: "Inventaire du matériel",
        fields: "id, nom, categorie, etat, localisation, emprunteur_id, technicien_id...",
      },
      {
        name: "emprunts",
        description: "Historique des emprunts",
        fields: "id, materiel_id, emprunteur_id, date_emprunt, date_retour_prevue, jours_retard...",
      },
      {
        name: "maintenances",
        description: "Historique des maintenances",
        fields: "id, materiel_id, technicien_id, date_debut, deadline, couts, rapport, statut...",
      },
      {
        name: "photos_materiel",
        description: "Photos associées au matériel",
        fields: "id, materiel_id, chemin_photo, date_ajout",
      },
    ],
  },
};
