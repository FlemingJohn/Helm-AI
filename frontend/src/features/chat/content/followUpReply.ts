import type { ChatMessage } from "../../../shared/types/chat";

export const buildFollowUpMessages = (text: string, agentName: string, messageNumber: number): ChatMessage[] => [
  { id: `follow-up-${messageNumber}-user`, author: "user", senderName: "You", iconName: "user", text, blocks: [] },
  {
    id: `follow-up-${messageNumber}-agent`,
    author: "agent",
    senderName: agentName,
    iconName: "agent",
    metaIconName: "run",
    metaLabel: "Working on it",
    text: "On it. I'll add the result to this chat when it's ready.",
    blocks: [],
  },
];
