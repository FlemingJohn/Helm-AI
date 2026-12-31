import { useCallback } from "react";
import { useToast } from "./useToast";

export const useCopyText = () => {
  const { showToast } = useToast();

  return useCallback(
    async (text: string, title: string) => {
      try {
        await navigator.clipboard.writeText(text);
        showToast({ tone: "success", title, description: text });
      } catch {
        showToast({ tone: "error", title: "Could not copy", description: "Your browser blocked the clipboard. Select the text and copy it instead." });
      }
    },
    [showToast],
  );
};
