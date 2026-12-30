import { StatusBadge } from "../../../../shared/components/StatusBadge/StatusBadge";
import { getApprovalStatusLabel, getApprovalStatusTone } from "../../../../shared/formatters/formatApprovalStatus";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { QuotationSummaryProps } from "../../interfaces/quotation";
import { StatField } from "../../../../shared/components/StatField/StatField";
import "../../styles/QuotationSummary.css";

export const QuotationSummary = ({ quotation, vessel, priceSheet }: QuotationSummaryProps) => (
  <section className="quotation-summary">
    <StatField label="Client" value={quotation.clientName} />
    <StatField label="Vessel" value={vessel ? `${vessel.name}, ${vessel.lengthInMetres} m` : "Not linked"} />
    <StatField label="Rate sheet" value={`${priceSheet.fileName} · ${priceSheet.rowCount} rows`} />
    <StatField label="Version" value={`v${quotation.version} · ${formatDate(quotation.updatedOn)}`} />
    <div className="quotation-summary-status">
      <StatusBadge label={getApprovalStatusLabel(quotation.status)} tone={getApprovalStatusTone(quotation.status)} />
      <p className="quotation-summary-approver">Approver: {quotation.approver}</p>
    </div>
  </section>
);
