import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { ValueCardProps } from "../../interfaces/statement";

export const ValueCard = ({ valuePoint }: ValueCardProps) => (
  <article className="value-card">
    <span className="value-card-tile">
      <StudioIcon name={valuePoint.iconName} size={18} />
    </span>
    <h3 className="value-card-title">{valuePoint.title}</h3>
    <p className="value-card-description">{valuePoint.description}</p>
  </article>
);
