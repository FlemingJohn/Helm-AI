import { useState } from "react";
import { noticedItems } from "../../../shared/mock-data/noticedItems";

export const useNoticedItems = () => {
  const [dismissedIds, setDismissedIds] = useState<string[]>([]);
  const shownItems = noticedItems.filter((item) => !dismissedIds.includes(item.id));

  const dismissItem = (itemId: string) => {
    setDismissedIds((currentIds) => [...currentIds, itemId]);
  };

  return { shownItems, dismissItem };
};
