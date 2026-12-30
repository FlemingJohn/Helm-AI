import type { Integration, McpConnector } from "../types/integration";

export const integrations: Integration[] = [
  { id: "integration-mail", name: "Company mail", description: "Read enquiry mails and send approved quotes.", groupName: "Mail and files", iconName: "mail", isInstalled: true, usedBy: ["Quotation agent", "Report agent"], access: ["Read mail", "Send approved mail"], lastSyncLabel: "Synced 4 minutes ago" },
  { id: "integration-drive", name: "Drive or SharePoint", description: "Read drawings, rule books and rate sheets from shared folders.", groupName: "Mail and files", iconName: "folder", isInstalled: true, usedBy: ["Hull rule agent", "Quotation agent"], access: ["Read files"], lastSyncLabel: "Synced 1 hour ago" },
  { id: "integration-tender-portal", name: "Tender portals", description: "Read new tenders from public procurement portals each morning.", groupName: "Tenders", iconName: "globe", isInstalled: false, usedBy: ["Tender agent"], access: ["Read notices"] },
  { id: "integration-erp", name: "ERP", description: "Pull material rates and post won quotes as sales orders.", groupName: "Business systems", iconName: "server", isInstalled: false, usedBy: ["Quotation agent"], access: ["Read rates", "Create sales orders"] },
  { id: "integration-cad", name: "CAD exports", description: "Read drawing exports so rule checks see the latest revision.", groupName: "Engineering", iconName: "drawing", isInstalled: false, usedBy: ["Hull rule agent"], access: ["Read exports"] },
];

export const mcpConnectors: McpConnector[] = [];
