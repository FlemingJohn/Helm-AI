import { useState } from "react";
import { templateCategories } from "../content/templatesContent";

export const useTemplateCategory = () => {
  const [activeCategoryId, setActiveCategoryId] = useState(templateCategories[0]?.id ?? "");
  const activeCategory = templateCategories.find((category) => category.id === activeCategoryId);

  const selectCategory = (categoryId: string) => {
    setActiveCategoryId(categoryId);
  };

  return { activeCategoryId, activeCategory, selectCategory };
};
