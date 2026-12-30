import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import type { MenuGroupListProps } from "../../interfaces/navigation";

export const MenuGroupList = ({ group, columnCount, showDescriptions, onSelectTarget }: MenuGroupListProps) => (
  <div className="menu-group">
    <p className="text-eyebrow menu-group-label">{group.label}</p>
    <div className={`menu-group-items menu-group-columns-${columnCount}`}>
      {group.items.map((item) => (
        <button
          key={item.title}
          type="button"
          role="menuitem"
          className={showDescriptions ? "menu-item" : "menu-item menu-item-compact"}
          onClick={() => onSelectTarget(item.targetId)}
        >
          <span className="menu-item-icon">
            <StudioIcon name={item.iconName} size={showDescriptions ? 16 : 18} />
          </span>
          <span className="menu-item-copy">
            <span className="menu-item-title">{item.title}</span>
            {showDescriptions && item.description ? <span className="menu-item-description">{item.description}</span> : null}
          </span>
        </button>
      ))}
    </div>
  </div>
);
