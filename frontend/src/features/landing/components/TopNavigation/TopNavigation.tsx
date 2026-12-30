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
  const { openEntryId, isScrolled, openEntry, closeEntry, scrollToSection } = useTopNavigation();
  const openMenuEntry = navigationEntries.find((entry) => entry.id === openEntryId && entry.menuItems);
  const shellClassNames = ["top-navigation-shell", isScrolled ? "top-navigation-shell-scrolled" : "", openMenuEntry ? "top-navigation-shell-open" : ""]
    .filter(Boolean)
    .join(" ");

  return (
    <div className={shellClassNames} onMouseLeave={closeEntry}>
      <header className="top-navigation">
        <a className="top-navigation-brand" href="#top" onMouseEnter={closeEntry}>
          <HelmLogo variant="header-dark" className="top-navigation-logo" />
        </a>

        <nav className="top-navigation-links" aria-label="Main navigation">
          {navigationEntries.map((entry) => {
            const isOpen = entry.id === openEntryId;

            if (!entry.menuItems) {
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
                <StudioIcon name="chevron-down" size={12} />
              </button>
            );
          })}
        </nav>

        <div className="top-navigation-actions" onMouseEnter={closeEntry}>
          <Button variant="glass" onClick={() => scrollToSection("closing")}>
            Book a demo
          </Button>
          <Button variant="solid" onClick={() => navigate("/studio")}>
            Open studio
          </Button>
        </div>
      </header>

      {openMenuEntry ? <NavigationMenuPanel entry={openMenuEntry} onSelectTarget={scrollToSection} /> : null}
    </div>
  );
};
