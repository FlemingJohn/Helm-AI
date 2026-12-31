import { useNavigate } from "react-router-dom";
import { Button } from "../../../../shared/components/Button/Button";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { MetaLine } from "../../../../shared/components/MetaLine/MetaLine";
import { ProgressBar } from "../../../../shared/components/ProgressBar/ProgressBar";
import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { useToast } from "../../../../shared/hooks/useToast";
import type { StudioIconName } from "../../../../shared/interfaces/icon";
import type { ChatRunStepState } from "../../../../shared/types/chat";
import type { RunBlockProps } from "../../interfaces/chat";
import { ChatCard } from "../ChatCard/ChatCard";

const stepIcons: Record<ChatRunStepState, StudioIconName> = {
  done: "check",
  running: "play",
  waiting: "clock",
};

export const RunBlock = ({ block }: RunBlockProps) => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const stopRun = () => {
    showToast({ tone: "success", title: "Run stopped", description: `${block.workflowName} stopped before its next step.` });
  };

  return (
    <ChatCard
      iconName="run"
      title={block.workflowName}
      status={<StatusBadge label="Running" tone="signal" />}
      actions={
        <>
          <Button variant="glass" onClick={() => navigate(block.path)}>
            Open in Runs
          </Button>
          <Button variant="glass" onClick={stopRun}>
            <StudioIcon name="stop" size={12} />
            Stop
          </Button>
        </>
      }
    >
      <MetaLine iconName="layers">{block.stepNote}</MetaLine>
      <ProgressBar label="Run progress" value={block.completedStepCount} max={block.steps.length} tone="positive" width="full" />
      <ul className="chat-card-rows">
        {block.steps.map((step) => (
          <li key={step.label} className={`chat-run-step chat-run-step-${step.state}`}>
            <span className="chat-card-row-label">
              <StudioIcon name={stepIcons[step.state]} size={12} />
              {step.label}
            </span>
            <span>{step.durationLabel}</span>
          </li>
        ))}
      </ul>
    </ChatCard>
  );
};
