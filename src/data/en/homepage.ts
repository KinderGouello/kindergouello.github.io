export const homepage = {
  hero: {
    // headline: "Scale teams towards excellence",
    headline: "Scaling impact.",
    subheading: "Senior Software Engineer & Technical Leader",
    description:
      // "Bridge gap between complex technical challenges and <strong>predictable business outcomes</strong> through pragmatic architecture and engineering leadership.",
      "Bridge gap between complex technical challenges and <strong>predictable business outcomes</strong>",
    cta1: { text: "Contact Me", href: "/en/contact" },
    cta2: { text: "View Case Studies", href: "/en/case-studies" },
  },
  trustBand: {
    title: "Proven Authority.",
    subtitle: "13+ Years of Engineering Excellence",
    clients: [
      "LOUIS VUITTON",
      "CONSENSYS",
      "KAPTEN / FREENOW",
      "LE MONDE",
      "ARAMISAUTO",
      "MNT",
    ],
  },
  expensiveProblems: {
    sectionTitle: "Expensive Problems I Solve",
    introduction:
      "I provide the fractional leadership and engineering depth needed to unlock your team's full potential, eliminating the friction points that kill high-growth companies.",
    testimonial: {
      quote:
        "Rémy transformed our engineering culture from a feature factory to a value-delivery engine in 6 months.",
      attribution: "VP of Engineering, Series B Startup",
    },
    problems: [
      {
        id: "growth-debt",
        number: "01 / Structural Risk",
        title: "Growth Debt",
        description:
          "Your team is growing fast, but output is slowing down. I restructure your SDLC and communication loops to restore velocity without hiring more headcount.",
        icon: "architecture",
      },
      {
        id: "roadmap-stalls",
        number: "02 / Alignment Gaps",
        title: "Roadmap Stalls",
        description:
          "Critical features are missing deadlines. I perform a deep-dive audit to identify bottlenecks and realign technical priorities with business goals.",
        icon: "timer_off",
      },
      {
        id: "technical-debt",
        number: "03 / Legacy Inertia",
        title: "Technical Debt",
        description:
          "Maintaining old systems consumes 80% of your resources. I design migration strategies and architectural refactors that pay for themselves in efficiency.",
        icon: "construction",
      },
    ],
  },
  roiMetrics: {
    sectionTitle: "The ROI of Leadership",
    introduction: "Real outcomes from engineering teams I've transformed.",
    metrics: [
      {
        id: "delivery-speed",
        value: "60%",
        label: "Faster Deployments",
        description:
          "Deployment speed improvement through infrastructure migration from Heroku to GCP at Louis Vuitton.",
        size: "large" as const,
        variant: "primary" as const,
        gridSpan: 8,
        cardStyle: "featured" as const,
      },
      {
        id: "team-velocity",
        value: "40%",
        label: "Team Velocity Gain",
        description:
          "Developer velocity improvement through modular architecture, reducing feature delivery from days to hours.",
        size: "medium" as const,
        gridSpan: 4,
        cardStyle: "accent" as const,
      },
      {
        id: "bug-reduction",
        value: "50%",
        label: "Bug Reduction",
        description:
          "Integration bug reduction through hexagonal architecture migration at ConsenSys.",
        size: "medium" as const,
        gridSpan: 4,
        cardStyle: "default" as const,
      },
      {
        id: "downtime",
        value: "Zero",
        label: "Downtime Incidents",
        description:
          "Zero downtime during critical migrations: Kapten/FreeNow merger, Le Monde elections, Louis Vuitton GCP.",
        size: "small" as const,
        gridSpan: 4,
        cardStyle: "default" as const,
      },
      {
        id: "cta",
        value: "Book a Strategic Audit",
        label: "Ready to scale your engineering organization?",
        description:
          "Let's identify the friction points holding your team back and design a clear path forward based on proven patterns.",
        size: "large" as const,
        variant: "cta" as const,
        gridSpan: 8,
        cardStyle: "cta" as const,
      },
    ],
  },
  selectedOutcomes: {
    sectionTitle: "Selected Outcomes",
    introduction:
      "Real impact from real projects across luxury, mobility, healthcare, and media.",
    outcomes: [
      {
        id: "heroku-gcp-migration",
        title: "Migrated platform from Heroku to GCP",
        context:
          "Louis Vuitton's e-commerce platform required improved deployment stability and reduced infrastructure costs while supporting global mobile applications.",
        challenge:
          "Heroku's limitations were creating deployment bottlenecks and infrastructure costs were scaling poorly with platform growth.",
        approach:
          "Led 6-month migration leveraging Terraform for infrastructure-as-code, redesigned CI/CD pipelines with GitHub Actions, and coordinated rollout with product teams to ensure zero-downtime transition.",
        impact: {
          metrics: [
            "60% reduction in deployment time",
            "40% infrastructure cost savings",
          ],
          outcomes: [
            "Improved platform stability",
            "Faster iteration cycles",
            "Better developer experience",
          ],
        },
        scope:
          "Lead developer, cross-functional coordination, 6-month initiative",
        tags: ["migration", "infrastructure", "leadership"],
        company: "Louis Vuitton",
        featured: true,
      },
      {
        id: "modular-cms",
        title: "Designed modular CMS architecture for rapid feature delivery",
        context:
          "Backend features for Louis Vuitton mobile applications needed rapid iteration to keep pace with business requirements.",
        challenge:
          "Monolithic CMS was creating bottlenecks, with new backend features taking days to implement and deploy.",
        approach:
          "Designed modular NestJS architecture with Nx monorepo custom libraries, enabling feature generation through standardized patterns and clear separation of concerns.",
        impact: {
          metrics: ["New features generated in hours vs days"],
          outcomes: [
            "Improved team velocity by 40%",
            "Reduced time-to-market for mobile features",
            "Better code reusability and maintainability",
          ],
        },
        scope: "Architecture lead, ongoing implementation and team enablement",
        tags: ["architecture", "velocity", "Node.js"],
        company: "Louis Vuitton",
        featured: true,
      },
      {
        id: "ddd-migration",
        title: "Migrated core microservice to hexagonal architecture with DDD",
        context:
          "ConsenSys/Covantis commodities trading platform microservice had poor separation of concerns, making it difficult to extend and maintain.",
        challenge:
          "Legacy microservice lacked clear domain boundaries, resulting in high coupling, difficult testing, and slow feature development.",
        approach:
          "Migrated to hexagonal architecture with Domain-Driven Design patterns, establishing clear domain boundaries and separation between business logic and infrastructure concerns.",
        impact: {
          metrics: [
            "40% improvement in code maintainability",
            "50% reduction in integration bugs",
          ],
          outcomes: [
            "Clear domain boundaries",
            "Improved testability",
            "Easier onboarding for new developers",
          ],
        },
        scope:
          "Senior engineer, 4-month migration, multi-tenant Kubernetes environment",
        tags: ["DDD", "architecture", "microservices"],
        company: "ConsenSys/Covantis",
        featured: true,
      },
      {
        id: "public-api",
        title: "Created stable public API for external client integration",
        context:
          "ConsenSys/Covantis multi-service environment needed stable integration points for external clients consuming commodities trading data.",
        challenge:
          "Internal microservices were evolving rapidly, creating instability for external clients who needed stable contracts across services.",
        approach:
          "Designed and implemented public API layer with aggregation and proxy patterns, versioning strategy, and comprehensive Swagger documentation to insulate clients from internal changes.",
        impact: {
          outcomes: [
            "Stable external contracts with backward compatibility",
            "Reduced breaking changes for clients",
            "Improved client integration experience",
            "Clear API versioning strategy",
          ],
        },
        scope:
          "API design lead, Swagger documentation, versioning and client support",
        tags: ["API", "microservices", "integration"],
        company: "ConsenSys/Covantis",
        featured: true,
      },
      {
        id: "legacy-extraction",
        title: "Extracted funding logic from monolith to microservice",
        context:
          "Aramisauto automotive financing platform had funding-project logic embedded in monolith, preventing team autonomy and independent deployment.",
        challenge:
          "Monolithic architecture prevented the financing team from deploying independently, creating coordination overhead and deployment risk.",
        approach:
          "Extracted funding logic into dedicated microservice with established testing practices, enabling independent deployment and team autonomy.",
        impact: {
          outcomes: [
            "Independent deployment capability",
            "Improved code quality with SonarQube integration",
            "Faster team velocity",
            "Reduced deployment risk through improved CI",
          ],
        },
        scope: "Senior engineer, coordinated with QA and product teams",
        tags: ["microservices", "legacy", "testing"],
        company: "Aramisauto",
        featured: false,
      },
      {
        id: "high-traffic-media",
        title: "Migrated election coverage to handle peak national traffic",
        context:
          "Le Monde election coverage during major national event required handling massive traffic spikes with real-time updates.",
        challenge:
          "Legacy PHP monolith was unable to handle scale and availability requirements for high-visibility national election coverage.",
        approach:
          "Migrated to Node.js microservice with caching layers, analytics integration, and fake-news verification tooling to handle peak traffic reliably.",
        impact: {
          outcomes: [
            "Zero downtime during peak national election traffic",
            "Real-time updates for millions of users",
            "Successful fake-news verification integration",
            "Analytics tracking for editorial insights",
          ],
        },
        scope:
          "Migration lead, tight deadline, high-visibility public-facing system",
        tags: ["migration", "scale", "Node.js"],
        company: "Le Monde",
        featured: false,
      },
      {
        id: "kapten-merger",
        title:
          "Seamlessly merged voucher systems during acquisition with zero downtime",
        context:
          "Kapten acquisition by FreeNow (Daimler/BMW joint venture) required merging voucher systems and environments across two platforms serving millions of riders.",
        challenge:
          "Platform merger requiring voucher system migration with zero downtime, complex environment synchronization, cross-border team coordination (Paris-Hamburg).",
        approach:
          "Designed and executed phased voucher migration strategy with comprehensive testing, rollback procedures, and cross-border team coordination to ensure seamless transition.",
        impact: {
          metrics: [
            "Zero downtime during migration",
            "100% voucher data integrity",
          ],
          outcomes: [
            "Successful platform merger during acquisition",
            "International expansion to 5 new cities (Lisbon, Porto, Geneva, London)",
            "Maintained service quality throughout transition",
          ],
        },
        scope:
          "Full-stack development, 2 months Lead Developer, cross-border coordination",
        tags: ["merger", "migration", "zero-downtime"],
        company: "Kapten/FreeNow",
        featured: true,
      },
    ],
  },
  experienceTimeline: {
    sectionTitle: "Experience",
    introduction:
      "A curated look at roles that shaped my approach to engineering and leadership.",
    timeline: [
      {
        id: "lv-kreactive",
        company: "Louis Vuitton",
        role: "Lead Developer",
        engagementType: "via Kreactive",
        dateRange: { start: "2023-02", end: "present" },
        location: "Paris, France · Remote",
        context:
          "Lead developer managing teams for luxury e-commerce platform serving global mobile applications with millions of users across multiple markets.",
        scope:
          "Led team of 4-6 developers, roadmap tech, project management (maturation + grooming with PO), team coordination, technical vision for the team and architecture decisions.",
        responsibilities: [
          "Managing different teams of developers",
          "Technical vision for the team and architecture decisions",
          "Back-end API Manager Application for communication between mobile applications (iOS and Android) and Vuitton IT",
          "Custom Content Management System (CMS) for mobile application with modular NestJS library for rapid feature setup",
          "DevOps pipelines: Migration from Heroku to GCP, Bitbucket to Github",
          "Improve CI pipelines (integration tests, end-to-end tests) with Github Actions",
          "Dynamic environments creation with Terraform and Heroku",
        ],
        achievements: [
          "Migrated platform from Heroku to GCP, achieving 60% deployment speed improvement and 40% cost reduction",
          "Designed modular CMS architecture enabling rapid feature delivery (hours vs days)",
          "Improved team velocity and delivery predictability by 40% through clear architecture patterns",
          "Created custom NestJS library to quickly setup new features with CRUD + custom API behaviors generated in 1 day",
          "Improved deployment stability through infrastructure-as-code and automated testing",
        ],
        technologies: [
          "Node.js",
          "NestJS",
          "TypeScript",
          "PostgreSQL",
          "Redis",
          "Nx",
          "Jest",
          "Docker",
          "API REST",
          "Swagger",
          "SonarQube",
          "ArgoCD",
          "GCP",
          "Terraform",
          "Heroku",
          "Dynatrace",
        ],
        practices: [
          "SCRUM",
          "Kanban",
          "CI/CD",
          "DDD",
          "Hexagonal Architecture",
          "Team Leadership",
        ],
        featured: true,
        visibility: "flagship",
      },
      {
        id: "consensys-covantis",
        company: "ConsenSys",
        role: "Full Stack Developer",
        engagementType: "Covantis Platform",
        dateRange: { start: "2021-10", end: "2022-12" },
        location: "Paris, France · Remote",
        context:
          "IT Consulting for Covantis - Secure digital platform for commodities trading and shipping industry serving global agricultural markets.",
        scope:
          "Distributed team with 5 Fullstack Developers, 1 Scrum Master, 1 Manual QA and 1 Automation QA. 30+ micro-services companywide with multi-tenant databases.",
        responsibilities: [
          "Creation of the visualization of CFR part (Chartering and Freight Rate)",
          "Migration of a major micro-service to Hexagonal Architecture with Domain Driven Design",
          "Creation of a Public API with versioning and backward compatibility",
          "Microservices architecture across multiple services",
        ],
        achievements: [
          "Created stable public API for external clients with versioning and backward compatibility strategy",
          "Migrated major microservice to hexagonal architecture, improving maintainability by 40%",
          "Reduced integration bugs by 50% through improved service contracts and testing",
          "Enabled multi-tenant operations at scale with clear domain boundaries",
        ],
        technologies: [
          "Node.js",
          "NestJS",
          "TypeScript",
          "DDD",
          "PostgreSQL",
          "Docker",
          "Kubernetes",
          "Apache Kafka",
          "Microservices",
          "API REST",
          "Swagger",
        ],
        practices: [
          "Scrum",
          "DDD",
          "Hexagonal Architecture",
          "API-First Design",
          "Event-Driven Architecture",
        ],
        featured: true,
        visibility: "flagship",
      },
      {
        id: "kapten-freenow",
        company: "Kapten / FreeNow",
        role: "Full Stack Developer",
        dateRange: { start: "2019-02", end: "2021-01" },
        location: "Paris, France · Hybrid",
        context:
          "Mobility as a service application connecting people with drivers in France, England, Portugal and Switzerland during acquisition and merger with FreeNow (Daimler/BMW joint venture).",
        scope:
          "Full-stack development, cross-border coordination (Paris-Hamburg), growth squad responsibilities. 2 months as Lead Dev. +100 microservices companywide.",
        responsibilities: [
          "Work on all voucher perimeter migration for the merge of Kapten into FreeNow application",
          "Architecture decision and creation for NodeJS microservice (Kapten) and Kotlin/Java microservice (FreeNow)",
          "Handle synchronization + communication between Kapten and FreeNow environments",
          "Growth feature team: scale of microservices, creation of new back offices, improve application performances (load tests, emergency mode, etc)",
          "Fullstack feature team: Lisbon, Porto, Geneva and London openings",
          "Promo codes in bulk generation for marketing operations",
          "Help project management and team decisions / Support new developers / Interviews / 2 months Lead Dev",
        ],
        achievements: [
          "Seamlessly migrated voucher perimeter during platform merge with zero downtime",
          "Launched service in 5 new cities (Lisbon, Porto, Geneva, London), coordinating across product, ops, and engineering",
          "Improved performance for marketing operations through caching and optimization",
          "Established testing culture with high code coverage requirement (90+) and CI/CD practices",
        ],
        technologies: [
          "Node.js",
          "TypeScript",
          "MongoDB",
          "RabbitMQ",
          "Docker",
          "Kubernetes",
          "ELK",
          "REST API",
          "Swagger",
          "Kotlin",
          "Python",
          "Golang",
          "Gatling",
        ],
        practices: [
          "SCRUM",
          "Cross-Functional Collaboration",
          "CI/CD",
          "High Code Coverage",
          "Load Testing",
        ],
        featured: true,
        visibility: "flagship",
      },
      {
        id: "mnt",
        company: "MNT - Mutuelle Nationale Territoriale",
        role: "Back-end Developer",
        dateRange: { start: "2021-02", end: "2021-10" },
        location: "Paris, France · Remote",
        context:
          "Healthcare company in France. Creation of backend microservice for a quote process for death insurance.",
        scope:
          "Architecture decisions to create the project and how microservices will communicate between each other (PDF, email, etc). Apply good practices for tests, architecture and better SCRUM implementation.",
        achievements: [
          "Built quote microservice handling 10K+ daily requests with sub-200ms response times",
          "Established testing practices (unit, integration, E2E) that became team standard",
          "Improved Scrum collaboration between engineering, QA, and product through clear ceremonies and documentation",
          "Applied Domain-Driven-Design architecture patterns",
        ],
        technologies: [
          "Node.js",
          "Clean Architecture",
          "MongoDB",
          "Docker",
          "REST API",
          "SOAP",
          "Swagger",
        ],
        featured: false,
        visibility: "standard",
      },
      {
        id: "aramisauto",
        company: "Aramisauto",
        role: "Back-end Developer",
        engagementType: "via LinkValue",
        dateRange: { start: "2017-09", end: "2019-02" },
        location: "Paris, France",
        context:
          "Used or new car dealer - automotive marketplace and financing platform serving used car buyers across France.",
        scope:
          "Work on customer relationship team based on interaction with partners for funding projects and with Salesforce.",
        achievements: [
          "Extracted funding-project logic from monolith to dedicated microservice, enabling team autonomy",
          "Improved code quality with SonarQube integration and established testing culture",
          "Reduced deployment risk through CI improvements and automated testing pipelines",
          "Trained team members to unit testing",
          "Set up best review practices, continuous integration, definition of done, roadmap and test database with fixtures for development",
        ],
        technologies: [
          "PHP",
          "Symfony",
          "MySQL",
          "RabbitMQ",
          "Docker",
          "REST",
          "SOAP",
        ],
        featured: false,
        visibility: "standard",
      },
      {
        id: "le-monde",
        company: "Le Monde",
        role: "Back-end Developer",
        engagementType: "via LinkValue",
        dateRange: { start: "2016-12", end: "2017-06" },
        location: "Paris, France",
        context:
          "One of the largest media group in France. Election pages migration for 2017 French Presidential Elections and Decodex fake-news verification application.",
        scope:
          "Prepare 2017's presidential elections: scale easily, minimize costs and be first media in the country among selected metrics like pagespeed, availability, and display time of results.",
        achievements: [
          "Migrated election pages from PHP monolith to NodeJS microservice",
          "Handled high-traffic national event with zero downtime during peak voting hours serving millions of users",
          "Set up AT Internet tags analytics, RSS feeds and caching strategy",
          "Created Decodex application: Single page against fake news with search bar to check website fiability level",
          "Maintained high code quality requirements with unit and integration tests",
        ],
        technologies: [
          "PHP",
          "Symfony",
          "Node.js",
          "PostgreSQL",
          "Docker",
          "GCP",
          "JavaScript",
          "OpenSearchServer",
        ],
        featured: false,
        visibility: "standard",
      },
      {
        id: "alltricks",
        company: "ALLTRICKS",
        role: "Back-end Developer",
        engagementType: "via LinkValue",
        dateRange: { start: "2016-10", end: "2016-12" },
        location: "Paris, France",
        context: "European bike dealer - e-commerce platform.",
        achievements: ["Backend development for e-commerce features"],
        technologies: ["PHP", "Symfony", "MySQL"],
        featured: false,
        visibility: "standard",
      },
      {
        id: "early-career",
        company: "Web And Cow",
        role: "Full Stack Developer",
        dateRange: { start: "2013-08", end: "2016-10" },
        location: "Rennes, France",
        context:
          "Agency delivery and client work across multiple projects, establishing foundational web development and professional skills.",
        scope:
          "Development of multiple websites for final clients. Improve development workflow and team processes. Supervision of interns.",
        achievements: [
          "Built responsive websites and web applications for diverse clients",
          "Configured automatic deploy process and continuous integration with Jenkins",
          "Improved development workflow and team processes",
          "Supervised interns in professional agency environment",
        ],
        technologies: [
          "PHP",
          "CakePHP 2 & 3",
          "JavaScript",
          "Bootstrap Framework",
          "MySQL",
          "Jenkins",
        ],
        featured: false,
        visibility: "compressed",
      },
    ],
  },
  featuredWriting: {
    sectionTitle: "Featured Writing",
    introduction:
      "Insights on engineering, leadership, and building better systems.",
    cta: { text: "View all posts", href: "/en/blog" },
    featuredPosts: 3,
  },
  mindset: [
    "Pragmatism over process theater",
    "Quality as an accelerator, not bureaucracy",
    "Engineering leadership through clarity and ownership",
    "Systems thinking across code, team, and delivery",
  ],
  capabilities: [
    {
      title: "Backend Architecture",
      description:
        "Designing scalable backend systems with Node.js, NestJS, TypeScript, and DDD patterns. Microservices, hexagonal architecture, event-driven systems.",
    },
    {
      title: "Infrastructure & DevOps",
      description:
        "Infrastructure migrations, CI/CD pipelines, cloud platforms. 60% deployment speed improvement, 40% cost reduction.",
    },
    {
      title: "Technical Leadership",
      description:
        "Leading engineering teams, coordinating cross-functional delivery, establishing technical standards. Managing teams of 4-6 developers.",
    },
    {
      title: "Platform Migrations",
      description:
        "Zero-downtime migrations and legacy modernization. Infrastructure migrations, monolith-to-microservices transformations.",
    },
    {
      title: "API Design & Integration",
      description:
        "Stable public APIs, integration strategies, microservices communication. API-first design with versioning and backward compatibility.",
    },
  ],
  consulting: {
    title: "Gouello Consulting",
    subtitle: "Engineering expertise for teams that need to deliver",
    description:
      "I work with startups and scale-ups to improve engineering quality, accelerate delivery, and build stronger technical teams.",
    services: [
      {
        title: "Fractional Engineering Leadership",
        description:
          "Part-time CTO or engineering management support for growing teams.",
      },
      {
        title: "Hands-on Software Engineering",
        description:
          "Senior-level development for critical features and technical initiatives.",
      },
      {
        title: "Technical Audits",
        description:
          "In-depth assessment of architecture, code quality, and engineering practices.",
      },
      {
        title: "Delivery Recovery",
        description:
          "Getting stalled projects back on track with clear plans and execution focus.",
      },
      {
        title: "Engineering Practices & Quality",
        description:
          "Implementing CI/CD, testing strategies, and development workflows.",
      },
      {
        title: "Team Structuring & Mentoring",
        description:
          "Building effective team structures and developing engineering talent.",
      },
    ],
    cta: { text: "Get in touch", href: "mailto:contact@gouello.com" },
  },
};
