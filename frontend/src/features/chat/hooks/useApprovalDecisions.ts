import { useState } from "react";
import { useToast } from "../../../shared/hooks/useToast";
import type { ApprovalDecision } from "../interfaces/chat";

export const useApprovalDecisions = () => {
  const [decisions, setDecisions] = useState<Record<string, ApprovalDecision>>({});
  const { showToast } = useToast();

  const decide = (approvalId: string, decision: ApprovalDecision) => {
    setDecisions((currentDecisions) => ({ ...currentDecisions, [approvalId]: decision }));
    if (decision === "approved") {
      showToast({ tone: "success", title: "Approved", description: "The workflow carried on to its next step." });
      return;
    }
    showToast({ tone: "success", title: "Sent back", description: "The agent makes a new draft with your note." });
  };

  return { decisions, decide };
};
