import type { KeyboardEvent } from "react";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { promptSuggestions } from "../../content/heroContent";
import type { PromptBoxProps } from "../../interfaces/hero";

export const PromptBox = ({
  promptText,
  selectedSuggestionId,
  onPromptTextChange,
  onSelectSuggestion,
  onSubmitPrompt,
}: PromptBoxProps) => {
  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === "Enter" && !event.shiftKey) {
      event.preventDefault();
      onSubmitPrompt();
    }
  };

  return (
    <div className="prompt-box">
      <div className="prompt-box-shell">
        <textarea
          className="prompt-box-input"
          value={promptText}
          onChange={(event) => onPromptTextChange(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Describe the enquiry to hand over..."
          aria-label="Ask Helm"
        />
        <div className="prompt-box-footer">
          <span className="prompt-box-hint">
            <span className="prompt-box-keycap">Enter</span>
            to start
          </span>
          <button type="button" className="prompt-box-submit" aria-label="Start" onClick={onSubmitPrompt}>
            <StudioIcon name="arrow-right" size={16} />
          </button>
        </div>
      </div>

      <div className="prompt-box-suggestions">
        {promptSuggestions.map((suggestion) => {
          const isSelected = suggestion.id === selectedSuggestionId;
          return (
            <button
              key={suggestion.id}
              type="button"
              className={isSelected ? "prompt-box-suggestion prompt-box-suggestion-selected" : "prompt-box-suggestion"}
              onClick={() => onSelectSuggestion(suggestion)}
            >
              <StudioIcon name={suggestion.iconName} size={13} />
              {suggestion.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
