
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Progress } from "@/components/ui/progress";
import { Camera, Settings, Download, AlertTriangle, Plus } from "lucide-react";
import { useToast } from "@/hooks/use-toast";

const Dashboard = () => {
  const [laborers, setLaborers] = useState([
    { id: 1, name: "John Smith", status: "active", station: "Assembly Line A", productivity: 87 },
    { id: 2, name: "Maria Garcia", status: "idle", station: "Quality Control", productivity: 72 },
    { id: 3, name: "David Kim", status: "active", station: "Packaging", productivity: 94 },
    { id: 4, name: "Sarah Johnson", status: "off-duty", station: "Maintenance", productivity: 0 },
  ]);

  const [cameras, setCameras] = useState([
    { id: 1, location: "Assembly Line A", status: "online", motion: true },
    { id: 2, location: "Quality Control", status: "online", motion: false },
    { id: 3, location: "Packaging Area", status: "offline", motion: false },
    { id: 4, location: "Break Room", status: "online", motion: true },
  ]);

  const [sensors, setSensors] = useState([
    { id: 1, type: "Temperature", location: "Assembly Line A", value: "23°C", status: "normal" },
    { id: 2, type: "Humidity", location: "Quality Control", value: "45%", status: "normal" },
    { id: 3, type: "Noise Level", location: "Packaging", value: "78dB", status: "high" },
    { id: 4, type: "Air Quality", location: "Break Room", value: "Good", status: "normal" },
  ]);

  const { toast } = useToast();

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

  const handleAddCamera = () => {
    toast({
      title: "Add Camera",
      description: "Camera addition feature would be implemented here",
    });
  };

  const handleAddSensor = () => {
    toast({
      title: "Add Sensor",
      description: "Sensor addition feature would be implemented here",
    });
  };

  const handleDownloadReport = () => {
    toast({
      title: "Report Downloaded",
      description: "Daily performance report has been generated",
    });
  };

  const activeWorkers = laborers.filter(l => l.status === "active").length;
  const idleWorkers = laborers.filter(l => l.status === "idle").length;
  const avgProductivity = Math.round(laborers.reduce((acc, l) => acc + l.productivity, 0) / laborers.length);

  return (
    <div className="p-6 space-y-6 bg-gray-50 min-h-screen">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-900">Labor Monitoring Dashboard</h1>
        <div className="flex gap-2">
          <Button onClick={handleAddCamera} className="bg-blue-600 hover:bg-blue-700">
            <Plus size={16} className="mr-2" />
            Add Camera
          </Button>
          <Button onClick={handleAddSensor} className="bg-green-600 hover:bg-green-700">
            <Plus size={16} className="mr-2" />
            Add Sensor
          </Button>
          <Button onClick={handleDownloadReport} variant="outline">
            <Download size={16} className="mr-2" />
            Download Report
          </Button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Active Workers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">{activeWorkers}</div>
            <p className="text-xs text-gray-500">Currently working</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Idle Workers</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">{idleWorkers}</div>
            <p className="text-xs text-gray-500">Need attention</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Avg Productivity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">{avgProductivity}%</div>
            <Progress value={avgProductivity} className="mt-2" />
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600">Active Cameras</CardTitle>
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
                <div key={laborer.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center gap-3">
                    <div className={`w-3 h-3 rounded-full ${getStatusColor(laborer.status)}`}></div>
                    <div>
                      <div className="font-medium">{laborer.name}</div>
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
            <div className="grid grid-cols-2 gap-4">
              {cameras.map((camera) => (
                <div key={camera.id} className="border rounded-lg p-3">
                  <div className="aspect-video bg-gray-900 rounded mb-2 flex items-center justify-center">
                    <Camera size={24} className="text-gray-500" />
                  </div>
                  <div className="text-sm font-medium">Camera {camera.id}</div>
                  <div className="text-xs text-gray-500">{camera.location}</div>
                  <div className="flex items-center justify-between mt-2">
                    <Badge variant={camera.status === "online" ? "default" : "destructive"}>
                      {camera.status}
                    </Badge>
                    {camera.motion && (
                      <div className="flex items-center gap-1 text-xs text-orange-600">
                        <div className="w-2 h-2 bg-orange-500 rounded-full animate-pulse"></div>
                        Motion
                      </div>
                    )}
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
                  <div className="text-sm font-medium">{sensor.type}</div>
                  {sensor.status === "high" && <AlertTriangle size={16} className="text-red-500" />}
                </div>
                <div className="text-2xl font-bold mb-1">{sensor.value}</div>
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
