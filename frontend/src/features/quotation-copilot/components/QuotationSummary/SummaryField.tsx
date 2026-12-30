import type { SummaryFieldProps } from "../../interfaces/summaryField";

export const SummaryField = ({ label, value }: SummaryFieldProps) => (
  <div className="summary-field">
    <p className="text-eyebrow summary-field-label">{label}</p>
    <p className="summary-field-value">{value}</p>
  </div>
);
