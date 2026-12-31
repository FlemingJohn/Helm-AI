import { useState } from "react";
import { chatThreads } from "../../../shared/mock-data/chatThreads";
import type { DropdownOption } from "../../../shared/interfaces/menu";
import { chatGroupOrder, chatGroupTitles } from "../content/chatGroups";

const allAgentsValue = "all";

const agentNames = [...new Set(chatThreads.map((thread) => thread.agentName))];

const agentOptions: DropdownOption[] = [
  { value: allAgentsValue, label: "All agents" },
  ...agentNames.map((agentName) => ({ value: agentName, label: agentName })),
];

export const useAllChats = () => {
  const [searchText, setSearchText] = useState("");
  const [agentFilter, setAgentFilter] = useState(allAgentsValue);
  const query = searchText.trim().toLowerCase();

  const matchingThreads = chatThreads.filter((thread) => {
    const matchesAgent = agentFilter === allAgentsValue || thread.agentName === agentFilter;
    const searchableText = `${thread.title} ${thread.projectName} ${thread.agentName}`.toLowerCase();
    return matchesAgent && searchableText.includes(query);
  });

  const groups = chatGroupOrder
    .map((group) => ({ id: group, title: chatGroupTitles[group], threads: matchingThreads.filter((thread) => thread.group === group) }))
    .filter((group) => group.threads.length > 0);

  const selectedAgentLabel = agentOptions.find((option) => option.value === agentFilter)?.label ?? "All agents";

  return { searchText, setSearchText, agentFilter, setAgentFilter, agentOptions, selectedAgentLabel, groups };
};
