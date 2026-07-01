
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell, LineChart, Line, AreaChart, Area } from "recharts";
import { TrendingUp, TrendingDown, Users, Clock, Activity, Download } from "lucide-react";
import { useRoleAccess } from "@/hooks/useRoleAccess";

interface User {
  id: string;
  email: string;
  role: 'admin' | 'supervisor' | 'viewer';
}

interface AnalyticsProps {
  user: User;
}

const Analytics = ({ user }: AnalyticsProps) => {
  const permissions = useRoleAccess(user);
  const productivityData = [
    { name: "Mon", productivity: 85, efficiency: 78 },
    { name: "Tue", productivity: 92, efficiency: 85 },
    { name: "Wed", productivity: 78, efficiency: 72 },
    { name: "Thu", productivity: 88, efficiency: 82 },
    { name: "Fri", productivity: 95, efficiency: 90 },
    { name: "Sat", productivity: 82, efficiency: 76 },
    { name: "Sun", productivity: 70, efficiency: 65 },
  ];

  const departmentData = [
    { name: "Assembly", value: 35, color: "#3b82f6" },
    { name: "Quality Control", value: 25, color: "#10b981" },
    { name: "Packaging", value: 20, color: "#f59e0b" },
    { name: "Maintenance", value: 15, color: "#ef4444" },
    { name: "Others", value: 5, color: "#8b5cf6" },
  ];

  const attendanceData = [
    { time: "06:00", present: 45, target: 50 },
    { time: "08:00", present: 48, target: 50 },
    { time: "10:00", present: 50, target: 50 },
    { time: "12:00", present: 47, target: 50 },
    { time: "14:00", present: 49, target: 50 },
    { time: "16:00", present: 48, target: 50 },
    { time: "18:00", present: 45, target: 50 },
  ];

  const idleTimeData = [
    { department: "Assembly", idle: 25 },
    { department: "Quality", idle: 15 },
    { department: "Packaging", idle: 30 },
    { department: "Maintenance", idle: 45 },
  ];

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Analytics Dashboard</h1>
        <div className="flex flex-wrap gap-2">
          <Select defaultValue="7days">
            <SelectTrigger className="w-full sm:w-32">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="today">Today</SelectItem>
              <SelectItem value="7days">Last 7 Days</SelectItem>
              <SelectItem value="30days">Last 30 Days</SelectItem>
              <SelectItem value="90days">Last 90 Days</SelectItem>
            </SelectContent>
          </Select>
          {permissions.canExportReports && (
            <Button size="sm" variant="outline">
              <Download size={16} className="mr-1 sm:mr-2" />
              Export
            </Button>
          )}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <TrendingUp size={16} className="text-green-500" />
              Avg Productivity
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">87.2%</div>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <TrendingUp size={12} />
              +5.3% from last week
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <Users size={16} className="text-blue-500" />
              Active Workers
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-blue-600">48/50</div>
            <p className="text-xs text-blue-600">96% attendance rate</p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <Clock size={16} className="text-orange-500" />
              Avg Idle Time
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-orange-600">28 min</div>
            <p className="text-xs text-red-600 flex items-center gap-1">
              <TrendingDown size={12} />
              +12% from yesterday
            </p>
          </CardContent>
        </Card>
        
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium text-gray-600 flex items-center gap-2">
              <Activity size={16} className="text-purple-500" />
              Task Completion
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-purple-600">94.5%</div>
            <p className="text-xs text-green-600 flex items-center gap-1">
              <TrendingUp size={12} />
              +2.1% from last week
            </p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weekly Productivity Trends */}
        <Card>
          <CardHeader>
            <CardTitle>Weekly Productivity & Efficiency</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={productivityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="name" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="productivity" fill="#3b82f6" name="Productivity %" />
                <Bar dataKey="efficiency" fill="#10b981" name="Efficiency %" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Department Distribution */}
        <Card>
          <CardHeader>
            <CardTitle>Workforce Distribution by Department</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={departmentData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {departmentData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="flex flex-wrap gap-2 mt-4">
              {departmentData.map((item) => (
                <Badge key={item.name} variant="outline" className="flex items-center gap-1">
                  <div className="w-3 h-3 rounded-full" style={{ backgroundColor: item.color }}></div>
                  {item.name} ({item.value}%)
                </Badge>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Real-time Attendance */}
        <Card>
          <CardHeader>
            <CardTitle>Real-time Attendance Tracking</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={attendanceData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="time" />
                <YAxis />
                <Tooltip />
                <Area type="monotone" dataKey="present" stackId="1" stroke="#3b82f6" fill="#3b82f6" fillOpacity={0.6} name="Present" />
                <Area type="monotone" dataKey="target" stackId="2" stroke="#ef4444" fill="transparent" strokeDasharray="5 5" name="Target" />
              </AreaChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Idle Time Analysis */}
        <Card>
          <CardHeader>
            <CardTitle>Idle Time by Department (Minutes)</CardTitle>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={idleTimeData} layout="horizontal">
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis type="number" />
                <YAxis dataKey="department" type="category" width={80} />
                <Tooltip />
                <Bar dataKey="idle" fill="#f59e0b" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      {/* Performance Summary Table */}
      <Card>
        <CardHeader>
          <CardTitle>Individual Performance Summary</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b">
                  <th className="text-left p-2">Employee</th>
                  <th className="text-left p-2">Department</th>
                  <th className="text-left p-2">Hours Worked</th>
                  <th className="text-left p-2">Productivity</th>
                  <th className="text-left p-2">Idle Time</th>
                  <th className="text-left p-2">Status</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b">
                  <td className="p-2 font-medium">John Smith</td>
                  <td className="p-2">Assembly</td>
                  <td className="p-2">7.5h</td>
                  <td className="p-2">
                    <div className="flex items-center gap-2">
                      <div className="w-12 bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '87%' }}></div>
                      </div>
                      87%
                    </div>
                  </td>
                  <td className="p-2">25min</td>
                  <td className="p-2">
                    <Badge variant="default">Active</Badge>
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-2 font-medium">Maria Garcia</td>
                  <td className="p-2">Quality Control</td>
                  <td className="p-2">8.0h</td>
                  <td className="p-2">
                    <div className="flex items-center gap-2">
                      <div className="w-12 bg-gray-200 rounded-full h-2">
                        <div className="bg-yellow-500 h-2 rounded-full" style={{ width: '72%' }}></div>
                      </div>
                      72%
                    </div>
                  </td>
                  <td className="p-2">45min</td>
                  <td className="p-2">
                    <Badge variant="secondary">Idle</Badge>
                  </td>
                </tr>
                <tr className="border-b">
                  <td className="p-2 font-medium">David Kim</td>
                  <td className="p-2">Packaging</td>
                  <td className="p-2">7.8h</td>
                  <td className="p-2">
                    <div className="flex items-center gap-2">
                      <div className="w-12 bg-gray-200 rounded-full h-2">
                        <div className="bg-green-500 h-2 rounded-full" style={{ width: '94%' }}></div>
                      </div>
                      94%
                    </div>
                  </td>
                  <td className="p-2">15min</td>
                  <td className="p-2">
                    <Badge variant="default">Active</Badge>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Analytics;
