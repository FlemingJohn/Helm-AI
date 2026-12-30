import { Button } from "../../../../shared/components/Button/Button";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import { SidePanel } from "../../../../shared/components/SidePanel/SidePanel";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { getRunState } from "../../../../shared/formatters/formatRunStatus";
import type { RunDetailProps } from "../../interfaces/workflowRun";
import { RunHeader } from "../RunHeader/RunHeader";
import { RunTimeline } from "../RunTimeline/RunTimeline";

export const RunDetail = ({ run, onApproveStep, onSendBackStep, onRetry, onClose }: RunDetailProps) => (
  <SidePanel label="Run details" eyebrow="Run details" eyebrowIconName="run" onClose={onClose}>
    <RunHeader run={run} />
    <SectionHeading title="Steps" iconName="layers" size="small" />
    <RunTimeline run={run} onApproveStep={onApproveStep} onSendBackStep={onSendBackStep} />
    {getRunState(run) === "failed" ? (
      <Button variant="solid" onClick={onRetry}>
        <StudioIcon name="retry" />
        Retry failed step
      </Button>
    ) : null}
  </SidePanel>
);
