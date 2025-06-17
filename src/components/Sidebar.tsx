
import { useState } from "react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { 
  LayoutDashboard, 
  Settings, 
  MapPin, 
  BarChart3, 
  FileText,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User
} from "lucide-react";

interface User {
  id: string;
  email: string;
  role: 'admin' | 'supervisor' | 'viewer';
  logout?: () => void;
}

interface RolePermissions {
  canViewDashboard: boolean;
  canViewSettings: boolean;
  canViewFloorPlan: boolean;
  canViewAnalytics: boolean;
  canViewReports: boolean;
}

interface SidebarProps {
  currentView: string;
  onViewChange: (view: string) => void;
  user: User;
  permissions: RolePermissions;
}

const Sidebar = ({ currentView, onViewChange, user, permissions }: SidebarProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, permission: permissions.canViewDashboard },
    { id: "floorplan", label: "Floor Plan", icon: MapPin, permission: permissions.canViewFloorPlan },
    { id: "analytics", label: "Analytics", icon: BarChart3, permission: permissions.canViewAnalytics },
    { id: "reports", label: "Reports", icon: FileText, permission: permissions.canViewReports },
    { id: "settings", label: "Settings", icon: Settings, permission: permissions.canViewSettings },
  ].filter(item => item.permission);

  const getRoleBadgeColor = (role: string) => {
    switch (role) {
      case 'admin': return 'bg-red-500 text-white';
      case 'supervisor': return 'bg-blue-500 text-white';
      case 'viewer': return 'bg-green-500 text-white';
      default: return 'bg-gray-500 text-white';
    }
  };

  return (
    <div className={cn(
      "bg-slate-900 dark:bg-slate-950 text-white transition-all duration-300 flex flex-col border-r border-slate-700 dark:border-slate-800",
      isCollapsed ? "w-16" : "w-64"
    )}>
      <div className="p-4 border-b border-slate-700 dark:border-slate-800">
        <div className="flex items-center justify-between">
          {!isCollapsed && (
            <h1 className="text-xl font-bold text-blue-400 dark:text-blue-300">LaborWatch</h1>
          )}
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setIsCollapsed(!isCollapsed)}
            className="text-white hover:bg-slate-700 dark:hover:bg-slate-800"
          >
            {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
          </Button>
        </div>
      </div>
      
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {menuItems.map((item) => (
            <li key={item.id}>
              <Button
                variant={currentView === item.id ? "secondary" : "ghost"}
                className={cn(
                  "w-full justify-start text-left",
                  currentView === item.id 
                    ? "bg-blue-600 text-white hover:bg-blue-700 dark:bg-blue-700 dark:hover:bg-blue-800" 
                    : "text-gray-300 hover:bg-slate-700 hover:text-white dark:text-gray-400 dark:hover:bg-slate-800",
                  isCollapsed && "justify-center px-2"
                )}
                onClick={() => onViewChange(item.id)}
              >
                <item.icon size={20} />
                {!isCollapsed && <span className="ml-3">{item.label}</span>}
              </Button>
            </li>
          ))}
        </ul>
      </nav>
      
      <div className="p-4 border-t border-slate-700 dark:border-slate-800 space-y-3">
        {!isCollapsed && (
          <div className="flex items-center space-x-3">
            <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center">
              <User size={16} />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{user.email}</p>
              <span className={cn("text-xs px-2 py-1 rounded", getRoleBadgeColor(user.role))}>
                {user.role.toUpperCase()}
              </span>
            </div>
          </div>
        )}
        
        <Button
          variant="ghost"
          className={cn(
            "w-full text-gray-300 hover:bg-slate-700 hover:text-white",
            isCollapsed ? "justify-center px-2" : "justify-start"
          )}
          onClick={user.logout}
        >
          <LogOut size={20} />
          {!isCollapsed && <span className="ml-3">Logout</span>}
        </Button>
        
        <div className={cn("text-xs text-gray-400 dark:text-gray-500", isCollapsed && "text-center")}>
          {!isCollapsed ? "Labor Monitoring System" : "LMS"}
        </div>
      </div>
    </div>
  );
};

export default Sidebar;
