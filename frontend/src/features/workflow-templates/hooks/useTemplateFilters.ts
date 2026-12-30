import { useMemo, useState } from "react";
import { workflowTemplates } from "../../../shared/mock-data/workflowTemplates";
import type { WorkflowCategoryFilter, WorkflowCategoryOption } from "../interfaces/workflowTemplates";

const categoryOptions: WorkflowCategoryOption[] = [
  { value: "all", label: "All" },
  { value: "quoting", label: "Quoting" },
  { value: "tenders", label: "Tenders" },
  { value: "compliance", label: "Rule checks" },
  { value: "reporting", label: "Reporting" },
];

export const useTemplateFilters = () => {
  const [selectedCategory, setSelectedCategory] = useState<WorkflowCategoryFilter>("all");
  const [searchText, setSearchText] = useState("");

  const visibleTemplates = useMemo(() => {
    const normalisedSearch = searchText.trim().toLowerCase();
    return workflowTemplates.filter((template) => {
      const matchesCategory = selectedCategory === "all" || template.category === selectedCategory;
      const searchableText = `${template.title} ${template.description}`.toLowerCase();
      const matchesSearch = normalisedSearch.length === 0 || searchableText.includes(normalisedSearch);
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchText]);

  return { categoryOptions, selectedCategory, searchText, visibleTemplates, setSelectedCategory, setSearchText };
};
