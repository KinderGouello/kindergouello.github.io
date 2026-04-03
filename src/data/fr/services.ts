export const services = {
  hero: {
    eyebrow: "Leadership Produitisé",
    headline: "Solutions d'Ingénierie Stratégique",
    description: "Au-delà du conseil générique. Je fournis une clarté architecturale et des cadres de leadership conçus pour faire évoluer les organisations d'ingénierie de l'intérieur."
  },
  offerings: [
    {
      id: "technical-leadership",
      number: "Service 01",
      title: "Leadership Technique & Croissance d'Équipe",
      problem: "Équipes en croissance perdant en vélocité, surcharge de coordination, direction technique floue, difficultés avec les décisions d'architecture et les bonnes pratiques.",
      solution: "Je m'intègre avec votre équipe pour établir des patterns d'architecture, des standards techniques et des processus de livraison basés sur une expérience éprouvée de direction d'équipes chez Louis Vuitton, Kapten et ConsenSys.",
      icon: "groups",
      deliverables: [
        "Registres de décisions d'architecture et standards techniques",
        "Processus d'équipe et rituels de livraison (40%+ d'amélioration de vélocité)",
        "Mentorat et transfert de connaissances"
      ],
      cta: { text: "Discuter de ce Service", href: "/fr/contact" }
    },
    {
      id: "platform-migration",
      number: "Service 02",
      title: "Architecture de Plateforme & Stratégie de Migration",
      problem: "Systèmes legacy créant des frictions de déploiement, architectures monolithiques empêchant l'autonomie, coûts d'infrastructure mal dimensionnés, chemins de migration flous.",
      solution: "Je conçois et exécute des migrations d'infrastructure et des refactorisations d'architecture basées sur 6+ transformations réussies : Heroku→GCP, legacy→microservices, architecture hexagonale.",
      icon: "architecture",
      deliverables: [
        "Stratégie de migration d'infrastructure (60% de vitesse de déploiement, 40% de réduction des coûts)",
        "Roadmap d'extraction de microservices et implémentation DDD",
        "Exécution de migration sans temps d'arrêt"
      ],
      cta: { text: "Discuter de ce Service", href: "/fr/contact" }
    },
    {
      id: "high-stakes-delivery",
      number: "Service 03",
      title: "Livraison à Enjeux Élevés & Fonctionnalités Critiques",
      problem: "Fonctionnalités critiques bloquées en développement, projets à haute visibilité avec délais serrés, fusions de plateformes nécessitant des transitions sans temps d'arrêt, préoccupations de fiabilité système.",
      solution: "Je mène des sprints focalisés de 6-8 semaines pour débloquer les initiatives paralysées et livrer des fonctionnalités à enjeux élevés avec un historique éprouvé sur des projets à échelle nationale (élections Le Monde, fusion Kapten/FreeNow, plateforme mondiale Louis Vuitton).",
      icon: "rocket_launch",
      deliverables: [
        "Déblocage de livraison de fonctionnalités et optimisation du chemin critique",
        "Exécution de migration sans temps d'arrêt",
        "Fiabilité système haute charge (millions d'utilisateurs simultanés)"
      ],
      cta: { text: "Discuter de ce Service", href: "/fr/contact" }
    }
  ],
  methodology: {
    title: "Comment je Travaille",
    subtitle: "Un Framework Éprouvé",
    steps: [
      {
        number: "01",
        title: "Audit",
        description: "Évaluation technique et organisationnelle approfondie pour identifier les goulots d'étranglement et opportunités."
      },
      {
        number: "02",
        title: "Stratégie",
        description: "Conception d'une roadmap technique claire avec résultats mesurables et frameworks de décision."
      },
      {
        number: "03",
        title: "Exécution",
        description: "Implémentation pratique avec votre équipe, établissant des pratiques durables."
      },
      {
        number: "04",
        title: "Passage à l'Échelle",
        description: "Transfert de connaissances et documentation pour assurer une capacité organisationnelle à long terme."
      }
    ]
  },
  cta: {
    title: "Prêt à libérer le potentiel de votre équipe ?",
    description: "Discutons de comment le leadership d'ingénierie fractionné peut accélérer la maturité technique de votre organisation.",
    primaryCta: { text: "Réserver un Appel Stratégique", href: "/fr/contact" },
    secondaryCta: { text: "Voir les Études de Cas", href: "/fr/case-studies" }
  }
};
