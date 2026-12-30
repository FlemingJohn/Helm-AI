import { useEffect, useState } from "react";

const headerProbeOffset = 36;

export const useTopNavigation = () => {
  const [openEntryId, setOpenEntryId] = useState<string | null>(null);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOverLightSection, setIsOverLightSection] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
      const lightSections = Array.from(document.querySelectorAll<HTMLElement>("[data-header-theme='light']"));
      const isUnderHeader = lightSections.some((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= headerProbeOffset && bounds.bottom >= headerProbeOffset;
      });
      setIsOverLightSection(isUnderHeader);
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

  return { openEntryId, isScrolled, isOverLightSection, openEntry, closeEntry, scrollToSection };
};
