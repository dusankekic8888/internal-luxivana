// Example of how to use the permission system in pages

// Method 1: Using ProtectedRoute component
import { ProtectedRoute } from "@/components/auth/protected-route"
import { PERMISSIONS } from "@/lib/permissions"

export default function AdminPage() {
  return (
    <ProtectedRoute allowedRoles={PERMISSIONS.ADMIN_PANEL}>
      <div className="p-6">
        <h1>Admin Panel</h1>
        {/* Admin content here */}
      </div>
    </ProtectedRoute>
  )
}

// Method 2: Using higher-order component
import { requireAdmin } from "@/components/auth/protected-route"

function AdminPage() {
  return (
    <div className="p-6">
      <h1>Admin Panel</h1>
      {/* Admin content here */}
    </div>
  )
}

export default requireAdmin(AdminPage)

// Method 3: Using permissions hook for conditional rendering
import { usePermissions } from "@/hooks/use-permissions"

export default function DashboardPage() {
  const { canViewInvestments, canViewProjects, canAccessAdmin } = usePermissions()

  return (
    <div className="p-6">
      <h1>Dashboard</h1>
      
      {canViewInvestments && (
        <div>
          <h2>Investments</h2>
          {/* Investment content */}
        </div>
      )}
      
      {canViewProjects && (
        <div>
          <h2>Projects</h2>
          {/* Projects content */}
        </div>
      )}
      
      {canAccessAdmin && (
        <div>
          <h2>Admin Tools</h2>
          {/* Admin content */}
        </div>
      )}
    </div>
  )
}

// Method 4: Using role-specific access hook
import { useRoleAccess } from "@/hooks/use-permissions"

export default function SomeComponent() {
  const { hasAccess: canViewFinancials } = useRoleAccess(["developer", "luxivana_admin"])
  
  if (!canViewFinancials) {
    return <div>Access denied</div>
  }
  
  return (
    <div>
      {/* Financial content for developers and admins only */}
    </div>
  )
}