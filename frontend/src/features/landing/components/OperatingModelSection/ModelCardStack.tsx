import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { ModelCardStackProps } from "../../interfaces/operatingModel";

export const ModelCardStack = ({ stages, activeIndex }: ModelCardStackProps) => {
  const activeStage = stages[activeIndex];

  if (!activeStage) {
    return null;
  }

  return (
    <div className="model-card-stack">
      <span className="model-card-ghost model-card-ghost-back" />
      <span className="model-card-ghost model-card-ghost-middle" />
      <article key={activeStage.id} className="model-card">
        <span className="model-card-icon">
          <StudioIcon name={activeStage.iconName} size={20} />
        </span>
        <span className="model-card-copy">
          <span className="model-card-title">{activeStage.cardTitle}</span>
          <span className="model-card-description">{activeStage.cardDescription}</span>
        </span>
        <span className="model-card-owner">{activeStage.ownerLabel}</span>
      </article>
    </div>
  );
};
