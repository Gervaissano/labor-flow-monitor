
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { FileText, Download, Calendar as CalendarIcon, Clock, Users, TrendingUp, AlertTriangle } from "lucide-react";
import { format } from "date-fns";
import { useToast } from "@/hooks/use-toast";
import { useRoleAccess } from "@/hooks/useRoleAccess";

interface User {
  id: string;
  email: string;
  role: 'admin' | 'supervisor' | 'viewer';
}

interface ReportsProps {
  user: User;
}

const Reports = ({ user }: ReportsProps) => {
  const permissions = useRoleAccess(user);
  const [selectedDate, setSelectedDate] = useState<Date | undefined>(new Date());
  const [reportType, setReportType] = useState("daily");
  const { toast } = useToast();

  const reports = [
    {
      id: 1,
      type: "Daily Report",
      date: "2024-01-15",
      status: "completed",
      size: "2.3 MB",
      workers: 48,
      productivity: 87,
      incidents: 2
    },
    {
      id: 2,
      type: "Weekly Report",
      date: "2024-01-08 - 2024-01-14",
      status: "completed",
      size: "8.7 MB",
      workers: 50,
      productivity: 85,
      incidents: 7
    },
    {
      id: 3,
      type: "Monthly Report",
      date: "December 2023",
      status: "completed",
      size: "25.4 MB",
      workers: 52,
      productivity: 89,
      incidents: 15
    },
    {
      id: 4,
      type: "Daily Report",
      date: "2024-01-14",
      status: "processing",
      size: "Generating...",
      workers: 47,
      productivity: 82,
      incidents: 1
    }
  ];

  const upcomingReports = [
    { type: "Daily", nextGeneration: "Today 11:59 PM", frequency: "Daily at 11:59 PM" },
    { type: "Weekly", nextGeneration: "Sunday 11:59 PM", frequency: "Every Sunday" },
    { type: "Monthly", nextGeneration: "Jan 31, 11:59 PM", frequency: "Last day of month" }
  ];

  const generateReport = () => {
    toast({
      title: "Report Generation Started",
      description: `${reportType.charAt(0).toUpperCase() + reportType.slice(1)} report is being generated...`,
    });
  };

  const downloadReport = (reportId: number) => {
    toast({
      title: "Report Downloaded",
      description: `Report #${reportId} has been downloaded successfully`,
    });
  };

  const exportData = () => {
    toast({
      title: "Data Export Started",
      description: "Raw data export is being prepared...",
    });
  };

  return (
    <div className="p-4 sm:p-6 space-y-4 sm:space-y-6 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-900 dark:text-white">Reports & Analytics</h1>
        <div className="flex flex-wrap gap-2">
          {permissions.canExportReports && (
            <Button onClick={exportData} size="sm" variant="outline">
              <Download size={16} className="mr-1 sm:mr-2" />
              Export Data
            </Button>
          )}
          {permissions.canEditSettings && (
            <Button onClick={generateReport} size="sm" className="bg-blue-600 hover:bg-blue-700">
              <FileText size={16} className="mr-1 sm:mr-2" />
              Generate Report
            </Button>
          )}
        </div>
      </div>

      {/* Report Generation - Admin/Supervisor only */}
      {permissions.canEditSettings && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <FileText size={20} />
              Generate New Report
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div>
                <label className="text-sm font-medium mb-2 block">Report Type</label>
                <Select value={reportType} onValueChange={setReportType}>
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="daily">Daily Report</SelectItem>
                    <SelectItem value="weekly">Weekly Report</SelectItem>
                    <SelectItem value="monthly">Monthly Report</SelectItem>
                    <SelectItem value="custom">Custom Range</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Date Range</label>
                <Popover>
                  <PopoverTrigger asChild>
                    <Button variant="outline" className="w-full justify-start text-left font-normal">
                      <CalendarIcon className="mr-2 h-4 w-4" />
                      {selectedDate ? format(selectedDate, "PPP") : "Pick a date"}
                    </Button>
                  </PopoverTrigger>
                  <PopoverContent className="w-auto p-0" align="start">
                    <Calendar
                      mode="single"
                      selected={selectedDate}
                      onSelect={setSelectedDate}
                      initialFocus
                    />
                  </PopoverContent>
                </Popover>
              </div>
              <div>
                <label className="text-sm font-medium mb-2 block">Include Sections</label>
                <Select defaultValue="all">
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Sections</SelectItem>
                    <SelectItem value="attendance">Attendance Only</SelectItem>
                    <SelectItem value="productivity">Productivity Only</SelectItem>
                    <SelectItem value="incidents">Incidents Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="flex items-end">
                <Button onClick={generateReport} className="w-full bg-green-600 hover:bg-green-700">
                  Generate
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Generated Reports */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Generated Reports</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {reports.map((report) => (
                  <div key={report.id} className="border rounded-lg p-4 bg-white">
                    <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                          <FileText size={20} className="text-blue-600" />
                        </div>
                        <div>
                          <div className="font-medium">{report.type}</div>
                          <div className="text-sm text-gray-500">{report.date}</div>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <Badge variant={report.status === "completed" ? "default" : "secondary"}>
                          {report.status}
                        </Badge>
                        {report.status === "completed" && (
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => downloadReport(report.id)}
                          >
                            <Download size={14} className="mr-1" />
                            Download
                          </Button>
                        )}
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-sm">
                      <div>
                        <div className="text-gray-500">File Size</div>
                        <div className="font-medium">{report.size}</div>
                      </div>
                      <div>
                        <div className="text-gray-500">Workers</div>
                        <div className="font-medium flex items-center gap-1">
                          <Users size={14} />
                          {report.workers}
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-500">Avg Productivity</div>
                        <div className="font-medium flex items-center gap-1">
                          <TrendingUp size={14} className="text-green-500" />
                          {report.productivity}%
                        </div>
                      </div>
                      <div>
                        <div className="text-gray-500">Incidents</div>
                        <div className="font-medium flex items-center gap-1">
                          <AlertTriangle size={14} className="text-red-500" />
                          {report.incidents}
                        </div>
                      </div>
                    </div>
                    
                    {report.status === "processing" && (
                      <div className="mt-3">
                        <Progress value={65} className="h-2" />
                        <div className="text-xs text-gray-500 mt-1">Processing... 65% complete</div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Automated Reporting Schedule */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Clock size={20} />
                Automated Reports
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {upcomingReports.map((report, index) => (
                  <div key={index} className="p-3 border rounded-lg">
                    <div className="font-medium text-sm">{report.type} Report</div>
                    <div className="text-xs text-gray-500 mt-1">
                      Next: {report.nextGeneration}
                    </div>
                    <div className="text-xs text-gray-400 mt-1">
                      {report.frequency}
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="mt-4">
            <CardHeader>
              <CardTitle>Report Statistics</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="flex justify-between">
                  <span className="text-sm">This Month</span>
                  <span className="font-medium">15 reports</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Total Size</span>
                  <span className="font-medium">124.7 MB</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Avg Generation Time</span>
                  <span className="font-medium">2.3 min</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm">Success Rate</span>
                  <span className="font-medium text-green-600">98.7%</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default Reports;
