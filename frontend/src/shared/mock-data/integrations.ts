import type { Integration, McpConnector } from "../types/integration";

export const integrations: Integration[] = [
  { id: "integration-mail", name: "Company mail", description: "Read enquiry mails and send approved quotes.", groupName: "Mail and files", iconName: "mail", isInstalled: true },
  { id: "integration-drive", name: "Drive or SharePoint", description: "Read drawings, rule books and rate sheets from shared folders.", groupName: "Mail and files", iconName: "folder", isInstalled: true },
  { id: "integration-tender-portal", name: "Tender portals", description: "Read new tenders from public procurement portals each morning.", groupName: "Tenders", iconName: "globe", isInstalled: false },
  { id: "integration-erp", name: "ERP", description: "Pull material rates and post won quotes as sales orders.", groupName: "Business systems", iconName: "server", isInstalled: false },
  { id: "integration-cad", name: "CAD exports", description: "Read drawing exports so rule checks see the latest revision.", groupName: "Engineering", iconName: "drawing", isInstalled: false },
];

export const mcpConnectors: McpConnector[] = [];
