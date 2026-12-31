import { account } from "../../mock-data/account";
import { getStartedSteps } from "../../mock-data/getStartedSteps";
import { useToggle } from "../../hooks/useToggle";
import { Avatar } from "../Avatar/Avatar";
import { StudioIcon } from "../Icons/StudioIcon";
import { Popover } from "../Popover/Popover";
import { AccountMenu } from "./AccountMenu";
import { GetStartedPanel } from "./GetStartedPanel";
import { ProgressRing } from "./ProgressRing";

export const SidebarFooter = () => {
  const getStarted = useToggle(false);
  const accountMenu = useToggle(false);
  const completedCount = getStartedSteps.filter((step) => step.isDone).length;

  return (
    <div className="sidebar-footer">
      <div className="sidebar-footer-anchor">
        <button type="button" className="sidebar-link sidebar-footer-button" onClick={getStarted.toggle}>
          <StudioIcon name="lightbulb" />
          <span className="sidebar-link-label">Get started</span>
          <ProgressRing completed={completedCount} total={getStartedSteps.length} />
        </button>
        <Popover isOpen={getStarted.isOn} onClose={getStarted.turnOff} className="get-started-popover">
          <GetStartedPanel steps={getStartedSteps} />
        </Popover>
      </div>
      <a className="sidebar-link sidebar-footer-button" href="https://github.com/FlemingJohn/Helm-AI#readme" target="_blank" rel="noreferrer">
        <StudioIcon name="help" />
        <span className="sidebar-link-label">Help and docs</span>
      </a>
      <div className="sidebar-footer-anchor">
        <button type="button" className="sidebar-account-button" aria-expanded={accountMenu.isOn} onClick={accountMenu.toggle}>
          <Avatar initials={account.initials.slice(0, 1)} size="small" />
          <span className="sidebar-account-name">{account.name}</span>
          <span className="sidebar-account-plan">{account.planName}</span>
        </button>
        <Popover isOpen={accountMenu.isOn} onClose={accountMenu.turnOff} className="account-popover">
          <AccountMenu />
        </Popover>
      </div>
    </div>
  );
};
