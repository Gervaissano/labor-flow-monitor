import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Camera, Settings, Download, AlertTriangle, Plus, Play, Pause } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useRoleAccess } from "@/hooks/useRoleAccess";

interface User {
  id: string;
  email: string;
  role: 'admin' | 'supervisor' | 'viewer';
}

interface DashboardProps {
  user: User;
}

const Dashboard = ({ user }: DashboardProps) => {
  const permissions = useRoleAccess(user);
  const [laborers, setLaborers] = useState([
    { id: 1, name: "John Smith", status: "active", station: "Assembly Line A", productivity: 87, lastActivity: new Date() },
    { id: 2, name: "Maria Garcia", status: "idle", station: "Quality Control", productivity: 72, lastActivity: new Date(Date.now() - 15 * 60000) },
    { id: 3, name: "David Kim", status: "active", station: "Packaging", productivity: 94, lastActivity: new Date() },
    { id: 4, name: "Sarah Johnson", status: "off-duty", station: "Maintenance", productivity: 0, lastActivity: new Date(Date.now() - 2 * 60 * 60000) },
  ]);

  const [cameras, setCameras] = useState([
    { id: 1, location: "Assembly Line A", status: "online", motion: true, recording: true },
    { id: 2, location: "Quality Control", status: "online", motion: false, recording: true },
    { id: 3, location: "Packaging Area", status: "offline", motion: false, recording: false },
    { id: 4, location: "Break Room", status: "online", motion: true, recording: true },
  ]);

  const [sensors, setSensors] = useState([
    { id: 1, type: "Temperature", location: "Assembly Line A", value: "23°C", status: "normal" },
    { id: 2, type: "Humidity", location: "Quality Control", value: "45%", status: "normal" },
    { id: 3, type: "Noise Level", location: "Packaging", value: "78dB", status: "high" },
    { id: 4, type: "Air Quality", location: "Break Room", value: "Good", status: "normal" },
  ]);

  const { toast } = useToast();

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      // Update productivity and activity
      setLaborers(prev => prev.map(laborer => {
        if (laborer.status === "active") {
          const newProductivity = Math.max(0, Math.min(100, laborer.productivity + (Math.random() - 0.5) * 5));
          return { ...laborer, productivity: Math.round(newProductivity), lastActivity: new Date() };
        }
        return laborer;
      }));

      // Update sensor values
      setSensors(prev => prev.map(sensor => {
        let newValue = sensor.value;
        let newStatus = sensor.status;
        
        if (sensor.type === "Temperature") {
          const temp = parseInt(sensor.value) + (Math.random() - 0.5) * 2;
          newValue = `${Math.round(temp)}°C`;
          newStatus = temp > 30 ? "high" : temp < 15 ? "low" : "normal";
        } else if (sensor.type === "Humidity") {
          const humidity = parseInt(sensor.value) + (Math.random() - 0.5) * 5;
          newValue = `${Math.round(Math.max(0, Math.min(100, humidity)))}%`;
        } else if (sensor.type === "Noise Level") {
          const noise = parseInt(sensor.value) + (Math.random() - 0.5) * 5;
          newValue = `${Math.round(Math.max(40, Math.min(100, noise)))}dB`;
          newStatus = noise > 80 ? "high" : "normal";
        }
        
        return { ...sensor, value: newValue, status: newStatus };
      }));

      // Update camera motion detection
      setCameras(prev => prev.map(camera => ({
        ...camera,
        motion: camera.status === "online" ? Math.random() > 0.7 : false
      })));
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active": return "bg-green-500";
      case "idle": return "bg-yellow-500";
      case "off-duty": return "bg-gray-500";
      default: return "bg-gray-500";
    }
  };

  const getSensorStatusColor = (status: string) => {
    switch (status) {
      case "normal": return "text-green-600";
      case "high": return "text-red-600";
      case "low": return "text-yellow-600";
      default: return "text-gray-600";
    }
  };

  const toggleCameraRecording = (cameraId: number) => {
    setCameras(prev => prev.map(camera => 
      camera.id === cameraId 
        ? { ...camera, recording: !camera.recording }
        : camera
    ));
    toast({
      title: "Camera Updated",
      description: `Recording ${cameras.find(c => c.id === cameraId)?.recording ? 'stopped' : 'started'} for Camera ${cameraId}`,
    });
  };

  const handleAddCamera = () => {
    const newCamera = {
      id: cameras.length + 1,
      location: `New Location ${cameras.length + 1}`,
      status: "online",
      motion: false,
      recording: true
    };
    setCameras([...cameras, newCamera]);
    toast({
      title: "Camera Added",
      description: `Camera ${newCamera.id} has been added successfully`,
    });
  };

  const handleAddSensor = () => {
    const newSensor = {
      id: sensors.length + 1,
      type: "Temperature",
      location: `New Location ${sensors.length + 1}`,
      value: "22°C",
      status: "normal"
    };
    setSensors([...sensors, newSensor]);
    toast({
      title: "Sensor Added",
      description: `Sensor ${newSensor.id} has been added successfully`,
    });
  };

  const handleDownloadReport = () => {
    const reportData = {
      timestamp: new Date().toISOString(),
      laborers,
      cameras,
      sensors,
      summary: {
        activeWorkers: laborers.filter(l => l.status === "active").length,
        avgProductivity: Math.round(laborers.reduce((acc, l) => acc + l.productivity, 0) / laborers.length),
        onlineCameras: cameras.filter(c => c.status === "online").length,
        alertingSensors: sensors.filter(s => s.status !== "normal").length
      }
    };
    
    const blob = new Blob([JSON.stringify(reportData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `labor-report-${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    
    toast({
      title: "Report Downloaded",
      description: "Daily performance report has been generated and downloaded",
    });
  };

  const activeWorkers = laborers.filter(l => l.status === "active").length;
  const idleWorkers = laborers.filter(l => l.status === "idle").length;
  const avgProductivity = Math.round(laborers.reduce((acc, l) => acc + l.productivity, 0) / laborers.length);

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Labor Monitoring Dashboard</h1>
        <div className="flex flex-wrap gap-2">
          {permissions.canManageCameras && (
            <Button onClick={handleAddCamera} size="sm" className="bg-blue-600 hover:bg-blue-700">
              <Plus size={16} className="mr-1 sm:mr-2" />
              <span className="hidden xs:inline">Add </span>Camera
            </Button>
          )}
          {permissions.canManageSensors && (
            <Button onClick={handleAddSensor} size="sm" className="bg-green-600 hover:bg-green-700">
              <Plus size={16} className="mr-1 sm:mr-2" />
              <span className="hidden xs:inline">Add </span>Sensor
            </Button>
          )}
          {permissions.canExportReports && (
            <Button onClick={handleDownloadReport} size="sm" variant="outline">
              <Download size={16} className="mr-1 sm:mr-2" />
              <span className="hidden xs:inline">Download </span>Report
            </Button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4">

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Workers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{activeWorkers}</div>
            <p className="text-xs text-gray-500">Currently working</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Idle Workers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{idleWorkers}</div>
            <p className="text-xs text-gray-500">Need attention</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Avg Productivity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{avgProductivity}%</div>
            <Progress value={avgProductivity} className="mt-2" />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 dark:text-gray-400">Active Cameras</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">
              {cameras.filter(c => c.status === "online").length}/{cameras.length}
            </div>
            <p className="text-xs text-gray-500">Systems online</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Labor Status */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
              Labor Performance Status
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {laborers.map((laborer) => (
                <div key={laborer.id} className="flex items-center justify-between p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(laborer.status)}`}></div>
                    <div>
                      <div className="font-medium dark:text-white">{laborer.name}</div>
                      <div className="text-sm text-gray-500">{laborer.station}</div>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={laborer.status === "active" ? "default" : "secondary"}>
                      {laborer.status}
                    </Badge>
                    <div className="text-sm text-gray-500 mt-1">{laborer.productivity}%</div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Camera Feeds */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Camera size={20} />
              Camera Monitoring
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {cameras.map((camera) => (
                <div key={camera.id} className="border rounded-lg p-3">
                  <div className="aspect-video bg-gray-900 rounded mb-2 flex items-center justify-center relative">
                    {camera.status === "online" ? (
                      <div className="w-full h-full bg-gradient-to-br from-blue-900 to-gray-900 rounded flex items-center justify-center">
                        <div className="text-green-400 text-xs">LIVE</div>
                        {camera.recording && (
                          <div className="absolute top-2 right-2 w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                        )}
                      </div>
                    ) : (
                      <div className="flex flex-col items-center justify-center text-gray-500">
                        <Camera size={24} />
                        <span className="text-xs mt-1">OFFLINE</span>
                      </div>
                    )}
                  </div>
                  <div className="text-sm font-medium dark:text-white">Camera {camera.id}</div>
                  <div className="text-xs text-gray-500">{camera.location}</div>
                  <div className="flex items-center justify-between mt-2">
                    <Badge variant={camera.status === "online" ? "default" : "destructive"}>
                      {camera.status}
                    </Badge>
                    <div className="flex items-center gap-2">
                      {camera.motion && (
                        <div className="flex items-center gap-1 text-xs text-orange-600">
                          <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                          Motion
                        </div>
                      )}
                      {permissions.canManageCameras && camera.status === "online" && (
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => toggleCameraRecording(camera.id)}
                          className="h-6 w-6 p-0"
                        >
                          {camera.recording ? <Pause size={12} /> : <Play size={12} />}
                        </Button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Sensor Data */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Settings size={20} />
            Environmental Sensors
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {sensors.map((sensor) => (
              <div key={sensor.id} className="p-4 border rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <div className="text-sm font-medium dark:text-white">{sensor.type}</div>
                  {sensor.status === "high" && <AlertTriangle size={16} className="text-red-500" />}
                </div>
                <div className="text-2xl font-bold mb-1 dark:text-white">{sensor.value}</div>
                <div className="text-xs text-gray-500 mb-2">{sensor.location}</div>
                <div className={`text-xs font-medium ${getSensorStatusColor(sensor.status)}`}>
                  {sensor.status.charAt(0).toUpperCase() + sensor.status.slice(1)}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Dashboard;
