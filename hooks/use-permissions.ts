"use client"

import { useAuth } from "@/contexts/auth-context"
import { hasPermission, getUserFeatures, PERMISSIONS } from "@/lib/permissions"
import type { UserRole } from "@/lib/types"

export function usePermissions() {
  const { user } = useAuth()

  const userRole = user?.role as UserRole

  return {
    user,
    userRole,
    
    // Permission checking functions
    hasPermission: (allowedRoles: UserRole[]) => 
      userRole ? hasPermission(userRole, allowedRoles) : false,
    
    // Specific feature checks
    canViewInvestments: userRole ? hasPermission(userRole, PERMISSIONS.INVESTMENTS) : false,
    canViewProjects: userRole ? hasPermission(userRole, PERMISSIONS.PROJECTS) : false,
    canManageFunding: userRole ? hasPermission(userRole, PERMISSIONS.FUNDING) : false,
    canAccessAdmin: userRole ? hasPermission(userRole, PERMISSIONS.ADMIN_PANEL) : false,
    canAccessMarketplace: userRole ? hasPermission(userRole, PERMISSIONS.MARKETPLACE) : false,
    canCreateUpdates: userRole ? hasPermission(userRole, PERMISSIONS.CREATE_UPDATES) : false,
    canManageTeam: userRole ? hasPermission(userRole, PERMISSIONS.TEAM_MANAGEMENT) : false,
    canViewFinancials: userRole ? hasPermission(userRole, PERMISSIONS.FINANCIAL_DASHBOARD) : false,
    canAccessWallet: userRole ? hasPermission(userRole, PERMISSIONS.WALLET) : false,
    canViewDistributions: userRole ? hasPermission(userRole, PERMISSIONS.DISTRIBUTIONS_VIEW) : false,
    canCreateDistributions: userRole ? hasPermission(userRole, PERMISSIONS.DISTRIBUTIONS_CREATE) : false,
    canExecuteDistributions: userRole ? hasPermission(userRole, PERMISSIONS.DISTRIBUTIONS_EXECUTE) : false,
    canReviewDistributions: userRole ? hasPermission(userRole, PERMISSIONS.DISTRIBUTIONS_REVIEW) : false,
    canManageDistributions: userRole ? hasPermission(userRole, PERMISSIONS.DISTRIBUTIONS_MANAGE) : false,
    canManageEvents: userRole ? hasPermission(userRole, PERMISSIONS.EVENT_MANAGEMENT) : false,
    canAccessSettings: userRole ? hasPermission(userRole, PERMISSIONS.SETTINGS) : false,
    
    // Financial Statement permissions
    canViewFinancialStatements: userRole ? hasPermission(userRole, PERMISSIONS.FINANCIAL_STATEMENTS_VIEW) : false,
    canCreateFinancialStatements: userRole ? hasPermission(userRole, PERMISSIONS.FINANCIAL_STATEMENTS_CREATE) : false,
    canUploadFinancialStatements: userRole ? hasPermission(userRole, PERMISSIONS.FINANCIAL_STATEMENTS_UPLOAD) : false,
    canReviewFinancialStatements: userRole ? hasPermission(userRole, PERMISSIONS.FINANCIAL_STATEMENTS_REVIEW) : false,
    canPublishFinancialStatements: userRole ? hasPermission(userRole, PERMISSIONS.FINANCIAL_STATEMENTS_PUBLISH) : false,
    
    // Get all user features
    features: userRole ? getUserFeatures(userRole) : null,
    
    // Role-specific checks
    isInvestor: userRole === "investor",
    isDeveloper: userRole === "developer", 
    isPropertyManager: userRole === "property_manager",
    isAdmin: userRole === "luxivana_admin",
    isExitParticipant: userRole === "exit_participant",
    
    // Quick permission checks
    canView: {
      dashboard: userRole ? hasPermission(userRole, PERMISSIONS.DASHBOARD) : false,
      investments: userRole ? hasPermission(userRole, PERMISSIONS.INVESTMENTS) : false,
      projects: userRole ? hasPermission(userRole, PERMISSIONS.PROJECTS) : false,
      marketplace: userRole ? hasPermission(userRole, PERMISSIONS.MARKETPLACE) : false,
      wallet: userRole ? hasPermission(userRole, PERMISSIONS.WALLET) : false,
      financials: userRole ? hasPermission(userRole, PERMISSIONS.FINANCIAL_DASHBOARD) : false,
      admin: userRole ? hasPermission(userRole, PERMISSIONS.ADMIN_PANEL) : false,
    }
  }
}

// Hook specifically for role-based conditional rendering
export function useRoleAccess(allowedRoles: UserRole[]) {
  const { userRole } = usePermissions()
  
  return {
    hasAccess: userRole ? hasPermission(userRole, allowedRoles) : false,
    userRole,
  }
}