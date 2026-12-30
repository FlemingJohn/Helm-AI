import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { IntegrationGraphProps } from "../../interfaces/integrations";

const hubLeftPercent = 52;
const hubTopPercent = 46;

export const IntegrationGraph = ({ nodes }: IntegrationGraphProps) => (
  <div className="integration-graph">
    <svg className="integration-graph-lines" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {nodes.map((node) => (
        <line
          key={node.label}
          x1={hubLeftPercent}
          y1={hubTopPercent}
          x2={node.leftPercent}
          y2={node.topPercent}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
    {nodes.map((node, nodeIndex) => {
      const classNames = [
        "integration-node",
        `integration-node-place-${nodeIndex}`,
        node.isLarge ? "integration-node-large" : "",
      ]
        .filter(Boolean)
        .join(" ");
      return (
        <span key={node.label} className={classNames} title={node.label}>
          <StudioIcon name={node.iconName} size={node.isLarge ? 22 : 17} />
          {node.isNative ? <span className="integration-node-badge" /> : null}
        </span>
      );
    })}
    <span className="integration-hub">
      <img className="integration-hub-mark" src="/helm-mark-dark.svg" alt="" />
      Helm
    </span>
  </div>
);
