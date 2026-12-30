import type { ModelCardStackProps } from "../../interfaces/operatingModel";

const getStackPosition = (index: number, activeIndex: number, stageCount: number): number =>
  (index - activeIndex + stageCount) % stageCount;

export const ModelCardStack = ({ stages, activeIndex }: ModelCardStackProps) => (
  <div className="model-card-stack">
    {stages.map((stage, index) => {
      const stackPosition = getStackPosition(index, activeIndex, stages.length);
      return (
        <article key={stage.id} className={`model-card model-card-position-${stackPosition}`} aria-hidden={stackPosition !== 0}>
          <p className="text-eyebrow model-card-eyebrow">{stage.tabLabel}</p>
          <h3 className="model-card-title">{stage.cardTitle}</h3>
          <p className="model-card-description">{stage.cardDescription}</p>
        </article>
      );
    })}
  </div>
);
