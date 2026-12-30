import { approvalItems } from "../../../shared/mock-data/approvals";
import { workflowRuns } from "../../../shared/mock-data/workflowRuns";
import type { ApprovalItem } from "../../../shared/types/approval";
import type { WorkflowRun } from "../../../shared/types/workflowRun";
import type { WaitingItem } from "../interfaces/home";

const approvalToWaitingItem = (approval: ApprovalItem): WaitingItem => {
  const isQuotation = approval.kind === "quotation";
  return {
    id: approval.id,
    kind: isQuotation ? "Quote to approve" : "Report to sign off",
    title: approval.title,
    detail: `Waiting on ${approval.approver}`,
    path: isQuotation ? "/studio/quotations" : "/studio/hull-checks",
    iconName: isQuotation ? "quotation" : "hull",
    isLive: false,
  };
};

const runToWaitingItem = (run: WorkflowRun): WaitingItem => {
  const doneStepCount = run.steps.filter((step) => step.status === "done").length;
  return {
    id: run.id,
    kind: "Live run",
    title: run.workflowName,
    detail: `${doneStepCount} of ${run.steps.length} steps done`,
    path: "/studio/runs",
    iconName: "run",
    isLive: true,
  };
};

export const useWaitingItems = () => {
  const approvalWaitingItems = approvalItems.map(approvalToWaitingItem);
  const liveRun = workflowRuns.find((run) => run.steps.some((step) => step.status === "running"));
  const liveWaitingItems = liveRun ? [runToWaitingItem(liveRun)] : [];

  return { waitingItems: [...approvalWaitingItems, ...liveWaitingItems] };
};
