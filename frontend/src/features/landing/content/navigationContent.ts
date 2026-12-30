import type { NavigationEntry } from "../interfaces/navigation";

export const navigationEntries: NavigationEntry[] = [
  {
    id: "platform",
    label: "Platform",
    menu: {
      layout: "platform",
      groups: [
        {
          label: "Platform",
          items: [
            { title: "Platform overview", description: "Everything it takes to run estimating on AI.", iconName: "grid", targetId: "platform" },
            { title: "Helm Studio", description: "Runs, approvals and evidence.", iconName: "layers", targetId: "platform" },
            { title: "Agents and workflows", description: "Workflow studio and saved agents.", iconName: "graph", targetId: "run-diagram" },
            { title: "Approvals", description: "Named sign-off before anything goes out.", iconName: "shield", targetId: "operating-model" },
            { title: "Context library", description: "Rate sheets and rules, captured once.", iconName: "book", targetId: "platform" },
            { title: "Delivery insight", description: "Turnaround, win rate and cost.", iconName: "chart", targetId: "stat" },
            { title: "Run sandbox", description: "Sandboxed, scoped, always on.", iconName: "cube", targetId: "security" },
          ],
        },
        {
          label: "Integrations",
          items: [
            { title: "Excel rate sheets", iconName: "sheet", targetId: "integrations" },
            { title: "Email enquiries", iconName: "mail", targetId: "integrations" },
            { title: "Google Drive", iconName: "folder", targetId: "integrations" },
            { title: "Google Cloud", iconName: "cloud", targetId: "integrations" },
            { title: "Tender portals", iconName: "globe", targetId: "integrations" },
            { title: "Drawings", iconName: "drawing", targetId: "integrations" },
          ],
        },
      ],
      preview: {
        variant: "workflow",
        title: "Platform overview",
        description: "Everything it takes to run estimating on AI.",
        actionLabel: "Explore",
        targetId: "platform",
        tone: "steel",
      },
    },
  },
  {
    id: "agents",
    label: "Agents",
    menu: {
      layout: "agents",
      groups: [
        {
          label: "By job",
          items: [
            { title: "Price an enquiry", description: "Quotes wait days for someone to cost them.", iconName: "quotation", targetId: "agents" },
            { title: "Find the right tenders", description: "Portals are read by hand every morning.", iconName: "tender", targetId: "agents" },
            { title: "Check hull and structure", description: "Rule checks hold up every drawing revision.", iconName: "hull", targetId: "agents" },
            { title: "Revise a quotation", description: "Rates change and old quotes go stale.", iconName: "retry", targetId: "templates" },
            { title: "Prepare bid documents", description: "The same documents are gathered for every bid.", iconName: "folder", targetId: "templates" },
            { title: "Review a drawing set", description: "We need a quick read on drawings we inherited.", iconName: "drawing", targetId: "templates" },
            { title: "Estimate steel weight", description: "Weight takeoffs are redone for every revision.", iconName: "scale", targetId: "templates" },
            { title: "Answer class queries", description: "Class comments sit unanswered for weeks.", iconName: "message", targetId: "templates" },
          ],
        },
      ],
      preview: {
        variant: "stages",
        title: "Ready-to-run agents for every stage",
        actionLabel: "All agents",
        targetId: "agents",
        tone: "wine",
      },
    },
  },
  {
    id: "why",
    label: "Why Helm",
    menu: {
      layout: "why",
      groups: [],
      audiences: [
        { id: "yards", title: "Design offices", description: "Quote faster without adding estimators.", tone: "steel", iconName: "anchor" },
        { id: "bid-teams", title: "Bid teams", description: "See every tender that fits, every morning.", tone: "teal", iconName: "tender" },
        { id: "architects", title: "Naval architects", description: "Hand over the rule checks and review the findings.", tone: "wine", iconName: "hull" },
        { id: "owners", title: "Owners and managers", description: "Approvals, cost and audit in one place.", tone: "slate", iconName: "shield" },
      ],
      trustBadges: [
        { title: "Your Google Cloud", description: "Runs in your own project", iconName: "cloud" },
        { title: "Named approvers", description: "Nothing sent without sign-off", iconName: "shield" },
        { title: "Every step recorded", description: "Inputs, decisions and cost", iconName: "history" },
        { title: "No training on your data", description: "Your rates stay yours", iconName: "eye-off" },
        { title: "Your own rate sheets", description: "Excel in, quotes out", iconName: "sheet" },
      ],
    },
  },
  { id: "workflows", label: "Workflows", targetId: "templates" },
  { id: "docs", label: "Docs", targetId: "run-diagram" },
  { id: "pricing", label: "Pricing", targetId: "closing" },
  {
    id: "resources",
    label: "Resources",
    menu: {
      layout: "resources",
      groups: [
        {
          label: "Learn",
          items: [
            { title: "Glossary", iconName: "book", targetId: "faq" },
            { title: "Compare", iconName: "compare", targetId: "faq" },
          ],
        },
        {
          label: "Company",
          items: [
            { title: "Blog", iconName: "news", targetId: "faq" },
            { title: "Changelog", iconName: "history", targetId: "faq" },
            { title: "Trust centre", iconName: "shield", targetId: "security" },
          ],
        },
        {
          label: "Get in touch",
          items: [{ title: "Contact", iconName: "mail", targetId: "closing" }],
        },
      ],
      articles: [
        { title: "What changes for an estimator when agents price the job", tone: "teal" },
        { title: "Why every quote still needs a named approver", tone: "wine" },
        { title: "Reading class rules clause by clause", tone: "steel" },
      ],
    },
  },
];
