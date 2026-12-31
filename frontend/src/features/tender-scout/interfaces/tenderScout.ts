import type { FilterChipOption } from "../../../shared/interfaces/pageFrame";
import type { Tender, TenderFitReason, TenderStatus } from "../../../shared/types/tender";

export type TenderStatusFilter = TenderStatus | "all";

export type TenderStatusOption = FilterChipOption<TenderStatusFilter>;

export interface TenderStatsSummary {
  newCount: number;
  closingSoonCount: number;
  pipelineValueInRupees: number;
  averageFitScore: number;
}

export interface TenderStatsProps {
  summary: TenderStatsSummary;
}

export interface TenderTableProps {
  tenders: Tender[];
  selectedTenderId: string;
  today: Date;
  isLoading: boolean;
  isCompact: boolean;
  onSelectTender: (tenderId: string) => void;
}

export interface FitScoreProps {
  score: number;
  size?: "small" | "large";
}

export interface DeadlineTagProps {
  closesOn: string;
  today: Date;
}

export interface TenderDrawerProps {
  tender: Tender;
  today: Date;
  onClose: () => void;
  onShortlist: () => void;
  onStartBid: () => void;
  onDrop: () => void;
  onOpenDocuments: () => void;
}

export interface TenderReasonTableProps {
  label: string;
  reasons: TenderFitReason[];
  emptyMessage: string;
}

export interface TenderDocumentRow {
  name: string;
  isReady: boolean;
}

export interface TenderDocumentTableProps {
  documents: TenderDocumentRow[];
}

export interface DropTenderDialogProps {
  tenderTitle: string;
  onConfirm: () => void;
  onCancel: () => void;
}
