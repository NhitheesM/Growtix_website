export interface SolutionType {
    id: string;
    title: string;
    description: string;
    solutionTypes: string[];
    businessUseCases: string[];
}

export const leadGenSolutions: SolutionType[] = [
    {
        id: "landing-funnels",
        title: "Landing Pages & Funnels",
        description: "High-converting landing pages and multi-step funnels designed to capture qualified leads and guide them toward booking a call or requesting a quote.",
        solutionTypes: ["Lead Capture Pages", "Multi-Step Funnels", "A/B Testing", "Form Optimization", "Thank You Pages"],
        businessUseCases: [
            "Capture leads from paid ad campaigns with targeted pages",
            "Build dedicated landing pages for each service offering",
            "Create multi-step forms that qualify leads automatically",
            "Drive webinar or event registrations with high conversion",
            "Implement lead magnets with automated delivery sequences"
        ]
    },
    {
        id: "seo-websites",
        title: "SEO-Optimized Websites",
        description: "Professional websites built for search visibility and lead generation, with strategic content architecture that attracts your ideal clients organically.",
        solutionTypes: ["Technical SEO", "Content Strategy", "Local SEO", "Schema Markup", "Performance Optimization"],
        businessUseCases: [
            "Rank for service-specific keywords in your area",
            "Build authority with optimized service and location pages",
            "Capture organic leads through strategic calls-to-action",
            "Outrank competitors in local search results",
            "Reduce dependency on paid advertising over time"
        ]
    },
    {
        id: "lead-magnets",
        title: "Lead Magnet Systems",
        description: "Automated lead magnet delivery systems including assessments, calculators, guides, and tools that provide value while capturing contact information.",
        solutionTypes: ["Assessment Tools", "ROI Calculators", "Downloadable Guides", "Quiz Funnels", "Free Tools"],
        businessUseCases: [
            "Offer free assessments that generate qualified leads",
            "Build email lists with valuable downloadable content",
            "Create interactive tools that showcase your expertise",
            "Qualify leads automatically based on their responses",
            "Nurture cold traffic into warm prospects over time"
        ]
    },
    {
        id: "booking-intake",
        title: "Booking & Intake Automation",
        description: "Streamlined booking systems and client intake forms that reduce friction, qualify leads, and get prospects on your calendar automatically.",
        solutionTypes: ["Online Booking", "Smart Intake Forms", "Calendar Integration", "Automated Reminders", "Pre-Qualification"],
        businessUseCases: [
            "Let clients book consultations 24/7 without back-and-forth",
            "Qualify leads with smart forms before they hit your calendar",
            "Reduce no-shows with automated reminder sequences",
            "Collect essential information before the first meeting",
            "Sync with your existing calendar and CRM seamlessly"
        ]
    }
];
