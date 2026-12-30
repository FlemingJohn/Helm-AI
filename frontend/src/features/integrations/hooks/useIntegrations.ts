import { useMemo, useState } from "react";
import { integrations, mcpConnectors } from "../../../shared/mock-data/integrations";
import type { Integration } from "../../../shared/types/integration";
import type { InstallFilter, InstallFilterOption, IntegrationGroup, IntegrationSection } from "../interfaces/integrations";

const installedCount = integrations.filter((integration) => integration.isInstalled).length;

const installFilterOptions: InstallFilterOption[] = [
  { value: "all", label: "All", count: integrations.length },
  { value: "installed", label: "Connected", count: installedCount },
  { value: "not_installed", label: "Not connected", count: integrations.length - installedCount },
];

const matchesInstallFilter = (integration: Integration, installFilter: InstallFilter): boolean => {
  if (installFilter === "installed") {
    return integration.isInstalled;
  }
  if (installFilter === "not_installed") {
    return !integration.isInstalled;
  }
  return true;
};

const groupIntegrations = (visibleIntegrations: Integration[]): IntegrationGroup[] => {
  const groupNames = [...new Set(visibleIntegrations.map((integration) => integration.groupName))];
  return groupNames.map((groupName) => ({
    name: groupName,
    integrations: visibleIntegrations.filter((integration) => integration.groupName === groupName),
  }));
};

export const useIntegrations = () => {
  const [section, setSection] = useState<IntegrationSection>("tools");
  const [installFilter, setInstallFilter] = useState<InstallFilter>("all");
  const [searchText, setSearchText] = useState("");

  const visibleGroups = useMemo(() => {
    const normalisedSearch = searchText.trim().toLowerCase();
    const visibleIntegrations = integrations.filter((integration) => {
      const searchableText = `${integration.name} ${integration.description}`.toLowerCase();
      const matchesSearch = normalisedSearch.length === 0 || searchableText.includes(normalisedSearch);
      return matchesSearch && matchesInstallFilter(integration, installFilter);
    });
    return groupIntegrations(visibleIntegrations);
  }, [installFilter, searchText]);

  return {
    section,
    setSection,
    installFilter,
    setInstallFilter,
    installFilterOptions,
    searchText,
    setSearchText,
    visibleGroups,
    connectors: mcpConnectors,
  };
};
