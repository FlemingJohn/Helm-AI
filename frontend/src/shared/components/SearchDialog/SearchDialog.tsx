import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { sidebarLinks } from "../../mock-data/sidebarLinks";
import type { SearchDialogProps } from "../../interfaces/appShell";
import { searchKeyHints } from "../../content/searchKeyHints";
import { StudioIcon } from "../Icons/StudioIcon";
import { KeyHints } from "../KeyHints/KeyHints";
import { MenuOption } from "../MenuOption/MenuOption";
import { MenuSection } from "../MenuSection/MenuSection";
import { Modal } from "../Modal/Modal";
import "../../styles/SearchDialog.css";

export const SearchDialog = ({ isOpen, onClose }: SearchDialogProps) => {
  const navigate = useNavigate();
  const [searchText, setSearchText] = useState("");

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
    <Modal label="Search" size="small" onClose={onClose}>
      <label className="search-dialog-field">
        <StudioIcon name="search" />
        <input
          autoFocus
          className="search-dialog-input"
          placeholder="Search"
          value={searchText}
          onChange={(event) => setSearchText(event.target.value)}
        />
        <KeyHints hints={searchKeyHints} />
      </label>
      <MenuSection title="Go to">
        {matchingLinks.map((link) => (
          <MenuOption key={link.id} label={link.label} iconName={link.iconName} onSelect={() => openLink(link.path)} />
        ))}
      </MenuSection>
    </Modal>
  );
};
