import type { RecentsFilterMenuProps } from "../../interfaces/appShell";
import { StudioIcon } from "../Icons/StudioIcon";
import "../../styles/RecentsFilterMenu.css";

export const RecentsFilterMenu = ({ groups, selectedValues, onSelect }: RecentsFilterMenuProps) => (
  <div className="recents-filter-menu">
    {groups.map((group) => (
      <div key={group.id} className="recents-filter-group">
        <p className="recents-filter-title">{group.title}</p>
        {group.options.map((option) => {
          const isSelected = selectedValues[group.id] === option.value;
          return (
            <button
              key={option.value}
              type="button"
              role="menuitemradio"
              aria-checked={isSelected}
              className="recents-filter-option"
              onClick={() => onSelect(group.id, option.value)}
            >
              {option.label}
              {isSelected ? <StudioIcon name="check" size={14} /> : null}
            </button>
          );
        })}
      </div>
    ))}
  </div>
);
