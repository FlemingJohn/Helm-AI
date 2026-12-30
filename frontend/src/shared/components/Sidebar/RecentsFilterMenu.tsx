import type { RecentsFilterMenuProps } from "../../interfaces/appShell";
import { MenuOption } from "../MenuOption/MenuOption";
import { MenuSection } from "../MenuSection/MenuSection";

export const RecentsFilterMenu = ({ groups, selectedValues, onSelect }: RecentsFilterMenuProps) => (
  <>
    {groups.map((group) => (
      <MenuSection key={group.id} title={group.title}>
        {group.options.map((option) => (
          <MenuOption
            key={option.value}
            label={option.label}
            isSelected={selectedValues[group.id] === option.value}
            onSelect={() => onSelect(group.id, option.value)}
          />
        ))}
      </MenuSection>
    ))}
  </>
);
