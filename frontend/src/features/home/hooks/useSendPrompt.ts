import { useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { useFilePicker } from "../../../shared/hooks/useFilePicker";
import { useToast } from "../../../shared/hooks/useToast";

export const useSendPrompt = (clearPrompt: () => void) => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const sendPrompt = useCallback(
    (agentLabel: string) => {
      showToast({ tone: "success", title: "Run started", description: `${agentLabel} is planning the work. You can follow each step in Runs.` });
      clearPrompt();
      navigate("/studio/runs");
    },
    [clearPrompt, navigate, showToast],
  );

  const attachFiles = useFilePicker(
    useCallback(
      (fileNames: string[]) => {
        showToast({ tone: "success", title: fileNames.length === 1 ? "File attached" : `${fileNames.length} files attached`, description: fileNames.join(", ") });
      },
      [showToast],
    ),
  );

  return { sendPrompt, attachFiles };
};
