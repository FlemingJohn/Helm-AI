import { useMemo, useState } from "react";
import { workflowRuns } from "../../../shared/mock-data/workflowRuns";
import type { RunStep, WorkflowRun } from "../../../shared/types/workflowRun";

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

export const useWorkflowRun = () => {
  const [runs, setRuns] = useState(workflowRuns);
  const [selectedRunId, setSelectedRunId] = useState(workflowRuns[0]?.id ?? "");

  const selectedRun = runs.find((run) => run.id === selectedRunId);

  const completedStepCount = useMemo(
    () => (selectedRun ? selectedRun.steps.filter((step) => step.status === "done").length : 0),
    [selectedRun],
  );

  const approveStep = (stepId: string) => {
    setRuns((currentRuns) =>
      currentRuns.map((run) => (run.id === selectedRunId ? approveStepInRun(run, stepId) : run)),
    );
  };

  return { runs, selectedRun, selectedRunId, completedStepCount, setSelectedRunId, approveStep };
};
