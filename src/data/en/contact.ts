export const contact = {
  hero: {
    badge: "Strategic Advisory",
    headline: "Initiate a Strategic Discussion",
    description: "Precision engineering requires precise alignment. Whether you're scaling an architecture or restructuring an engineering organization, let's define the roadmap."
  },
  form: {
    fields: {
      name: { label: "Full Name", placeholder: "Engineering Stakeholder" },
      email: { label: "Work Email", placeholder: "you@company.com" },
      companySize: {
        label: "Company Size",
        options: ["Startup (1-50)", "Mid-Market (51-500)", "Enterprise (500+)"]
      },
      challenge: {
        label: "The Challenge",
        placeholder: "Describe the structural or operational friction in your engineering stack..."
      },
      timeline: {
        label: "Timeline",
        options: ["Immediate", "Next Q", "Research"]
      }
    },
    submitButton: "Book Your Audit"
  },
  proof: {
    nextSteps: {
      title: "What Happens Next",
      steps: [
        "I review your challenge and respond within 24 hours",
        "We schedule a 45-minute strategic audit call",
        "I provide a preliminary assessment with recommended next steps",
        "If aligned, we define engagement scope and timeline"
      ]
    },
    directChannels: {
      title: "Direct Channels",
      email: "contact@gouello.com",
      linkedin: "linkedin.com/in/remygouello"
    },
    testimonial: {
      quote: "Rémy's strategic clarity helped us ship our most complex feature 40% faster than projected. His architectural decisions saved us months of rework.",
      author: "CTO",
      company: "FinTech Scale-Up"
    }
  }
};
