import { useState } from "react";
import type { RecentsFilterGroup } from "../interfaces/appShell";

const filterGroups: RecentsFilterGroup[] = [
  { id: "group", title: "Group by", options: [{ value: "none", label: "None" }, { value: "project", label: "Project" }, { value: "date", label: "Date" }] },
  { id: "show", title: "Show", options: [{ value: "all", label: "All chats" }, { value: "in-project", label: "In a project" }, { value: "no-project", label: "Not in a project" }] },
  { id: "sort", title: "Sort by", options: [{ value: "activity", label: "Last activity" }, { value: "created", label: "Date created" }] },
];

const defaultValues: Record<string, string> = { group: "none", show: "all", sort: "activity" };

export const useRecentsFilter = () => {
  const [selectedValues, setSelectedValues] = useState(defaultValues);

  const selectValue = (groupId: string, value: string) => {
    setSelectedValues((currentValues) => ({ ...currentValues, [groupId]: value }));
  };

  return { filterGroups, selectedValues, selectValue };
};
