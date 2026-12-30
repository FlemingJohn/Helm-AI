import { useMemo, useState } from "react";
import { knowledgeDocuments } from "../../../shared/mock-data/knowledgeDocuments";
import type { KnowledgeKind } from "../../../shared/types/knowledge";
import type { KnowledgeKindFilter, KnowledgeKindOption } from "../interfaces/knowledge";

const countDocuments = (kind: KnowledgeKind): number => knowledgeDocuments.filter((document) => document.kind === kind).length;

const kindOptions: KnowledgeKindOption[] = [
  { value: "all", label: "All", count: knowledgeDocuments.length },
  { value: "rule_book", label: "Rule books", count: countDocuments("rule_book") },
  { value: "rate_card", label: "Rate sheets", count: countDocuments("rate_card") },
  { value: "past_quote", label: "Past quotes", count: countDocuments("past_quote") },
  { value: "drawing_standard", label: "Standards", count: countDocuments("drawing_standard") },
];

export const useKnowledgeFilters = () => {
  const [selectedKind, setSelectedKind] = useState<KnowledgeKindFilter>("all");
  const [searchText, setSearchText] = useState("");

  const visibleDocuments = useMemo(() => {
    const normalisedSearch = searchText.trim().toLowerCase();
    return knowledgeDocuments.filter((document) => {
      const matchesKind = selectedKind === "all" || document.kind === selectedKind;
      const matchesSearch = normalisedSearch.length === 0 || document.title.toLowerCase().includes(normalisedSearch);
      return matchesKind && matchesSearch;
    });
  }, [selectedKind, searchText]);

  return { kindOptions, selectedKind, searchText, visibleDocuments, setSelectedKind, setSearchText };
};
