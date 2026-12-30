import { Button } from "../../../../shared/components/Button/Button";
import { IconButton } from "../../../../shared/components/IconButton/IconButton";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import { SettingGroup } from "../../../../shared/components/SettingGroup/SettingGroup";
import { SettingRow } from "../../../../shared/components/SettingRow/SettingRow";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { ToggleSwitch } from "../../../../shared/components/ToggleSwitch/ToggleSwitch";
import { account } from "../../../../shared/mock-data/account";
import { useToggle } from "../../../../shared/hooks/useToggle";
import "../../styles/OrganisationSection.css";

export const OrganisationSection = () => {
  const keepDataInIndia = useToggle(true);

  return (
    <section>
      <SectionHeading title="Organisation" description={`Workspace defaults for everyone in ${account.workspaceName}.`} size="large" />
      <SettingGroup>
        <div className="organisation-section-workspace">
          <SectionHeading title="Workspace" iconName="grid" />
          <dl className="organisation-section-facts">
            <div>
              <dt>Name</dt>
              <dd>{account.workspaceName}</dd>
            </div>
            <div>
              <dt>Address</dt>
              <dd className="organisation-section-url">
                {account.workspaceUrl}
                <IconButton iconName="copy" label="Copy workspace address" iconSize={14} />
              </dd>
            </div>
          </dl>
        </div>
      </SettingGroup>
      <SettingGroup>
        <SettingRow
          title="Approval timeout"
          description="How long an approval waits before Helm reminds the approver again."
          control={
            <span className="organisation-section-action">
              <Button variant="glass">
                <StudioIcon name="clock" />
                Change timeout
              </Button>
              <span className="organisation-section-current">Current: 2 working days</span>
            </span>
          }
        />
      </SettingGroup>
      <SectionHeading title="Data" iconName="lock" size="small" />
      <SettingGroup>
        <SettingRow
          title="Keep data in India"
          description="Drawings, quotes and run records stay in the Mumbai region."
          control={<ToggleSwitch label="Keep data in India" isOn={keepDataInIndia.isOn} onToggle={keepDataInIndia.toggle} />}
        />
      </SettingGroup>
    </section>
  );
};
