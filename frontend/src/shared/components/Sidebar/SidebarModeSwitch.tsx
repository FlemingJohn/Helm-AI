import { useNavigate } from "react-router-dom";
import type { SidebarModeSwitchProps } from "../../interfaces/appShell";

export const SidebarModeSwitch = ({ options, activeMode }: SidebarModeSwitchProps) => {
  const navigate = useNavigate();

  return (
    <div className="sidebar-mode-switch" role="radiogroup" aria-label="Mode">
      {options.map((option) => {
        const isActive = option.value === activeMode;
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            className={isActive ? "sidebar-mode-option sidebar-mode-option-active" : "sidebar-mode-option"}
            onClick={() => navigate(option.path)}
          >
            {option.label}
          </button>
        );
      })}
    </div>
  );
};
