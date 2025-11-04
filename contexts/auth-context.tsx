"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import type { User, AuthContextType, RegisterData } from "@/lib/types"
import { emailService } from "@/lib/email-service"

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check for existing session on mount
    const storedUser = localStorage.getItem("user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setLoading(true)
    try {
      let mockUser: User

      // Demo Luxivana admin login
      if (email === "admin@luxivana.com") {
        mockUser = {
          id: "admin-1",
          email,
          firstName: "Sarah",
          lastName: "Admin",
          role: "luxivana_admin",
          kycStatus: "approved",
          amlStatus: "verified",
          verificationLevel: "institutional",
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      }
      // Demo developer login
      else if (email === "developer@luxivana.com") {
        mockUser = {
          id: "dev-1",
          email,
          firstName: "Michael",
          lastName: "Developer",
          role: "developer",
          kycStatus: "approved",
          amlStatus: "verified",
          verificationLevel: "enhanced",
          developerCredentials: {
            companyName: "Premier Developments Pty Ltd",
            abn: "12345678901",
            yearsExperience: 8,
            previousProjects: 15,
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      }
      // Demo property manager login
      else if (email === "manager@luxivana.com") {
        mockUser = {
          id: "pm-1",
          email,
          firstName: "Emma",
          lastName: "Manager",
          role: "property_manager",
          kycStatus: "approved",
          amlStatus: "verified",
          verificationLevel: "enhanced",
          propertyManagerDetails: {
            licenseNumber: "PM123456",
            managedProperties: 25,
            specializations: ["Residential", "Commercial", "Mixed-Use"],
          },
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      }
      // Demo equity investor login
      else if (email === "equity@luxivana.com") {
        mockUser = {
          id: "inv-1",
          email,
          firstName: "James",
          lastName: "Investor",
          role: "investor",
          kycStatus: "approved",
          amlStatus: "verified",
          verificationLevel: "enhanced",
          investmentType: "equity",
          riskTolerance: "medium",
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      }
      // Demo debt investor login
      else if (email === "debt@luxivana.com") {
        mockUser = {
          id: "inv-2",
          email,
          firstName: "Lisa",
          lastName: "Conservative",
          role: "investor",
          kycStatus: "approved",
          amlStatus: "verified",
          verificationLevel: "basic",
          investmentType: "debt",
          riskTolerance: "low",
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      }
      // Default investor login
      else {
        mockUser = {
          id: "1",
          email,
          firstName: "John",
          lastName: "Doe",
          role: "investor",
          kycStatus: "pending",
          amlStatus: "pending",
          verificationLevel: "basic",
          investmentType: "mixed",
          riskTolerance: "medium",
          createdAt: new Date(),
          updatedAt: new Date(),
        }
      }

      setUser(mockUser)
      localStorage.setItem("user", JSON.stringify(mockUser))
    } catch (error) {
      throw new Error("Login failed")
    } finally {
      setLoading(false)
    }
  }

  const register = async (userData: RegisterData) => {
    setLoading(true)
    try {
      const newUser: User = {
        id: Date.now().toString(),
        email: userData.email,
        firstName: userData.firstName,
        lastName: userData.lastName,
        role: userData.role,
        kycStatus: "pending",
        amlStatus: "pending",
        verificationLevel: "basic",
        investmentType: userData.investmentType,
        riskTolerance: userData.riskTolerance,
        developerCredentials: userData.companyName
          ? {
              companyName: userData.companyName,
              abn: userData.abn,
              yearsExperience: 0,
              previousProjects: 0,
            }
          : undefined,
        createdAt: new Date(),
        updatedAt: new Date(),
      }

      setUser(newUser)
      localStorage.setItem("user", JSON.stringify(newUser))

      await emailService.sendWelcomeEmail({
        email: newUser.email,
        firstName: newUser.firstName,
        lastName: newUser.lastName,
      })
    } catch (error) {
      throw new Error("Registration failed")
    } finally {
      setLoading(false)
    }
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("user")
  }

  return <AuthContext.Provider value={{ user, login, register, logout, loading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
