"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { useAuth } from "@/contexts/auth-context"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { UserRole, InvestmentType } from "@/lib/types"

export function RegisterForm() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    firstName: "",
    lastName: "",
    role: "" as UserRole,
    investmentType: "" as InvestmentType,
    riskTolerance: "" as "low" | "medium" | "high",
    companyName: "",
    abn: "",
  })
  const [error, setError] = useState("")
  const { register, loading } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    if (!formData.role) {
      setError("Please select your role")
      return
    }

    try {
      await register(formData)
    } catch (err) {
      setError("Registration failed. Please try again.")
    }
  }

  const roleDescriptions = {
    investor: "Pool money into real estate/unit trust projects",
    developer: "Bring property deals to the platform",
    property_manager: "Oversee rental income and reporting",
    luxivana_admin: "Platform administration and compliance",
    exit_participant: "Receive distributions after property sale",
  }

  return (
    <Card className="w-full max-w-md mx-auto">
      <CardHeader className="text-center">
        <CardTitle className="text-2xl font-bold text-balance">Join Luxivana</CardTitle>
        <CardDescription className="text-pretty">Create your real estate investment account</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input
                id="firstName"
                value={formData.firstName}
                onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                placeholder="John"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input
                id="lastName"
                value={formData.lastName}
                onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                placeholder="Doe"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input
              id="email"
              type="email"
              value={formData.email}
              onChange={(e) => setFormData({ ...formData, email: e.target.value })}
              placeholder="john@example.com"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              value={formData.password}
              onChange={(e) => setFormData({ ...formData, password: e.target.value })}
              placeholder="Create a secure password"
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="role">Account Type</Label>
            <Select onValueChange={(value: UserRole) => setFormData({ ...formData, role: value })}>
              <SelectTrigger>
                <SelectValue placeholder="Select your role" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="investor">
                  <div>
                    <div className="font-medium">Investor</div>
                    <div className="text-sm text-muted-foreground">{roleDescriptions.investor}</div>
                  </div>
                </SelectItem>
                <SelectItem value="developer">
                  <div>
                    <div className="font-medium">Developer / Project Sponsor</div>
                    <div className="text-sm text-muted-foreground">{roleDescriptions.developer}</div>
                  </div>
                </SelectItem>
                <SelectItem value="property_manager">
                  <div>
                    <div className="font-medium">Property Manager</div>
                    <div className="text-sm text-muted-foreground">{roleDescriptions.property_manager}</div>
                  </div>
                </SelectItem>
                <SelectItem value="luxivana_admin">
                  <div>
                    <div className="font-medium">Luxivana Admin</div>
                    <div className="text-sm text-muted-foreground">{roleDescriptions.luxivana_admin}</div>
                  </div>
                </SelectItem>
                <SelectItem value="exit_participant">
                  <div>
                    <div className="font-medium">Exit Participant</div>
                    <div className="text-sm text-muted-foreground">{roleDescriptions.exit_participant}</div>
                  </div>
                </SelectItem>
              </SelectContent>
            </Select>
          </div>

          {formData.role === "investor" && (
            <>
              <div className="space-y-2">
                <Label htmlFor="investmentType">Investment Preference</Label>
                <Select onValueChange={(value: InvestmentType) => setFormData({ ...formData, investmentType: value })}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select investment type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="equity">Equity (Higher returns, higher risk)</SelectItem>
                    <SelectItem value="debt">Debt (Fixed returns, lower risk)</SelectItem>
                    <SelectItem value="mixed">Mixed (Balanced approach)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="riskTolerance">Risk Tolerance</Label>
                <Select
                  onValueChange={(value: "low" | "medium" | "high") =>
                    setFormData({ ...formData, riskTolerance: value })
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select risk tolerance" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="low">Conservative (Low risk, stable returns)</SelectItem>
                    <SelectItem value="medium">Moderate (Balanced risk/return)</SelectItem>
                    <SelectItem value="high">Aggressive (High risk, high potential returns)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </>
          )}

          {formData.role === "developer" && (
            <>
              <div className="space-y-2">
                <Label htmlFor="companyName">Company Name</Label>
                <Input
                  id="companyName"
                  value={formData.companyName}
                  onChange={(e) => setFormData({ ...formData, companyName: e.target.value })}
                  placeholder="Your development company"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="abn">ABN (Australian Business Number)</Label>
                <Input
                  id="abn"
                  value={formData.abn}
                  onChange={(e) => setFormData({ ...formData, abn: e.target.value })}
                  placeholder="12 345 678 901"
                />
              </div>
            </>
          )}

          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? "Creating Account..." : "Create Account"}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
