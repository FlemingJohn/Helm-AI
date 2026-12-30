import type { ApprovalStatus } from "../../../shared/types/approval";
import type { MaterialPriceSheet, Quotation, QuotationEnquiry, QuotationLineItem } from "../../../shared/types/quotation";
import type { Vessel } from "../../../shared/types/vessel";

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

export interface QuotationSummaryProps {
  quotation: Quotation;
  vessel: Vessel | undefined;
  priceSheet: MaterialPriceSheet;
}

export interface LineItemsTableProps {
  pricedLineItems: PricedLineItem[];
  totals: LineItemTotals;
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
