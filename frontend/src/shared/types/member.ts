export interface Member {
  id: string;
  name: string;
  initials: string;
  email: string;
  role: string;
  joinedOn: string;
}

export interface Account {
  name: string;
  initials: string;
  email: string;
  role: string;
  planName: string;
  workspaceName: string;
  workspaceUrl: string;
  joinedOn: string;
}
