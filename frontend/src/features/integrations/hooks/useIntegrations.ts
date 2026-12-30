import { useMemo, useState } from "react";
import { integrations as startingIntegrations, mcpConnectors } from "../../../shared/mock-data/integrations";
import { integrationGroups } from "../content/integrationGroups";
import type { GroupFilterOption, IntegrationSection } from "../interfaces/integrations";

const allGroups = "All";

const allAppsDescription = "Connected apps show which agents use them. Pick a group to see only its apps.";

export const useIntegrations = () => {
  const [integrations, setIntegrations] = useState(startingIntegrations);
  const [section, setSection] = useState<IntegrationSection>("apps");
  const [selectedGroup, setSelectedGroup] = useState(allGroups);
  const [searchText, setSearchText] = useState("");

  const connectedCount = integrations.filter((integration) => integration.isInstalled).length;

  const groupOptions: GroupFilterOption[] = [
    { value: allGroups, label: allGroups, count: integrations.length },
    ...integrationGroups.map((group) => ({
      value: group.name,
      label: group.name,
      count: integrations.filter((integration) => integration.groupName === group.name).length,
    })),
  ];

  const visibleIntegrations = useMemo(() => {
    const normalisedSearch = searchText.trim().toLowerCase();
    return integrations.filter((integration) => {
      const matchesGroup = selectedGroup === allGroups || integration.groupName === selectedGroup;
      const searchableText = `${integration.name} ${integration.description}`.toLowerCase();
      return matchesGroup && searchableText.includes(normalisedSearch);
    });
  }, [integrations, selectedGroup, searchText]);

  const selectedGroupContent = integrationGroups.find((group) => group.name === selectedGroup);

  const connectIntegration = (integrationId: string) => {
    setIntegrations((currentIntegrations) =>
      currentIntegrations.map((integration) => (integration.id === integrationId ? { ...integration, isInstalled: true, lastSyncLabel: "Connected just now" } : integration)),
    );
  };

  return {
    section,
    setSection,
    groupOptions,
    selectedGroup,
    setSelectedGroup,
    searchText,
    setSearchText,
    visibleIntegrations,
    groupDescription: selectedGroupContent?.description ?? allAppsDescription,
    connectedCount,
    totalCount: integrations.length,
    connectors: mcpConnectors,
    connectIntegration,
  };
};
