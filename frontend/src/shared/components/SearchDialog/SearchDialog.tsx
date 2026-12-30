import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDismissOnOutsideClick } from "../../hooks/useDismissOnOutsideClick";
import { sidebarLinks } from "../../mock-data/sidebarLinks";
import type { SearchDialogProps } from "../../interfaces/appShell";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/SearchDialog.css";

export const SearchDialog = ({ isOpen, onClose }: SearchDialogProps) => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");
  const dialogReference = useDismissOnOutsideClick<HTMLDivElement>(isOpen, onClose);

  if (!isOpen) {
    return null;
  }

  const normalisedSearch = searchText.trim().toLowerCase();
  const matchingLinks = sidebarLinks.filter((link) => link.label.toLowerCase().includes(normalisedSearch));

  const openLink = (path: string) => {
    navigate(path);
    setSearchText("");
    onClose();
  };

  return (
    <div className="search-dialog-backdrop">
      <div ref={dialogReference} className="search-dialog" role="dialog" aria-label="Search">
        <label className="search-dialog-field">
          <StudioIcon name="search" />
          <input
            autoFocus
            className="search-dialog-input"
            placeholder="Search quotes, tenders, checks and pages"
            value={searchText}
            onChange={(event) => setSearchText(event.target.value)}
          />
        </label>
        <p className="search-dialog-group">Go to</p>
        <ul className="search-dialog-results">
          {matchingLinks.map((link) => (
            <li key={link.id}>
              <button type="button" className="search-dialog-result" onClick={() => openLink(link.path)}>
                <StudioIcon name={link.iconName} />
                {link.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};
