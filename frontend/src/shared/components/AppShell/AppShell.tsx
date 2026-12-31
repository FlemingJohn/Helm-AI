import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { useSearchShortcut } from "../../hooks/useSearchShortcut";
import { useToggle } from "../../hooks/useToggle";
import { MobileTopBar } from "../MobileTopBar/MobileTopBar";
import { SearchDialog } from "../SearchDialog/SearchDialog";
import { ToastProvider } from "../Toast/ToastProvider";
import { Sidebar } from "../Sidebar/Sidebar";
import "../../styles/AppShell.css";

export const AppShell = () => {
  const collapsed = useToggle(false);
  const search = useToggle(false);
  const navigation = useToggle(false);
  const { pathname } = useLocation();
  const closeNavigation = navigation.turnOff;
  useSearchShortcut(search.turnOn);

  useEffect(() => {
    closeNavigation();
  }, [pathname, closeNavigation]);

  const shellClassNames = ["app-shell", collapsed.isOn ? "app-shell-collapsed" : "", navigation.isOn ? "app-shell-navigation-open" : ""].filter(Boolean).join(" ");

  return (
    <ToastProvider>
      <div className={shellClassNames}>
        <MobileTopBar isNavigationOpen={navigation.isOn} onToggleNavigation={navigation.toggle} onOpenSearch={search.toggle} />
        <Sidebar isCollapsed={collapsed.isOn} onToggleCollapsed={collapsed.toggle} onOpenSearch={search.toggle} />
        <button type="button" className="app-shell-backdrop" aria-label="Close menu" tabIndex={-1} onClick={navigation.turnOff} />
        <main id="main-content" className="app-shell-main">
          <Outlet />
        </main>
        <SearchDialog isOpen={search.isOn} onClose={search.turnOff} />
      </div>
    </ToastProvider>
  );
};
