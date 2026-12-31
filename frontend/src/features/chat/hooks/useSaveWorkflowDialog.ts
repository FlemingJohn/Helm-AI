import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useToast } from "../../../shared/hooks/useToast";
import type { ChatSaveWorkflowBlock } from "../../../shared/types/chat";

export const useSaveWorkflowDialog = () => {
  const [openBlock, setOpenBlock] = useState<ChatSaveWorkflowBlock>();
  const navigate = useNavigate();
  const { showToast } = useToast();

  const closeDialog = () => setOpenBlock(undefined);

  const saveWorkflow = () => {
    if (openBlock) {
      showToast({ tone: "success", title: "Workflow saved", description: `${openBlock.workflowName} runs on every new enquiry from now on.` });
    }
    closeDialog();
  };

  const editWorkflow = () => {
    closeDialog();
    navigate("/studio/workflows/editor");
  };

  return { openBlock, openDialog: setOpenBlock, closeDialog, saveWorkflow, editWorkflow };
};
