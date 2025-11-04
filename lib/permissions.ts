import type { UserRole } from "./types"

// Define permissions for different features
export const PERMISSIONS = {
  // Dashboard and core features
  DASHBOARD: ["investor", "developer", "property_manager", "luxivana_admin"] as UserRole[],
  
  // Investment related
  INVESTMENTS: ["investor", "luxivana_admin"] as UserRole[],
  MARKETPLACE: ["investor", "luxivana_admin"] as UserRole[],
  WALLET: ["investor", "developer", "property_manager", "luxivana_admin"] as UserRole[],
  PROJECT_COMPLETION: ["investor", "developer", "property_manager", "luxivana_admin"] as UserRole[],
  DISTRIBUTIONS: ["investor", "developer", "property_manager", "luxivana_admin"] as UserRole[],
  DISTRIBUTIONS_VIEW: ["investor", "developer", "property_manager", "luxivana_admin"] as UserRole[],
  DISTRIBUTIONS_CREATE: ["developer", "property_manager", "luxivana_admin"] as UserRole[],
  DISTRIBUTIONS_EXECUTE: ["developer", "luxivana_admin"] as UserRole[],
  DISTRIBUTIONS_REVIEW: ["developer", "property_manager", "luxivana_admin"] as UserRole[],
  DISTRIBUTIONS_MANAGE: ["developer", "luxivana_admin"] as UserRole[],
  
  // Development related
  PROJECTS: ["developer", "property_manager", "luxivana_admin"] as UserRole[],
  FUNDING: ["developer", "luxivana_admin"] as UserRole[],
  FUNDING_VIEW: ["investor", "developer", "property_manager", "luxivana_admin"] as UserRole[],
  FUNDING_REQUEST: ["developer", "luxivana_admin"] as UserRole[],
  FUNDING_APPROVE: ["luxivana_admin"] as UserRole[],
  FUNDING_RELEASE: ["luxivana_admin"] as UserRole[],
  MILESTONES: ["developer", "property_manager", "luxivana_admin"] as UserRole[],
  MILESTONE_CREATE: ["developer", "property_manager", "luxivana_admin"] as UserRole[],
  MILESTONE_APPROVE: ["developer", "luxivana_admin"] as UserRole[],
  CREATE_UPDATES: ["developer", "property_manager"] as UserRole[],
  TEAM_MANAGEMENT: ["developer", "luxivana_admin"] as UserRole[],
  
  // Property management
  PROPERTY_OPERATIONS: ["property_manager", "luxivana_admin"] as UserRole[],
  
  // Financial
  FINANCIAL_DASHBOARD: ["investor", "developer", "property_manager", "luxivana_admin"] as UserRole[],
  FINANCIAL_STATEMENTS: ["developer", "property_manager", "luxivana_admin"] as UserRole[],
  FINANCIAL_STATEMENTS_VIEW: ["investor", "developer", "property_manager", "luxivana_admin"] as UserRole[],
  FINANCIAL_STATEMENTS_CREATE: ["developer", "property_manager", "luxivana_admin"] as UserRole[],
  FINANCIAL_STATEMENTS_UPLOAD: ["developer", "property_manager", "luxivana_admin"] as UserRole[],
  FINANCIAL_STATEMENTS_REVIEW: ["developer", "luxivana_admin"] as UserRole[],
  FINANCIAL_STATEMENTS_PUBLISH: ["developer", "luxivana_admin"] as UserRole[],
  
  // Communication
  MESSAGES: ["investor", "developer", "property_manager", "luxivana_admin"] as UserRole[],
  
  // Verification
  KYC_VERIFICATION: ["investor", "developer", "property_manager"] as UserRole[],
  
  // Admin features
  ADMIN_PANEL: ["luxivana_admin"] as UserRole[],
  APPROVALS: ["property_manager", "luxivana_admin"] as UserRole[],
  EMAIL_MANAGEMENT: ["luxivana_admin"] as UserRole[],
  EVENT_MANAGEMENT: ["developer", "property_manager", "luxivana_admin"] as UserRole[],
  EVENT_VIEW: ["investor", "developer", "property_manager", "luxivana_admin"] as UserRole[],
  EVENT_CREATE: ["developer", "property_manager", "luxivana_admin"] as UserRole[],
  EVENT_EDIT: ["developer", "property_manager", "luxivana_admin"] as UserRole[],
  EVENT_DELETE: ["luxivana_admin"] as UserRole[],
  
  // Flow demos
  ROLE_DEMOS: ["investor", "developer", "property_manager", "luxivana_admin"] as UserRole[],
  COMPLETE_FLOW: ["investor", "developer", "property_manager", "luxivana_admin"] as UserRole[],
  
  // Role-specific flows
  DEVELOPER_FLOW: ["developer", "luxivana_admin"] as UserRole[],
  INVESTOR_FLOW: ["investor", "luxivana_admin"] as UserRole[],
  PROPERTY_MANAGER_FLOW: ["property_manager", "luxivana_admin"] as UserRole[],
  ADMIN_FLOW: ["luxivana_admin"] as UserRole[],
  
  // Settings
  SETTINGS: ["investor", "developer", "property_manager", "luxivana_admin"] as UserRole[],
} as const

// Helper function to check if user has permission
export const hasPermission = (userRole: UserRole, permission: UserRole[]): boolean => {
  return permission.includes(userRole)
}

// Helper function to check specific permissions
export const canAccess = {
  dashboard: (role: UserRole) => hasPermission(role, PERMISSIONS.DASHBOARD),
  investments: (role: UserRole) => hasPermission(role, PERMISSIONS.INVESTMENTS),
  marketplace: (role: UserRole) => hasPermission(role, PERMISSIONS.MARKETPLACE),
  projects: (role: UserRole) => hasPermission(role, PERMISSIONS.PROJECTS),
  adminPanel: (role: UserRole) => hasPermission(role, PERMISSIONS.ADMIN_PANEL),
  settings: (role: UserRole) => hasPermission(role, PERMISSIONS.SETTINGS),
  
  // Distribution-specific permissions
  distributions: {
    view: (role: UserRole) => hasPermission(role, PERMISSIONS.DISTRIBUTIONS_VIEW),
    create: (role: UserRole) => hasPermission(role, PERMISSIONS.DISTRIBUTIONS_CREATE),
    execute: (role: UserRole) => hasPermission(role, PERMISSIONS.DISTRIBUTIONS_EXECUTE),
    review: (role: UserRole) => hasPermission(role, PERMISSIONS.DISTRIBUTIONS_REVIEW),
    manage: (role: UserRole) => hasPermission(role, PERMISSIONS.DISTRIBUTIONS_MANAGE),
  },
  
  // Financial statements permissions
  financialStatements: {
    view: (role: UserRole) => hasPermission(role, PERMISSIONS.FINANCIAL_STATEMENTS_VIEW),
    create: (role: UserRole) => hasPermission(role, PERMISSIONS.FINANCIAL_STATEMENTS_CREATE),
    upload: (role: UserRole) => hasPermission(role, PERMISSIONS.FINANCIAL_STATEMENTS_UPLOAD),
    review: (role: UserRole) => hasPermission(role, PERMISSIONS.FINANCIAL_STATEMENTS_REVIEW),
    publish: (role: UserRole) => hasPermission(role, PERMISSIONS.FINANCIAL_STATEMENTS_PUBLISH),
  },
  
  // Funding permissions
  funding: {
    view: (role: UserRole) => hasPermission(role, PERMISSIONS.FUNDING_VIEW),
    request: (role: UserRole) => hasPermission(role, PERMISSIONS.FUNDING_REQUEST),
    approve: (role: UserRole) => hasPermission(role, PERMISSIONS.FUNDING_APPROVE),
    release: (role: UserRole) => hasPermission(role, PERMISSIONS.FUNDING_RELEASE),
  },
  
    // Event management permissions
  events: {
    view: (role: UserRole) => hasPermission(role, PERMISSIONS.EVENT_VIEW),
    create: (role: UserRole) => hasPermission(role, PERMISSIONS.EVENT_CREATE),
    edit: (role: UserRole) => hasPermission(role, PERMISSIONS.EVENT_EDIT),
    delete: (role: UserRole) => hasPermission(role, PERMISSIONS.EVENT_DELETE),
  },

  // Milestone permissions
  milestone: {
    view: (role: UserRole) => hasPermission(role, PERMISSIONS.MILESTONES),
    create: (role: UserRole) => hasPermission(role, PERMISSIONS.MILESTONE_CREATE),
    approve: (role: UserRole) => hasPermission(role, PERMISSIONS.MILESTONE_APPROVE),
  },
}

// Get user-specific features based on role
export const getUserFeatures = (role: UserRole) => {
  const features = {
    canViewInvestments: canAccess.investments(role),
    canViewProjects: canAccess.projects(role),
    canAccessAdmin: canAccess.adminPanel(role),
    canAccessMarketplace: canAccess.marketplace(role),
    hasWalletAccess: hasPermission(role, PERMISSIONS.WALLET),
    canCreateUpdates: hasPermission(role, PERMISSIONS.CREATE_UPDATES),
    canManageTeam: hasPermission(role, PERMISSIONS.TEAM_MANAGEMENT),
    canViewFinancials: hasPermission(role, PERMISSIONS.FINANCIAL_DASHBOARD),
    
    // Funding permissions
    canViewFunding: canAccess.funding.view(role),
    canRequestFunding: canAccess.funding.request(role),
    canApproveFunding: canAccess.funding.approve(role),
    canReleaseFunding: canAccess.funding.release(role),
    
    // Milestone permissions
    canViewMilestones: canAccess.milestone.view(role),
    canCreateMilestones: canAccess.milestone.create(role),
    canApproveMilestones: canAccess.milestone.approve(role),
    
    // Event management permissions
    canViewEvents: canAccess.events.view(role),
    canCreateEvents: canAccess.events.create(role),
    canEditEvents: canAccess.events.edit(role),
    canDeleteEvents: canAccess.events.delete(role),
    
    // Distribution permissions
    canViewDistributions: canAccess.distributions.view(role),
    canCreateDistributions: canAccess.distributions.create(role),
    canExecuteDistributions: canAccess.distributions.execute(role),
    canReviewDistributions: canAccess.distributions.review(role),
    canManageDistributions: canAccess.distributions.manage(role),
    
    // Financial statement permissions
    canViewFinancialStatements: canAccess.financialStatements.view(role),
    canCreateFinancialStatements: canAccess.financialStatements.create(role),
    canUploadFinancialStatements: canAccess.financialStatements.upload(role),
    canReviewFinancialStatements: canAccess.financialStatements.review(role),
    canPublishFinancialStatements: canAccess.financialStatements.publish(role),
  }
  
  return features
}