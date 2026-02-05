// Données du portfolio - Badice Chaalane

export const personalInfo = {
  name: "Badice Chaalane",
  title: "Étudiant BUT GEII - Automatisme & Informatique Industrielle",
  subtitle: "Alternant Intégrateur GTB chez ABC Automation",
  email: "badicechaalane@gmail.com",
  phone: "+33 6 68 56 78 50",
  address: "112 rue des Écorchats, 01120 Montluel",
  linkedin: "https://www.linkedin.com/in/badice-chaalane",
  github: "https://github.com/Badice69",
  permits: "Permis B & A2 + Véhiculé",
  photo: "/images/projects/Image_Principal_ou_on_mevoit_entrain_de_presenter_un_projet.jpg",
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

export const formationsComplementaires = [
  {
    id: "pme-schneider",
    title: "EcoStruxure Power Monitoring Expert (PME)",
    subtitle: "Formation professionnelle individuelle",
    institution: "Schneider Electric",
    period: "2025",
    description:
      "Formation privée sur le logiciel PME de Schneider Electric : supervision énergétique, configuration de tableaux de bord, analyse de la qualité de l'énergie, gestion des alarmes et rapports de consommation.",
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
    slug: "hologramme-3d",
    title: "Affichage Holographique 3D",
    subtitle: "Système d'hologramme par persistance rétinienne",
    description:
      "Création d'un système d'affichage holographique 3D basé sur la rotation d'une matrice LED 64x64. L'utilisateur peut envoyer un modèle 3D via une interface web, qui est ensuite affiché en temps réel grâce à la persistance rétinienne.",
    thumbnail: "/images/projects/magicFruits.jpeg",
    tags: ["ESP32", "MQTT", "Python", "Open3D", "FreeRTOS", "IA (CLIP)"],
    featured: true,
    date: "Mai 2025",
    context: "Projet final - Échange Québec",
    team: "Projet en équipe",
    duration: "4 mois",
  },
  {
    slug: "gestion-parc-materiel",
    title: "Gestion de Parc Matériel",
    subtitle: "Application web de gestion pour l'IUT Lyon 1 GEII",
    description:
      "Application web complète permettant la gestion du matériel pédagogique du département GEII : emprunts, maintenances, suivi des retards avec notifications automatiques.",
    thumbnail: "/images/projects/Vue_du_SIteWeb_Gestionmateriel_Connecteraveclecompteadmin.PNG",
    tags: ["Python", "Flask", "MySQL", "JavaScript", "Chart.js"],
    featured: true,
    date: "Janvier 2026",
    context: "SAE Bases de Données Avancées - BUT3 GEII",
    team: "Projet en équipe (4 étudiants)",
    duration: "3 semaines",
  },
  {
    slug: "detecteur-bruit-bibliotheque",
    title: "Détecteur de Bruit Connecté",
    subtitle: "Système de monitoring sonore pour bibliothèque",
    description:
      "Boîtier connecté permettant de mesurer le niveau sonore dans les salles de travail de groupe d'une bibliothèque, avec affichage LED d'avertissement et supervision à distance via interface web.",
    thumbnail: "/images/projects/Carte_electronique_bibliotheque.jpeg",
    tags: ["Microcontrôleur", "Capteur sonore", "Web", "IoT"],
    featured: false,
    date: "2024",
    context: "SAE - BUT GEII",
    team: "Projet en équipe",
    duration: "Plusieurs semaines",
  },
  {
    slug: "distributeur-automatique",
    title: "Distributeur Automatique",
    subtitle: "Programmation d'un distributeur snacking & boissons chaudes",
    description:
      "Conception, simulation et programmation d'un distributeur automatique combinant snacks et boissons chaudes, avec interface tactile IHM et modes de fonctionnement multiples (automatique, rechargement, maintenance).",
    thumbnail: "/images/projects/photo_IHM_Distributeur.png",
    tags: ["Unity Pro XL", "Vijeo Designer", "Automate", "IHM", "GRAFCET"],
    featured: false,
    date: "2024",
    context: "SAE Automatisme - BUT GEII",
    team: "Projet en équipe",
    duration: "Plusieurs semaines",
  },
];

// Contenu détaillé du projet Hologramme 3D
export const hologramme3DProject = {
  slug: "hologramme-3d",
  title: "Affichage Holographique 3D",
  subtitle: "Système d'hologramme par persistance rétinienne",

  context: {
    title: "Contexte & Objectif",
    content: `Dans le cadre de mon échange universitaire au Collège Lionel Groulx (Québec), nous avons réalisé un projet final ambitieux : créer un système d'affichage holographique 3D basé sur la rotation d'une matrice LED.

**Problématique :** La visualisation 3D est omniprésente, mais les solutions existantes (réalité virtuelle, écrans 3D tactiles) restent complexes, coûteuses ou peu accessibles. Notre question : peut-on afficher un objet 3D visible sous tous les angles, sans lunettes et sans écran ?

**Principe :** Le système exploite la **persistance rétinienne** - un phénomène visuel où une image reste perçue environ 10ms après la disparition de la source lumineuse. En projetant successivement différents angles d'un modèle 3D à grande vitesse pendant la rotation, le cerveau reconstitue l'objet en 3D.

**Objectif :** Créer un système complet permettant à l'utilisateur de :
- Choisir un modèle 3D prédéfini ou envoyer le sien via une interface web
- Visualiser ce modèle en "hologramme" flottant dans l'espace
- Observer l'objet sous tous les angles sans équipement spécial`,
  },

  architecture: {
    title: "Architecture",
    mermaid: `graph TB
    subgraph "Interface Web"
        A[Site Web] --> B[Sélection modèle 3D]
        A --> C[Upload modèle custom]
    end

    subgraph "Backend Python"
        D[IA CLIP] --> E[Orientation auto]
        F[Open3D] --> G[Rendu 40 images]
        E --> F
    end

    subgraph "Communication"
        H[MQTT Broker] --> I[Envoi images]
    end

    subgraph "ESP32 - FreeRTOS"
        J[Tâche Réception MQTT] --> K[File tampon]
        K --> L[Quadruple Buffering]
        L --> M[Tâche Affichage]
        N[Capteur TCRT5000] --> O[Détection tour]
        O --> M
    end

    subgraph "Hardware"
        P[Moteur rotation] --> Q[Matrice LED 64x64]
        M --> Q
    end

    B --> D
    C --> D
    G --> H
    I --> J`,
  },

  stack: {
    title: "Stack & Choix Techniques",
    items: [
      {
        category: "Microcontrôleur",
        technologies: "ESP32, FreeRTOS",
        justification:
          "ESP32 choisi pour sa puissance de calcul, son WiFi intégré et le support FreeRTOS permettant le multitâche temps réel nécessaire à la synchronisation affichage/rotation.",
      },
      {
        category: "Affichage",
        technologies: "Matrice LED 64x64",
        justification:
          "Résolution suffisante pour un rendu détaillé, LEDs à haute fréquence de rafraîchissement compatible avec la persistance rétinienne.",
      },
      {
        category: "Traitement 3D",
        technologies: "Open3D, Python",
        justification:
          "Bibliothèque Open3D pour le rendu des 40 vues du modèle 3D. Python pour la flexibilité et l'intégration avec l'IA.",
      },
      {
        category: "Intelligence Artificielle",
        technologies: "CLIP (OpenAI)",
        justification:
          "IA CLIP utilisée pour orienter automatiquement les modèles 3D uploadés par les utilisateurs, garantissant un affichage optimal.",
      },
      {
        category: "Communication",
        technologies: "MQTT",
        justification:
          "Protocole léger et asynchrone, idéal pour l'envoi image par image vers l'ESP32 avec gestion de la latence.",
      },
      {
        category: "Synchronisation",
        technologies: "Capteur TCRT5000",
        justification:
          "Capteur optique détectant chaque tour du moteur pour synchroniser précisément l'affichage des images avec la position angulaire.",
      },
    ],
  },

  difficulties: {
    title: "Difficultés & Arbitrages",
    items: [
      {
        problem: "Synchronisation affichage/rotation",
        solution:
          "Utilisation d'un capteur TCRT5000 pour détecter chaque tour et déclencher l'affichage séquentiel des 40 images au bon moment angulaire.",
      },
      {
        problem: "Gestion mémoire sur ESP32",
        solution:
          "Implémentation d'un quadruple buffering et d'une file tampon pour stocker les images reçues par MQTT sans bloquer l'affichage temps réel.",
      },
      {
        problem: "Latence réseau MQTT",
        solution:
          "Communication asynchrone avec buffering côté ESP32, permettant d'absorber les variations de latence sans impact sur la fluidité.",
      },
      {
        problem: "Orientation des modèles 3D uploadés",
        solution:
          "Intégration de l'IA CLIP pour analyser et orienter automatiquement les modèles, offrant une expérience utilisateur sans configuration manuelle.",
      },
      {
        problem: "Impossibilité de filmer le résultat",
        solution:
          "Le phénomène de persistance rétinienne n'est pas capturable en vidéo (caméras = 30-60 fps vs œil humain = ~25 fps). Seule la démonstration en direct permet d'apprécier le rendu.",
      },
    ],
  },

  results: {
    title: "Résultats & Améliorations",
    achievements: [
      "Système fonctionnel affichant des modèles 3D en hologramme",
      "Interface web permettant de choisir ou uploader un modèle",
      "Pipeline complet : Web → IA → Rendu 3D → MQTT → ESP32 → LED",
      "Architecture FreeRTOS robuste avec multitâche temps réel",
      "Démonstration réussie lors de la présentation finale au Québec",
      "Mise en pratique transversale : embarqué, IA, web, réseau, électronique",
    ],
    improvements: [
      "Augmenter la résolution avec une matrice LED plus grande",
      "Ajouter la couleur (matrice RGB)",
      "Optimiser la vitesse de rotation pour plus de fluidité",
      "Créer une application mobile pour le contrôle",
    ],
  },
};

// Contenu détaillé du projet Détecteur de Bruit
export const detecteurBruitProject = {
  slug: "detecteur-bruit-bibliotheque",
  title: "Détecteur de Bruit Connecté",
  subtitle: "Système de monitoring sonore pour bibliothèque",

  context: {
    title: "Contexte & Objectif",
    content: `La responsable de la bibliothèque de l'IUT, Laura Brotto, nous a contactés avec un besoin concret : maintenir le calme dans les salles de travail de groupe pour permettre aux étudiants de se concentrer.

**Problématique :** Les zones de travail de groupe sont souvent bruyantes, perturbant les étudiants. La bibliothécaire ne peut pas surveiller toutes les salles en permanence.

**Objectif :** Concevoir un système permettant de :
- Mesurer le niveau sonore en temps réel dans les salles
- Alerter visuellement les étudiants quand le bruit est excessif
- Permettre à la bibliothécaire de superviser à distance via une interface web`,
  },

  architecture: {
    title: "Architecture",
    mermaid: `graph TB
    subgraph "Boîtier - Salle"
        A[Capteur sonore] --> B[Traitement signal]
        B --> C[Microcontrôleur]
        C --> D[LEDs avertissement]
    end

    subgraph "Communication"
        C --> E[WiFi / Réseau]
    end

    subgraph "Interface Web"
        E --> F[Serveur Web]
        F --> G[Dashboard bibliothécaire]
        G --> H[État temps réel des LEDs]
        G --> I[Historique niveaux sonores]
    end`,
  },

  stack: {
    title: "Stack & Choix Techniques",
    items: [
      {
        category: "Capteur",
        technologies: "Capteur sonore analogique",
        justification:
          "Capteur permettant de mesurer le niveau sonore ambiant et de le convertir en signal exploitable par le microcontrôleur.",
      },
      {
        category: "Traitement",
        technologies: "Microcontrôleur",
        justification:
          "Analyse du signal sonore, calcul des seuils et pilotage des LEDs d'avertissement.",
      },
      {
        category: "Affichage local",
        technologies: "LEDs (vert/orange/rouge)",
        justification:
          "Feedback visuel immédiat pour les étudiants : vert = OK, orange = attention, rouge = trop bruyant.",
      },
      {
        category: "Interface distante",
        technologies: "Site web",
        justification:
          "Dashboard permettant à la bibliothécaire de voir l'état de chaque boîtier en temps réel sans se déplacer.",
      },
    ],
  },

  difficulties: {
    title: "Difficultés & Arbitrages",
    items: [
      {
        problem: "Calibration des seuils sonores",
        solution:
          "Tests en conditions réelles pour définir les niveaux vert/orange/rouge adaptés à un environnement de bibliothèque.",
      },
      {
        problem: "Communication temps réel",
        solution:
          "Mise en place d'une connexion réseau permettant au boîtier d'envoyer son état au serveur web instantanément.",
      },
      {
        problem: "Discrétion du boîtier",
        solution:
          "Conception d'un boîtier compact et esthétique s'intégrant dans l'environnement de la bibliothèque.",
      },
    ],
  },

  results: {
    title: "Résultats & Améliorations",
    achievements: [
      "Boîtier fonctionnel mesurant le niveau sonore",
      "Affichage LED visible par les étudiants",
      "Interface web pour supervision à distance",
      "Prototype validé avec la cliente",
    ],
    improvements: [
      "Déployer plusieurs boîtiers dans différentes salles",
      "Ajouter un historique des mesures pour analyse",
      "Intégrer des alertes par notification",
      "Ajouter un affichage du niveau en dB",
    ],
  },
};

// Contenu détaillé du projet Distributeur Automatique
export const distributeurProject = {
  slug: "distributeur-automatique",
  title: "Distributeur Automatique",
  subtitle: "Programmation d'un distributeur snacking & boissons chaudes",

  context: {
    title: "Contexte & Objectif",
    content: `Dans le cadre d'une SAE (Situation d'Apprentissage et d'Évaluation) du parcours Automatisme et Informatique Industrielle, nous avons travaillé sur le projet "Distributeur Snacking".

**Objectif :** Concevoir, simuler et programmer le fonctionnement d'un distributeur automatique combinant :
- Distribution de snacks
- Distribution de boissons chaudes

**Modes de fonctionnement :**
- **Mode automatique** : fonctionnement normal, réponse aux commandes utilisateurs
- **Mode rechargement** : permet de recharger les produits
- **Mode maintenance** : diagnostics et interventions techniques`,
  },

  architecture: {
    title: "Architecture",
    mermaid: `graph TB
    subgraph "Interface Utilisateur"
        A[Écran tactile IHM] --> B[Sélection produit]
        A --> C[Paiement]
        A --> D[Affichage état]
    end

    subgraph "Automate Programmable"
        E[Unity Pro XL] --> F[GRAFCET Principal]
        F --> G[Séquence distribution snacks]
        F --> H[Séquence boissons chaudes]
        F --> I[Gestion modes]
    end

    subgraph "Actionneurs"
        G --> J[Moteurs spirales]
        H --> K[Pompe eau]
        H --> L[Résistance chauffage]
        H --> M[Doseurs]
    end

    subgraph "Capteurs"
        N[Détection produit tombé] --> F
        O[Capteurs niveau] --> F
        P[Température] --> F
    end

    B --> E
    C --> E`,
  },

  stack: {
    title: "Stack & Choix Techniques",
    items: [
      {
        category: "Programmation automate",
        technologies: "Unity Pro XL",
        justification:
          "Logiciel Schneider Electric pour la programmation d'automates, standard industriel permettant le développement en langages IEC 61131-3.",
      },
      {
        category: "Interface Homme-Machine",
        technologies: "Vijeo Designer",
        justification:
          "Outil de développement d'IHM Schneider, permettant de créer des interfaces tactiles intuitives et connectées à l'automate.",
      },
      {
        category: "Langages automate",
        technologies: "GRAFCET, Ladder (LD), Structured Text (ST)",
        justification:
          "GRAFCET pour la modélisation des séquences, Ladder pour la logique combinatoire, ST pour les calculs complexes.",
      },
    ],
  },

  difficulties: {
    title: "Difficultés & Arbitrages",
    items: [
      {
        problem: "Gestion des modes de fonctionnement",
        solution:
          "Architecture GRAFCET hiérarchique avec un grafcet maître gérant les transitions entre modes (auto, rechargement, maintenance).",
      },
      {
        problem: "Séquences boissons chaudes",
        solution:
          "Programmation de séquences précises : chauffage eau, dosage café/sucre, temps d'infusion, avec gestion des temporisations.",
      },
      {
        problem: "Interface utilisateur intuitive",
        solution:
          "Conception d'écrans IHM clairs avec Vijeo Designer : catalogue produits, suivi commande, messages d'erreur explicites.",
      },
      {
        problem: "Simulation sans matériel réel",
        solution:
          "Utilisation du simulateur Unity Pro pour tester les séquences et l'IHM avant déploiement.",
      },
    ],
  },

  results: {
    title: "Résultats & Améliorations",
    achievements: [
      "Programme automate complet gérant les 3 modes",
      "GRAFCET de distribution snacks et boissons chaudes",
      "Interface IHM tactile fonctionnelle",
      "Simulation validée sur Unity Pro",
      "Documentation technique (analyse fonctionnelle, GRAFCET)",
    ],
    improvements: [
      "Ajouter la gestion des stocks avec alertes",
      "Intégrer un système de paiement sans contact",
      "Ajouter des statistiques de vente",
      "Connecter le distributeur pour supervision à distance",
    ],
  },
};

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
