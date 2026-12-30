import { Button } from "../../shared/components/Button/Button";
import { PageHeading } from "../../shared/components/PageHeading/PageHeading";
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
    <div className="quotation-copilot-page">
      <PageHeading
        eyebrow="Quotation Copilot"
        title={`${quotation.quotationNumber} · ${quotation.scopeSummary}`}
        description="Drafted from the enquiry and priced from your latest rate sheet. Adjust the margin, then send it for approval."
        action={<Button variant="solid">Send for approval</Button>}
      />
      <QuotationSummary quotation={quotation} vessel={vessel} priceSheet={priceSheet} />
      <div className="quotation-copilot-page-columns">
        <LineItemsTable pricedLineItems={pricedLineItems} />
        <PricingPanel
          subtotalInRupees={subtotalInRupees}
          marginPercent={marginPercent}
          marginInRupees={marginInRupees}
          totalInRupees={totalInRupees}
          onMarginChange={setMarginPercent}
        />
      </div>
    </div>
  );
};
