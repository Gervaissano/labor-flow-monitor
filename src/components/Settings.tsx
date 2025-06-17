import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Camera, Settings as SettingsIcon, Users, Bell, Shield, Moon, Sun } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useTheme } from "@/contexts/ThemeContext";
import { useRoleAccess } from "@/hooks/useRoleAccess";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { 
  cameraSettingsSchema, 
  sensorSettingsSchema, 
  alertSettingsSchema, 
  systemSettingsSchema,
  userSchema,
  type CameraSettings,
  type SensorSettings,
  type AlertSettings,
  type SystemSettings,
  type UserData
} from "@/lib/schemas";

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

  // Load settings from localStorage or use defaults
  const [alertSettings, setAlertSettings] = useState<AlertSettingsType>(() => {
    const saved = localStorage.getItem('alertSettings');
    return saved ? JSON.parse(saved) : {
      idleThreshold: 30,
      emailAlerts: true,
      smsAlerts: false,
      productivityThreshold: 70,
    };
  });

  const [cameraSettings, setCameraSettings] = useState<CameraSettingsType>(() => {
    const saved = localStorage.getItem('cameraSettings');
    return saved ? JSON.parse(saved) : {
      rtspUrl: '',
      username: '',
      password: '',
      resolution: '1080p',
      motionDetection: true,
      faceRecognition: false,
      activityAnalysis: true,
    };
  });

  const [sensorSettings, setSensorSettings] = useState<SensorSettingsType>(() => {
    const saved = localStorage.getItem('sensorSettings');
    return saved ? JSON.parse(saved) : {
      networkIp: '',
      port: '8080',
      protocol: 'mqtt',
      collectionInterval: 60,
      dataRetention: 30,
      autoCalibration: true,
    };
  });

  const [systemSettings, setSystemSettings] = useState<SystemSettingsType>(() => {
    const saved = localStorage.getItem('systemSettings');
    return saved ? JSON.parse(saved) : {
      timezone: 'utc',
      language: 'en',
      twoFactor: false,
      auditLog: true,
    };
  });

  const cameraForm = useForm<CameraSettings>({
    resolver: zodResolver(cameraSettingsSchema),
    defaultValues: {
      rtspUrl: '',
      username: '',
      password: '',
      resolution: '1080p',
      motionDetection: true,
      faceRecognition: false,
      activityAnalysis: true,
    },
  });

  const sensorForm = useForm<SensorSettings>({
    resolver: zodResolver(sensorSettingsSchema),
    defaultValues: {
      networkIp: '',
      port: '8080',
      protocol: 'mqtt',
      collectionInterval: 60,
      dataRetention: 30,
      autoCalibration: true,
    },
  });

  const alertForm = useForm<AlertSettings>({
    resolver: zodResolver(alertSettingsSchema),
    defaultValues: {
      idleThreshold: 30,
      emailAlerts: true,
      smsAlerts: false,
      productivityThreshold: 70,
    },
  });

  const systemForm = useForm<SystemSettings>({
    resolver: zodResolver(systemSettingsSchema),
    defaultValues: {
      timezone: 'utc',
      language: 'en',
      twoFactor: false,
      auditLog: true,
    },
  });

  const [users, setUsers] = useState<UserData[]>(() => {
    const saved = localStorage.getItem('users');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "Admin User", email: "admin@company.com", role: "admin", active: true },
      { id: 2, name: "John Supervisor", email: "john@company.com", role: "supervisor", active: true },
      { id: 3, name: "Jane Viewer", email: "jane@company.com", role: "viewer", active: false },
    ];
  });

  // Save to localStorage whenever settings change
  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('alertSettings', JSON.stringify(alertSettings));
  }, [alertSettings]);

  useEffect(() => {
    localStorage.setItem('cameraSettings', JSON.stringify(cameraSettings));
  }, [cameraSettings]);

  useEffect(() => {
    localStorage.setItem('sensorSettings', JSON.stringify(sensorSettings));
  }, [sensorSettings]);

  useEffect(() => {
    localStorage.setItem('systemSettings', JSON.stringify(systemSettings));
  }, [systemSettings]);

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

  const handleAddUser = () => {
    if (!permissions.canManageUsers) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to manage users",
        variant: "destructive",
      });
      return;
    }

    const newUser: UserData = {
      id: Math.max(...users.map(u => u.id)) + 1,
      name: "New User",
      email: "newuser@company.com",
      role: "viewer",
      active: true,
    };
    setUsers([...users, newUser]);
    toast({
      title: "User Added",
      description: "New user has been created successfully",
    });
  };

  const toggleUserActive = (userId: number) => {
    if (!permissions.canManageUsers) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to manage users",
        variant: "destructive",
      });
      return;
    }

    setUsers(users.map(user => 
      user.id === userId ? { ...user, active: !user.active } : user
    ));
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
    <div className="p-6 space-y-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">System Settings</h1>
        <div className="flex items-center gap-2">
          <Button
            variant="outline"
            size="icon"
            onClick={toggleTheme}
            className="w-9 h-9"
          >
            {theme === 'light' ? <Moon size={16} /> : <Sun size={16} />}
          </Button>
          {permissions.canEditSettings && (
            <Button onClick={handleSaveSettings} className="bg-blue-600 hover:bg-blue-700">
              Save Changes
            </Button>
          )}
        </div>
      </div>

      <Tabs defaultValue="cameras" className="space-y-4">
        <TabsList className="grid w-full grid-cols-5">
          <TabsTrigger value="cameras">Cameras</TabsTrigger>
          <TabsTrigger value="sensors">Sensors</TabsTrigger>
          <TabsTrigger value="users">Users</TabsTrigger>
          <TabsTrigger value="alerts">Alerts</TabsTrigger>
          <TabsTrigger value="system">System</TabsTrigger>
        </TabsList>

        <TabsContent value="cameras">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Camera size={20} />
                Camera Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {!permissions.canManageCameras && (
                <div className="bg-yellow-50 dark:bg-yellow-900/20 border border-yellow-200 dark:border-yellow-800 rounded-lg p-4 mb-4">
                  <p className="text-yellow-800 dark:text-yellow-200">
                    You have read-only access to camera settings.
                  </p>
                </div>
              )}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Label>Camera Connection Settings</Label>
                  <div className="space-y-2">
                    <Input 
                      placeholder="RTSP Server URL" 
                      value={cameraSettings.rtspUrl}
                      onChange={(e) => setCameraSettings({...cameraSettings, rtspUrl: e.target.value})}
                      disabled={!permissions.canManageCameras}
                    />
                    <Input 
                      placeholder="Username" 
                      value={cameraSettings.username}
                      onChange={(e) => setCameraSettings({...cameraSettings, username: e.target.value})}
                      disabled={!permissions.canManageCameras}
                    />
                    <Input 
                      placeholder="Password" 
                      type="password" 
                      value={cameraSettings.password}
                      onChange={(e) => setCameraSettings({...cameraSettings, password: e.target.value})}
                      disabled={!permissions.canManageCameras}
                    />
                    <Select value={cameraSettings.resolution} onValueChange={(value) => setCameraSettings({...cameraSettings, resolution: value})} disabled={!permissions.canManageCameras}>
                      <SelectTrigger>
                        <SelectValue placeholder="Resolution" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="720p">720p</SelectItem>
                        <SelectItem value="1080p">1080p</SelectItem>
                        <SelectItem value="4k">4K</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-4">
                  <Label>Detection Settings</Label>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="motion-detection">Motion Detection</Label>
                      <Switch 
                        id="motion-detection" 
                        checked={cameraSettings.motionDetection}
                        onCheckedChange={(checked) => setCameraSettings({...cameraSettings, motionDetection: checked})}
                        disabled={!permissions.canManageCameras}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="face-recognition">Face Recognition</Label>
                      <Switch 
                        id="face-recognition" 
                        checked={cameraSettings.faceRecognition}
                        onCheckedChange={(checked) => setCameraSettings({...cameraSettings, faceRecognition: checked})}
                        disabled={!permissions.canManageCameras}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="activity-analysis">Activity Analysis</Label>
                      <Switch 
                        id="activity-analysis" 
                        checked={cameraSettings.activityAnalysis}
                        onCheckedChange={(checked) => setCameraSettings({...cameraSettings, activityAnalysis: checked})}
                        disabled={!permissions.canManageCameras}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="sensors">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <SettingsIcon size={20} />
                Sensor Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Label>Connection Settings</Label>
                  <div className="space-y-2">
                    <Input 
                      placeholder="Sensor Network IP" 
                      value={sensorSettings.networkIp}
                      onChange={(e) => setSensorSettings({...sensorSettings, networkIp: e.target.value})}
                    />
                    <Input 
                      placeholder="Port" 
                      value={sensorSettings.port}
                      onChange={(e) => setSensorSettings({...sensorSettings, port: e.target.value})}
                    />
                    <Select value={sensorSettings.protocol} onValueChange={(value) => setSensorSettings({...sensorSettings, protocol: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Protocol" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mqtt">MQTT</SelectItem>
                        <SelectItem value="http">HTTP</SelectItem>
                        <SelectItem value="tcp">TCP</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-4">
                  <Label>Data Collection</Label>
                  <div className="space-y-2">
                    <Input 
                      placeholder="Collection Interval (seconds)" 
                      type="number"
                      value={sensorSettings.collectionInterval}
                      onChange={(e) => setSensorSettings({...sensorSettings, collectionInterval: parseInt(e.target.value)})}
                    />
                    <Input 
                      placeholder="Data Retention (days)" 
                      type="number"
                      value={sensorSettings.dataRetention}
                      onChange={(e) => setSensorSettings({...sensorSettings, dataRetention: parseInt(e.target.value)})}
                    />
                    <div className="flex items-center justify-between">
                      <Label htmlFor="auto-calibration">Auto Calibration</Label>
                      <Switch 
                        id="auto-calibration" 
                        checked={sensorSettings.autoCalibration}
                        onCheckedChange={(checked) => setSensorSettings({...sensorSettings, autoCalibration: checked})}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="users">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Users size={20} />
                User Management
              </CardTitle>
              {permissions.canManageUsers && (
                <Button onClick={handleAddUser} className="ml-auto">
                  Add User
                </Button>
              )}
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 dark:text-blue-400 font-medium">
                          {user.name.split(' ').map(n => n[0]).join('')}
                        </span>
                      </div>
                      <div>
                        <div className="font-medium dark:text-white">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                        {user.role}
                      </Badge>
                      <Switch 
                        checked={user.active} 
                        onCheckedChange={() => toggleUserActive(user.id)}
                        disabled={!permissions.canManageUsers}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="alerts">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Bell size={20} />
                Alert Settings
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Label>Threshold Settings</Label>
                  <div className="space-y-4">
                    <div>
                      <Label htmlFor="idle-threshold">Idle Time Threshold (minutes)</Label>
                      <Input 
                        id="idle-threshold" 
                        type="number" 
                        value={alertSettings.idleThreshold}
                        onChange={(e) => setAlertSettings({...alertSettings, idleThreshold: parseInt(e.target.value)})}
                      />
                    </div>
                    <div>
                      <Label htmlFor="productivity-threshold">Productivity Threshold (%)</Label>
                      <Input 
                        id="productivity-threshold" 
                        type="number" 
                        value={alertSettings.productivityThreshold}
                        onChange={(e) => setAlertSettings({...alertSettings, productivityThreshold: parseInt(e.target.value)})}
                      />
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <Label>Notification Methods</Label>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="email-alerts">Email Alerts</Label>
                      <Switch 
                        id="email-alerts" 
                        checked={alertSettings.emailAlerts}
                        onCheckedChange={(checked) => setAlertSettings({...alertSettings, emailAlerts: checked})}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="sms-alerts">SMS Alerts</Label>
                      <Switch 
                        id="sms-alerts" 
                        checked={alertSettings.smsAlerts}
                        onCheckedChange={(checked) => setAlertSettings({...alertSettings, smsAlerts: checked})}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="system">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield size={20} />
                System Configuration
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Label>General Settings</Label>
                  <div className="space-y-2">
                    <Select value={systemSettings.timezone} onValueChange={(value) => setSystemSettings({...systemSettings, timezone: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Timezone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="utc">UTC</SelectItem>
                        <SelectItem value="est">EST</SelectItem>
                        <SelectItem value="pst">PST</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select value={systemSettings.language} onValueChange={(value) => setSystemSettings({...systemSettings, language: value})}>
                      <SelectTrigger>
                        <SelectValue placeholder="Language" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="en">English</SelectItem>
                        <SelectItem value="es">Spanish</SelectItem>
                        <SelectItem value="fr">French</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <div className="space-y-4">
                  <Label>Security Settings</Label>
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <Label htmlFor="two-factor">Two-Factor Authentication</Label>
                      <Switch 
                        id="two-factor" 
                        checked={systemSettings.twoFactor}
                        onCheckedChange={(checked) => setSystemSettings({...systemSettings, twoFactor: checked})}
                      />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="audit-log">Audit Logging</Label>
                      <Switch 
                        id="audit-log" 
                        checked={systemSettings.auditLog}
                        onCheckedChange={(checked) => setSystemSettings({...systemSettings, auditLog: checked})}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default Settings;
