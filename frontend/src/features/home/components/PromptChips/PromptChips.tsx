import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { PromptChipsProps } from "../../interfaces/home";
import "../../styles/PromptChips.css";

export const PromptChips = ({ suggestions, onPick }: PromptChipsProps) => (
  <div className="prompt-chips">
    {suggestions.map((suggestion) => (
      <button key={suggestion.id} type="button" className="prompt-chip" onClick={() => onPick(suggestion.prompt)}>
        <StudioIcon name="spark" size={14} />
        {suggestion.label}
      </button>
    ))}
  </div>
);
