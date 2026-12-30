import type { ModelStepLineProps } from "../../interfaces/operatingModel";

export const ModelStepLine = ({ stepLabels, activeStepIndex }: ModelStepLineProps) => {
  const fillClassName = `model-step-line-fill model-step-line-fill-${activeStepIndex}`;

  return (
    <div className="model-step-line" aria-hidden="true">
      <span className="model-step-line-track" />
      <span className={fillClassName} />
      {stepLabels.map((stepLabel, stepIndex) => (
        <span
          key={stepLabel}
          className={stepIndex <= activeStepIndex ? "model-step model-step-reached" : "model-step"}
        >
          <span className="model-step-dot" />
          <span className="model-step-label">{stepLabel}</span>
        </span>
      ))}
    </div>
  );
};
