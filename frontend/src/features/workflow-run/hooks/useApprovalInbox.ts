import { useState } from "react";
import { approvalItems } from "../../../shared/mock-data/approvals";

export const useApprovalInbox = () => {
  const [openApprovals, setOpenApprovals] = useState(approvalItems);

  const decideApproval = (approvalId: string) => {
    setOpenApprovals((currentApprovals) => currentApprovals.filter((approval) => approval.id !== approvalId));
  };

  return { openApprovals, decideApproval };
};
