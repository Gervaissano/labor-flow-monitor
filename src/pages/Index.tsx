
import { useState } from "react";
import { Toaster } from "@/components/ui/toaster";
import Sidebar from "@/components/Sidebar";
import Dashboard from "@/components/Dashboard";
import Settings from "@/components/Settings";
import FloorPlan from "@/components/FloorPlan";
import Analytics from "@/components/Analytics";
import Reports from "@/components/Reports";
import { SidebarProvider } from "@/components/ui/sidebar";
import { ThemeProvider } from "@/contexts/ThemeContext";

const Index = () => {
  const [currentView, setCurrentView] = useState("dashboard");

  const renderCurrentView = () => {
    switch (currentView) {
      case "dashboard":
        return <Dashboard />;
      case "settings":
        return <Settings />;
      case "floorplan":
        return <FloorPlan />;
      case "analytics":
        return <Analytics />;
      case "reports":
        return <Reports />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <ThemeProvider>
      <SidebarProvider>
        <div className="min-h-screen flex w-full bg-gray-50 dark:bg-gray-900">
          <Sidebar currentView={currentView} onViewChange={setCurrentView} />
          <main className="flex-1 overflow-hidden">
            {renderCurrentView()}
          </main>
          <Toaster />
        </div>
      </SidebarProvider>
    </ThemeProvider>
  );
};

export default Index;
