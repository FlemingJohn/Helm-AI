import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { filmPromptText } from "../../content/productFilmContent";
import { useTypedText } from "../../hooks/useTypedText";

export const FilmPromptPanel = () => {
  const { containerReference, typedText, isComplete } = useTypedText(filmPromptText);

  return (
    <div ref={containerReference} className="film-prompt">
      <div className="film-prompt-main">
        <p className="film-prompt-text">
          {typedText}
          <span className="film-prompt-caret" />
        </p>
        <div className="film-prompt-toolbar">
          <span className="film-prompt-plus">
            <StudioIcon name="plus" size={14} />
          </span>
          <span className="film-prompt-select">
            <StudioIcon name="quotation" size={13} />
            Estimator
            <StudioIcon name="chevron-down" size={11} />
          </span>
          <span className="film-prompt-credits">
            Runs left: <span className="film-prompt-credits-value">40</span>
          </span>
          <span className="film-prompt-spacer" />
          <span className="film-prompt-option">
            <StudioIcon name="play" size={12} />
            Auto
            <StudioIcon name="chevron-down" size={11} />
          </span>
          <span className="film-prompt-option">
            <StudioIcon name="spark" size={12} />
            Balanced
            <StudioIcon name="chevron-down" size={11} />
          </span>
          <span className={isComplete ? "film-prompt-send film-prompt-send-ready" : "film-prompt-send"}>
            <StudioIcon name="arrow-right" size={14} />
          </span>
        </div>
      </div>
      <div className="film-prompt-context">
        <span className="film-prompt-option">
          <StudioIcon name="sheet" size={12} />
          Rate sheet: December
          <StudioIcon name="chevron-down" size={11} />
        </span>
        <span className="film-prompt-option">
          <StudioIcon name="folder" size={12} />
          Patrol boat enquiry
          <StudioIcon name="chevron-down" size={11} />
        </span>
      </div>
    </div>
  );
};
