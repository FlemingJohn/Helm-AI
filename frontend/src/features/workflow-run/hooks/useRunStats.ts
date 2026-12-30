import { useMemo } from "react";
import { getRunState } from "../../../shared/formatters/formatRunStatus";
import type { WorkflowRun } from "../../../shared/types/workflowRun";
import type { RunStatsSummary } from "../interfaces/workflowRun";

const getDay = (isoDate: string): string => isoDate.slice(0, 10);

export const useRunStats = (runs: WorkflowRun[]): RunStatsSummary =>
  useMemo(() => {
    const latestDay = runs.map((run) => getDay(run.startedOn)).toSorted().at(-1) ?? "";
    const runsToday = runs.filter((run) => getDay(run.startedOn) === latestDay);
    const waitingRuns = runs.filter((run) => getRunState(run) === "waiting_for_approval").toSorted((first, second) => first.startedOn.localeCompare(second.startedOn));
    const failedRuns = runs.filter((run) => getRunState(run) === "failed");

    return {
      runningCount: runs.filter((run) => getRunState(run) === "running").length,
      waitingCount: waitingRuns.length,
      doneTodayCount: runsToday.filter((run) => getRunState(run) === "done").length,
      failedCount: failedRuns.length,
      spentTodayInRupees: runsToday.reduce((total, run) => total + run.costInRupees, 0),
      oldestWaitingName: waitingRuns[0]?.workflowName ?? "",
      failedRunName: failedRuns[0]?.workflowName ?? "",
    };
  }, [runs]);
