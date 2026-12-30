import type { WorkflowGraph } from "../types/workflowGraph";

export const enquiryToQuoteGraph: WorkflowGraph = {
  id: "graph-enquiry-to-quote",
  name: "Enquiry to quote",
  retryNote: "Else: rework the quote, up to 2 times",
  nodes: [
    { id: "node-trigger", kind: "trigger", title: "New enquiry mail", subtitle: "When a mail arrives in enquiries@", iconName: "mail", details: [{ term: "Source", value: "Shared inbox" }, { term: "Filter", value: "Subject has quote or RFQ" }], instructions: "Start a run for every new enquiry mail that has an attachment." },
    { id: "node-scope", kind: "agent", title: "Pull out the scope", subtitle: "Quotation agent", iconName: "agent", details: [{ term: "Model", value: "Gemini 2.5 Pro" }, { term: "Effort", value: "Medium" }, { term: "Tools", value: "Mail reader, PDF reader" }, { term: "Output", value: "Work items" }], instructions: "Read the enquiry and its attachments. List each work item with quantity, unit and any material named." },
    { id: "node-price", kind: "action", title: "Price from rate sheet", subtitle: "Rate sheet lookup", iconName: "sheet", details: [{ term: "Sheet", value: "material-rates-december.xlsx" }, { term: "Margin", value: "18%" }], instructions: "Match each work item to a rate sheet row and add labour hours per trade." },
    { id: "node-condition", kind: "condition", title: "Total under ₹50 lakh?", subtitle: "If / else", iconName: "branch", details: [{ term: "Check", value: "Quote total" }, { term: "Limit", value: "₹50,00,000" }], instructions: "Send larger quotes to the managing director as well." },
    { id: "node-approval", kind: "approval", title: "Commercial head approves", subtitle: "Waits for a person", iconName: "shield", details: [{ term: "Approver", value: "Commercial Head (sample)" }, { term: "Timeout", value: "2 working days" }], instructions: "Show the draft quote with the margin and the rate sheet rows it used." },
    { id: "node-send", kind: "action", title: "Send quote to client", subtitle: "Mail sender", iconName: "mail", details: [{ term: "From", value: "quotes@" }, { term: "Attach", value: "Quote PDF" }], instructions: "Send the approved quote as a PDF to the person who sent the enquiry." },
  ],
  connections: [
    { fromNodeId: "node-trigger", toNodeId: "node-scope", label: "" },
    { fromNodeId: "node-scope", toNodeId: "node-price", label: "" },
    { fromNodeId: "node-price", toNodeId: "node-condition", label: "" },
    { fromNodeId: "node-condition", toNodeId: "node-approval", label: "Yes" },
    { fromNodeId: "node-approval", toNodeId: "node-send", label: "Approved" },
  ],
};
