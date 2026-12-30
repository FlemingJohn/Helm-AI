import type { AgentSectionContent } from "../interfaces/agents";

export const agentSections: AgentSectionContent[] = [
  {
    origin: "system",
    title: "System agents",
    description: "Made and kept up to date by Helm. Use them as they are, or copy one to make your own.",
  },
  {
    origin: "custom",
    title: "Custom agents",
    description: "Built by your team from a system agent, with your own instructions, tools and rate sheets.",
  },
];
