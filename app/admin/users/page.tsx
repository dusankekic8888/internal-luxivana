"use client"

import { EnhancedUserManagement } from "@/components/admin/enhanced-user-management"
import { useAuth } from "@/contexts/auth-context"
import type { User } from "@/lib/types"
import { useState } from "react"

// Mock user data with extended information
const mockUsers: User[] = [
  {
    id: "1",
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@example.com",
    role: "investor",
    kycStatus: "approved",
    createdAt: "2024-01-15",
    lastLogin: "2024-01-20",
  },
  {
    id: "2",
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@example.com",
    role: "developer",
    kycStatus: "approved",
    createdAt: "2024-01-10",
    lastLogin: "2024-01-19",
  },
  {
    id: "3",
    firstName: "Mike",
    lastName: "Davis",
    email: "mike.davis@example.com",
    role: "property_manager",
    kycStatus: "pending",
    createdAt: "2024-01-18",
    lastLogin: "2024-01-18",
  },
  {
    id: "4",
    firstName: "Emily",
    lastName: "Brown",
    email: "emily.brown@example.com",
    role: "investor",
    kycStatus: "rejected",
    createdAt: "2024-01-12",
    lastLogin: "2024-01-16",
  },
  {
    id: "5",
    firstName: "David",
    lastName: "Wilson",
    email: "david.wilson@example.com",
    role: "investor",
    kycStatus: "pending",
    createdAt: "2024-01-19",
    lastLogin: "2024-01-19",
  },
]

export default function AdminUsersPage() {
  const { user } = useAuth()
  const [users, setUsers] = useState<User[]>(mockUsers)

  if (!user || user.role !== "admin") {
    return <div>Access denied. Admin privileges required.</div>
  }

  const handleUpdateUser = (userId: string, updates: Partial<User>) => {
    setUsers((users) => users.map((user) => (user.id === userId ? { ...user, ...updates } : user)))
  }

  const handleDeleteUser = (userId: string) => {
    setUsers((users) => users.filter((user) => user.id !== userId))
  }

  const handleBulkAction = (userIds: string[], action: string) => {
    switch (action) {
      case "approve_kyc":
        setUsers((users) =>
          users.map((user) => (userIds.includes(user.id) ? { ...user, kycStatus: "approved" } : user)),
        )
        break
      case "reject_kyc":
        setUsers((users) =>
          users.map((user) => (userIds.includes(user.id) ? { ...user, kycStatus: "rejected" } : user)),
        )
        break
      case "send_email":
        console.log("Sending email to users:", userIds)
        break
    }
  }

  return (
    <div className="min-h-screen bg-background p-6">
      <div className="max-w-7xl mx-auto">
        <EnhancedUserManagement
          users={users}
          onUpdateUser={handleUpdateUser}
          onDeleteUser={handleDeleteUser}
          onBulkAction={handleBulkAction}
        />
      </div>
    </div>
  )
}
