import { useState } from "react";

export const usePromptText = () => {
  const [promptText, setPromptText] = useState("");

  const pickPrompt = (prompt: string) => {
    setPromptText(prompt);
  };

  return { promptText, setPromptText, pickPrompt };
};
