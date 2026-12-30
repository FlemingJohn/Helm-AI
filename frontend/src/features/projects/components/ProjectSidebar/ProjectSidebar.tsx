import { Avatar } from "../../../../shared/components/Avatar/Avatar";
import { Card } from "../../../../shared/components/Card/Card";
import { FactTable } from "../../../../shared/components/FactTable/FactTable";
import { StepTimeline } from "../../../../shared/components/StepTimeline/StepTimeline";
import { formatCount } from "../../../../shared/formatters/formatCount";
import { formatDate } from "../../../../shared/formatters/formatDate";
import { formatInitials } from "../../../../shared/formatters/formatInitials";
import { formatRupees } from "../../../../shared/formatters/formatRupees";
import type { StudioIconName } from "../../../../shared/interfaces/icon";
import type { IconTileTone } from "../../../../shared/interfaces/iconTile";
import type { StepTimelineItem } from "../../../../shared/interfaces/stepTimeline";
import type { ProjectActivity } from "../../../../shared/types/project";
import type { ProjectSidebarProps } from "../../interfaces/projects";
import "../../styles/ProjectSidebar.css";

const activityIcons: Record<ProjectActivity["kind"], StudioIconName> = {
  quote: "quotation",
  tender: "tender",
  check: "hull",
  note: "message",
};

const activityTones: Record<ProjectActivity["kind"], IconTileTone> = {
  quote: "approval",
  tender: "trigger",
  check: "negative",
  note: "neutral",
};

export const ProjectSidebar = ({ project, detail }: ProjectSidebarProps) => {
  const { summary, vessel } = project;
  const activityItems: StepTimelineItem[] = detail.activity.map((activity) => ({
    id: activity.id,
    iconName: activityIcons[activity.kind],
    iconTone: activityTones[activity.kind],
    state: "done",
    title: activity.title,
    meta: activity.detail,
    trailing: <span className="project-sidebar-date">{formatDate(activity.happenedOn)}</span>,
  }));

  return (
    <aside className="project-sidebar">
      <Card eyebrow="Vessel and team" title="Particulars" iconName="anchor" iconTone="trigger">
        <FactTable
          label="Vessel particulars"
          items={[
            { term: "Type", value: vessel?.vesselType ?? "Unknown" },
            { term: "Length", value: vessel ? `${vessel.lengthInMetres} m` : "Unknown" },
            { term: "Owner", value: vessel?.owner ?? "Unknown" },
            { term: "Work in hand", value: formatRupees(summary.valueInRupees) },
          ]}
        />
        <p className="project-sidebar-team-title">{formatCount(summary.memberNames.length, "person", "people")} on this project</p>
        <ul className="project-sidebar-team">
          {summary.memberNames.map((memberName) => (
            <li key={memberName} title={memberName}>
              <Avatar initials={formatInitials(memberName)} size="small" />
            </li>
          ))}
        </ul>
      </Card>
      <Card eyebrow="Activity" title="Latest" iconName="history">
        <StepTimeline label="Project activity" items={activityItems} />
      </Card>
    </aside>
  );
};
