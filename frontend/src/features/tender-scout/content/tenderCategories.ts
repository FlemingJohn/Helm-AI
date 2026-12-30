import type { StudioIconName } from "../../../shared/interfaces/icon";
import type { TenderCategory } from "../../../shared/types/tender";

export const tenderCategoryIcons: Record<TenderCategory, StudioIconName> = {
  design: "ruler",
  survey: "search",
  supply: "cube",
  repair: "settings",
};

export const tenderCategoryLabels: Record<TenderCategory, string> = {
  design: "Design",
  survey: "Survey",
  supply: "Supply",
  repair: "Repair",
};
