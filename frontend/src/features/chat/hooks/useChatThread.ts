import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { chatThreads } from "../../../shared/mock-data/chatThreads";
import type { ChatMessage } from "../../../shared/types/chat";
import { buildDraftThread } from "../content/draftThread";
import { buildFollowUpMessages } from "../content/followUpReply";
import type { ChatDraft } from "../interfaces/chat";

export const useChatThread = (chatId: string) => {
  const location = useLocation();
  const [addedMessages, setAddedMessages] = useState<ChatMessage[]>([]);
  const draft = location.state as ChatDraft | null;

  useEffect(() => {
    setAddedMessages([]);
  }, [chatId]);

  const savedThread = chatThreads.find((thread) => thread.id === chatId);
  const draftThread = chatId === "new" && draft ? buildDraftThread(draft.prompt, draft.agentName) : undefined;
  const thread = savedThread ?? draftThread;

  const sendMessage = (text: string) => {
    if (!thread) {
      return;
    }
    const followUp = buildFollowUpMessages(text, thread.agentName, addedMessages.length);
    setAddedMessages((currentMessages) => [...currentMessages, ...followUp]);
  };

  const messages = thread ? [...thread.messages, ...addedMessages] : [];

  return { thread, messages, sendMessage };
};
