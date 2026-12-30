import { useState } from "react";
import { approvalItems } from "../../../shared/mock-data/approvals";

export const useApprovalInbox = () => {
  const [openApprovals, setOpenApprovals] = useState(approvalItems);
  const [selectedApprovalId, setSelectedApprovalId] = useState(approvalItems[0]?.id ?? "");

  const decideApproval = (approvalId: string) => {
    const remainingApprovals = openApprovals.filter((approval) => approval.id !== approvalId);
    setOpenApprovals(remainingApprovals);
    setSelectedApprovalId(remainingApprovals[0]?.id ?? "");
  };

  return { openApprovals, selectedApprovalId, setSelectedApprovalId, decideApproval };
};
