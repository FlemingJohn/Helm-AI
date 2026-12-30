import type { RunNodeCardProps } from "../../interfaces/runDiagram";

export const RunNodeCard = ({ node, isActive }: RunNodeCardProps) => {
  const classNames = ["run-node-card", isActive ? "run-node-card-active" : "", node.isApprovalGate ? "run-node-card-gate" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={classNames}>
      <span className="run-node-card-connector">
        {isActive ? <span className="run-node-card-pulse" /> : null}
      </span>
      <p className="run-node-card-number">{node.stepNumber}</p>
      <h3 className="run-node-card-title">{node.title}</h3>
      <p className="run-node-card-description">{node.description}</p>
    </div>
  );
};
