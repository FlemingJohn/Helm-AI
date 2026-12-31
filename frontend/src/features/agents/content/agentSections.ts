import type { AgentSectionContent } from "../interfaces/agents";

export const agentSections: AgentSectionContent[] = [
  {
    origin: "system",
    title: "System agents",
    description: "Made and kept up to date by Helm",
  },
  {
    origin: "custom",
    title: "Custom agents",
    description: "Built by your team",
  },
];
