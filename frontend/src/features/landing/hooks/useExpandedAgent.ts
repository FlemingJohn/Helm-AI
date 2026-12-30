import { useState } from "react";

export const useExpandedAgent = (initialAgentId: string) => {
  const [expandedAgentId, setExpandedAgentId] = useState(initialAgentId);

  const expandAgent = (agentId: string) => {
    setExpandedAgentId(agentId);
  };

  return { expandedAgentId, expandAgent };
};
