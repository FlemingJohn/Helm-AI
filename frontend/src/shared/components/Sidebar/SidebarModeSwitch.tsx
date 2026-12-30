import { useNavigate } from "react-router-dom";
import type { SidebarModeSwitchProps } from "../../interfaces/appShell";
import type { SidebarMode } from "../../interfaces/navigation";
import { SegmentedTabs } from "../SegmentedTabs/SegmentedTabs";

export const SidebarModeSwitch = ({ options, activeMode }: SidebarModeSwitchProps) => {
  const navigate = useNavigate();

  const switchMode = (mode: SidebarMode) => {
    const matchingOption = options.find((option) => option.value === mode);
    if (matchingOption) {
      navigate(matchingOption.path);
    }
  };

  return (
    <div className="sidebar-mode-switch">
      <SegmentedTabs label="Mode" isStretched options={options} selectedValue={activeMode} onSelect={switchMode} />
    </div>
  );
};
