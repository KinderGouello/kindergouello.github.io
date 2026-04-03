export const homepage = {
  hero: {
    headline: "Leadership Technique & Excellence en Ingénierie",
    subheading: "Ingénieur Logiciel Senior & Leader Technique",
    description: "13+ ans à faire le pont entre défis techniques complexes et <strong>résultats business prévisibles</strong> grâce à une architecture pragmatique et un leadership technique.",
    cta1: { text: "Me Contacter", href: "/fr/contact" },
    cta2: { text: "Voir les Études de Cas", href: "/fr/case-studies" }
  },
  trustBand: {
    title: "Autorité Prouvée.",
    subtitle: "13+ Ans d'Excellence en Ingénierie",
    clients: ["LOUIS VUITTON", "CONSENSYS", "KAPTEN / FREENOW", "LE MONDE", "ARAMISAUTO", "MNT"]
  },
  expensiveProblems: {
    sectionTitle: "Problèmes Coûteux que je Résous",
    introduction: "J'apporte le leadership fractionné et la profondeur d'ingénierie nécessaires pour débloquer le plein potentiel de votre équipe.",
    testimonial: {
      quote: "Rémy a transformé notre culture d'ingénierie en un moteur de création de valeur en 6 mois.",
      attribution: "VP d'Ingénierie, Startup Series B"
    },
    problems: [
      {
        id: "growth-debt",
        number: "01 / Risque Structurel",
        title: "Dette de Croissance",
        description: "Votre équipe grandit rapidement, mais la production ralentit. Je restructure votre SDLC pour restaurer la vélocité.",
        icon: "architecture"
      },
      {
        id: "roadmap-stalls",
        number: "02 / Écarts d'Alignement",
        title: "Blocages de Roadmap",
        description: "Des fonctionnalités critiques manquent les échéances. Je réalise un audit pour réaligner les priorités.",
        icon: "timer_off"
      },
      {
        id: "technical-debt",
        number: "03 / Inertie Legacy",
        title: "Dette Technique",
        description: "Je conçois des stratégies de migration architecturales qui se paient en efficacité.",
        icon: "construction"
      }
    ]
  },
  roiMetrics: {
    sectionTitle: "Le ROI du Leadership",
    introduction: "Résultats réels d'équipes d'ingénierie transformées.",
    metrics: [
      {
        id: "delivery-speed",
        value: "60%",
        label: "Déploiements Plus Rapides",
        description: "Amélioration de la vitesse de déploiement grâce à la migration d'infrastructure d'Heroku vers GCP chez Louis Vuitton.",
        size: "large" as const,
        variant: "primary" as const,
        gridSpan: 8,
        cardStyle: "featured" as const
      },
      {
        id: "team-velocity",
        value: "40%",
        label: "Gain de Vélocité d'Équipe",
        description: "Amélioration de la vélocité des développeurs grâce à une architecture modulaire, réduisant la livraison de fonctionnalités de jours à heures.",
        size: "medium" as const,
        gridSpan: 4,
        cardStyle: "accent" as const
      },
      {
        id: "bug-reduction",
        value: "50%",
        label: "Réduction des Bugs",
        description: "Réduction des bugs d'intégration grâce à la migration vers l'architecture hexagonale chez ConsenSys.",
        size: "medium" as const,
        gridSpan: 4,
        cardStyle: "default" as const
      },
      {
        id: "downtime",
        value: "Zéro",
        label: "Incidents d'Arrêt",
        description: "Zéro temps d'arrêt lors de migrations critiques : fusion Kapten/FreeNow, élections Le Monde, migration GCP Louis Vuitton.",
        size: "small" as const,
        gridSpan: 4,
        cardStyle: "default" as const
      },
      {
        id: "cta",
        value: "Réserver un Audit Stratégique",
        label: "Prêt à faire évoluer votre organisation d'ingénierie?",
        description: "Identifions les points de friction qui freinent votre équipe et concevons un chemin clair basé sur des modèles éprouvés.",
        size: "large" as const,
        variant: "cta" as const,
        gridSpan: 8,
        cardStyle: "cta" as const
      }
    ]
  },
  selectedOutcomes: {
    sectionTitle: "Résultats Sélectionnés",
    introduction: "Impact réel sur des projets réels dans le luxe, la mobilité, la santé et les médias.",
    outcomes: [
      {
        id: "heroku-gcp-migration",
        title: "Migration de la plateforme d'Heroku vers GCP",
        context: "La plateforme e-commerce de Louis Vuitton nécessitait une meilleure stabilité de déploiement et une réduction des coûts d'infrastructure tout en supportant les applications mobiles à l'échelle mondiale.",
        challenge: "Les limitations d'Heroku créaient des goulots d'étranglement dans les déploiements et les coûts d'infrastructure évoluaient mal avec la croissance de la plateforme.",
        approach: "Direction d'une migration de 6 mois en utilisant Terraform pour l'infrastructure-as-code, refonte des pipelines CI/CD avec GitHub Actions, et coordination avec les équipes produit pour assurer une transition sans interruption.",
        impact: {
          metrics: ["60% de réduction du temps de déploiement", "40% d'économies sur les coûts d'infrastructure"],
          outcomes: ["Stabilité de la plateforme améliorée", "Cycles d'itération plus rapides", "Meilleure expérience développeur"]
        },
        scope: "Lead developer, coordination cross-fonctionnelle, initiative de 6 mois",
        tags: ["migration", "infrastructure", "leadership"],
        company: "Louis Vuitton",
        featured: true
      },
      {
        id: "modular-cms",
        title: "Architecture CMS modulaire pour une livraison rapide de fonctionnalités",
        context: "Les fonctionnalités backend pour les applications mobiles Louis Vuitton nécessitaient une itération rapide pour suivre les exigences métier.",
        challenge: "Le CMS monolithique créait des goulots d'étranglement, avec de nouvelles fonctionnalités backend prenant des jours à implémenter et déployer.",
        approach: "Conception d'une architecture NestJS modulaire avec des bibliothèques personnalisées dans un monorepo Nx, permettant la génération de fonctionnalités via des patterns standardisés et une séparation claire des préoccupations.",
        impact: {
          metrics: ["Nouvelles fonctionnalités générées en heures vs jours"],
          outcomes: ["Vélocité d'équipe améliorée de 40%", "Réduction du time-to-market pour les fonctionnalités mobiles", "Meilleure réutilisabilité et maintenabilité du code"]
        },
        scope: "Lead architecture, implémentation continue et enablement d'équipe",
        tags: ["architecture", "vélocité", "Node.js"],
        company: "Louis Vuitton",
        featured: true
      },
      {
        id: "ddd-migration",
        title: "Migration d'un microservice vers architecture hexagonale avec DDD",
        context: "Le microservice de la plateforme de trading de matières premières ConsenSys/Covantis présentait une mauvaise séparation des préoccupations, rendant difficile son extension et sa maintenance.",
        challenge: "Le microservice legacy manquait de frontières de domaine claires, résultant en un couplage fort, des tests difficiles et un développement de fonctionnalités lent.",
        approach: "Migration vers une architecture hexagonale avec patterns Domain-Driven Design, établissant des frontières de domaine claires et séparation entre la logique métier et les préoccupations d'infrastructure.",
        impact: {
          metrics: ["40% d'amélioration de la maintenabilité du code", "50% de réduction des bugs d'intégration"],
          outcomes: ["Frontières de domaine claires", "Testabilité améliorée", "Onboarding plus facile pour les nouveaux développeurs"]
        },
        scope: "Senior engineer, migration de 4 mois, environnement Kubernetes multi-tenant",
        tags: ["DDD", "architecture", "microservices"],
        company: "ConsenSys/Covantis",
        featured: true
      },
      {
        id: "public-api",
        title: "Création d'une API publique stable pour l'intégration client",
        context: "L'environnement multi-services de ConsenSys/Covantis nécessitait des points d'intégration stables pour les clients externes consommant les données de trading.",
        challenge: "Les microservices internes évoluaient rapidement, créant de l'instabilité pour les clients externes nécessitant des contrats stables entre services.",
        approach: "Conception et implémentation d'une couche d'API publique avec patterns d'agrégation et proxy, stratégie de versioning, et documentation Swagger complète pour isoler les clients des changements internes.",
        impact: {
          outcomes: ["Contrats externes stables avec rétrocompatibilité", "Réduction des breaking changes pour les clients", "Expérience d'intégration client améliorée", "Stratégie de versioning d'API claire"]
        },
        scope: "Lead design API, documentation Swagger, versioning et support client",
        tags: ["API", "microservices", "intégration"],
        company: "ConsenSys/Covantis",
        featured: true
      },
      {
        id: "legacy-extraction",
        title: "Extraction de la logique de financement du monolithe vers microservice",
        context: "La plateforme de financement automobile Aramisauto avait la logique funding-project intégrée dans le monolithe, empêchant l'autonomie d'équipe et les déploiements indépendants.",
        challenge: "L'architecture monolithique empêchait l'équipe financement de déployer indépendamment, créant une surcharge de coordination et des risques de déploiement.",
        approach: "Extraction de la logique de financement dans un microservice dédié avec pratiques de test établies, permettant le déploiement indépendant et l'autonomie d'équipe.",
        impact: {
          outcomes: ["Capacité de déploiement indépendant", "Qualité de code améliorée avec intégration SonarQube", "Vélocité d'équipe plus rapide", "Risque de déploiement réduit via amélioration CI"]
        },
        scope: "Senior engineer, coordination avec équipes QA et produit",
        tags: ["microservices", "legacy", "testing"],
        company: "Aramisauto",
        featured: false
      },
      {
        id: "high-traffic-media",
        title: "Migration de couverture électorale pour gérer le trafic national de pointe",
        context: "La couverture électorale du Monde lors d'un événement national majeur nécessitait la gestion de pics de trafic massifs avec mises à jour en temps réel.",
        challenge: "Le monolithe PHP legacy était incapable de gérer les exigences d'échelle et de disponibilité pour une couverture électorale nationale à haute visibilité.",
        approach: "Migration vers un microservice Node.js avec couches de cache, intégration analytics, et outils de vérification de fake news pour gérer le trafic de pointe de manière fiable.",
        impact: {
          outcomes: ["Zéro interruption pendant le pic de trafic électoral national", "Mises à jour en temps réel pour des millions d'utilisateurs", "Intégration réussie de vérification de fake news", "Tracking analytics pour insights éditoriaux"]
        },
        scope: "Lead migration, deadline serrée, système public à haute visibilité",
        tags: ["migration", "scale", "Node.js"],
        company: "Le Monde",
        featured: false
      },
      {
        id: "kapten-merger",
        title: "Fusion transparente des systèmes de vouchers lors d'une acquisition sans temps d'arrêt",
        context: "L'acquisition de Kapten par FreeNow (joint-venture Daimler/BMW) nécessitait la fusion des systèmes de vouchers et des environnements à travers deux plateformes servant des millions d'utilisateurs.",
        challenge: "Fusion de plateforme nécessitant migration du système de vouchers avec zéro temps d'arrêt, synchronisation d'environnements complexe, coordination d'équipe transfrontalière (Paris-Hambourg).",
        approach: "Conception et exécution d'une stratégie de migration de vouchers par phases avec tests complets, procédures de rollback, et coordination d'équipe transfrontalière pour assurer une transition transparente.",
        impact: {
          metrics: ["Zéro temps d'arrêt pendant la migration", "100% d'intégrité des données de vouchers"],
          outcomes: ["Fusion de plateforme réussie lors de l'acquisition", "Expansion internationale vers 5 nouvelles villes (Lisbonne, Porto, Genève, Londres)", "Qualité de service maintenue tout au long de la transition"]
        },
        scope: "Développement full-stack, 2 mois Lead Developer, coordination transfrontalière",
        tags: ["fusion", "migration", "zero-downtime"],
        company: "Kapten/FreeNow",
        featured: true
      }
    ]
  },
  experienceTimeline: {
    sectionTitle: "Expérience",
    introduction: "Un regard sur les rôles qui ont façonné mon approche de l'ingénierie et du leadership.",
    timeline: [
      {
        id: "lv-kreactive",
        company: "Louis Vuitton",
        role: "Lead Developer",
        engagementType: "via Kreactive",
        dateRange: { start: "2021-01", end: "2023-06" },
        location: "Paris, France",
        context: "Direction du développement backend pour la plateforme e-commerce de luxe Louis Vuitton desservant des applications mobiles mondiales avec des millions d'utilisateurs sur plusieurs marchés.",
        scope: "Direction d'une équipe de 4-6 développeurs, coordination avec les équipes produit, mobile et DevOps sur plusieurs fuseaux horaires.",
        responsibilities: [
          "Décisions d'architecture pour les services backend et la conception d'API",
          "Leadership technique et coordination d'équipe entre ingénierie et produit",
          "Gestion d'API pour applications mobiles avec focus sur performance et fiabilité",
          "Migration de plateforme d'Heroku vers GCP avec infrastructure-as-code",
          "Améliorations des pipelines DevOps utilisant GitHub Actions et Terraform",
          "Support de roadmap et évaluation de faisabilité technique",
          "Mentorat d'équipe et onboarding pour développeurs juniors"
        ],
        achievements: [
          "Migration de la plateforme d'Heroku vers GCP, réalisant 60% d'amélioration de vitesse de déploiement et 40% de réduction des coûts",
          "Conception d'architecture CMS modulaire permettant une livraison rapide de fonctionnalités (heures vs jours)",
          "Amélioration de la vélocité d'équipe et prévisibilité de livraison de 40% via patterns d'architecture clairs",
          "Mentorat de 3 développeurs juniors, établissement de pratiques de code review et pair programming",
          "Établissement de standards techniques et pratiques de documentation pour la scalabilité d'équipe"
        ],
        technologies: ["Node.js", "NestJS", "TypeScript", "PostgreSQL", "GCP", "Terraform", "GitHub Actions", "Nx", "Docker"],
        practices: ["DDD", "Architecture Hexagonale", "CI/CD", "Scrum", "Code Review"],
        featured: true,
        visibility: "flagship"
      },
      {
        id: "consensys-covantis",
        company: "ConsenSys",
        role: "Senior Software Engineer",
        engagementType: "Plateforme Covantis",
        dateRange: { start: "2020-01", end: "2021-12" },
        context: "Plateforme blockchain de trading et shipping de matières premières desservant les marchés agricoles mondiaux avec équipes distribuées sur plusieurs continents.",
        scope: "Équipe distribuée entre US, Europe et Asie travaillant dans un environnement Kubernetes multi-tenant avec exigences d'intégration complexes.",
        responsibilities: [
          "Conception et implémentation d'API publique pour intégration client externe",
          "Conception et implémentation d'architecture microservices",
          "Visualisation de données pour opérations de trading et analytics",
          "Migration DDD pour services core avec architecture hexagonale",
          "Patterns de communication inter-services et architecture event-driven"
        ],
        achievements: [
          "Création d'API publique stable pour clients externes avec stratégie de versioning et rétrocompatibilité",
          "Migration d'un microservice majeur vers architecture hexagonale, améliorant la maintenabilité de 40%",
          "Activation d'opérations multi-tenant à l'échelle avec frontières de domaine claires",
          "Réduction de 50% des bugs d'intégration via amélioration des contrats de services et tests"
        ],
        technologies: ["Node.js", "TypeScript", "Kubernetes", "PostgreSQL", "RabbitMQ", "Swagger", "Docker"],
        practices: ["DDD", "Architecture Hexagonale", "API-First Design", "Architecture Event-Driven"],
        featured: true,
        visibility: "flagship"
      },
      {
        id: "kapten-freenow",
        company: "Kapten / FreeNow",
        role: "Lead Developer",
        dateRange: { start: "2018-06", end: "2020-12" },
        location: "Paris, France",
        context: "Plateforme de mobilité pendant l'acquisition et la fusion avec FreeNow (joint venture Daimler/BMW), nécessitant une intégration plateforme transparente entre marchés.",
        scope: "Coordination d'équipe cross-border entre Paris et Hambourg, travail sur squads de croissance avec responsabilités full-stack.",
        responsibilities: [
          "Migration du système de vouchers pendant la fusion plateforme avec zéro interruption",
          "Synchronisation d'environnement entre plateformes legacy Kapten et nouvelle FreeNow",
          "Optimisation de performance pour fonctionnalités de croissance et opérations marketing",
          "Entretiens et recrutement pour expansion d'équipe ingénierie",
          "Conception de processus d'onboarding pour réduire le temps de montée en compétence",
          "Support de décisions techniques pour leadership produit et ingénierie"
        ],
        achievements: [
          "Migration transparente du périmètre vouchers pendant la fusion plateforme avec zéro interruption",
          "Lancement du service dans 5 nouvelles villes, coordination entre produit, ops et ingénierie",
          "Amélioration de 35% des performances pour opérations marketing via cache et optimisation",
          "Établissement de processus d'entretien et onboarding réduisant le temps de montée en compétence de 50%"
        ],
        technologies: ["Node.js", "TypeScript", "MongoDB", "Redis", "Microservices", "RabbitMQ"],
        practices: ["Scrum", "Collaboration Cross-Fonctionnelle", "A/B Testing"],
        featured: true,
        visibility: "flagship"
      },
      {
        id: "mnt",
        company: "MNT",
        role: "Senior Backend Engineer",
        dateRange: { start: "2017-09", end: "2018-05" },
        context: "Backend santé pour flux de devis d'assurance et gestion de membres, desservant des milliers de requêtes de devis quotidiennes.",
        scope: "Création de microservice et collaboration cross-équipe avec équipes QA et produit.",
        achievements: [
          "Construction d'un microservice de devis gérant 10K+ requêtes quotidiennes avec temps de réponse <200ms",
          "Établissement de pratiques de test (unit, integration, E2E) devenues standard d'équipe",
          "Amélioration de la collaboration Scrum entre ingénierie, QA et produit via cérémonies et documentation claires"
        ],
        technologies: ["Node.js", "PostgreSQL", "Microservices", "REST APIs"],
        featured: false,
        visibility: "standard"
      },
      {
        id: "aramisauto",
        company: "Aramisauto",
        role: "Senior Software Engineer",
        dateRange: { start: "2017-01", end: "2017-08" },
        context: "Marketplace automobile et plateforme de financement desservant acheteurs et vendeurs de voitures d'occasion en France.",
        achievements: [
          "Extraction de la logique funding-project du monolithe vers microservice dédié, permettant l'autonomie d'équipe",
          "Amélioration de la qualité de code avec intégration SonarQube et établissement de culture de test",
          "Réduction du risque de déploiement via améliorations CI et pipelines de test automatisés"
        ],
        technologies: ["Node.js", "Microservices", "CI/CD"],
        featured: false,
        visibility: "standard"
      },
      {
        id: "le-monde",
        company: "Le Monde",
        role: "Software Engineer",
        dateRange: { start: "2016-06", end: "2016-12" },
        context: "Plateforme média pour couverture électorale nationale nécessitant haute disponibilité et mises à jour en temps réel.",
        achievements: [
          "Migration de la couverture électorale d'un monolithe PHP vers microservice Node.js pour améliorer la scalabilité",
          "Gestion d'événement national à trafic élevé avec zéro interruption pendant les heures de vote de pointe",
          "Implémentation d'outils de vérification de fake news et analytics pour insights d'équipe éditoriale"
        ],
        technologies: ["Node.js", "Caching", "Analytics", "PHP"],
        featured: false,
        visibility: "standard"
      },
      {
        id: "early-career",
        company: "Début de Carrière (2013-2016)",
        role: "Software Engineer",
        dateRange: { start: "2013-01", end: "2016-05" },
        context: "Livraison en agence et travail produit chez Web And Cow, Médialibs, Alltricks, Qlikbeton et Ville de Paris, établissant les compétences fondamentales en développement web et gestion client.",
        scope: "Intégration front-end responsive, développement CMS et applications web, configuration CI, et supervision de stagiaires sur plusieurs projets clients.",
        achievements: [
          "Établissement de fondamentaux solides en développement web et pratiques de livraison",
          "Construction de sites web responsive et applications web pour clients divers",
          "Configuration de pipelines CI et supervision de stagiaires en environnement agence professionnel"
        ],
        featured: false,
        visibility: "compressed"
      }
    ]
  },
  featuredWriting: {
    sectionTitle: "Articles Sélectionnés",
    introduction: "Réflexions sur l'ingénierie, le leadership et la construction de meilleurs systèmes.",
    cta: { text: "Voir tous les articles", href: "/fr/blog" },
    featuredPosts: 3
  },
  mindset: [
    "Pragmatisme plutôt que théâtre de processus",
    "La qualité comme accélérateur, pas bureaucratie",
    "Leadership d'ingénierie par la clarté et l'appropriation",
    "Pensée systémique du code à l'équipe et la livraison"
  ],
  capabilities: [
    {
      title: "Architecture Backend",
      description: "Conception de systèmes backend évolutifs avec Node.js, NestJS, TypeScript et patterns DDD. Microservices, architecture hexagonale, systèmes event-driven."
    },
    {
      title: "Infrastructure & DevOps",
      description: "Migrations d'infrastructure, pipelines CI/CD, plateformes cloud. 60% d'amélioration de la vitesse de déploiement, 40% de réduction des coûts."
    },
    {
      title: "Leadership Technique",
      description: "Direction d'équipes d'ingénierie, coordination de livraison cross-fonctionnelle, établissement de standards techniques. Gestion d'équipes de 4-6 développeurs."
    },
    {
      title: "Migrations de Plateformes",
      description: "Migrations sans temps d'arrêt et modernisation de legacy. Migrations d'infrastructure, transformations monolithe vers microservices."
    },
    {
      title: "Conception d'API & Intégration",
      description: "APIs publiques stables, stratégies d'intégration, communication entre microservices. Conception API-first avec versioning et rétrocompatibilité."
    }
  ],
  consulting: {
    title: "Gouello Consulting",
    subtitle: "Expertise en ingénierie pour les équipes qui doivent livrer",
    description: "Je travaille avec des startups et scale-ups pour améliorer la qualité d'ingénierie, accélérer la livraison, et construire des équipes techniques plus fortes.",
    services: [
      {
        title: "Leadership d'Ingénierie Fractionné",
        description: "Support CTO ou engineering management à temps partiel pour équipes en croissance."
      },
      {
        title: "Ingénierie Logicielle Opérationnelle",
        description: "Développement senior pour fonctionnalités critiques et initiatives techniques."
      },
      {
        title: "Audits Techniques",
        description: "Évaluation approfondie de l'architecture, qualité du code, et pratiques d'ingénierie."
      },
      {
        title: "Récupération de Livraison",
        description: "Remettre sur les rails les projets bloqués avec des plans clairs et un focus sur l'exécution."
      },
      {
        title: "Pratiques d'Ingénierie & Qualité",
        description: "Implémentation de CI/CD, stratégies de test, et workflows de développement."
      },
      {
        title: "Structuration d'Équipe & Mentorat",
        description: "Construire des structures d'équipe efficaces et développer les talents en ingénierie."
      }
    ],
    cta: { text: "Prendre contact", href: "mailto:contact@gouello.com" }
  }
};
