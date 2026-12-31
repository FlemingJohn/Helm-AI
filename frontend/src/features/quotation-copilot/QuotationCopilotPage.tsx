import { useState } from "react";
import { Button } from "../../shared/components/Button/Button";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { SegmentedTabs } from "../../shared/components/SegmentedTabs/SegmentedTabs";
import { StatusBadge } from "../../shared/components/StatusBadge/StatusBadge";
import { getApprovalStatusLabel, getApprovalStatusTone } from "../../shared/formatters/formatApprovalStatus";
import { useSimulatedLoading } from "../../shared/hooks/useSimulatedLoading";
import { useToast } from "../../shared/hooks/useToast";
import type { FilterChipOption } from "../../shared/interfaces/pageFrame";
import { ApprovalPanel } from "./components/ApprovalPanel/ApprovalPanel";
import { EnquirySource } from "./components/EnquirySource/EnquirySource";
import { LineItemsTable } from "./components/LineItemsTable/LineItemsTable";
import { PricingPanel } from "./components/PricingPanel/PricingPanel";
import { QuotationProgress } from "./components/QuotationProgress/QuotationProgress";
import { SendQuoteDialog } from "./components/SendQuoteDialog/SendQuoteDialog";
import { VersionHistoryDialog } from "./components/VersionHistoryDialog/VersionHistoryDialog";
import { useQuotation } from "./hooks/useQuotation";
import type { QuotationDetailView } from "./interfaces/quotation";
import "./styles/QuotationCopilotPage.css";

export const QuotationCopilotPage = () => {
  const quote = useQuotation("quotation-1");
  const [isConfirming, setIsConfirming] = useState(false);
  const [detailView, setDetailView] = useState<QuotationDetailView>("line_items");
  const [isShowingVersions, setIsShowingVersions] = useState(false);
  const isLoading = useSimulatedLoading();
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
      actions={
        <>
          <StatusBadge label={getApprovalStatusLabel(status)} tone={getApprovalStatusTone(status)} />
          <Button variant="glass" onClick={() => setIsShowingVersions(true)}>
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
            <LineItemsTable pricedLineItems={quote.pricedLineItems} totals={quote.lineItemTotals} isLoading={isLoading} />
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
      {isShowingVersions ? <VersionHistoryDialog quotationNumber={quotation.quotationNumber} onClose={() => setIsShowingVersions(false)} /> : null}
    </PageFrame>
  );
};
