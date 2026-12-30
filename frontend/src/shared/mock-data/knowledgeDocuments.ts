import type { KnowledgeDocument } from "../types/knowledge";

export const knowledgeDocuments: KnowledgeDocument[] = [
  { id: "document-hull-rules", title: "Class rule book, hull and structure (sample)", kind: "rule_book", usedBy: ["Hull rule agent"], pageCount: 412, addedOn: "2026-12-18", isIndexed: true },
  { id: "document-stability", title: "Intact stability criteria (sample)", kind: "rule_book", usedBy: ["Hull rule agent"], pageCount: 96, addedOn: "2026-12-18", isIndexed: true },
  { id: "document-rates", title: "material-rates-december.xlsx", kind: "rate_card", usedBy: ["Quotation agent"], pageCount: 4, addedOn: "2026-12-20", isIndexed: true },
  { id: "document-labour", title: "Labour rates by trade 2026", kind: "rate_card", usedBy: ["Quotation agent"], pageCount: 2, addedOn: "2026-12-20", isIndexed: true },
  { id: "document-past-quote-tug", title: "Past quote, harbour tug refit (sample)", kind: "past_quote", usedBy: ["Quotation agent", "Tender agent"], pageCount: 11, addedOn: "2026-12-21", isIndexed: true },
  { id: "document-past-quote-patrol", title: "Past quote, patrol boat repaint (sample)", kind: "past_quote", usedBy: ["Quotation agent"], pageCount: 7, addedOn: "2026-12-21", isIndexed: false },
  { id: "document-drawing-standard", title: "In-house drawing standard", kind: "drawing_standard", usedBy: ["Hull rule agent", "Report agent"], pageCount: 28, addedOn: "2026-12-22", isIndexed: true },
];
