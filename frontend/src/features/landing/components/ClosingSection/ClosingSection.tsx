import { Reveal } from "../../../../shared/components/Reveal/Reveal";
import { ClosingPrompt } from "./ClosingPrompt";
import "../../styles/ClosingSection.css";

export const ClosingSection = () => (
  <section className="closing-section" id="closing">
    <div className="closing-section-glow" aria-hidden="true" />
    <Reveal className="closing-section-content">
      <p className="text-eyebrow closing-section-eyebrow">Start now</p>
      <h2 className="closing-section-title">
        <span>Hand over the enquiry.</span>
        <span className="closing-section-title-muted">
          Sign off the quote<span className="text-signal-stop">.</span>
        </span>
      </h2>
      <ClosingPrompt />
    </Reveal>
  </section>
);
