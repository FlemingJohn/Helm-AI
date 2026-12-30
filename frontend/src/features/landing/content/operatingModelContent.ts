import type { OperatingModelStage } from "../interfaces/operatingModel";

export const operatingModelStepLabels = ["Enquiry", "Context", "Pricing", "Rule check", "Review", "Sign-off"];

export const operatingModelStages: OperatingModelStage[] = [
  {
    id: "context",
    tabLabel: "People set the job",
    cardTitle: "Blast and repaint, 32 m patrol boat",
    cardDescription: "Scope, rate sheet and margin, set by you",
    caption: "You hand over the enquiry, the rate sheet to use and the margin you will accept.",
    ownerLabel: "You",
    iconName: "pencil",
    stepIndex: 0,
  },
  {
    id: "agents",
    tabLabel: "Helm does the work",
    cardTitle: "Pricing 14 line items from December rates",
    cardDescription: "Read, extract, price and check, by Helm",
    caption: "Agents read the enquiry, price each line and check it against your rules.",
    ownerLabel: "Helm",
    iconName: "spark",
    stepIndex: 2,
  },
  {
    id: "approval",
    tabLabel: "Sign-off closes the job",
    cardTitle: "Quotation ready for the commercial head",
    cardDescription: "Draft, line items and audit trail, signed by a person",
    caption: "Nothing leaves the office until a named person signs it off.",
    ownerLabel: "You",
    iconName: "shield",
    stepIndex: 5,
  },
];
