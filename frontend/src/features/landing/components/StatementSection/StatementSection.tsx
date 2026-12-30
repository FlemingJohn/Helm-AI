import { Reveal } from "../../../../shared/components/Reveal/Reveal";
import type { RevealDelayStep } from "../../../../shared/interfaces/reveal";
import { statementText, valuePoints } from "../../content/statementContent";
import { useScrollWordHighlight } from "../../hooks/useScrollWordHighlight";
import { ValueCard } from "./ValueCard";
import "../../styles/StatementSection.css";

const statementWords = statementText.split(" ");
const valueCardDelaySteps: RevealDelayStep[] = [0, 1, 2];

export const StatementSection = () => {
  const { paragraphReference, highlightedWordCount } = useScrollWordHighlight(statementWords.length);

  return (
    <section className="statement-section">
      <p ref={paragraphReference} className="statement-section-text">
        {statementWords.map((word, index) => (
          <span
            key={`${word}-${index}`}
            className={index < highlightedWordCount ? "statement-word statement-word-lit" : "statement-word"}
          >
            {word}{" "}
          </span>
        ))}
      </p>

      <div className="statement-section-values">
        {valuePoints.map((valuePoint, index) => (
          <Reveal key={valuePoint.id} delayStep={valueCardDelaySteps[index] ?? 0}>
            <ValueCard valuePoint={valuePoint} />
          </Reveal>
        ))}
      </div>
    </section>
  );
};
