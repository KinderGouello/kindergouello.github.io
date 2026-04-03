export const contact = {
  hero: {
    badge: "Conseil Stratégique",
    headline: "Initier une Discussion Stratégique",
    description: "L'ingénierie de précision requiert un alignement précis. Que vous fassiez évoluer une architecture ou restructuriez une organisation d'ingénierie, définissons la roadmap."
  },
  form: {
    fields: {
      name: { label: "Nom Complet", placeholder: "Acteur Ingénierie" },
      email: { label: "Email Professionnel", placeholder: "vous@entreprise.com" },
      companySize: {
        label: "Taille de l'Entreprise",
        options: ["Startup (1-50)", "Mid-Market (51-500)", "Entreprise (500+)"]
      },
      challenge: {
        label: "Le Défi",
        placeholder: "Décrivez la friction structurelle ou opérationnelle dans votre stack d'ingénierie..."
      },
      timeline: {
        label: "Timeline",
        options: ["Immédiat", "Prochain T", "Recherche"]
      }
    },
    submitButton: "Réserver votre Audit"
  },
  proof: {
    nextSteps: {
      title: "Prochaines Étapes",
      steps: [
        "J'examine votre défi et réponds sous 24 heures",
        "Nous planifions un appel d'audit stratégique de 45 minutes",
        "Je fournis une évaluation préliminaire avec recommandations",
        "Si alignés, nous définissons le périmètre et le calendrier d'engagement"
      ]
    },
    directChannels: {
      title: "Canaux Directs",
      email: "contact@gouello.com",
      linkedin: "linkedin.com/in/remygouello"
    },
    testimonial: {
      quote: "La clarté stratégique de Rémy nous a aidés à livrer notre fonctionnalité la plus complexe 40% plus vite que prévu. Ses décisions architecturales nous ont épargné des mois de refonte.",
      author: "CTO",
      company: "FinTech Scale-Up"
    }
  }
};
