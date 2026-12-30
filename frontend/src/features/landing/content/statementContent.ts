import type { ValuePoint } from "../interfaces/statement";

export const statementText =
  "Your estimators, bid team and naval architects already know the work. Helm gives each of them agents that do the reading, the pricing and the rule checks, and stops for a person before anything leaves the office.";

export const valuePoints: ValuePoint[] = [
  { id: "own-data", title: "Built on your own data", description: "Rates come from the Excel sheets your team already keeps, not a generic price list.", iconName: "sheet" },
  { id: "approvals", title: "A person approves every output", description: "Quotes and compliance reports wait at an approval gate until the right person signs off.", iconName: "shield" },
  { id: "audit", title: "Every step is on record", description: "Each run keeps its inputs, decisions and costs, so you can see why a number came out the way it did.", iconName: "history" },
];
