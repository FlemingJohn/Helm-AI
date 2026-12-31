import { useEffect } from "react";

export const useSearchShortcut = (openSearch: () => void) => {
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const isShortcutKey = event.ctrlKey || event.metaKey;
      if (isShortcutKey && event.key.toLowerCase() === "k") {
        event.preventDefault();
        openSearch();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [openSearch]);
};
