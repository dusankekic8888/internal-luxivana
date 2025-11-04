"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { usePermissions } from "@/hooks/use-permissions"
import {
  LayoutDashboard,
  Building2,
  TrendingUp,
  FileCheck,
  Users,
  Settings,
  LogOut,
  ChevronLeft,
  ChevronRight,
  Shield,
  Mail,
  CheckCircle,
  MessageSquare,
  Target,
  CreditCard,
  GitBranch,
  ShoppingCart,
  AlertTriangle,
  Calendar,
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { NotificationCenter } from "@/components/communication/notification-center"
import { cn } from "@/lib/utils"
import type { UserRole } from "@/lib/types"
import { PERMISSIONS, hasPermission } from "@/lib/permissions"

const navigationItems = [
  {
    name: "Dashboard",
    href: "/dashboard",
    icon: LayoutDashboard,
    roles: PERMISSIONS.DASHBOARD,
  },
  {
    name: "Complete Flow",
    href: "/flow",
    icon: GitBranch,
    roles: PERMISSIONS.COMPLETE_FLOW,
  },
  {
    name: "Role Demos",
    href: "/roles",
    icon: Users,
    roles: PERMISSIONS.ROLE_DEMOS,
  },
  {
    name: "Developer Flow",
    href: "/developer-flow",
    icon: Building2,
    roles: PERMISSIONS.DEVELOPER_FLOW,
  },
  {
    name: "Investor Flow",
    href: "/investor-flow", 
    icon: TrendingUp,
    roles: PERMISSIONS.INVESTOR_FLOW,
  },
  {
    name: "Property Manager Flow",
    href: "/property-manager-flow",
    icon: Building2,
    roles: PERMISSIONS.PROPERTY_MANAGER_FLOW,
  },
  {
    name: "Admin Flow",
    href: "/admin-flow",
    icon: Shield,
    roles: PERMISSIONS.ADMIN_FLOW,
  },
  {
    name: "Marketplace",
    href: "/marketplace",
    icon: ShoppingCart,
    roles: PERMISSIONS.MARKETPLACE,
  },
  {
    name: "Distributions",
    href: "/distributions",
    icon: TrendingUp,
    roles: PERMISSIONS.DISTRIBUTIONS,
  },
  {
    name: "Funding",
    href: "/funding",
    icon: Target,
    roles: PERMISSIONS.FUNDING_VIEW,
  },
  {
    name: "Property Operations",
    href: "/property",
    icon: Building2,
    roles: PERMISSIONS.PROPERTY_OPERATIONS,
  },
  {
    name: "Wallet",
    href: "/wallet",
    icon: CreditCard,
    roles: PERMISSIONS.WALLET,
  },
  {
    name: "Project Completion",
    href: "/project-completion",
    icon: CheckCircle,
    roles: PERMISSIONS.PROJECT_COMPLETION,
  },
  {
    name: "Investments",
    href: "/investments",
    icon: TrendingUp,
    roles: PERMISSIONS.INVESTMENTS,
  },
  {
    name: "Projects",
    href: "/projects",
    icon: Building2,
    roles: PERMISSIONS.PROJECTS,
  },
  {
    name: "Invitations",
    href: "/invitations",
    icon: Mail,
    roles: PERMISSIONS.PROJECTS, // Property managers and developers can see invitations
  },
  {
    name: "Create Update",
    href: "/updates/create",
    icon: FileCheck,
    roles: PERMISSIONS.CREATE_UPDATES,
  },
  {
    name: "Quarterly Updates",
    href: "/quarterly-updates",
    icon: Calendar,
    roles: PERMISSIONS.CREATE_UPDATES,
  },
  {
    name: "Financial",
    href: "/financial",
    icon: TrendingUp,
    roles: [...PERMISSIONS.FINANCIAL_DASHBOARD, ...PERMISSIONS.FINANCIAL_STATEMENTS_VIEW],
  },
  {
    name: "Event Management",
    href: "/events",
    icon: AlertTriangle,
    roles: PERMISSIONS.EVENT_VIEW,
  },
  {
    name: "Messages",
    href: "/messages",
    icon: MessageSquare,
    roles: PERMISSIONS.MESSAGES,
  },
  {
    name: "KYC Verification",
    href: "/kyc",
    icon: FileCheck,
    roles: PERMISSIONS.KYC_VERIFICATION,
  },
  {
    name: "Team Management",
    href: "/team",
    icon: Users,
    roles: PERMISSIONS.TEAM_MANAGEMENT,
  },
  {
    name: "Approvals",
    href: "/approvals",
    icon: CheckCircle,
    roles: PERMISSIONS.APPROVALS,
  },
  {
    name: "Admin Panel",
    href: "/admin",
    icon: Shield,
    roles: PERMISSIONS.ADMIN_PANEL,
  },
  {
    name: "Email Management",
    href: "/admin/emails",
    icon: Mail,
    roles: PERMISSIONS.EMAIL_MANAGEMENT,
  },
]

export function SidebarNavigation() {
  const [isCollapsed, setIsCollapsed] = useState(false)
  const pathname = usePathname()
  const { user, logout } = useAuth()
  const { hasPermission: checkPermission, canAccessSettings } = usePermissions()

  if (!user) return null

  // Filter navigation items based on user role
  const userNavItems = navigationItems.filter((item) => 
    checkPermission(item.roles)
  )

  return (
    <div
      className={cn(
        "flex flex-col h-screen bg-white border-r border-black transition-all duration-300",
        isCollapsed ? "w-16" : "w-64",
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-black">
        {!isCollapsed && (
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-black rounded-lg flex items-center justify-center">
              <Building2 className="w-5 h-5 text-white" />
            </div>
            <div>
              <h2 className="font-semibold text-black">{user.email.split('@')[0]}</h2>
              <p className="text-xs text-black capitalize">{user.role}</p>
            </div>
          </div>
        )}
        <div className="flex items-center gap-2">
          <NotificationCenter />
          <Button variant="ghost" size="sm" onClick={() => setIsCollapsed(!isCollapsed)} className="p-1.5">
            {isCollapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </Button>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 p-4 space-y-2">
        {userNavItems.map((item) => {
          const Icon = item.icon
          const isActive = pathname === item.href || pathname.startsWith(item.href + "/")

          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                isActive
                  ? "bg-black text-white border-l-4 border-black"
                  : "text-black hover:bg-gray-100 hover:text-black",
              )}
            >
              <Icon className={cn("w-5 h-5", isActive ? "text-white" : "text-black")} />
              {!isCollapsed && <span>{item.name}</span>}
            </Link>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="p-4 border-t border-black">
        {canAccessSettings && (
          <Link
            href="/settings"
            className={cn(
              "flex items-center space-x-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors mb-2",
              pathname === "/settings"
                ? "bg-black text-white"
                : "text-black hover:bg-gray-100 hover:text-black",
            )}
          >
            <Settings className="w-5 h-5 text-black" />
            {!isCollapsed && <span>Settings</span>}
          </Link>
        )}

        <Button
          variant="ghost"
          onClick={logout}
          className={cn(
            "w-full justify-start px-3 py-2 text-sm font-medium text-black hover:bg-gray-100 hover:text-black",
            isCollapsed && "px-3",
          )}
        >
          <LogOut className="w-5 h-5 text-black" />
          {!isCollapsed && <span className="ml-3">Logout</span>}
        </Button>
      </div>
    </div>
  )
}
