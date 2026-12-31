import { Avatar } from "../../../../shared/components/Avatar/Avatar";
import { Button } from "../../../../shared/components/Button/Button";
import { DataTable } from "../../../../shared/components/DataTable/DataTable";
import { PageToolbar } from "../../../../shared/components/PageToolbar/PageToolbar";
import { SearchField } from "../../../../shared/components/SearchField/SearchField";
import { SectionHeading } from "../../../../shared/components/SectionHeading/SectionHeading";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { formatDate } from "../../../../shared/formatters/formatDate";
import type { DataTableColumn } from "../../../../shared/interfaces/dataTable";
import type { Member } from "../../../../shared/types/member";
import { useCopyText } from "../../../../shared/hooks/useCopyText";
import { useMemberSearch } from "../../hooks/useMemberSearch";
import "../../styles/MembersSection.css";

const memberColumns: DataTableColumn<Member>[] = [
  {
    id: "name",
    header: "Name",
    renderCell: (member) => (
      <span className="members-section-name">
        <Avatar initials={member.initials} size="small" />
        {member.name}
      </span>
    ),
  },
  { id: "email", header: "Email", cellKind: "muted", renderCell: (member) => member.email },
  { id: "joined", header: "Joined on", cellKind: "muted", renderCell: (member) => formatDate(member.joinedOn) },
  { id: "role", header: "Role", renderCell: (member) => member.role },
];

export const MembersSection = () => {
  const { searchText, setSearchText, visibleMembers, memberCount, seatCount } = useMemberSearch();
  const copyText = useCopyText();

  return (
    <section>
      <SectionHeading title="Members" description={`${memberCount} of ${seatCount} seats in use.`} size="large" />
      <PageToolbar leading={<SearchField label="Search members" value={searchText} onChange={setSearchText} />}>
        <Button variant="solid" onClick={() => copyText("https://helm-ai-alpha.vercel.app/studio", "Invite link copied")}>
          <StudioIcon name="plus" />
          Invite member
        </Button>
      </PageToolbar>
      <DataTable label="Members" columns={memberColumns} rows={visibleMembers} getRowId={(member) => member.id} emptyMessage="No members match" />
    </section>
  );
};
