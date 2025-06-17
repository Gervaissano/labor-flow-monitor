
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Shield } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { systemSettingsSchema, type SystemSettings as SystemSettingsType } from "@/lib/schemas";

interface SystemSettingsProps {
  canEditSettings: boolean;
}

const SystemSettings = ({ canEditSettings }: SystemSettingsProps) => {
  const [systemSettings, setSystemSettings] = useState<SystemSettingsType>(() => {
    const saved = localStorage.getItem('systemSettings');
    return saved ? JSON.parse(saved) : {
      timezone: 'utc',
      language: 'en',
      twoFactor: false,
      auditLog: true,
    };
  });

  useEffect(() => {
    localStorage.setItem('systemSettings', JSON.stringify(systemSettings));
  }, [systemSettings]);

  const systemForm = useForm<SystemSettingsType>({
    resolver: zodResolver(systemSettingsSchema),
    values: systemSettings,
  });

  return (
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
              <Select 
                value={systemSettings.timezone} 
                onValueChange={(value) => setSystemSettings({...systemSettings, timezone: value as any})}
                disabled={!canEditSettings}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Timezone" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="utc">UTC</SelectItem>
                  <SelectItem value="est">EST</SelectItem>
                  <SelectItem value="pst">PST</SelectItem>
                </SelectContent>
              </Select>
              <Select 
                value={systemSettings.language} 
                onValueChange={(value) => setSystemSettings({...systemSettings, language: value as any})}
                disabled={!canEditSettings}
              >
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
                  disabled={!canEditSettings}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="audit-log">Audit Logging</Label>
                <Switch 
                  id="audit-log" 
                  checked={systemSettings.auditLog}
                  onCheckedChange={(checked) => setSystemSettings({...systemSettings, auditLog: checked})}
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

export default SystemSettings;
