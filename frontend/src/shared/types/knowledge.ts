export type KnowledgeKind = "rule_book" | "past_quote" | "rate_card" | "drawing_standard";

export interface KnowledgeDocument {
  id: string;
  title: string;
  kind: KnowledgeKind;
  usedBy: string[];
  pageCount: number;
  addedOn: string;
  isIndexed: boolean;
}
