import type { OperatingModelStage } from "../interfaces/operatingModel";

export const operatingModelStages: OperatingModelStage[] = [
  { id: "context", tabLabel: "Give it context", cardTitle: "Rate sheets, rule books, past projects", cardDescription: "Upload the files your team works from. Helm indexes them by company, department and vessel.", caption: "Context stays inside your Google Cloud project." },
  { id: "agents", tabLabel: "Agents do the work", cardTitle: "Read, extract, price, check", cardDescription: "Agents read the enquiry or drawing, pull the numbers they need and prepare a draft.", caption: "Each agent does one job and hands over to the next." },
  { id: "approval", tabLabel: "People approve", cardTitle: "Nothing leaves without a sign-off", cardDescription: "The commercial head approves quotes and the naval architect signs off rule checks.", caption: "Approvals and changes are kept in the audit trail." },
];
