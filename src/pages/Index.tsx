import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/components/Dashboard";
import Settings from "@/components/Settings";
import FloorPlan from "@/components/FloorPlan";
import Analytics from "@/components/Analytics";
import Reports from "@/components/Reports";
import AuthWrapper from "@/components/auth/AuthWrapper";
import { AuthProvider, type AppUser } from "@/contexts/AuthContext";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ThemeProvider } from "@/contexts/ThemeContext";
import { useRoleAccess } from "@/hooks/useRoleAccess";
import Chatbot from "@/components/Chatbot";

const AppContent = ({ user }: { user: AppUser & { logout: () => void } }) => {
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
        <main className="flex-1 min-w-0 overflow-x-hidden overflow-y-auto pt-14 md:pt-0">
          {renderCurrentView()}
        </main>
        <Toaster />
        <Chatbot />
      </div>
    </SidebarProvider>
  );
};

const Index = () => {
  return (
    <ThemeProvider>
      <AuthProvider>
        <AuthWrapper>
          {(user) => <AppContent user={user} />}
        </AuthWrapper>
      </AuthProvider>
    </ThemeProvider>
  );
};

export default Index;
