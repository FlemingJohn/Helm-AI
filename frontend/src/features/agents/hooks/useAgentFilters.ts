import { useMemo, useState } from "react";
import { agents } from "../../../shared/mock-data/agents";
import type { AgentOrigin } from "../../../shared/types/agent";
import type { AgentOriginOption } from "../interfaces/agents";

const countAgents = (origin: AgentOrigin): number => agents.filter((agent) => agent.origin === origin).length;

const originOptions: AgentOriginOption[] = [
  { value: "system", label: "System", count: countAgents("system") },
  { value: "custom", label: "Custom", count: countAgents("custom") },
];

export const useAgentFilters = () => {
  const [selectedOrigin, setSelectedOrigin] = useState<AgentOrigin>("system");
  const [searchText, setSearchText] = useState("");

  const visibleAgents = useMemo(() => {
    const normalisedSearch = searchText.trim().toLowerCase();
    return agents.filter((agent) => {
      const matchesOrigin = agent.origin === selectedOrigin;
      const searchableText = `${agent.name} ${agent.description}`.toLowerCase();
      const matchesSearch = normalisedSearch.length === 0 || searchableText.includes(normalisedSearch);
      return matchesOrigin && matchesSearch;
    });
  }, [selectedOrigin, searchText]);

  return { originOptions, selectedOrigin, searchText, visibleAgents, setSelectedOrigin, setSearchText };
};
