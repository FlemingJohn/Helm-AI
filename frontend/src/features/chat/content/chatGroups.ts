import type { ChatGroup } from "../../../shared/types/chat";

export const chatGroupTitles: Record<ChatGroup, string> = {
  today: "Today",
  yesterday: "Yesterday",
  week: "This week",
};

export const chatGroupOrder: ChatGroup[] = ["today", "yesterday", "week"];
