import { useState } from "react";
import type { PendingDecision } from "../interfaces/workflowRun";

export const usePendingDecision = () => {
  const [pendingDecision, setPendingDecision] = useState<PendingDecision>();

  const confirmDecision = () => {
    pendingDecision?.onDecided();
    setPendingDecision(undefined);
  };

  return {
    pendingDecision,
    askForDecision: setPendingDecision,
    confirmDecision,
    cancelDecision: () => setPendingDecision(undefined),
  };
};
