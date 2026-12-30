import { Outlet } from "react-router-dom";
import { Header } from "../Header/Header";
import { Sidebar } from "../Sidebar/Sidebar";
import "../../styles/AppShell.css";

export const AppShell = () => (
  <div className="app-shell">
    <Sidebar />
    <div className="app-shell-main">
      <Header />
      <main className="app-shell-content">
        <Outlet />
      </main>
    </div>
  </div>
);
