import type { NavigationMenuPanelProps } from "../../interfaces/navigation";

export const NavigationMenuPanel = ({ entry, onSelectTarget }: NavigationMenuPanelProps) => (
  <div className="navigation-menu-panel" role="menu">
    <div className="navigation-menu-panel-inner">
      <p className="text-eyebrow navigation-menu-panel-label">{entry.label}</p>
      <div className="navigation-menu-panel-items">
        {entry.menuItems?.map((menuItem) => (
          <button
            key={menuItem.title}
            type="button"
            role="menuitem"
            className="navigation-menu-item"
            onClick={() => onSelectTarget(menuItem.targetId)}
          >
            <span className="navigation-menu-item-title">{menuItem.title}</span>
            <span className="navigation-menu-item-description">{menuItem.description}</span>
          </button>
        ))}
      </div>
    </div>
  </div>
);
