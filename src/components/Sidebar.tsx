import { useState } from "react";
import BrandLogo from "@/components/BrandLogo";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger, SheetTitle } from "@/components/ui/sheet";
import { VisuallyHidden } from "@radix-ui/react-visually-hidden";
import {
  LayoutDashboard,
  Settings,
  MapPin,
  BarChart3,
  FileText,
  ChevronLeft,
  ChevronRight,
  LogOut,
  User,
  Menu,
  type LucideIcon,
} from "lucide-react";

interface User {
  id: string;
  email: string;
  role: "admin" | "supervisor" | "viewer";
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

const getRoleBadgeColor = (role: string) => {
  switch (role) {
    case "admin":
      return "bg-red-500 text-white";
    case "supervisor":
      return "bg-blue-500 text-white";
    case "viewer":
      return "bg-green-500 text-white";
    default:
      return "bg-gray-500 text-white";
  }
};

interface NavListProps {
  items: { id: string; label: string; icon: LucideIcon }[];
  currentView: string;
  onSelect: (id: string) => void;
  isCollapsed?: boolean;
}

const NavList = ({ items, currentView, onSelect, isCollapsed }: NavListProps) => (
  <ul className="space-y-2">
    {items.map((item) => (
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
          onClick={() => onSelect(item.id)}
          aria-label={item.label}
          title={isCollapsed ? item.label : undefined}
        >
          <item.icon size={20} />
          {!isCollapsed && <span className="ml-3">{item.label}</span>}
        </Button>
      </li>
    ))}
  </ul>
);

const Sidebar = ({ currentView, onViewChange, user, permissions }: SidebarProps) => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { id: "dashboard", label: "Dashboard", icon: LayoutDashboard, permission: permissions.canViewDashboard },
    { id: "floorplan", label: "Floor Plan", icon: MapPin, permission: permissions.canViewFloorPlan },
    { id: "analytics", label: "Analytics", icon: BarChart3, permission: permissions.canViewAnalytics },
    { id: "reports", label: "Reports", icon: FileText, permission: permissions.canViewReports },
    { id: "settings", label: "Settings", icon: Settings, permission: permissions.canViewSettings },
  ].filter((item) => item.permission);

  const handleMobileSelect = (id: string) => {
    onViewChange(id);
    setMobileOpen(false);
  };

  const UserFooter = ({ collapsed }: { collapsed?: boolean }) => (
    <div className="p-4 border-t border-slate-700 dark:border-slate-800 space-y-3">
      {!collapsed && (
        <div className="flex items-center space-x-3">
          <div className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center shrink-0">
            <User size={16} />
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-white truncate">{user.email}</p>
            <span className={cn("text-xs px-2 py-1 rounded inline-block mt-1", getRoleBadgeColor(user.role))}>
              {user.role.toUpperCase()}
            </span>
          </div>
        </div>
      )}
      <Button
        variant="ghost"
        className={cn(
          "w-full text-gray-300 hover:bg-slate-700 hover:text-white",
          collapsed ? "justify-center px-2" : "justify-start"
        )}
        onClick={user.logout}
        aria-label="Logout"
      >
        <LogOut size={20} />
        {!collapsed && <span className="ml-3">Logout</span>}
      </Button>
      <div className={cn("text-xs text-gray-400 dark:text-gray-500", collapsed && "text-center")}>
        {!collapsed ? "Labor Flow Monitor" : "LFM"}
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden fixed top-0 inset-x-0 z-40 h-14 flex items-center justify-between px-4 bg-slate-900 dark:bg-slate-950 text-white border-b border-slate-700 dark:border-slate-800">
        <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon" className="text-white hover:bg-slate-700" aria-label="Open menu">
              <Menu size={22} />
            </Button>
          </SheetTrigger>
          <SheetContent side="left" className="p-0 w-72 bg-slate-900 dark:bg-slate-950 text-white border-slate-700 dark:border-slate-800">
            <VisuallyHidden>
              <SheetTitle>Navigation</SheetTitle>
            </VisuallyHidden>
            <div className="flex flex-col h-full">
              <div className="p-4 border-b border-slate-700 dark:border-slate-800">
                <BrandLogo />
                <p className="mt-2 text-xs text-gray-300">{user.role === "admin" ? "Admin Portal" : user.role === "supervisor" ? "Supervisor Portal" : "Viewer Portal"}</p>
              </div>
              <nav className="flex-1 p-4 overflow-y-auto">
                <NavList items={menuItems} currentView={currentView} onSelect={handleMobileSelect} />
              </nav>
              <UserFooter />
            </div>
          </SheetContent>
        </Sheet>
        <BrandLogo className="w-40" />
        <div className="w-9" />
      </div>

      {/* Desktop sidebar */}
      <div
        className={cn(
          "hidden lg:flex sticky top-0 h-dvh bg-slate-900 dark:bg-slate-950 text-white transition-all duration-300 flex-col border-r border-slate-700 dark:border-slate-800 shrink-0",
          isCollapsed ? "w-16" : "w-64"
        )}
      >
        <div className={cn("border-b border-slate-700 dark:border-slate-800", isCollapsed ? "p-2" : "p-4")}>
          <div className={cn("flex items-center justify-between gap-2", isCollapsed && "flex-col")}>
            <BrandLogo compact={isCollapsed} className={isCollapsed ? undefined : "w-40"} />
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsCollapsed(!isCollapsed)}
              aria-label={isCollapsed ? "Expand sidebar" : "Collapse sidebar"}
              className="text-white hover:bg-slate-700 dark:hover:bg-slate-800"
            >
              {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
            </Button>
          </div>
          {!isCollapsed && <p className="mt-3 text-xs text-gray-300">{user.role === "admin" ? "Admin Portal" : user.role === "supervisor" ? "Supervisor Portal" : "Viewer Portal"}</p>}
        </div>
        <nav className={cn("flex-1 overflow-y-auto", isCollapsed ? "p-2" : "p-4")}>
          <NavList items={menuItems} currentView={currentView} onSelect={onViewChange} isCollapsed={isCollapsed} />
        </nav>
        <UserFooter collapsed={isCollapsed} />
      </div>
    </>
  );
};

export default Sidebar;
