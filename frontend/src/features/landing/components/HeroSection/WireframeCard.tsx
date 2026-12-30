import type { WireframeCardProps } from "../../interfaces/hero";

export const WireframeCard = ({ position }: WireframeCardProps) => (
  <div className={`wireframe-card wireframe-card-${position}`} aria-hidden="true">
    <div className="wireframe-header">
      <span className="wireframe-line wireframe-line-title" />
      <span className="wireframe-dot" />
    </div>
    <span className="wireframe-line wireframe-line-medium" />
    <span className="wireframe-line wireframe-line-short" />
    <span className="wireframe-line wireframe-line-last" />
    {position === "bottom-left" ? null : <span className={`wireframe-connector wireframe-connector-${position}`} />}
  </div>
);
