import type { FilterChipOption } from "../../../shared/interfaces/pageFrame";
import type { Tender, TenderStatus } from "../../../shared/types/tender";

export type TenderStatusFilter = TenderStatus | "all";

export interface TenderTableProps {
  tenders: Tender[];
  selectedTenderId: string;
  today: Date;
  onSelectTender: (tenderId: string) => void;
}

export interface TenderRowProps {
  tender: Tender;
  isSelected: boolean;
  today: Date;
  onSelect: () => void;
}

export interface FitScoreProps {
  score: number;
}

export interface TenderDrawerProps {
  tender: Tender;
  today: Date;
  onClose: () => void;
}

export type TenderStatusOption = FilterChipOption<TenderStatusFilter>;
