import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Users, Loader2 } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { supabase } from "@/integrations/supabase/client";

interface UserWithRole {
  user_id: string;
  email: string;
  display_name: string | null;
  role: 'admin' | 'supervisor' | 'viewer';
}

interface UserManagementProps {
  canManageUsers: boolean;
}

const UserManagement = ({ canManageUsers }: UserManagementProps) => {
  const { toast } = useToast();
  const [users, setUsers] = useState<UserWithRole[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const { data: profiles, error: profilesError } = await supabase
        .from('profiles')
        .select('user_id, email, display_name');

      if (profilesError) throw profilesError;

      const { data: roles, error: rolesError } = await supabase
        .from('user_roles')
        .select('user_id, role');

      if (rolesError) throw rolesError;

      const roleMap = new Map(roles?.map(r => [r.user_id, r.role as 'admin' | 'supervisor' | 'viewer']));

      const combined: UserWithRole[] = (profiles || []).map(p => ({
        user_id: p.user_id,
        email: p.email || '',
        display_name: p.display_name,
        role: roleMap.get(p.user_id) || 'viewer',
      }));

      setUsers(combined);
    } catch (error: any) {
      toast({ title: "Error loading users", description: error.message, variant: "destructive" });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleChangeRole = async (userId: string, newRole: 'admin' | 'supervisor' | 'viewer') => {
    if (!canManageUsers) {
      toast({ title: "Access Denied", description: "You don't have permission to manage users", variant: "destructive" });
      return;
    }

    try {
      const { error } = await supabase
        .from('user_roles')
        .update({ role: newRole })
        .eq('user_id', userId);

      if (error) throw error;

      setUsers(users.map(u => u.user_id === userId ? { ...u, role: newRole } : u));
      toast({ title: "Role Updated", description: `User role changed to ${newRole}` });
    } catch (error: any) {
      toast({ title: "Error updating role", description: error.message, variant: "destructive" });
    }
  };

  if (loading) {
    return (
      <Card>
        <CardContent className="flex items-center justify-center p-8">
          <Loader2 className="h-6 w-6 animate-spin" />
        </CardContent>
      </Card>
    );
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users size={20} />
          User Management
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {users.map((user) => (
            <div key={user.user_id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-4 border rounded-lg">
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-10 h-10 shrink-0 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                  <span className="text-blue-600 dark:text-blue-400 font-medium">
                    {(user.display_name || user.email).split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)}
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="font-medium dark:text-white break-words">{user.display_name || 'No name'}</div>
                  <div className="text-sm text-gray-500 break-all">{user.email}</div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                {canManageUsers ? (
                  <select
                    aria-label={`Role for ${user.email}`}
                    value={user.role}
                    onChange={(e) => handleChangeRole(user.user_id, e.target.value as any)}
                    className="px-2 py-1 border rounded text-sm dark:bg-gray-800 dark:text-white"
                  >
                    <option value="viewer">Viewer</option>
                    <option value="supervisor">Supervisor</option>
                    <option value="admin">Admin</option>
                  </select>
                ) : (
                  <Badge variant={user.role === "admin" ? "default" : "secondary"}>
                    {user.role}
                  </Badge>
                )}
              </div>
            </div>
          ))}
          {users.length === 0 && (
            <p className="text-center text-gray-500 py-4">No users found</p>
          )}
        </div>
      </CardContent>
    </Card>
  );
};

export default UserManagement;
