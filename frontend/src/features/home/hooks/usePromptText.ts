import { useCallback, useState } from "react";

export const usePromptText = () => {
  const [promptText, setPromptText] = useState("");

  const pickPrompt = (prompt: string) => {
    setPromptText(prompt);
  };

  const clearPrompt = useCallback(() => {
    setPromptText("");
  }, []);

  return { promptText, setPromptText, pickPrompt, clearPrompt };
};
