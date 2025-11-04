"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { hasPermission } from "@/lib/permissions"
import type { UserRole } from "@/lib/types"

interface ProtectedRouteProps {
  children: React.ReactNode
  allowedRoles: UserRole[]
  redirectTo?: string
  fallback?: React.ReactNode
}

export function ProtectedRoute({ 
  children, 
  allowedRoles, 
  redirectTo = "/dashboard", 
  fallback 
}: ProtectedRouteProps) {
  const { user, loading } = useAuth()
  const router = useRouter()

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login")
      return
    }

    if (!loading && user && !hasPermission(user.role as UserRole, allowedRoles)) {
      router.push(redirectTo)
      return
    }
  }, [user, loading, allowedRoles, redirectTo, router])

  // Show loading state
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-gray-900"></div>
      </div>
    )
  }

  // User not logged in
  if (!user) {
    return null // Will redirect to login
  }

  // User doesn't have permission
  if (!hasPermission(user.role as UserRole, allowedRoles)) {
    return fallback || (
      <div className="flex items-center justify-center min-h-screen">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Access Denied</h1>
          <p className="text-gray-600 mb-4">
            You don't have permission to access this page.
          </p>
          <button
            onClick={() => router.push(redirectTo)}
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    )
  }

  return <>{children}</>
}

// Higher-order component for easier usage
export function withRoleProtection<P extends object>(
  Component: React.ComponentType<P>,
  allowedRoles: UserRole[],
  options?: { redirectTo?: string; fallback?: React.ReactNode }
) {
  return function ProtectedComponent(props: P) {
    return (
      <ProtectedRoute 
        allowedRoles={allowedRoles} 
        redirectTo={options?.redirectTo}
        fallback={options?.fallback}
      >
        <Component {...props} />
      </ProtectedRoute>
    )
  }
}

// Common permission checks
export const requireInvestor = (Component: React.ComponentType<any>) =>
  withRoleProtection(Component, ["investor", "luxivana_admin"])

export const requireDeveloper = (Component: React.ComponentType<any>) =>
  withRoleProtection(Component, ["developer", "luxivana_admin"])

export const requirePropertyManager = (Component: React.ComponentType<any>) =>
  withRoleProtection(Component, ["property_manager", "luxivana_admin"])

export const requireAdmin = (Component: React.ComponentType<any>) =>
  withRoleProtection(Component, ["luxivana_admin"])

export const requireAnyRole = (Component: React.ComponentType<any>) =>
  withRoleProtection(Component, ["investor", "developer", "property_manager", "luxivana_admin"])