import { useState } from "react";

export const useFaqAccordion = (initialOpenId: string | null) => {
  const [openEntryId, setOpenEntryId] = useState<string | null>(initialOpenId);

  const toggleEntry = (entryId: string) => {
    setOpenEntryId((currentId) => (currentId === entryId ? null : entryId));
  };

  return { openEntryId, toggleEntry };
};
