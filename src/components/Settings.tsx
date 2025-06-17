
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Camera, Settings as SettingsIcon, Users, Bell, Shield } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Settings = () => {
  const [users, setUsers] = useState([
    { id: 1, name: "Admin User", email: "admin@company.com", role: "admin", active: true },
    { id: 2, name: "John Supervisor", email: "john@company.com", role: "supervisor", active: true },
    { id: 3, name: "Jane Viewer", email: "jane@company.com", role: "viewer", active: false },
  ]);

  const [alertSettings, setAlertSettings] = useState({
    idleThreshold: 30,
    emailAlerts: true,
    smsAlerts: false,
    productivityThreshold: 70,
  });

  const { toast } = useToast();

  const handleSaveSettings = () => {
    toast({
      title: "Settings Saved",
      description: "Your configuration has been updated successfully",
    });
  };

  const handleAddUser = () => {
    toast({
      title: "Add User",
      description: "User creation form would be implemented here",
    });
  };

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">System Settings</h1>
        <Button onClick={handleSaveSettings} className="bg-blue-600 hover:bg-blue-700">
          Save Changes
        </Button>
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-4">
                  <Label>Camera Connection Settings</Label>
                  <div className="space-y-2">
                    <Input placeholder="RTSP Server URL" />
                    <Input placeholder="Username" />
                    <Input placeholder="Password" type="password" />
                    <Select>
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
                      <Switch id="motion-detection" />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="face-recognition">Face Recognition</Label>
                      <Switch id="face-recognition" />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="activity-analysis">Activity Analysis</Label>
                      <Switch id="activity-analysis" />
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
                    <Input placeholder="Sensor Network IP" />
                    <Input placeholder="Port" />
                    <Select>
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
                    <Input placeholder="Collection Interval (seconds)" />
                    <Input placeholder="Data Retention (days)" />
                    <div className="flex items-center justify-between">
                      <Label htmlFor="auto-calibration">Auto Calibration</Label>
                      <Switch id="auto-calibration" />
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
              <Button onClick={handleAddUser} className="ml-auto">
                Add User
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {users.map((user) => (
                  <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                        {user.name.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div>
                        <div className="font-medium">{user.name}</div>
                        <div className="text-sm text-gray-500">{user.email}</div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                        {user.role}
                      </Badge>
                      <Switch checked={user.active} />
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
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Timezone" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="utc">UTC</SelectItem>
                        <SelectItem value="est">EST</SelectItem>
                        <SelectItem value="pst">PST</SelectItem>
                      </SelectContent>
                    </Select>
                    <Select>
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
                      <Switch id="two-factor" />
                    </div>
                    <div className="flex items-center justify-between">
                      <Label htmlFor="audit-log">Audit Logging</Label>
                      <Switch id="audit-log" />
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
