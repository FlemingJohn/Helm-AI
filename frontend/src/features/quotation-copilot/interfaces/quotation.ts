import type { MaterialPriceSheet, Quotation, QuotationEnquiry, QuotationLineItem } from "../../../shared/types/quotation";
import type { Vessel } from "../../../shared/types/vessel";

export interface PricedLineItem extends QuotationLineItem {
  materialCostInRupees: number;
  labourCostInRupees: number;
  lineTotalInRupees: number;
}

export interface QuotationSummaryProps {
  quotation: Quotation;
  vessel: Vessel | undefined;
  priceSheet: MaterialPriceSheet;
}

export interface LineItemsTableProps {
  pricedLineItems: PricedLineItem[];
}

export interface LineItemRowProps {
  pricedLineItem: PricedLineItem;
}

export interface PricingPanelProps {
  subtotalInRupees: number;
  marginPercent: number;
  marginInRupees: number;
  totalInRupees: number;
  onMarginChange: (marginPercent: number) => void;
}

export interface EnquirySourceProps {
  enquiry: QuotationEnquiry;
  workItemCount: number;
}

export interface ApprovalPanelProps {
  approver: string;
  totalInRupees: number;
}
