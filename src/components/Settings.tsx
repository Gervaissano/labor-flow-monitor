
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Shield, Moon, Sun } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "@/contexts/ThemeContext";
import { useRoleAccess } from "@/hooks/useRoleAccess";
import CameraSettings from "@/components/settings/CameraSettings";
import SensorSettings from "@/components/settings/SensorSettings";
import UserManagement from "@/components/settings/UserManagement";
import AlertSettings from "@/components/settings/AlertSettings";
import SystemSettings from "@/components/settings/SystemSettings";

interface User {
  id: string;
  email: string;
  role: 'admin' | 'supervisor' | 'viewer';
}

interface SettingsProps {
  user: User;
}

const Settings = ({ user }: SettingsProps) => {
  const { theme, toggleTheme } = useTheme();
  const { toast } = useToast();
  const permissions = useRoleAccess(user);

  const handleSaveSettings = () => {
    if (!permissions.canEditSettings) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to edit settings",
        variant: "destructive",
      });
      return;
    }

    toast({
      title: "Settings Saved",
      description: "Your configuration has been updated successfully",
    });
  };

  if (!permissions.canViewSettings) {
    return (
      <div className="p-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
        <div className="text-center">
          <Shield className="mx-auto h-12 w-12 text-gray-400 mb-4" />
          <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">Access Denied</h1>
          <p className="text-gray-600 dark:text-gray-400">You don't have permission to view settings.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">System Settings</h1>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="w-9 h-9 shrink-0"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </Button>
          {permissions.canEditSettings && (
            <Button onClick={handleSaveSettings} size="sm" className="bg-blue-600 hover:bg-blue-700">
              Save Changes
            </Button>
          )}
        </div>
      </div>

      <Tabs defaultValue="cameras" className="space-y-4">
        <TabsList className="grid w-full grid-cols-3 sm:grid-cols-5 h-auto gap-1">
          <TabsTrigger value="cameras" className="text-xs sm:text-sm">Cameras</TabsTrigger>
          <TabsTrigger value="sensors" className="text-xs sm:text-sm">Sensors</TabsTrigger>
          <TabsTrigger value="users" className="text-xs sm:text-sm">Users</TabsTrigger>
          <TabsTrigger value="alerts" className="text-xs sm:text-sm">Alerts</TabsTrigger>
          <TabsTrigger value="system" className="text-xs sm:text-sm">System</TabsTrigger>
        </TabsList>

        <TabsContent value="cameras">
          <CameraSettings canManageCameras={permissions.canManageCameras} />
        </TabsContent>

        <TabsContent value="sensors">
          <SensorSettings canManageSensors={permissions.canManageSensors} />
        </TabsContent>

        <TabsContent value="users">
          <UserManagement canManageUsers={permissions.canManageUsers} />
        </TabsContent>

        <TabsContent value="alerts">
          <AlertSettings canEditSettings={permissions.canEditSettings} />
        </TabsContent>

        <TabsContent value="system">
          <SystemSettings canEditSettings={permissions.canEditSettings} />
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;
