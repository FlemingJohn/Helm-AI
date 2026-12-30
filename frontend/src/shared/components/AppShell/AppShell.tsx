import { Outlet } from "react-router-dom";
import { useToggle } from "../../hooks/useToggle";
import { SearchDialog } from "../SearchDialog/SearchDialog";
import { ToastProvider } from "../Toast/ToastProvider";
import { Sidebar } from "../Sidebar/Sidebar";
import "../../styles/AppShell.css";

export const AppShell = () => {
  const collapsed = useToggle(false);
  const search = useToggle(false);
  const shellClassName = collapsed.isOn ? "app-shell app-shell-collapsed" : "app-shell";

  return (
    <ToastProvider>
      <div className={shellClassName}>
      <Sidebar isCollapsed={collapsed.isOn} onToggleCollapsed={collapsed.toggle} onOpenSearch={search.toggle} />
      <main id="main-content" className="app-shell-main">
        <Outlet />
      </main>
      <SearchDialog isOpen={search.isOn} onClose={search.turnOff} />
      </div>
    </ToastProvider>
  );
};
