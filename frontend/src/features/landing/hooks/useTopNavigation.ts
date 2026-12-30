import { useEffect, useState } from "react";

export const useTopNavigation = () => {
  const [openEntryId, setOpenEntryId] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const openEntry = (entryId: string) => {
    setOpenEntryId(entryId);
  };

  const closeEntry = () => {
    setOpenEntryId(null);
  };

  const scrollToSection = (targetId: string) => {
    setOpenEntryId(null);
    const section = document.getElementById(targetId);
    section?.scrollIntoView({ behavior: "smooth" });
  };

  return { openEntryId, isScrolled, openEntry, closeEntry, scrollToSection };
};
