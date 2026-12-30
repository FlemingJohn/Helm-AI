import type { Tender, TenderStatus } from "../../../shared/types/tender";

export type TenderStatusFilter = TenderStatus | "all";

export interface TenderStatusOption {
  value: TenderStatusFilter;
  label: string;
}

export interface TenderFiltersProps {
  statusOptions: TenderStatusOption[];
  selectedStatus: TenderStatusFilter;
  searchText: string;
  onStatusChange: (status: TenderStatusFilter) => void;
  onSearchTextChange: (searchText: string) => void;
}

export interface TenderListProps {
  tenders: Tender[];
  today: Date;
}

export interface TenderCardProps {
  tender: Tender;
  today: Date;
}
