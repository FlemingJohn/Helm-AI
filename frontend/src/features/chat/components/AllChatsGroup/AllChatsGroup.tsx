import { useNavigate } from "react-router-dom";
import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { MetaLine } from "../../../../shared/components/MetaLine/MetaLine";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { ChatThread } from "../../../../shared/types/chat";
import type { AllChatsGroupProps } from "../../interfaces/chat";

const chatColumns: DataTableColumn<ChatThread>[] = [
  {
    id: "chat",
    header: "Chat",
    sortValue: (thread) => thread.title,
    renderCell: (thread) => (
      <span className="all-chats-title">
        <StudioIcon name={thread.agentIconName} size={15} />
        {thread.title}
      </span>
    ),
  },
  { id: "agent", header: "Agent", sortValue: (thread) => thread.agentName, renderCell: (thread) => <MetaLine iconName="agent">{thread.agentName}</MetaLine> },
  { id: "project", header: "Project", sortValue: (thread) => thread.projectName, renderCell: (thread) => <MetaLine iconName="anchor">{thread.projectName}</MetaLine> },
  { id: "activity", header: "Last activity", sortValue: (thread) => thread.updatedOn, renderCell: (thread) => <MetaLine iconName="clock">{thread.lastActivityLabel}</MetaLine> },
];

export const AllChatsGroup = ({ title, threads }: AllChatsGroupProps) => {
  const navigate = useNavigate();

  return (
    <section className="all-chats-group">
      <SectionHeading title={title} iconName="clock" size="small" />
      <DataTable label={`${title} chats`} columns={chatColumns} rows={threads} getRowId={(thread) => thread.id} onRowClick={(thread) => navigate(`/studio/chats/${thread.id}`)} isPaginated={false} />
    </section>
  );
};
