import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { PromptSuggestion } from "../interfaces/hero";

export const useHeroPrompt = () => {
  const navigate = useNavigate();
  const [promptText, setPromptText] = useState("");
  const [selectedSuggestionId, setSelectedSuggestionId] = useState<string | null>(null);

  const selectSuggestion = (suggestion: PromptSuggestion) => {
    setSelectedSuggestionId(suggestion.id);
    setPromptText(suggestion.promptText);
  };

  const submitPrompt = () => {
    const trimmedPrompt = promptText.trim().toLowerCase();

    if (trimmedPrompt.includes("tender")) {
      navigate("/studio/tenders");
      return;
    }

    if (trimmedPrompt.includes("check") || trimmedPrompt.includes("drawing")) {
      navigate("/studio/hull-checks");
      return;
    }

    navigate("/studio/quotations");
  };

  return { promptText, selectedSuggestionId, setPromptText, selectSuggestion, submitPrompt };
};
