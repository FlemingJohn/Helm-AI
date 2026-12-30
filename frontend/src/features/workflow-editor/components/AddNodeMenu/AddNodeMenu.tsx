import { useState } from "react";
import { Popover } from "../../../../shared/components/Popover/Popover";
import { SearchField } from "../../../../shared/components/SearchField/SearchField";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { AddNodeMenuProps } from "../../interfaces/workflowEditor";
import { addNodeOptions } from "../../content/addNodeOptions";
import "../../styles/AddNodeMenu.css";

export const AddNodeMenu = ({ isOpen, onClose }: AddNodeMenuProps) => {
  const [searchText, setSearchText] = useState("");
  const normalisedSearch = searchText.trim().toLowerCase();
  const matchingOptions = addNodeOptions.filter((option) => option.label.toLowerCase().includes(normalisedSearch));

  return (
    <Popover isOpen={isOpen} onClose={onClose} className="add-node-menu">
      <p className="add-node-menu-title">Add a step</p>
      <SearchField label="Search steps" value={searchText} onChange={setSearchText} />
      <div className="add-node-menu-options">
        {matchingOptions.map((option) => (
          <button key={option.kind} type="button" className="add-node-menu-option" onClick={onClose}>
            <span className={`add-node-menu-icon add-node-menu-icon-${option.kind}`}>
              <StudioIcon name={option.iconName} />
            </span>
            <span>
              <span className="add-node-menu-label">{option.label}</span>
              <span className="add-node-menu-description">{option.description}</span>
            </span>
          </button>
        ))}
      </div>
    </Popover>
  );
};
