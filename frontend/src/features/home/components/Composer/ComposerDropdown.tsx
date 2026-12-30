import { Popover } from "../../../../shared/components/Popover/Popover";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { useToggle } from "../../../../shared/hooks/useToggle";
import type { ComposerDropdownProps } from "../../interfaces/home";
import "../../styles/ComposerDropdown.css";

export const ComposerDropdown = ({ menuTitle, iconName, buttonLabel, options, selectedValue, onSelect, alignment }: ComposerDropdownProps) => {
  const menu = useToggle(false);

  const chooseOption = (value: string) => {
    onSelect(value);
    menu.turnOff();
  };

  return (
    <div className="composer-dropdown">
      <button type="button" className="composer-dropdown-button" aria-expanded={menu.isOn} onClick={menu.toggle}>
        <StudioIcon name={iconName} size={14} />
        {buttonLabel}
        <StudioIcon name="chevron-down" size={12} />
      </button>
      <Popover isOpen={menu.isOn} onClose={menu.turnOff} className={`composer-dropdown-menu composer-dropdown-menu-${alignment}`}>
        <p className="composer-dropdown-title">{menuTitle}</p>
        {options.map((option) => {
          const isSelected = option.value === selectedValue;
          return (
            <button
              key={option.value}
              type="button"
              role="menuitemradio"
              aria-checked={isSelected}
              className="composer-dropdown-option"
              onClick={() => chooseOption(option.value)}
            >
              <span className="composer-dropdown-option-text">
                <span className="composer-dropdown-option-label">{option.label}</span>
                {option.description ? <span className="composer-dropdown-option-description">{option.description}</span> : null}
              </span>
              {isSelected ? <StudioIcon name="check" size={14} /> : null}
            </button>
          );
        })}
      </Popover>
    </div>
  );
};
