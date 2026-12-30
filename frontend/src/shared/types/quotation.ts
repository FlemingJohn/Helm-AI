import type { ApprovalStatus } from "./approval";

export interface MaterialPriceSheet {
  id: string;
  fileName: string;
  uploadedBy: string;
  uploadedOn: string;
  rowCount: number;
}

export interface QuotationLineItem {
  id: string;
  description: string;
  materialName: string;
  quantity: number;
  unit: string;
  unitRateInRupees: number;
  labourHours: number;
  labourRateInRupees: number;
}

export interface QuotationEnquiry {
  senderName: string;
  subject: string;
  receivedOn: string;
  attachmentNames: string[];
  excerpt: string;
}

export interface Quotation {
  id: string;
  quotationNumber: string;
  clientName: string;
  vesselId: string;
  scopeSummary: string;
  lineItems: QuotationLineItem[];
  marginPercent: number;
  status: ApprovalStatus;
  approver: string;
  version: number;
  updatedOn: string;
  priceSheetId: string;
  enquiry: QuotationEnquiry;
}
