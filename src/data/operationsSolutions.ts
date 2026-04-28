import { SolutionType } from "./leadGenSolutions";

export const operationsSolutions: SolutionType[] = [
    {
        id: "workflow-automation",
        title: "Workflow Automation",
        description: "Eliminate repetitive manual tasks by automating your core business workflows — from data entry to document generation to team notifications.",
        solutionTypes: ["Process Automation", "Task Routing", "Approval Flows", "Document Generation", "Team Notifications"],
        businessUseCases: [
            "Automate repetitive administrative tasks entirely",
            "Route tasks and approvals to the right people instantly",
            "Generate documents and proposals automatically",
            "Sync data between your tools and platforms",
            "Free up 10+ hours per week for revenue-generating work"
        ]
    },
    {
        id: "ai-tools",
        title: "AI-Powered Tools",
        description: "Custom AI solutions that enhance your team's capabilities — from intelligent document processing to AI assistants that handle routine client communication.",
        solutionTypes: ["AI Assistants", "Document Analysis", "Smart Responses", "Content Generation", "Data Extraction"],
        businessUseCases: [
            "Deploy AI chatbots for initial client inquiries",
            "Extract data from documents and forms automatically",
            "Generate first drafts of proposals and reports",
            "Summarize client communications intelligently",
            "Automate research and data gathering tasks"
        ]
    },
    {
        id: "reporting",
        title: "Reporting Dashboards",
        description: "Real-time dashboards that give you clear visibility into business performance, lead flow, revenue metrics, and team productivity — all in one place.",
        solutionTypes: ["KPI Dashboards", "Revenue Tracking", "Lead Analytics", "Team Performance", "Custom Reports"],
        businessUseCases: [
            "See your key business metrics at a glance",
            "Track lead-to-client conversion rates in real-time",
            "Monitor revenue trends and forecasts accurately",
            "Identify bottlenecks in your operations quickly",
            "Make data-driven decisions with confidence"
        ]
    },
    {
        id: "integrations",
        title: "System Integrations",
        description: "Connect your existing tools into a unified system — CRM, email, calendar, accounting, and more — so data flows seamlessly and nothing falls through the cracks.",
        solutionTypes: ["API Integrations", "Data Sync", "Zapier & Make Flows", "Custom Connectors", "Data Migration"],
        businessUseCases: [
            "Connect your CRM with email and calendar tools",
            "Sync client data between platforms automatically",
            "Integrate accounting software with your pipeline",
            "Build custom connections between niche industry tools",
            "Migrate from manual spreadsheets to automated systems"
        ]
    }
];
