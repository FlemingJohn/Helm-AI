import { StageTrack } from "../../../../shared/components/StageTrack/StageTrack";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { QuotationProgressProps } from "../../interfaces/quotation";
import "../../styles/QuotationProgress.css";

const quoteStages = ["Enquiry read", "Scope pulled out", "Priced", "Approval", "Sent to client"];

export const QuotationProgress = ({ status, approver }: QuotationProgressProps) => {
  const isDraft = status === "draft";
  const currentStageIndex = isDraft ? 2 : 3;

  return (
    <section className="quotation-progress" aria-label="Quote progress">
      <StageTrack label="Quote stages" stages={quoteStages} currentStageIndex={currentStageIndex} />
      <div className="quotation-progress-next">
        <span className="quotation-progress-next-text">
          <StudioIcon name={isDraft ? "spark" : "clock"} size={14} />
          {isDraft ? `Next: check the prices, then use Send for approval to pass the draft to ${approver}` : `Waiting on ${approver}. Nothing goes to the client until they approve.`}
        </span>
      </div>
    </section>
  );
};
