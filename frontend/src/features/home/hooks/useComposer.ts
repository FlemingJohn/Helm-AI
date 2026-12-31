import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { agents } from "../../../shared/mock-data/agents";
import { composerModes, effortOptions, modelOptions } from "../../../shared/mock-data/composerOptions";
import { usageQuotas } from "../../../shared/mock-data/usageQuotas";
import { vessels } from "../../../shared/mock-data/vessels";
import type { DropdownOption } from "../../../shared/interfaces/menu";

const agentOptions: DropdownOption[] = agents
  .filter((agent) => agent.origin === "system")
  .map((agent) => ({ value: agent.id, label: agent.name, description: agent.description }));

const modeOptions: DropdownOption[] = composerModes.map((mode) => ({
  value: mode.value,
  label: mode.label,
  description: mode.description,
}));

const modelDropdownOptions: DropdownOption[] = modelOptions.map((model) => ({
  value: model.id,
  label: model.label,
  description: model.provider,
}));

const effortDropdownOptions: DropdownOption[] = effortOptions.map((effort) => ({
  value: effort.value,
  label: effort.label,
}));

const projectOptions: DropdownOption[] = vessels.map((vessel) => ({
  value: vessel.id,
  label: vessel.name,
  description: vessel.owner,
}));

const findLabel = (options: DropdownOption[], value: string): string => {
  const matchingOption = options.find((option) => option.value === value);
  return matchingOption ? matchingOption.label : "";
};

export const useComposer = () => {
  const [searchParams] = useSearchParams();
  const requestedAgentId = searchParams.get("agent") ?? "";
  const startingAgentId = agentOptions.some((option) => option.value === requestedAgentId) ? requestedAgentId : agentOptions[0]?.value ?? "";
  const [agentId, setAgentId] = useState(startingAgentId);
  const [mode, setMode] = useState("auto");
  const [modelId, setModelId] = useState(modelDropdownOptions[0]?.value ?? "");
  const [effort, setEffort] = useState("medium");
  const [projectId, setProjectId] = useState(projectOptions[0]?.value ?? "");

  const runQuota = usageQuotas.find((quota) => quota.id === "quota-runs");
  const runsLeft = runQuota ? runQuota.quota - runQuota.used : 0;

  return {
    runsLeft,
    agent: { options: agentOptions, value: agentId, label: findLabel(agentOptions, agentId), select: setAgentId },
    mode: { options: modeOptions, value: mode, label: findLabel(modeOptions, mode), select: setMode },
    model: { options: modelDropdownOptions, value: modelId, label: findLabel(modelDropdownOptions, modelId), select: setModelId },
    effort: { options: effortDropdownOptions, value: effort, label: findLabel(effortDropdownOptions, effort), select: setEffort },
    project: { options: projectOptions, value: projectId, label: findLabel(projectOptions, projectId), select: setProjectId },
  };
};
