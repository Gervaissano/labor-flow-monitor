
import { useState, useRef } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Camera, Settings, Upload, Save, Edit, Plus, Trash2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { useRoleAccess } from "@/hooks/useRoleAccess";

interface User {
  id: string;
  email: string;
  role: 'admin' | 'supervisor' | 'viewer';
}

interface FloorItem {
  id: string;
  type: "camera" | "sensor";
  x: number;
  y: number;
  label: string;
  metadata: {
    id?: string;
    location?: string;
    status?: string;
  };
}

interface FloorPlanProps {
  user: User;
}

const FloorPlan = ({ user }: FloorPlanProps) => {
  const permissions = useRoleAccess(user);
  const [floorItems, setFloorItems] = useState<FloorItem[]>([
    { id: "1", type: "camera", x: 100, y: 150, label: "Camera 1", metadata: { id: "CAM001", location: "Assembly Line A", status: "online" } },
    { id: "2", type: "sensor", x: 300, y: 200, label: "Temp Sensor", metadata: { id: "TEMP01", location: "Assembly Line A", status: "normal" } },
    { id: "3", type: "camera", x: 500, y: 100, label: "Camera 2", metadata: { id: "CAM002", location: "Quality Control", status: "online" } },
  ]);
  
  const [selectedItem, setSelectedItem] = useState<FloorItem | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const [isEditMode, setIsEditMode] = useState(false);
  const canvasRef = useRef<HTMLDivElement>(null);
  const { toast } = useToast();

  const handleMouseDown = (e: React.MouseEvent, item: FloorItem) => {
    if (!isEditMode) return;
    
    setIsDragging(true);
    setSelectedItem(item);
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      setDragOffset({
        x: e.clientX - rect.left - item.x,
        y: e.clientY - rect.top - item.y
      });
    }
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !selectedItem || !canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const newX = e.clientX - rect.left - dragOffset.x;
    const newY = e.clientY - rect.top - dragOffset.y;
    
    setFloorItems(items => items.map(item => 
      item.id === selectedItem.id 
        ? { ...item, x: Math.max(0, Math.min(newX, rect.width - 40)), y: Math.max(0, Math.min(newY, rect.height - 40)) }
        : item
    ));
  };

  const handleMouseUp = () => {
    setIsDragging(false);
    setSelectedItem(null);
  };

  const addItem = (type: "camera" | "sensor") => {
    const newItem: FloorItem = {
      id: Date.now().toString(),
      type,
      x: 50,
      y: 50,
      label: type === "camera" ? `Camera ${floorItems.filter(i => i.type === "camera").length + 1}` : `Sensor ${floorItems.filter(i => i.type === "sensor").length + 1}`,
      metadata: {
        id: type === "camera" ? `CAM${String(floorItems.filter(i => i.type === "camera").length + 1).padStart(3, '0')}` : `SENS${String(floorItems.filter(i => i.type === "sensor").length + 1).padStart(3, '0')}`,
        location: "New Location",
        status: type === "camera" ? "offline" : "normal"
      }
    };
    setFloorItems([...floorItems, newItem]);
    toast({
      title: `${type === "camera" ? "Camera" : "Sensor"} Added`,
      description: `New ${type} has been added to the floor plan`,
    });
  };

  const removeItem = (id: string) => {
    setFloorItems(items => items.filter(item => item.id !== id));
    toast({
      title: "Item Removed",
      description: "Item has been removed from the floor plan",
    });
  };

  const saveFloorPlan = () => {
    toast({
      title: "Floor Plan Saved",
      description: "Your floor plan configuration has been saved",
    });
  };

  const uploadFloorPlan = () => {
    toast({
      title: "Upload Floor Plan",
      description: "Floor plan upload feature would be implemented here",
    });
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Floor Plan Editor</h1>
        <div className="flex flex-wrap gap-2">
          {permissions.canEditFloorPlan && (
            <>
              <Button onClick={uploadFloorPlan} size="sm" variant="outline">
                <Upload size={16} className="mr-1 sm:mr-2" />
                Upload
              </Button>
              <Button
                onClick={() => setIsEditMode(!isEditMode)}
                size="sm"
                variant={isEditMode ? "default" : "outline"}
              >
                <Edit size={16} className="mr-1 sm:mr-2" />
                {isEditMode ? "Exit Edit" : "Edit"}
              </Button>
              <Button onClick={saveFloorPlan} size="sm" className="bg-blue-600 hover:bg-blue-700">
                <Save size={16} className="mr-1 sm:mr-2" />
                Save
              </Button>
            </>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-3">
          <Card>
            <CardHeader>
              <CardTitle>Interactive Floor Plan</CardTitle>
            </CardHeader>
            <CardContent>
              <div 
                ref={canvasRef}
                className="relative w-full h-96 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg overflow-hidden"
                onMouseMove={handleMouseMove}
                onMouseUp={handleMouseUp}
                style={{ backgroundImage: 'radial-gradient(circle, #e5e7eb 1px, transparent 1px)', backgroundSize: '20px 20px' }}
              >
                {floorItems.map((item) => (
                  <div
                    key={item.id}
                    className={`absolute cursor-pointer transition-all duration-200 ${isEditMode ? 'hover:scale-110' : ''}`}
                    style={{ left: item.x, top: item.y }}
                    onMouseDown={(e) => handleMouseDown(e, item)}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center text-white shadow-lg ${
                      item.type === "camera" ? "bg-blue-500" : "bg-green-500"
                    }`}>
                      {item.type === "camera" ? <Camera size={20} /> : <Settings size={20} />}
                    </div>
                    <div className="absolute top-12 left-1/2 transform -translate-x-1/2 bg-white px-2 py-1 rounded shadow text-xs whitespace-nowrap">
                      {item.label}
                    </div>
                  </div>
                ))}
                
                {!isEditMode && (
                  <div className="absolute inset-0 bg-black bg-opacity-20 flex items-center justify-center">
                    <div className="bg-white p-4 rounded-lg shadow-lg text-center">
                      {permissions.canEditFloorPlan ? (
                        <>
                          <p className="text-gray-600 mb-2">Enable Edit Mode to modify the floor plan</p>
                          <Button onClick={() => setIsEditMode(true)}>
                            <Edit size={16} className="mr-2" />
                            Enable Edit Mode
                          </Button>
                        </>
                      ) : (
                        <p className="text-gray-600">View-only mode. Contact an admin to make changes.</p>
                      )}
                    </div>
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        </div>

        <div className="space-y-4">
          {permissions.canEditFloorPlan && (
            <Card>
              <CardHeader>
                <CardTitle>Add Items</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <Button 
                  onClick={() => addItem("camera")} 
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  disabled={!isEditMode}
                >
                  <Plus size={16} className="mr-2" />
                  Add Camera
                </Button>
                <Button 
                  onClick={() => addItem("sensor")} 
                  className="w-full bg-green-600 hover:bg-green-700"
                  disabled={!isEditMode}
                >
                  <Plus size={16} className="mr-2" />
                  Add Sensor
                </Button>
              </CardContent>
            </Card>
          )}

          <Card>
            <CardHeader>
              <CardTitle>Floor Items</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 max-h-64 overflow-y-auto">
                {floorItems.map((item) => (
                  <div key={item.id} className="flex items-center justify-between p-2 bg-gray-50 rounded">
                    <div className="flex items-center gap-2">
                      <div className={`w-6 h-6 rounded-full flex items-center justify-center text-white ${
                        item.type === "camera" ? "bg-blue-500" : "bg-green-500"
                      }`}>
                        {item.type === "camera" ? <Camera size={12} /> : <Settings size={12} />}
                      </div>
                      <div>
                        <div className="text-sm font-medium">{item.label}</div>
                        <div className="text-xs text-gray-500">{item.metadata.id}</div>
                      </div>
                    </div>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button size="sm" variant="ghost">
                          <Edit size={14} />
                        </Button>
                      </DialogTrigger>
                      <DialogContent>
                        <DialogHeader>
                          <DialogTitle>Edit {item.type === "camera" ? "Camera" : "Sensor"}</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div>
                            <Label htmlFor="label">Label</Label>
                            <Input id="label" defaultValue={item.label} />
                          </div>
                          <div>
                            <Label htmlFor="id">ID</Label>
                            <Input id="id" defaultValue={item.metadata.id} />
                          </div>
                          <div>
                            <Label htmlFor="location">Location</Label>
                            <Input id="location" defaultValue={item.metadata.location} />
                          </div>
                          <div className="flex gap-2">
                            <Button className="flex-1">Save Changes</Button>
                            <Button 
                              variant="destructive" 
                              size="icon"
                              onClick={() => removeItem(item.id)}
                            >
                              <Trash2 size={16} />
                            </Button>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default FloorPlan;
