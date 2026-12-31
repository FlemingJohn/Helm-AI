import { useNavigate, useParams } from "react-router-dom";
import { Button } from "../../shared/components/Button/Button";
import { EmptyState } from "../../shared/components/EmptyState/EmptyState";
import { PageFrame } from "../../shared/components/PageFrame/PageFrame";
import { ChatComposer } from "./components/ChatComposer/ChatComposer";
import { ChatHeader } from "./components/ChatHeader/ChatHeader";
import { ChatThreadView } from "./components/ChatThreadView/ChatThreadView";
import { SaveWorkflowDialog } from "./components/SaveWorkflowDialog/SaveWorkflowDialog";
import { useApprovalDecisions } from "./hooks/useApprovalDecisions";
import { useChatThread } from "./hooks/useChatThread";
import { useSaveWorkflowDialog } from "./hooks/useSaveWorkflowDialog";
import "./styles/ChatPage.css";

export const ChatPage = () => {
  const { chatId = "" } = useParams();
  const navigate = useNavigate();
  const { thread, messages, sendMessage } = useChatThread(chatId);
  const { decisions, decide } = useApprovalDecisions();
  const saveDialog = useSaveWorkflowDialog();

  if (!thread) {
    return (
      <PageFrame title="Chat" iconName="chat" description="This chat isn't here any more.">
        <EmptyState
          iconName="chat"
          title="Chat not found"
          description="Pick another from All chats"
          action={
            <Button variant="glass" onClick={() => navigate("/studio/chats")}>
              Open All chats
            </Button>
          }
        />
      </PageFrame>
    );
  }

  return (
    <PageFrame bodyClassName="chat-page">
      <ChatHeader thread={thread} />
      <div className="chat-page-scroll">
        <ChatThreadView messages={messages} decisions={decisions} onDecide={decide} onSaveWorkflow={saveDialog.openDialog} />
      </div>
      <ChatComposer onSend={sendMessage} />
      {saveDialog.openBlock ? <SaveWorkflowDialog block={saveDialog.openBlock} onClose={saveDialog.closeDialog} onSave={saveDialog.saveWorkflow} onEdit={saveDialog.editWorkflow} /> : null}
    </PageFrame>
  );
};
