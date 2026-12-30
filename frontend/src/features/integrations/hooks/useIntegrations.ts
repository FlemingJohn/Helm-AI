import { useMemo, useState } from "react";
import { integrations as startingIntegrations, mcpConnectors } from "../../../shared/mock-data/integrations";
import type { Integration } from "../../../shared/types/integration";
import { integrationGroups } from "../content/integrationGroups";
import type { InstallFilter, InstallFilterOption, IntegrationGroup, IntegrationSection } from "../interfaces/integrations";

const matchesInstallFilter = (integration: Integration, installFilter: InstallFilter): boolean => {
  if (installFilter === "installed") {
    return integration.isInstalled;
  }
  if (installFilter === "not_installed") {
    return !integration.isInstalled;
  }
  return true;
};

export const useIntegrations = () => {
  const [integrations, setIntegrations] = useState(startingIntegrations);
  const [section, setSection] = useState<IntegrationSection>("apps");
  const [installFilter, setInstallFilter] = useState<InstallFilter>("all");
  const [searchText, setSearchText] = useState("");

  const connectedCount = integrations.filter((integration) => integration.isInstalled).length;

  const installFilterOptions: InstallFilterOption[] = [
    { value: "all", label: "All", count: integrations.length },
    { value: "installed", label: "Connected", count: connectedCount },
    { value: "not_installed", label: "Not connected", count: integrations.length - connectedCount },
  ];

  const visibleGroups = useMemo<IntegrationGroup[]>(() => {
    const normalisedSearch = searchText.trim().toLowerCase();
    const visibleIntegrations = integrations.filter((integration) => {
      const searchableText = `${integration.name} ${integration.description}`.toLowerCase();
      return searchableText.includes(normalisedSearch) && matchesInstallFilter(integration, installFilter);
    });
    return integrationGroups
      .map((content) => ({ content, integrations: visibleIntegrations.filter((integration) => integration.groupName === content.name) }))
      .filter((group) => group.integrations.length > 0);
  }, [integrations, installFilter, searchText]);

  const connectIntegration = (integrationId: string) => {
    setIntegrations((currentIntegrations) =>
      currentIntegrations.map((integration) => (integration.id === integrationId ? { ...integration, isInstalled: true, lastSyncLabel: "Connected just now" } : integration)),
    );
  };

  return {
    section,
    setSection,
    installFilter,
    setInstallFilter,
    installFilterOptions,
    searchText,
    setSearchText,
    visibleGroups,
    connectedCount,
    totalCount: integrations.length,
    connectors: mcpConnectors,
    connectIntegration,
  };
};
