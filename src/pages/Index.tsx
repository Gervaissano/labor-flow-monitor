
import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/components/Dashboard";
import Settings from "@/components/Settings";
import FloorPlan from "@/components/FloorPlan";
import Analytics from "@/components/Analytics";
import Reports from "@/components/Reports";
import AuthWrapper from "@/components/auth/AuthWrapper";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { useRoleAccess } from "@/hooks/useRoleAccess";

interface User {
  id: string;
  email: string;
  role: 'admin' | 'supervisor' | 'viewer';
  logout?: () => void;
}

const AppContent = ({ user }: { user: User }) => {
  const [currentView, setCurrentView] = useState("dashboard");
  const permissions = useRoleAccess(user);

  const renderCurrentView = () => {
    switch (currentView) {
      case "dashboard":
        return permissions.canViewDashboard ? <Dashboard user={user} /> : <div className="p-6"><h1>Access Denied</h1></div>;
      case "settings":
        return permissions.canViewSettings ? <Settings user={user} /> : <div className="p-6"><h1>Access Denied</h1></div>;
      case "floorplan":
        return permissions.canViewFloorPlan ? <FloorPlan user={user} /> : <div className="p-6"><h1>Access Denied</h1></div>;
      case "analytics":
        return permissions.canViewAnalytics ? <Analytics user={user} /> : <div className="p-6"><h1>Access Denied</h1></div>;
      case "reports":
        return permissions.canViewReports ? <Reports user={user} /> : <div className="p-6"><h1>Access Denied</h1></div>;
      default:
        return <Dashboard user={user} />;
    }
  };

  return (
    <SidebarProvider>
      <div className="min-h-screen flex w-full bg-gray-50 dark:bg-gray-900">
        <Sidebar 
          currentView={currentView} 
          onViewChange={setCurrentView} 
          user={user}
          permissions={permissions}
        />
        <main className="flex-1 overflow-hidden">
          {renderCurrentView()}
        </main>
        <Toaster />
      </div>
    </SidebarProvider>
  );
};

const Index = () => {
  return (
    <ThemeProvider>
      <AuthWrapper>
        {(user) => <AppContent user={user} />}
      </AuthWrapper>
    </ThemeProvider>
  );
};

export default Index;
