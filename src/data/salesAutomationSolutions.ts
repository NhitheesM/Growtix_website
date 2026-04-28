import { SolutionType } from "./leadGenSolutions";

export const salesAutomationSolutions: SolutionType[] = [
    {
        id: "crm-setup",
        title: "CRM Setup & Integration",
        description: "Custom CRM configuration and integration that gives you a complete view of every lead and client, with automated data entry and intelligent lead scoring.",
        solutionTypes: ["CRM Configuration", "Lead Scoring", "Contact Management", "Deal Tracking", "Custom Fields & Views"],
        businessUseCases: [
            "Centralize all client communication in one place",
            "Score and prioritize leads automatically by engagement",
            "Track deal progress from inquiry to close",
            "Eliminate duplicate data entry across your tools",
            "Get real-time visibility into your sales pipeline"
        ]
    },
    {
        id: "email-sequences",
        title: "Email Sequence Automation",
        description: "Sophisticated email nurture sequences that keep your business top-of-mind, build trust, and move leads through your pipeline without manual follow-up.",
        solutionTypes: ["Drip Campaigns", "Behavior Triggers", "Segmentation", "Personalization", "Engagement Analytics"],
        businessUseCases: [
            "Follow up with every lead automatically and personally",
            "Send the right message at the right time based on behavior",
            "Re-engage cold leads with targeted reactivation campaigns",
            "Nurture referral relationships with consistent touchpoints",
            "Track which messages drive the most conversions"
        ]
    },
    {
        id: "pipeline-systems",
        title: "Pipeline & Follow-up Systems",
        description: "Structured sales pipelines with automated follow-up triggers, task assignments, and stage-based actions that ensure no lead ever falls through the cracks.",
        solutionTypes: ["Pipeline Stages", "Task Automation", "Follow-up Triggers", "Stage Actions", "Alert Notifications"],
        businessUseCases: [
            "Define clear stages from first contact to paying client",
            "Trigger automatic follow-ups when leads go quiet",
            "Assign tasks to team members based on pipeline stage",
            "Get alerts when high-value leads need attention",
            "Measure conversion rates at every pipeline stage"
        ]
    },
    {
        id: "client-onboarding",
        title: "Client Onboarding Flows",
        description: "Automated onboarding workflows that create a premium first impression, collect necessary documents, and set expectations — making clients feel valued from day one.",
        solutionTypes: ["Welcome Sequences", "Document Collection", "Contract Automation", "Project Setup", "Training Delivery"],
        businessUseCases: [
            "Deliver a consistent, premium onboarding experience",
            "Collect contracts, payments, and documents automatically",
            "Set up client portals and project workspaces instantly",
            "Send welcome packages and orientation materials",
            "Reduce time from signing to kickoff significantly"
        ]
    }
];
