import { useNavigate } from "react-router-dom";
import { Button } from "../../../../shared/components/Button/Button";
import { HelmLogo } from "../../../../shared/components/HelmLogo/HelmLogo";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { navigationEntries } from "../../content/navigationContent";
import { useTopNavigation } from "../../hooks/useTopNavigation";
import { NavigationMenuPanel } from "./NavigationMenuPanel";
import "../../styles/TopNavigation.css";

export const TopNavigation = () => {
  const navigate = useNavigate();
  const { openEntryId, isScrolled, isOverLightSection, openEntry, closeEntry, scrollToSection } = useTopNavigation();
  const openMenuEntry = navigationEntries.find((entry) => entry.id === openEntryId && entry.menu);
  const isLight = isOverLightSection && !openMenuEntry;
  const shellClassNames = [
    "top-navigation-shell",
    isScrolled ? "top-navigation-shell-scrolled" : "",
    openMenuEntry ? "top-navigation-shell-open" : "",
    isLight ? "top-navigation-shell-light" : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={shellClassNames} onMouseLeave={closeEntry}>
      <header className="top-navigation">
        <a className="top-navigation-brand" href="#top" onMouseEnter={closeEntry}>
          <HelmLogo variant={isLight ? "header-light" : "header-dark"} className="top-navigation-logo" />
        </a>

        <nav className="top-navigation-links" aria-label="Main navigation">
          {navigationEntries.map((entry) => {
            const isOpen = entry.id === openEntryId;

            if (!entry.menu) {
              return (
                <button
                  key={entry.id}
                  type="button"
                  className="top-navigation-link"
                  onMouseEnter={closeEntry}
                  onClick={() => scrollToSection(entry.targetId ?? "top")}
                >
                  {entry.label}
                </button>
              );
            }

            return (
              <button
                key={entry.id}
                type="button"
                className={isOpen ? "top-navigation-link top-navigation-link-open" : "top-navigation-link"}
                aria-expanded={isOpen}
                onMouseEnter={() => openEntry(entry.id)}
                onClick={() => openEntry(entry.id)}
              >
                {entry.label}
                <span className="top-navigation-chevron">
                  <StudioIcon name="chevron-down" size={12} />
                </span>
              </button>
            );
          })}
        </nav>

        <div className="top-navigation-actions" onMouseEnter={closeEntry}>
          <Button variant="glass" className="top-navigation-demo" onClick={() => scrollToSection("closing")}>
            Book a demo
          </Button>
          <Button variant="solid" className="top-navigation-start" onClick={() => navigate("/studio")}>
            Open studio
          </Button>
        </div>
      </header>

      {openMenuEntry?.menu ? (
        <NavigationMenuPanel key={openMenuEntry.id} menu={openMenuEntry.menu} onSelectTarget={scrollToSection} />
      ) : null}
    </div>
  );
};
