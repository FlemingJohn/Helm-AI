import type { FilterChipOption } from "../../../shared/interfaces/pageFrame";
import type { KnowledgeDocument, KnowledgeKind } from "../../../shared/types/knowledge";

export type KnowledgeKindFilter = KnowledgeKind | "all";

export type KnowledgeKindOption = FilterChipOption<KnowledgeKindFilter>;

export interface KnowledgeTableProps {
  documents: KnowledgeDocument[];
}

export interface KnowledgeRowProps {
  document: KnowledgeDocument;
}

export interface KnowledgeSwitchProps {
  isOn: boolean;
  onToggle: () => void;
}
