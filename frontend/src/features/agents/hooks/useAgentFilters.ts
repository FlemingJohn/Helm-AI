import { useMemo, useState } from "react";
import { agents } from "../../../shared/mock-data/agents";
import type { AgentOrigin } from "../../../shared/types/agent";

export const useAgentFilters = () => {
  const [searchText, setSearchText] = useState("");

  const matchingAgents = useMemo(() => {
    const normalisedSearch = searchText.trim().toLowerCase();
    return agents.filter((agent) => `${agent.name} ${agent.description}`.toLowerCase().includes(normalisedSearch));
  }, [searchText]);

  const getAgents = (origin: AgentOrigin) => matchingAgents.filter((agent) => agent.origin === origin);

  return { searchText, setSearchText, getAgents, totalCount: agents.length };
};
