import { GrainBackground } from "../../../../shared/components/GrainBackground/GrainBackground";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { HelmWheelMark } from "../../../../shared/components/SplashScreen/HelmWheelMark";
import { useHeroPrompt } from "../../hooks/useHeroPrompt";
import { AudienceStrip } from "./AudienceStrip";
import { HeroHeadline } from "./HeroHeadline";
import { PromptBox } from "./PromptBox";
import { WireframeCard } from "./WireframeCard";
import "../../styles/HeroSection.css";

export const HeroSection = () => {
  const { promptText, selectedSuggestionId, setPromptText, selectSuggestion, submitPrompt } = useHeroPrompt();

  return (
    <section className="hero-section" id="top">
      <GrainBackground />
      <WireframeCard position="left" />
      <WireframeCard position="bottom-left" />
      <WireframeCard position="right" />

      <div className="hero-section-content">
        <span className="hero-section-mark">
          <HelmWheelMark motion="spin" />
        </span>
        <a className="hero-section-badge" href="#platform">
          <span className="hero-section-badge-tag">New</span>
          Introducing Helm, the agent studio for marine engineering
          <StudioIcon name="arrow-right" size={13} />
        </a>

        <HeroHeadline />

        <PromptBox
          promptText={promptText}
          selectedSuggestionId={selectedSuggestionId}
          onPromptTextChange={setPromptText}
          onSelectSuggestion={selectSuggestion}
          onSubmitPrompt={submitPrompt}
        />
      </div>

      <AudienceStrip />
    </section>
  );
};
