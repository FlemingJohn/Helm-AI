import type { NoticedItem } from "../types/noticed";

export const noticedItems: NoticedItem[] = [
  { id: "noticed-tender", iconName: "tender", title: "A new tug tender fits your past work at 82", note: "Port Services, closes 14 Jan, like 3 tugs you've designed", actionLabel: "Start bid", path: "/studio/chats/chat-tug-tenders" },
  { id: "noticed-drawing", iconName: "hull", title: "Revision D of the midship drawing isn't checked", note: "Came in last night; revision C failed 3 rules", actionLabel: "Check rev D", path: "/studio/chats/chat-rev-d" },
  { id: "noticed-approval", iconName: "run", title: "Quote Q-2026-014 has waited 2 days", note: "The client wants it by 3 Jan", actionLabel: "Open approval", path: "/studio/runs?view=approvals" },
  { id: "noticed-rates", iconName: "book", title: "The steel rate sheet is 45 days old", note: "2 open quotes are priced from it", actionLabel: "Upload new sheet", path: "/studio/knowledge" },
  { id: "noticed-workflow", iconName: "grid", title: "You asked for a quote with a rule check 3 times", note: "A workflow could do it for every new enquiry", actionLabel: "Make a workflow", path: "/studio/chats/chat-hull-quote" },
];
