
interface User {
  id: string;
  email: string;
  role: 'admin' | 'supervisor' | 'viewer';
}

interface RolePermissions {
  canViewDashboard: boolean;
  canViewSettings: boolean;
  canEditSettings: boolean;
  canManageUsers: boolean;
  canViewFloorPlan: boolean;
  canEditFloorPlan: boolean;
  canViewAnalytics: boolean;
  canViewReports: boolean;
  canExportReports: boolean;
  canManageCameras: boolean;
  canManageSensors: boolean;
}

export const useRoleAccess = (user: User): RolePermissions => {
  const permissions: Record<string, RolePermissions> = {
    admin: {
      canViewDashboard: true,
      canViewSettings: true,
      canEditSettings: true,
      canManageUsers: true,
      canViewFloorPlan: true,
      canEditFloorPlan: true,
      canViewAnalytics: true,
      canViewReports: true,
      canExportReports: true,
      canManageCameras: true,
      canManageSensors: true,
    },
    supervisor: {
      canViewDashboard: true,
      canViewSettings: true,
      canEditSettings: false,
      canManageUsers: false,
      canViewFloorPlan: true,
      canEditFloorPlan: false,
      canViewAnalytics: true,
      canViewReports: true,
      canExportReports: true,
      canManageCameras: false,
      canManageSensors: false,
    },
    viewer: {
      canViewDashboard: true,
      canViewSettings: false,
      canEditSettings: false,
      canManageUsers: false,
      canViewFloorPlan: true,
      canEditFloorPlan: false,
      canViewAnalytics: true,
      canViewReports: false,
      canExportReports: false,
      canManageCameras: false,
      canManageSensors: false,
    },
  };

  return permissions[user.role] || permissions.viewer;
};
