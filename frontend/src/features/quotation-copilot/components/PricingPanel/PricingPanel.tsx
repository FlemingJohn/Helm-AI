import type { ChangeEvent } from "react";
import { Card } from "../../../../shared/components/Card/Card";
import { DetailList } from "../../../../shared/components/DetailList/DetailList";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import type { PricingPanelProps } from "../../interfaces/quotation";
import "../../styles/PricingPanel.css";

const usualMarginLow = 12;
const usualMarginHigh = 20;

export const PricingPanel = ({ subtotalInRupees, marginPercent, marginInRupees, totalInRupees, isLocked, onMarginChange }: PricingPanelProps) => {
  const handleMarginChange = (event: ChangeEvent<HTMLInputElement>) => {
    onMarginChange(Number(event.target.value));
  };
  const isOutsideUsualRange = marginPercent < usualMarginLow || marginPercent > usualMarginHigh;

  return (
    <Card eyebrow="Pricing" title="Quote total" iconName="chart" iconTone="condition">
      <DetailList layout="spaced" items={[{ term: "Subtotal", value: formatRupees(subtotalInRupees) }]} />
      <label className="pricing-panel-margin">
        <span className="pricing-panel-margin-header">
          <span>Margin</span>
          <span className="pricing-panel-margin-value">{marginPercent}%</span>
        </span>
        <input type="range" min={5} max={35} step={1} value={marginPercent} disabled={isLocked} onChange={handleMarginChange} />
        <span className={isOutsideUsualRange ? "pricing-panel-hint pricing-panel-hint-warning" : "pricing-panel-hint"}>
          <StudioIcon name={isOutsideUsualRange ? "alert" : "lightbulb"} size={12} />
          {isLocked ? "Locked while it waits for approval" : `Your past quotes used ${usualMarginLow} to ${usualMarginHigh}%`}
        </span>
      </label>
      <DetailList layout="spaced" items={[{ term: "Margin amount", value: formatRupees(marginInRupees) }]} />
      <div className="pricing-panel-total">
        <p className="text-eyebrow">Total before tax</p>
        <p className="pricing-panel-total-value">{formatRupees(totalInRupees)}</p>
      </div>
    </Card>
  );
};
