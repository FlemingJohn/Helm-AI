import { Button } from "../../shared/components/Button/Button";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { StatusBadge } from "../../shared/components/StatusBadge/StatusBadge";
import { getApprovalStatusLabel, getApprovalStatusTone } from "../../shared/formatters/formatApprovalStatus";
import { ApprovalPanel } from "./components/ApprovalPanel/ApprovalPanel";
import { EnquirySource } from "./components/EnquirySource/EnquirySource";
import { LineItemsTable } from "./components/LineItemsTable/LineItemsTable";
import { PricingPanel } from "./components/PricingPanel/PricingPanel";
import { QuotationSummary } from "./components/QuotationSummary/QuotationSummary";
import { useQuotation } from "./hooks/useQuotation";
import "./styles/QuotationCopilotPage.css";

export const QuotationCopilotPage = () => {
  const {
    quotation,
    vessel,
    priceSheet,
    pricedLineItems,
    subtotalInRupees,
    marginPercent,
    marginInRupees,
    totalInRupees,
    setMarginPercent,
  } = useQuotation("quotation-1");

  if (!quotation) {
    return null;
  }

  return (
    <PageFrame
      title={`Quotation Copilot · ${quotation.quotationNumber}`}
      actions={
        <>
          <StatusBadge label={getApprovalStatusLabel(quotation.status)} tone={getApprovalStatusTone(quotation.status)} />
          <Button variant="glass">Version history</Button>
          <Button variant="solid">Send for approval</Button>
        </>
      }
    >
      <div className="quotation-copilot-page-columns">
        <div className="quotation-copilot-page-main">
          <EnquirySource enquiry={quotation.enquiry} workItemCount={quotation.lineItems.length} />
          <QuotationSummary quotation={quotation} vessel={vessel} priceSheet={priceSheet} />
          <LineItemsTable pricedLineItems={pricedLineItems} />
        </div>
        <aside className="quotation-copilot-page-side">
          <PricingPanel
            subtotalInRupees={subtotalInRupees}
            marginPercent={marginPercent}
            marginInRupees={marginInRupees}
            totalInRupees={totalInRupees}
            onMarginChange={setMarginPercent}
          />
          <ApprovalPanel approver={quotation.approver} totalInRupees={totalInRupees} />
        </aside>
      </div>
    </PageFrame>
  );
};
