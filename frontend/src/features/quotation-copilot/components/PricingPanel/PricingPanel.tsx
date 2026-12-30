import type { ChangeEvent } from "react";
import { Card } from "../../../../shared/components/Card/Card";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import type { PricingPanelProps } from "../../interfaces/quotation";
import { PricingRow } from "./PricingRow";
import "../../styles/PricingPanel.css";

export const PricingPanel = ({
  subtotalInRupees,
  marginPercent,
  marginInRupees,
  totalInRupees,
  onMarginChange,
}: PricingPanelProps) => {
  const handleMarginChange = (event: ChangeEvent<HTMLInputElement>) => {
    onMarginChange(Number(event.target.value));
  };

  return (
    <Card eyebrow="Pricing" title="Quote total" className="pricing-panel">
      <PricingRow label="Subtotal" value={formatRupees(subtotalInRupees)} />
      <label className="pricing-panel-margin">
        <span className="pricing-panel-margin-header">
          <span>Margin</span>
          <span className="pricing-panel-margin-value">{marginPercent}%</span>
        </span>
        <input type="range" min={5} max={35} step={1} value={marginPercent} onChange={handleMarginChange} />
      </label>
      <PricingRow label="Margin amount" value={formatRupees(marginInRupees)} />
      <div className="pricing-panel-total">
        <p className="text-eyebrow">Total before tax</p>
        <p className="pricing-panel-total-value">{formatRupees(totalInRupees)}</p>
      </div>
    </Card>
  );
};
