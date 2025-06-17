
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Bell } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { alertSettingsSchema, type AlertSettings as AlertSettingsType } from "@/lib/schemas";

interface AlertSettingsProps {
  canEditSettings: boolean;
}

const AlertSettings = ({ canEditSettings }: AlertSettingsProps) => {
  const [alertSettings, setAlertSettings] = useState<AlertSettingsType>(() => {
    const saved = localStorage.getItem('alertSettings');
    return saved ? JSON.parse(saved) : {
      idleThreshold: 30,
      emailAlerts: true,
      smsAlerts: false,
      productivityThreshold: 70,
    };
  });

  useEffect(() => {
    localStorage.setItem('alertSettings', JSON.stringify(alertSettings));
  }, [alertSettings]);

  const alertForm = useForm<AlertSettingsType>({
    resolver: zodResolver(alertSettingsSchema),
    values: alertSettings,
  });

  return (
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
                  disabled={!canEditSettings}
                />
              </div>
              <div>
                <Label htmlFor="productivity-threshold">Productivity Threshold (%)</Label>
                <Input 
                  id="productivity-threshold" 
                  type="number" 
                  value={alertSettings.productivityThreshold}
                  onChange={(e) => setAlertSettings({...alertSettings, productivityThreshold: parseInt(e.target.value)})}
                  disabled={!canEditSettings}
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
                  disabled={!canEditSettings}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="sms-alerts">SMS Alerts</Label>
                <Switch 
                  id="sms-alerts" 
                  checked={alertSettings.smsAlerts}
                  onCheckedChange={(checked) => setAlertSettings({...alertSettings, smsAlerts: checked})}
                  disabled={!canEditSettings}
                />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default AlertSettings;
