import { Button } from "../../../../shared/components/Button/Button";
import { StudioIcon } from "../../../../shared/components/Icons/StudioIcon";
import { SearchField } from "../../../../shared/components/SearchField/SearchField";
import { formatDate } from "../../../../shared/formatters/formatDate";
import { useMemberSearch } from "../../hooks/useMemberSearch";
import { SettingsSectionHeading } from "../SettingsSectionHeading";
import "../../styles/MembersSection.css";

export const MembersSection = () => {
  const { searchText, setSearchText, visibleMembers, memberCount, seatCount } = useMemberSearch();

  return (
    <section>
      <SettingsSectionHeading title="Members" description={`${memberCount} of ${seatCount} seats in use.`} />
      <div className="members-section-toolbar">
        <SearchField label="Search members" value={searchText} onChange={setSearchText} />
        <Button variant="solid">
          <StudioIcon name="plus" />
          Invite member
        </Button>
      </div>
      <table className="members-section-table" aria-label="Members">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Joined on</th>
            <th>Role</th>
          </tr>
        </thead>
        <tbody>
          {visibleMembers.map((member) => (
            <tr key={member.id}>
              <td>
                <span className="members-section-name">
                  <span className="members-section-avatar">{member.initials}</span>
                  {member.name}
                </span>
              </td>
              <td className="members-section-muted">{member.email}</td>
              <td className="members-section-muted">{formatDate(member.joinedOn)}</td>
              <td>{member.role}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </section>
  );
};
