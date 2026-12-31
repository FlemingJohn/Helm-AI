import { Navigate, Route, Routes } from "react-router-dom";
import { AgentsPage } from "../features/agents/AgentsPage";
import { AllChatsPage } from "../features/chat/AllChatsPage";
import { ChatPage } from "../features/chat/ChatPage";
import { HomePage } from "../features/home/HomePage";
import { HullRuleCheckPage } from "../features/hull-rule-check/HullRuleCheckPage";
import { IntegrationsPage } from "../features/integrations/IntegrationsPage";
import { KnowledgePage } from "../features/knowledge/KnowledgePage";
import { LandingPage } from "../features/landing/LandingPage";
import { ProjectDetailPage } from "../features/projects/ProjectDetailPage";
import { ProjectsPage } from "../features/projects/ProjectsPage";
import { QuotationCopilotPage } from "../features/quotation-copilot/QuotationCopilotPage";
import { SettingsPage } from "../features/settings/SettingsPage";
import { TenderScoutPage } from "../features/tender-scout/TenderScoutPage";
import { WorkflowEditorPage } from "../features/workflow-editor/WorkflowEditorPage";
import { WorkflowRunPage } from "../features/workflow-run/WorkflowRunPage";
import { WorkflowTemplatesPage } from "../features/workflow-templates/WorkflowTemplatesPage";
import { AppShell } from "../shared/components/AppShell/AppShell";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/studio" element={<AppShell />}>
      <Route index element={<HomePage />} />
      <Route path="chats" element={<AllChatsPage />} />
      <Route path="chats/:chatId" element={<ChatPage />} />
      <Route path="quotations" element={<QuotationCopilotPage />} />
      <Route path="tenders" element={<TenderScoutPage />} />
      <Route path="hull-checks" element={<HullRuleCheckPage />} />
      <Route path="workflows" element={<WorkflowTemplatesPage />} />
      <Route path="workflows/editor" element={<WorkflowEditorPage />} />
      <Route path="runs" element={<WorkflowRunPage />} />
      <Route path="projects" element={<ProjectsPage />} />
      <Route path="projects/:projectId" element={<ProjectDetailPage />} />
      <Route path="agents" element={<AgentsPage />} />
      <Route path="integrations" element={<IntegrationsPage />} />
      <Route path="knowledge" element={<KnowledgePage />} />
      <Route path="settings" element={<Navigate to="/studio/settings/profile" replace />} />
      <Route path="settings/:section" element={<SettingsPage />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);
