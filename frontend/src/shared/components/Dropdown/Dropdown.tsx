import { useToggle } from "../../hooks/useToggle";
import type { DropdownProps } from "../../interfaces/menu";
import { StudioIcon } from "../Icons/StudioIcon";
import { MenuOption } from "../MenuOption/MenuOption";
import { MenuSection } from "../MenuSection/MenuSection";
import { Popover } from "../Popover/Popover";
import "../../styles/Dropdown.css";

export const Dropdown = ({ menuTitle, iconName, buttonLabel, options, selectedValue, onSelect, alignment }: DropdownProps) => {
  const menu = useToggle(false);

  const chooseOption = (value: string) => {
    onSelect(value);
    menu.turnOff();
  };

  return (
    <div className="dropdown">
      <button type="button" className="dropdown-button" aria-expanded={menu.isOn} onClick={menu.toggle}>
        <StudioIcon name={iconName} size={14} />
        {buttonLabel}
        <StudioIcon name="chevron-down" size={12} />
      </button>
      <Popover isOpen={menu.isOn} onClose={menu.turnOff} className={`dropdown-menu dropdown-menu-${alignment}`}>
        <MenuSection title={menuTitle}>
          {options.map((option) => (
            <MenuOption
              key={option.value}
              label={option.label}
              description={option.description}
              isSelected={option.value === selectedValue}
              onSelect={() => chooseOption(option.value)}
            />
          ))}
        </MenuSection>
      </Popover>
    </div>
  );
};
