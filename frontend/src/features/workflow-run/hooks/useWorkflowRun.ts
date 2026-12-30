import { useMemo, useState } from "react";
import { getRunState } from "../../../shared/formatters/formatRunStatus";
import { workflowRuns } from "../../../shared/mock-data/workflowRuns";
import type { RunStep, WorkflowRun } from "../../../shared/types/workflowRun";
import type { RunStateFilter, RunStateOption } from "../interfaces/workflowRun";

const stateLabels: Record<RunStateFilter, string> = {
  all: "All",
  running: "Running",
  waiting_for_approval: "Waiting",
  done: "Done",
  failed: "Failed",
};

const stateOrder: RunStateFilter[] = ["all", "running", "waiting_for_approval", "done", "failed"];

const approveStepInRun = (run: WorkflowRun, stepId: string): WorkflowRun => {
  const approvedStepIndex = run.steps.findIndex((step) => step.id === stepId);
  const updatedSteps = run.steps.map((step, index): RunStep => {
    if (index === approvedStepIndex) {
      return { ...step, status: "done", detail: "Approved by a person" };
    }
    if (index === approvedStepIndex + 1 && step.status === "waiting") {
      return { ...step, status: "running" };
    }
    return step;
  });
  return { ...run, steps: updatedSteps };
};

const sendBackStepInRun = (run: WorkflowRun, stepId: string): WorkflowRun => {
  const updatedSteps = run.steps.map((step): RunStep => (step.id === stepId ? { ...step, status: "waiting", detail: "Sent back for changes" } : step));
  return { ...run, steps: updatedSteps };
};

const retryFailedSteps = (run: WorkflowRun): WorkflowRun => {
  const updatedSteps = run.steps.map((step): RunStep => (step.status === "failed" ? { ...step, status: "running", detail: "Trying again" } : step));
  return { ...run, steps: updatedSteps };
};

export const useWorkflowRun = () => {
  const [runs, setRuns] = useState(workflowRuns);
  const [selectedRunId, setSelectedRunId] = useState("");
  const [selectedState, setSelectedState] = useState<RunStateFilter>("all");
  const [searchText, setSearchText] = useState("");

  const stateOptions: RunStateOption[] = useMemo(
    () =>
      stateOrder.map((state) => ({
        value: state,
        label: stateLabels[state],
        count: state === "all" ? runs.length : runs.filter((run) => getRunState(run) === state).length,
      })),
    [runs],
  );

  const visibleRuns = useMemo(() => {
    const normalisedSearch = searchText.trim().toLowerCase();
    return runs.filter((run) => {
      const matchesState = selectedState === "all" || getRunState(run) === selectedState;
      const searchableText = `${run.workflowName} ${run.projectName}`.toLowerCase();
      return matchesState && searchableText.includes(normalisedSearch);
    });
  }, [runs, selectedState, searchText]);

  const selectedRun = runs.find((run) => run.id === selectedRunId);

  const updateSelectedRun = (changeRun: (run: WorkflowRun) => WorkflowRun) => {
    setRuns((currentRuns) => currentRuns.map((run) => (run.id === selectedRunId ? changeRun(run) : run)));
  };

  return {
    runs,
    visibleRuns,
    selectedRun,
    selectedRunId,
    stateOptions,
    selectedState,
    searchText,
    setSelectedRunId,
    setSelectedState,
    setSearchText,
    closeRun: () => setSelectedRunId(""),
    approveStep: (stepId: string) => updateSelectedRun((run) => approveStepInRun(run, stepId)),
    sendBackStep: (stepId: string) => updateSelectedRun((run) => sendBackStepInRun(run, stepId)),
    retryRun: () => updateSelectedRun(retryFailedSteps),
  };
};
