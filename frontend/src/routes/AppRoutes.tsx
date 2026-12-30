import { Navigate, Route, Routes } from "react-router-dom";
import { DashboardPage } from "../features/dashboard/DashboardPage";
import { HullRuleCheckPage } from "../features/hull-rule-check/HullRuleCheckPage";
import { LandingPage } from "../features/landing/LandingPage";
import { QuotationCopilotPage } from "../features/quotation-copilot/QuotationCopilotPage";
import { TenderScoutPage } from "../features/tender-scout/TenderScoutPage";
import { WorkflowRunPage } from "../features/workflow-run/WorkflowRunPage";
import { AppShell } from "../shared/components/AppShell/AppShell";

export const AppRoutes = () => (
  <Routes>
    <Route path="/" element={<LandingPage />} />
    <Route path="/studio" element={<AppShell />}>
      <Route index element={<DashboardPage />} />
      <Route path="quotations" element={<QuotationCopilotPage />} />
      <Route path="tenders" element={<TenderScoutPage />} />
      <Route path="hull-checks" element={<HullRuleCheckPage />} />
      <Route path="runs" element={<WorkflowRunPage />} />
    </Route>
    <Route path="*" element={<Navigate to="/" replace />} />
  </Routes>
);
