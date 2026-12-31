import type { RecentChat } from "../types/recentChat";
import { chatThreads } from "./chatThreads";

export const recentChats: RecentChat[] = chatThreads.map((thread) => ({
  id: thread.id,
  title: thread.title,
  projectName: thread.projectName,
  updatedOn: thread.updatedOn,
}));
