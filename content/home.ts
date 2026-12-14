/** Homepage copy. One place, so it can be reviewed as plain text. */

export const homeNav = [
  { label: "Why Kelcis", href: "/#why-kelcis" },
  { label: "How we work", href: "/#how-we-work" },
  { label: "Engagement", href: "/#engagement" },
  { label: "Capabilities", href: "/#capabilities" },
  { label: "FAQ", href: "/#faq" },
  { label: "Contact", href: "/#contact" },
] as const;

export const bookCall = { label: "Book a call", href: "/#contact" } as const;

export const hero = {
  eyebrow: "Service operations, run properly",
  title: "Service operations that actually work.",
  sub: "Implementation, integrations, automation and ongoing support for companies in the GCC. We build it, then we stay.",
  secondary: { label: "See how we work", href: "/#how-we-work" },
} as const;

export const whySection = {
  eyebrow: "Why Kelcis",
  title: "Built around how the work really runs.",
} as const;

export const whyCards = [
  {
    label: "Approach",
    title: "Process first, tools second.",
    body: "We map the work before we touch a setting. The tools follow.",
  },
  {
    label: "Delivery",
    title: "Five stages, no surprises.",
    body: "You see where the project stands at every stage.",
    visual: "tracker",
  },
  {
    label: "Ownership",
    title: "The people who scope it deliver it.",
    body: "No handover to a different team once the contract is signed.",
  },
  {
    label: "Flow",
    title: "Every enquiry gets an owner.",
    body: "Nothing sits in a shared inbox waiting for someone to notice.",
    visual: "flow",
  },
  {
    label: "Your systems",
    title: "We work with what you have.",
    body: "Your existing tools stay unless there is a real reason to change them.",
  },
  {
    label: "After go-live",
    title: "We stay after launch.",
    body: "Support does not end at go-live. We run it until it is quiet.",
  },
] as const;

export const trackerStages = [
  "Discover",
  "Configure",
  "Integrate",
  "Test",
  "Go-live",
] as const;

export const flowStages = ["Enquiry", "Ticket", "Owner", "Resolved"] as const;

export const processSection = {
  eyebrow: "How we work",
  title: "Five steps. Plain ones.",
} as const;

export const processSteps = [
  {
    number: "01",
    title: "Listen",
    body: "We watch how the work really happens before we plan anything.",
  },
  {
    number: "02",
    title: "Design",
    body: "A written plan with scope, timeline and price.",
  },
  {
    number: "03",
    title: "Build",
    body: "We build in your environment. You see progress every week.",
  },
  {
    number: "04",
    title: "Run",
    body: "We take on the day-to-day until it is stable.",
  },
  {
    number: "05",
    title: "Improve",
    body: "We review the numbers with you and keep tightening.",
  },
] as const;

export const midCta = {
  title: "Tell us what is broken.",
  sub: "We will tell you how we would fix it.",
} as const;

export const engagementSection = {
  eyebrow: "Engagement",
  title: "Three ways to work with us.",
} as const;

export const engagementModels = [
  {
    label: "Project",
    title: "Fixed-scope project",
    body: "One problem, one scope, one price. Suits a rollout or a rescue.",
    featured: false,
  },
  {
    label: "Retainer",
    title: "Managed support, monthly",
    body: "We run your service operation each month, against response times we agree up front.",
    featured: true,
  },
  {
    label: "Dedicated",
    title: "Dedicated delivery",
    body: "A technical team behind agencies and partners who deliver to their own clients.",
    featured: false,
  },
] as const;

export const capabilitiesSection = {
  eyebrow: "Capabilities",
  title: "What we do.",
} as const;

export const capabilityCards = [
  {
    slug: "managed-services",
    title: "Managed Services",
    body: "Your service operation, run by people who own the outcome.",
    tags: ["SLAs", "Queues", "Escalations", "Reporting", "Reviews"],
  },
  {
    slug: "customer-support",
    title: "Customer Support",
    body: "Front-line support that treats every ticket as your reputation.",
    tags: ["Email", "WhatsApp", "Triage", "Knowledge base"],
  },
  {
    slug: "integrations",
    title: "Bespoke Integrations",
    body: "Custom connections between the systems you already trust.",
    tags: ["APIs", "Webhooks", "CRM", "Middleware", "n8n"],
  },
  {
    slug: "automation",
    title: "Workflow Automation",
    body: "The routine, removed. Processes that run themselves.",
    tags: ["Workflows", "Routing", "Approvals", "Notifications", "n8n"],
  },
  {
    slug: "customer-success",
    title: "Customer Success",
    body: "Adoption and renewals, managed as a discipline.",
    tags: ["Onboarding", "Health checks", "Renewals", "Reviews"],
  },
] as const;

export const audienceSection = {
  eyebrow: "Who it is for",
  title: "Who we work with.",
} as const;

export const audience = [
  {
    title: "Growing SMEs",
    body: "You have outgrown shared inboxes and spreadsheets. We add structure without the weight.",
  },
  {
    title: "IT and operations teams",
    body: "You own the platform but not the time. We take the build and the backlog.",
  },
  {
    title: "Agencies",
    body: "You need a technical team behind you. We deliver quietly and stay out of your way.",
  },
] as const;

export const platformsSection = {
  eyebrow: "Platforms",
  title: "Platforms we work with.",
  note: "Product names belong to their owners. Kelcis is independent and not affiliated with any of them.",
} as const;

export const platforms = [
  "Freshservice",
  "Freshdesk",
  "Freshsales",
  "WhatsApp Business",
  "n8n",
  "REST APIs",
  "Webhooks",
  "Your own stack",
] as const;

export const commitmentsSection = {
  eyebrow: "Our commitments",
  title: "What you can hold us to.",
} as const;

export const commitments = [
  "We reply within one business day.",
  "Fixed scope means fixed price.",
  "The people who scope it deliver it.",
  "Support continues after go-live.",
  "Your accounts and data stay yours.",
] as const;

export const region = {
  eyebrow: "Serving the GCC",
  countries: [
    "UAE",
    "Saudi Arabia",
    "Qatar",
    "Bahrain",
    "Oman",
    "Kuwait",
  ],
} as const;

export const faqSection = {
  eyebrow: "FAQ",
  title: "Questions we get asked.",
} as const;

export const faq = [
  {
    q: "How does pricing work?",
    a: "Projects are fixed scope and fixed price, agreed before we start. Managed support is a monthly fee for a scope we agree.",
  },
  {
    q: "How long does a project take?",
    a: "It depends on scope. You get a timeline in writing before anything begins.",
  },
  {
    q: "What happens after go-live?",
    a: "We stay close through the first weeks. After that you can move to managed support or run it yourselves, with full documentation.",
  },
  {
    q: "Can you work with our existing tools?",
    a: "Yes. We start with what you have. We only suggest change when there is a clear reason.",
  },
  {
    q: "Who owns the accounts?",
    a: "You do. Accounts, licences and data stay in your name. We work with access you grant and you can remove.",
  },
  {
    q: "Do you work with agencies?",
    a: "Yes. We can work behind your team on your clients' projects, under your brand if you prefer.",
  },
  {
    q: "How do we start?",
    a: "Send a short note or book a call. We listen first, then send a written proposal.",
  },
] as const;

export const closing = {
  eyebrow: "Contact",
  title: "Let's talk about your service operations.",
  sub: "Send a note. We reply within one business day.",
} as const;

export const footerTagline = "Quiet execution for service operations.";
