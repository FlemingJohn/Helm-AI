import { account } from "../../mock-data/account";
import { accountMenuLinks } from "../../mock-data/accountMenuLinks";
import { usageQuotas } from "../../mock-data/usageQuotas";
import { Avatar } from "../Avatar/Avatar";
import { StudioIcon } from "../Icons/StudioIcon";
import { MenuOption } from "../MenuOption/MenuOption";
import { MenuSection } from "../MenuSection/MenuSection";
import { ProgressBar } from "../ProgressBar/ProgressBar";
import "../../styles/AccountMenu.css";

export const AccountMenu = () => {
  const runQuota = usageQuotas[0];

  return (
    <div className="account-menu">
      <MenuSection>
        <div className="account-menu-identity">
          <Avatar initials={account.initials} />
          <div>
            <p className="account-menu-name">{account.workspaceName}</p>
            <p className="account-menu-plan">{account.planName} plan</p>
          </div>
        </div>
        {runQuota ? (
          <div className="account-menu-usage">
            <div className="account-menu-usage-row">
              <span>{runQuota.name}</span>
              <span>
                {runQuota.used} of {runQuota.quota}
              </span>
            </div>
            <ProgressBar label={runQuota.name} value={runQuota.used} max={runQuota.quota} />
          </div>
        ) : null}
      </MenuSection>
      <MenuSection>
        {accountMenuLinks.map((link) => (
          <MenuOption key={link.path} label={link.label} iconName={link.iconName} to={link.path} />
        ))}
        <MenuOption
          label="Appearance"
          iconName="moon"
          to="/studio/settings/appearance"
          trailing={
            <>
              Dark
              <StudioIcon name="chevron-right" size={12} />
            </>
          }
        />
      </MenuSection>
      <MenuSection>
        <MenuOption label="Log out" iconName="logout" to="/" />
      </MenuSection>
    </div>
  );
};
