import { Button } from "../../../../shared/components/Button/Button";
import { StepTimeline } from "../../../../shared/components/StepTimeline/StepTimeline";
import { formatDuration } from "../../../../shared/formatters/formatDuration";
import type { IconTileTone } from "../../../../shared/interfaces/iconTile";
import type { StudioIconName } from "../../../../shared/interfaces/icon";
import type { StepTimelineItem, StepTimelineState } from "../../../../shared/interfaces/stepTimeline";
import type { RunStep, RunStepKind, RunStepStatus } from "../../../../shared/types/workflowRun";
import type { RunTimelineProps } from "../../interfaces/workflowRun";
import "../../styles/RunTimeline.css";

const kindIcons: Record<RunStepKind, StudioIconName> = {
  trigger: "bolt",
  agent: "agent",
  action: "play",
  approval: "shield",
};

const kindTones: Record<RunStepKind, IconTileTone> = {
  trigger: "trigger",
  agent: "agent",
  action: "action",
  approval: "approval",
};

const statusStates: Record<RunStepStatus, StepTimelineState> = {
  done: "done",
  running: "current",
  waiting: "upcoming",
  failed: "failed",
};

const getDurationLabel = (step: RunStep): string => {
  if (step.status === "waiting") {
    return "Not started";
  }
  if (step.status === "running") {
    return step.needsApproval ? "Waiting" : "Running";
  }
  return formatDuration(step.durationSeconds);
};

export const RunTimeline = ({ run, onApproveStep, onSendBackStep }: RunTimelineProps) => {
  const items: StepTimelineItem[] = run.steps.map((step) => {
    const isWaitingForPerson = step.needsApproval && step.status === "running";
    return {
      id: step.id,
      iconName: kindIcons[step.kind],
      iconTone: kindTones[step.kind],
      state: statusStates[step.status],
      title: step.label,
      meta: step.agentName,
      trailing: <span className={`run-timeline-duration run-timeline-duration-${step.status}`}>{getDurationLabel(step)}</span>,
      body: (
        <>
          <p className="run-timeline-detail">{step.detail}</p>
          {step.outputPreview ? <pre className={`run-timeline-output run-timeline-output-${step.status}`}>{step.outputPreview}</pre> : null}
          {isWaitingForPerson ? (
            <div className="run-timeline-actions">
              <Button variant="solid" onClick={() => onApproveStep(step.id)}>
                Approve
              </Button>
              <Button variant="ghost" onClick={() => onSendBackStep(step.id)}>
                Send back
              </Button>
            </div>
          ) : null}
        </>
      ),
    };
  });

  return <StepTimeline label="Run steps" items={items} />;
};
