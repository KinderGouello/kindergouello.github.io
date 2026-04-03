export const services = {
  hero: {
    eyebrow: "Productized Leadership",
    headline: "Strategic Engineering Solutions",
    description: "Moving beyond generic consulting. I provide architectural clarity and leadership frameworks designed to scale engineering organizations from the inside out."
  },
  offerings: [
    {
      id: "technical-leadership",
      number: "Service 01",
      title: "Technical Leadership & Team Scaling",
      problem: "Growing teams losing velocity, coordination overhead, unclear technical direction, struggling with architecture decisions and best practices.",
      solution: "I embed with your team to establish architecture patterns, technical standards, and delivery processes based on proven experience leading teams at Louis Vuitton, Kapten, and ConsenSys.",
      icon: "groups",
      deliverables: [
        "Architecture decision records and technical standards",
        "Team processes and delivery rituals (40%+ velocity improvement)",
        "Mentoring and knowledge transfer"
      ],
      cta: { text: "Discuss This Service", href: "/en/contact" }
    },
    {
      id: "platform-migration",
      number: "Service 02",
      title: "Platform Architecture & Migration Strategy",
      problem: "Legacy systems creating deployment friction, monolithic architectures preventing autonomy, infrastructure costs scaling poorly, unclear migration paths.",
      solution: "I design and execute infrastructure migrations and architecture refactors based on 6+ successful transformations: Heroku→GCP, legacy→microservices, hexagonal architecture.",
      icon: "architecture",
      deliverables: [
        "Infrastructure migration strategy (60% deployment speed, 40% cost reduction)",
        "Microservices extraction roadmap and DDD implementation",
        "Zero-downtime migration execution"
      ],
      cta: { text: "Discuss This Service", href: "/en/contact" }
    },
    {
      id: "high-stakes-delivery",
      number: "Service 03",
      title: "High-Stakes Delivery & Critical Features",
      problem: "Critical features stuck in development, high-visibility projects with tight deadlines, platform mergers requiring zero-downtime transitions, system reliability concerns.",
      solution: "I run focused 6-8 week sprints to unblock paralyzed initiatives and deliver high-stakes features with proven track record on national-scale projects (Le Monde elections, Kapten/FreeNow merger, Louis Vuitton global platform).",
      icon: "rocket_launch",
      deliverables: [
        "Feature delivery unblocking and critical path optimization",
        "Zero-downtime migration execution",
        "High-traffic system reliability (millions of concurrent users)"
      ],
      cta: { text: "Discuss This Service", href: "/en/contact" }
    }
  ],
  methodology: {
    title: "How I Work",
    subtitle: "A Proven Framework",
    steps: [
      {
        number: "01",
        title: "Audit",
        description: "Deep technical and organizational assessment to identify bottlenecks and opportunities."
      },
      {
        number: "02",
        title: "Strategy",
        description: "Design clear technical roadmap with measurable outcomes and decision frameworks."
      },
      {
        number: "03",
        title: "Execution",
        description: "Hands-on implementation with your team, establishing sustainable practices."
      },
      {
        number: "04",
        title: "Scale",
        description: "Knowledge transfer and documentation to ensure long-term organizational capability."
      }
    ]
  },
  cta: {
    title: "Ready to unlock your team's potential?",
    description: "Let's discuss how fractional engineering leadership can accelerate your organization's technical maturity.",
    primaryCta: { text: "Book a Strategy Call", href: "/en/contact" },
    secondaryCta: { text: "View Case Studies", href: "/en/case-studies" }
  }
};
