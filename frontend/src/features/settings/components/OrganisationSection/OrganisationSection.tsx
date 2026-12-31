import { useState } from "react";
import { Button } from "../../../../shared/components/Button/Button";
import { FactTable } from "../../../../shared/components/FactTable/FactTable";
import { IconButton } from "../../../../shared/components/IconButton/IconButton";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { SettingGroup } from "../../../../shared/components/SettingGroup/SettingGroup";
import { SettingRow } from "../../../../shared/components/SettingRow/SettingRow";
import { ToggleSwitch } from "../../../../shared/components/ToggleSwitch/ToggleSwitch";
import { account } from "../../../../shared/mock-data/account";
import { useCopyText } from "../../../../shared/hooks/useCopyText";
import { useToast } from "../../../../shared/hooks/useToast";
import { useToggle } from "../../../../shared/hooks/useToggle";
import { approvalTimeouts } from "../../content/approvalTimeouts";
import "../../styles/OrganisationSection.css";

export const OrganisationSection = () => {
  const keepDataInIndia = useToggle(true);
  const [timeoutIndex, setTimeoutIndex] = useState(1);
  const copyText = useCopyText();
  const { showToast } = useToast();

  const changeTimeout = () => {
    const nextIndex = (timeoutIndex + 1) % approvalTimeouts.length;
    setTimeoutIndex(nextIndex);
    showToast({ tone: "success", title: "Approval timeout changed", description: `Helm reminds the approver after ${approvalTimeouts[nextIndex]}.` });
  };

  return (
    <section>
      <SectionHeading title="Organisation" description={`Workspace defaults for everyone in ${account.workspaceName}.`} size="large" />
      <SettingGroup>
        <div className="organisation-section-workspace">
          <SectionHeading title="Workspace" iconName="grid" />
          <FactTable
            label="Workspace details"
            items={[
              { term: "Name", value: account.workspaceName },
              {
                term: "Address",
                value: (
                  <span className="organisation-section-url">
                    {account.workspaceUrl}
                    <IconButton iconName="copy" label="Copy workspace address" iconSize={14} onClick={() => copyText(account.workspaceUrl, "Workspace address copied")} />
                  </span>
                ),
              },
            ]}
          />
        </div>
      </SettingGroup>
      <SettingGroup>
        <SettingRow
          title="Approval timeout"
          description="How long an approval waits before Helm reminds the approver again."
          control={
            <span className="organisation-section-action">
              <Button variant="glass" onClick={changeTimeout}>
                <StudioIcon name="clock" />
                Change timeout
              </Button>
              <span className="organisation-section-current">Current: {approvalTimeouts[timeoutIndex]}</span>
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
