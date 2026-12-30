import { useState } from "react";
import { Button } from "../../shared/components/Button/Button";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { SegmentedTabs } from "../../shared/components/SegmentedTabs/SegmentedTabs";
import { getApprovalStatusLabel } from "../../shared/formatters/formatApprovalStatus";
import { useToast } from "../../shared/hooks/useToast";
import type { FilterChipOption } from "../../shared/interfaces/pageFrame";
import { ApprovalPanel } from "./components/ApprovalPanel/ApprovalPanel";
import { EnquirySource } from "./components/EnquirySource/EnquirySource";
import { LineItemsTable } from "./components/LineItemsTable/LineItemsTable";
import { PricingPanel } from "./components/PricingPanel/PricingPanel";
import { QuotationProgress } from "./components/QuotationProgress/QuotationProgress";
import { SendQuoteDialog } from "./components/SendQuoteDialog/SendQuoteDialog";
import { useQuotation } from "./hooks/useQuotation";
import type { QuotationDetailView } from "./interfaces/quotation";
import "./styles/QuotationCopilotPage.css";

export const QuotationCopilotPage = () => {
  const quote = useQuotation("quotation-1");
  const [isConfirming, setIsConfirming] = useState(false);
  const [detailView, setDetailView] = useState<QuotationDetailView>("line_items");
  const { showToast } = useToast();
  const { quotation, status } = quote;

  if (!quotation) {
    return null;
  }

  const isDraft = status === "draft";
  const detailViewOptions: FilterChipOption<QuotationDetailView>[] = [
    { value: "line_items", label: "Line items", count: quotation.lineItems.length },
    { value: "enquiry", label: "Enquiry" },
  ];

  const confirmSend = () => {
    quote.sendForApproval();
    setIsConfirming(false);
    showToast({ tone: "success", title: `${quotation.quotationNumber} sent for approval`, description: `${quotation.approver} has it in their approvals.` });
  };

  return (
    <PageFrame
      title="Quotation Copilot"
      iconName="quotation"
      description="Turns a client enquiry into a priced quote and waits for your approval before it goes out."
      metaItems={[
        { iconName: "quotation", label: quotation.quotationNumber },
        { iconName: "anchor", label: quote.vessel ? quote.vessel.name : "No vessel" },
        { iconName: "user", label: quotation.clientName },
        { iconName: "sheet", label: quote.priceSheet.fileName },
        { iconName: "history", label: `Version ${quotation.version}` },
        { iconName: status === "draft" ? "pencil" : "shield", label: getApprovalStatusLabel(status) },
      ]}
      actions={
        <>
          <Button variant="glass">
            <StudioIcon name="history" />
            Version history
          </Button>
          {isDraft ? (
            <Button variant="solid" onClick={() => setIsConfirming(true)}>
              Send for approval
            </Button>
          ) : null}
        </>
      }
    >
      <div className="quotation-copilot-page-columns">
        <div className="quotation-copilot-page-main">
          <QuotationProgress status={status} approver={quotation.approver} />
          <SegmentedTabs label="Quote details" options={detailViewOptions} selectedValue={detailView} onSelect={setDetailView} />
          {detailView === "line_items" ? (
            <LineItemsTable pricedLineItems={quote.pricedLineItems} totals={quote.lineItemTotals} />
          ) : (
            <EnquirySource enquiry={quotation.enquiry} workItemCount={quotation.lineItems.length} />
          )}
        </div>
        <aside className="quotation-copilot-page-side">
          <PricingPanel
            subtotalInRupees={quote.subtotalInRupees}
            marginPercent={quote.marginPercent}
            marginInRupees={quote.marginInRupees}
            totalInRupees={quote.totalInRupees}
            isLocked={!isDraft}
            onMarginChange={quote.setMarginPercent}
          />
          <ApprovalPanel approver={quotation.approver} senderName={quotation.enquiry.senderName} status={status} totalInRupees={quote.totalInRupees} />
        </aside>
      </div>
      {isConfirming ? (
        <SendQuoteDialog
          quotationNumber={quotation.quotationNumber}
          approver={quotation.approver}
          totalInRupees={quote.totalInRupees}
          onConfirm={confirmSend}
          onCancel={() => setIsConfirming(false)}
        />
      ) : null}
    </PageFrame>
  );
};
