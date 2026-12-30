import type { PricingRowProps } from "../../interfaces/pricingRow";

export const PricingRow = ({ label, value }: PricingRowProps) => (
  <div className="pricing-row">
    <span className="pricing-row-label">{label}</span>
    <span className="pricing-row-value">{value}</span>
  </div>
);
