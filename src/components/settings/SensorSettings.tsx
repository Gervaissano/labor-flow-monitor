
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Settings as SettingsIcon } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { sensorSettingsSchema, type SensorSettings as SensorSettingsType } from "@/lib/schemas";

interface SensorSettingsProps {
  canManageSensors: boolean;
}

const SensorSettings = ({ canManageSensors }: SensorSettingsProps) => {
  const sensorForm = useForm<SensorSettingsType>({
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

  const { watch, setValue } = sensorForm;
  const sensorSettings = watch();

  return (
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
                onChange={(e) => setValue('networkIp', e.target.value)}
                disabled={!canManageSensors}
              />
              <Input 
                placeholder="Port" 
                value={sensorSettings.port}
                onChange={(e) => setValue('port', e.target.value)}
                disabled={!canManageSensors}
              />
              <Select 
                value={sensorSettings.protocol} 
                onValueChange={(value) => setValue('protocol', value as any)}
                disabled={!canManageSensors}
              >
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
                onChange={(e) => setValue('collectionInterval', parseInt(e.target.value))}
                disabled={!canManageSensors}
              />
              <Input 
                placeholder="Data Retention (days)" 
                type="number"
                value={sensorSettings.dataRetention}
                onChange={(e) => setValue('dataRetention', parseInt(e.target.value))}
                disabled={!canManageSensors}
              />
              <div className="flex items-center justify-between">
                <Label htmlFor="auto-calibration">Auto Calibration</Label>
                <Switch 
                  id="auto-calibration" 
                  checked={sensorSettings.autoCalibration}
                  onCheckedChange={(checked) => setValue('autoCalibration', checked)}
                  disabled={!canManageSensors}
                />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default SensorSettings;
