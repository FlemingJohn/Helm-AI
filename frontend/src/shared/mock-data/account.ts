import type { Account, Member } from "../types/member";

export const account: Account = {
  name: "Fleming John",
  initials: "FJ",
  email: "user@example.com",
  role: "Admin",
  planName: "Pilot",
  workspaceName: "Sample Marine Design",
  workspaceUrl: "https://sample.helm.app",
  joinedOn: "2026-12-20",
};

export const members: Member[] = [
  { id: "member-1", name: "Sample User", initials: "SU", email: "user@example.com", role: "Admin", joinedOn: "2026-12-20" },
  { id: "member-2", name: "Commercial Head (sample)", initials: "CH", email: "commercial@example.com", role: "Approver", joinedOn: "2026-12-21" },
  { id: "member-3", name: "Naval Architect (sample)", initials: "NA", email: "architect@example.com", role: "Approver", joinedOn: "2026-12-21" },
  { id: "member-4", name: "Estimation team", initials: "ET", email: "estimation@example.com", role: "Member", joinedOn: "2026-12-22" },
];
