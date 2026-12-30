import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import "./shared/styles/theme.css";
import "./shared/styles/typography.css";
import "./shared/styles/motion.css";
import "./shared/styles/base.css";
import { AppRoutes } from "./routes/AppRoutes";
import { SplashScreen } from "./shared/components/SplashScreen/SplashScreen";

const rootElement = document.getElementById("root");

if (rootElement) {
  createRoot(rootElement).render(
    <StrictMode>
      <BrowserRouter>
        <SplashScreen />
        <AppRoutes />
      </BrowserRouter>
    </StrictMode>,
  );
}
