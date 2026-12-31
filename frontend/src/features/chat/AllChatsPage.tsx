import { useNavigate } from "react-router-dom";
import { Button } from "../../shared/components/Button/Button";
import { Dropdown } from "../../shared/components/Dropdown/Dropdown";
import { EmptyState } from "../../shared/components/EmptyState/EmptyState";
import { StudioIcon } from "../../shared/components/Icons/StudioIcon";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { PageToolbar } from "../../shared/components/PageToolbar/PageToolbar";
import { SearchField } from "../../shared/components/SearchField/SearchField";
import { AllChatsGroup } from "./components/AllChatsGroup/AllChatsGroup";
import { useAllChats } from "./hooks/useAllChats";
import "./styles/AllChatsPage.css";

export const AllChatsPage = () => {
  const navigate = useNavigate();
  const { searchText, setSearchText, agentFilter, setAgentFilter, agentOptions, selectedAgentLabel, groups } = useAllChats();

  return (
    <PageFrame
      title="All chats"
      iconName="chat"
      description="Every chat with Helm, newest first, so you can pick one up again."
      actions={
        <Button variant="solid" onClick={() => navigate("/studio")}>
          <StudioIcon name="plus" />
          New chat
        </Button>
      }
    >
      <div className="all-chats-page">
        <PageToolbar leading={<SearchField label="Search chats" value={searchText} onChange={setSearchText} />}>
          <Dropdown menuTitle="Agent" iconName="agent" buttonLabel={selectedAgentLabel} options={agentOptions} selectedValue={agentFilter} onSelect={setAgentFilter} alignment="end" />
        </PageToolbar>
        {groups.map((group) => (
          <AllChatsGroup key={group.id} title={group.title} threads={group.threads} />
        ))}
        {groups.length === 0 ? <EmptyState iconName="search" title="No match" description="Try another name" /> : null}
      </div>
    </PageFrame>
  );
};
