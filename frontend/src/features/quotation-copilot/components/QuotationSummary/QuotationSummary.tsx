import { StatField } from "../../../../shared/components/StatField/StatField";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { QuotationSummaryProps } from "../../interfaces/quotation";
import "../../styles/QuotationSummary.css";

export const QuotationSummary = ({ quotation, vessel, priceSheet }: QuotationSummaryProps) => (
  <section className="quotation-summary" aria-label="Quote details">
    <StatField iconName="user" label="Client" value={quotation.clientName} />
    <StatField iconName="anchor" label="Vessel" value={vessel ? `${vessel.name}, ${vessel.lengthInMetres} m` : "Not linked"} />
    <StatField iconName="sheet" label="Rate sheet" value={`${priceSheet.fileName} · ${priceSheet.rowCount} rows`} />
    <StatField iconName="history" label="Version" value={`v${quotation.version} · ${formatDate(quotation.updatedOn)}`} />
  </section>
);
