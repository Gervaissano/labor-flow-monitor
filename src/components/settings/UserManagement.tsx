
import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Users } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { type UserData } from "@/lib/schemas";

interface UserManagementProps {
  canManageUsers: boolean;
}

const UserManagement = ({ canManageUsers }: UserManagementProps) => {
  const { toast } = useToast();
  
  const [users, setUsers] = useState<UserData[]>(() => {
    const saved = localStorage.getItem('users');
    return saved ? JSON.parse(saved) : [
      { id: 1, name: "Admin User", email: "admin@company.com", role: "admin", active: true },
      { id: 2, name: "John Supervisor", email: "john@company.com", role: "supervisor", active: true },
      { id: 3, name: "Jane Viewer", email: "jane@company.com", role: "viewer", active: false },
    ];
  });

  useEffect(() => {
    localStorage.setItem('users', JSON.stringify(users));
  }, [users]);

  const handleAddUser = () => {
    if (!canManageUsers) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to manage users",
        variant: "destructive",
      });
      return;
    }

    const newUser: UserData = {
      id: Math.max(...users.map(u => u.id)) + 1,
      name: "New User",
      email: "newuser@company.com",
      role: "viewer",
      active: true,
    };
    setUsers([...users, newUser]);
    toast({
      title: "User Added",
      description: "New user has been created successfully",
    });
  };

  const toggleUserActive = (userId: number) => {
    if (!canManageUsers) {
      toast({
        title: "Access Denied",
        description: "You don't have permission to manage users",
        variant: "destructive",
      });
      return;
    }

    setUsers(users.map(user => 
      user.id === userId ? { ...user, active: !user.active } : user
    ));
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users size={20} />
          User Management
        </CardTitle>
        {canManageUsers && (
          <Button onClick={handleAddUser} className="ml-auto">
            Add User
          </Button>
        )}
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {users.map((user) => (
            <div key={user.id} className="flex items-center justify-between p-4 border rounded-lg">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 dark:text-blue-400 font-medium">
                    {user.name.split(' ').map(n => n[0]).join('')}
                  </span>
                </div>
                <div>
                  <div className="font-medium dark:text-white">{user.name}</div>
                  <div className="text-sm text-gray-500">{user.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                  {user.role}
                </Badge>
                <Switch 
                  checked={user.active} 
                  onCheckedChange={() => toggleUserActive(user.id)}
                  disabled={!canManageUsers}
                />
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  );
};

export default UserManagement;
