import type { ChatThread } from "../../../shared/types/chat";

export const buildDraftThread = (prompt: string, agentName: string): ChatThread => ({
  id: "new",
  title: prompt.length > 60 ? `${prompt.slice(0, 57)}...` : prompt,
  agentName,
  agentIconName: "agent",
  projectName: "None",
  group: "today",
  updatedOn: "2026-12-31",
  lastActivityLabel: "Just now",
  messages: [
    { id: "new-1", author: "user", senderName: "You", iconName: "user", text: prompt, blocks: [] },
    {
      id: "new-2",
      author: "agent",
      senderName: agentName,
      iconName: "agent",
      metaIconName: "run",
      metaLabel: "Planning the work",
      text: "I'm reading what you asked and planning the steps. The result shows up here, and nothing goes out before you say yes.",
      blocks: [],
    },
  ],
});
