import { Reveal } from "../../../../shared/components/Reveal/Reveal";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { TexturedBackdrop } from "../../../../shared/components/TexturedBackdrop/TexturedBackdrop";
import { useAutoAdvance } from "../../../../shared/hooks/useAutoAdvance";
import { operatingModelStages, operatingModelStepLabels } from "../../content/operatingModelContent";
import { ModelCardStack } from "./ModelCardStack";
import { ModelStepLine } from "./ModelStepLine";
import "../../styles/OperatingModelSection.css";

export const OperatingModelSection = () => {
  const { activeIndex, selectIndex } = useAutoAdvance(operatingModelStages.length, 6500);
  const activeStage = operatingModelStages[activeIndex];

  return (
    <section className="operating-model-section" id="operating-model">
      <Reveal className="operating-model-heading">
        <div>
          <p className="text-eyebrow">Operating model</p>
          <h2 className="text-section-title">
            People set the job<span className="text-signal-stop">.</span>
            <br />
            Helm does the work<span className="text-signal-stop">.</span>
          </h2>
        </div>
        <a className="operating-model-link" href="#run-diagram">
          See how it works
          <StudioIcon name="arrow-right" size={14} />
        </a>
      </Reveal>

      <Reveal delayStep={1}>
        <div className="operating-model-panel">
          <TexturedBackdrop tone="teal" />
          <ModelStepLine stepLabels={operatingModelStepLabels} activeStepIndex={activeStage?.stepIndex ?? 0} />

          <div className="operating-model-centre">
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

            <ModelCardStack stages={operatingModelStages} activeIndex={activeIndex} />

            <p key={activeStage?.id} className="operating-model-caption">
              {activeStage?.caption}
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
};
