
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Camera } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { cameraSettingsSchema, type CameraSettings } from "@/lib/schemas";

interface CameraSettingsProps {
  canManageCameras: boolean;
}

const CameraSettings = ({ canManageCameras }: CameraSettingsProps) => {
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

  const { watch, setValue } = cameraForm;
  const cameraSettings = watch();

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Camera size={20} />
          Camera Configuration
        </CardTitle>
      </CardHeader>
      <CardContent className="space-y-6">
        {!canManageCameras && (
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
                onChange={(e) => setValue('rtspUrl', e.target.value)}
                disabled={!canManageCameras}
              />
              <Input 
                placeholder="Username" 
                value={cameraSettings.username}
                onChange={(e) => setValue('username', e.target.value)}
                disabled={!canManageCameras}
              />
              <Input 
                placeholder="Password" 
                type="password" 
                value={cameraSettings.password}
                onChange={(e) => setValue('password', e.target.value)}
                disabled={!canManageCameras}
              />
              <Select 
                value={cameraSettings.resolution} 
                onValueChange={(value) => setValue('resolution', value as any)}
                disabled={!canManageCameras}
              >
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
                  onCheckedChange={(checked) => setValue('motionDetection', checked)}
                  disabled={!canManageCameras}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="face-recognition">Face Recognition</Label>
                <Switch 
                  id="face-recognition" 
                  checked={cameraSettings.faceRecognition}
                  onCheckedChange={(checked) => setValue('faceRecognition', checked)}
                  disabled={!canManageCameras}
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="activity-analysis">Activity Analysis</Label>
                <Switch 
                  id="activity-analysis" 
                  checked={cameraSettings.activityAnalysis}
                  onCheckedChange={(checked) => setValue('activityAnalysis', checked)}
                  disabled={!canManageCameras}
                />
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default CameraSettings;
