import { useState } from "react";
import type { RecentChat } from "../types/recentChat";

const shownRecentCount = 5;

export const useRecentsSearch = (recentChats: RecentChat[]) => {
  const [searchText, setSearchText] = useState("");
  const query = searchText.trim().toLowerCase();
  const matchingChats = recentChats.filter((chat) => chat.title.toLowerCase().includes(query));
  const shownChats = query.length > 0 ? matchingChats : matchingChats.slice(0, shownRecentCount);

  return { searchText, setSearchText, shownChats, hasNoMatch: shownChats.length === 0 };
};
