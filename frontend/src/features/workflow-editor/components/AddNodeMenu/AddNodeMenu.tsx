import { useState } from "react";
import { MenuOption } from "../../../../shared/components/MenuOption/MenuOption";
import { MenuSection } from "../../../../shared/components/MenuSection/MenuSection";
import { Popover } from "../../../../shared/components/Popover/Popover";
import { SearchField } from "../../../../shared/components/SearchField/SearchField";
import { addNodeOptions } from "../../content/addNodeOptions";
import type { AddNodeMenuProps } from "../../interfaces/workflowEditor";
import "../../styles/AddNodeMenu.css";

export const AddNodeMenu = ({ isOpen, onClose }: AddNodeMenuProps) => {
  const [searchText, setSearchText] = useState("");
  const normalisedSearch = searchText.trim().toLowerCase();
  const matchingOptions = addNodeOptions.filter((option) => option.label.toLowerCase().includes(normalisedSearch));

  return (
    <Popover isOpen={isOpen} onClose={onClose} className="add-node-menu">
      <MenuSection title="Add a step">
        <SearchField label="Search steps" value={searchText} onChange={setSearchText} />
      </MenuSection>
      <MenuSection>
        {matchingOptions.map((option) => (
          <MenuOption
            key={option.kind}
            label={option.label}
            description={option.description}
            iconName={option.iconName}
            iconTone="tile"
            iconTileTone={option.kind}
            onSelect={onClose}
          />
        ))}
      </MenuSection>
    </Popover>
  );
};
