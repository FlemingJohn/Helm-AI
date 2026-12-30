import { Button } from "../../../../shared/components/Button/Button";
import type { RunStepItemProps } from "../../interfaces/workflowRun";

export const RunStepItem = ({ step, onApprove }: RunStepItemProps) => {
  const isWaitingForPerson = step.needsApproval && step.status === "running";

  return (
    <li className={`run-step-item run-step-item-${step.status}`}>
      <span className="run-step-item-marker" />
      <div className="run-step-item-body">
        <div className="run-step-item-header">
          <p className="run-step-item-label">{step.label}</p>
          <p className="run-step-item-agent">{step.agentName}</p>
        </div>
        <p className="run-step-item-detail">{step.detail}</p>
        {isWaitingForPerson ? (
          <div className="run-step-item-actions">
            <Button variant="solid" onClick={onApprove}>
              Approve
            </Button>
            <Button variant="ghost">Send back</Button>
          </div>
        ) : null}
      </div>
    </li>
  );
};
