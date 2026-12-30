import { GrainBackground } from "../../../../shared/components/GrainBackground/GrainBackground";
import { useHeroPrompt } from "../../hooks/useHeroPrompt";
import { PromptBox } from "./PromptBox";
import "../../styles/HeroSection.css";

export const HeroSection = () => {
  const { promptText, selectedSuggestionId, setPromptText, selectSuggestion, submitPrompt } = useHeroPrompt();

  return (
    <section className="hero-section" id="top">
      <GrainBackground />
      <div className="hero-section-content">
        <span className="hero-section-badge">
          <span className="hero-section-badge-tag">New</span>
          Agent studio for marine design and engineering
        </span>

        <h1 className="hero-section-headline">
          <span className="hero-section-line">Quotes, tenders and hull checks,</span>
          <span className="hero-section-line hero-section-line-second">
            run by agents you approve<span className="text-signal-stop">.</span>
          </span>
        </h1>

        <PromptBox
          promptText={promptText}
          selectedSuggestionId={selectedSuggestionId}
          onPromptTextChange={setPromptText}
          onSelectSuggestion={selectSuggestion}
          onSubmitPrompt={submitPrompt}
        />
      </div>
    </section>
  );
};
