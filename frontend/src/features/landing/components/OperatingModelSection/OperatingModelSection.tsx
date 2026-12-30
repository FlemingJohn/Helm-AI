import { Reveal } from "../../../../shared/components/Reveal/Reveal";
import { useAutoAdvance } from "../../../../shared/hooks/useAutoAdvance";
import { operatingModelStages } from "../../content/operatingModelContent";
import { ModelCardStack } from "./ModelCardStack";
import "../../styles/OperatingModelSection.css";

export const OperatingModelSection = () => {
  const { activeIndex, selectIndex } = useAutoAdvance(operatingModelStages.length, 6500);
  const activeStage = operatingModelStages[activeIndex];

  return (
    <section className="operating-model-section" id="operating-model">
      <Reveal className="operating-model-heading">
        <p className="text-eyebrow">Operating model</p>
        <h2 className="text-section-title">
          Agents do the reading and pricing.
          <br />
          People make the call<span className="text-signal-stop">.</span>
        </h2>
      </Reveal>

      <Reveal delayStep={1}>
        <div className="operating-model-panel">
          <div className="operating-model-tabs" role="tablist">
            {operatingModelStages.map((stage, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={stage.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  className={isActive ? "operating-model-tab operating-model-tab-active" : "operating-model-tab"}
                  onClick={() => selectIndex(index)}
                >
                  {stage.tabLabel}
                </button>
              );
            })}
          </div>

          <div className="operating-model-progress">
            {operatingModelStages.map((stage, index) => (
              <span key={stage.id} className="operating-model-progress-track">
                {index === activeIndex ? <span key={activeIndex} className="operating-model-progress-fill" /> : null}
                {index < activeIndex ? <span className="operating-model-progress-done" /> : null}
              </span>
            ))}
          </div>

          <ModelCardStack stages={operatingModelStages} activeIndex={activeIndex} />

          <p className="operating-model-caption">{activeStage?.caption}</p>
        </div>
      </Reveal>
    </section>
  );
};
