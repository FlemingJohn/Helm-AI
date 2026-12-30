import type { NavigationEntry } from "../interfaces/navigation";

export const navigationEntries: NavigationEntry[] = [
  {
    id: "platform",
    label: "Platform",
    menuItems: [
      { title: "Operating model", description: "How agents, people and approvals work together", targetId: "operating-model" },
      { title: "How every run works", description: "Five steps from enquiry to approved output", targetId: "run-diagram" },
    ],
  },
  {
    id: "agents",
    label: "Agents",
    menuItems: [
      { title: "Quotation Copilot", description: "Priced quotes from your own material rate sheets", targetId: "agents" },
      { title: "Tender Scout", description: "Daily shortlist of tenders that fit your work", targetId: "agents" },
      { title: "Hull Rule Check", description: "Drawings checked against the class rule book", targetId: "agents" },
    ],
  },
  { id: "faq", label: "FAQ", targetId: "faq" },
];
