import { useNavigate } from "react-router-dom";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { useHeroPrompt } from "../../hooks/useHeroPrompt";

export const ClosingPrompt = () => {
  const navigate = useNavigate();
  const { promptText, setPromptText, submitPrompt } = useHeroPrompt();

  return (
    <div className="closing-prompt">
      <textarea
        className="closing-prompt-input"
        value={promptText}
        onChange={(event) => setPromptText(event.target.value)}
        placeholder="Describe the enquiry to hand over..."
        aria-label="Describe the enquiry"
      />
      <div className="closing-prompt-footer">
        <button type="button" className="closing-prompt-link" onClick={() => navigate("/studio")}>
          Or open the studio
        </button>
        <button type="button" className="closing-prompt-submit" aria-label="Start" onClick={submitPrompt}>
          <StudioIcon name="arrow-right" size={16} />
        </button>
      </div>
    </div>
  );
};
