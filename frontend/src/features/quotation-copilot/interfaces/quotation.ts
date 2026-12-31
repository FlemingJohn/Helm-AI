import type { ApprovalStatus } from "../../../shared/types/approval";
import type { QuotationEnquiry, QuotationLineItem } from "../../../shared/types/quotation";

export interface PricedLineItem extends QuotationLineItem {
  materialCostInRupees: number;
  labourCostInRupees: number;
  lineTotalInRupees: number;
}

export interface LineItemTotals {
  materialInRupees: number;
  labourInRupees: number;
  labourHours: number;
  subtotalInRupees: number;
}

export interface QuotationVersion {
  id: string;
  label: string;
  savedOn: string;
  savedBy: string;
  change: string;
}

export interface VersionHistoryDialogProps {
  quotationNumber: string;
  onClose: () => void;
}

export interface LineItemsTableProps {
  pricedLineItems: PricedLineItem[];
  totals: LineItemTotals;
  isLoading: boolean;
}

export interface PricingPanelProps {
  subtotalInRupees: number;
  marginPercent: number;
  marginInRupees: number;
  totalInRupees: number;
  isLocked: boolean;
  onMarginChange: (marginPercent: number) => void;
}

export interface EnquirySourceProps {
  enquiry: QuotationEnquiry;
  workItemCount: number;
}

export interface ApprovalPanelProps {
  approver: string;
  senderName: string;
  status: ApprovalStatus;
  totalInRupees: number;
}

export interface QuotationProgressProps {
  status: ApprovalStatus;
  approver: string;
}

export interface SendQuoteDialogProps {
  quotationNumber: string;
  approver: string;
  totalInRupees: number;
  onConfirm: () => void;
  onCancel: () => void;
}

export type QuotationDetailView = "line_items" | "enquiry";
