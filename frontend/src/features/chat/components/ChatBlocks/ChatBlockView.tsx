import type { ChatBlockViewProps } from "../../interfaces/chat";
import { ApprovalBlock } from "./ApprovalBlock";
import { QuoteBlock } from "./QuoteBlock";
import { RuleCheckBlock } from "./RuleCheckBlock";
import { RunBlock } from "./RunBlock";
import { SaveWorkflowBlock } from "./SaveWorkflowBlock";
import { TenderBlock } from "./TenderBlock";

export const ChatBlockView = ({ block, decisions, onDecide, onSaveWorkflow }: ChatBlockViewProps) => {
  if (block.kind === "quote") {
    return <QuoteBlock block={block} />;
  }
  if (block.kind === "rule-check") {
    return <RuleCheckBlock block={block} />;
  }
  if (block.kind === "tender") {
    return <TenderBlock block={block} />;
  }
  if (block.kind === "run") {
    return <RunBlock block={block} />;
  }
  if (block.kind === "approval") {
    return <ApprovalBlock block={block} decision={decisions[block.id]} onDecide={onDecide} />;
  }
  return <SaveWorkflowBlock block={block} onSave={onSaveWorkflow} />;
};
