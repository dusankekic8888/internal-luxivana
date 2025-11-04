"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useAuth } from "@/contexts/auth-context"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Eye, EyeOff, Mail, Lock, User, Building, Shield, TrendingUp, ArrowRight, Loader2 } from "lucide-react"
import { cn } from "@/lib/utils"

export function LoginForm() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [error, setError] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [focusedField, setFocusedField] = useState<string | null>(null)
  const { login, loading } = useAuth()

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError("")

    try {
      await login(email, password)
    } catch (err) {
      setError("Invalid email or password")
    }
  }

  const handleDemoLogin = async (demoEmail: string) => {
    setError("")
    try {
      await login(demoEmail, "demo123")
    } catch (err) {
      setError("Demo login failed")
    }
  }

  const demoAccounts = [
    {
      email: "admin@luxivana.com",
      label: "Luxivana Admin",
      icon: Shield,
      color: "bg-red-500 hover:bg-red-600",
      description: "Full platform access"
    },
    {
      email: "developer@luxivana.com", 
      label: "Developer",
      icon: Building,
      color: "bg-blue-500 hover:bg-blue-600",
      description: "Create projects"
    },
    {
      email: "manager@luxivana.com",
      label: "Property Manager", 
      icon: User,
      color: "bg-green-500 hover:bg-green-600",
      description: "Manage properties"
    },
    {
      email: "equity@luxivana.com",
      label: "Equity Investor",
      icon: TrendingUp,
      color: "bg-purple-500 hover:bg-purple-600", 
      description: "Investment opportunities"
    },
    {
      email: "debt@luxivana.com",
      label: "Debt Investor",
      icon: TrendingUp,
      color: "bg-orange-500 hover:bg-orange-600",
      description: "Debt investments"
    }
  ]

  return (
    <div className="w-full max-w-md mx-auto">
      <Card className="shadow-2xl border-0 bg-white/95 backdrop-blur-sm">
        <CardHeader className="text-center space-y-4 pb-8">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-2xl flex items-center justify-center mx-auto shadow-lg">
            <Building className="w-8 h-8 text-white" />
          </div>
          <div>
            <CardTitle className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Welcome to Luxivana
            </CardTitle>
            <CardDescription className="text-gray-600 mt-2">
              Sign in to your real estate investment account
            </CardDescription>
          </div>
        </CardHeader>
        
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {error && (
              <Alert variant="destructive" className="animate-in slide-in-from-top-2 duration-300">
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            )}

            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium text-gray-700">
                Email Address
              </Label>
              <div className="relative">
                <Mail className={cn(
                  "absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-colors duration-200",
                  focusedField === "email" ? "text-emerald-500" : "text-gray-400"
                )} />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocusedField("email")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Enter your email"
                  className={cn(
                    "pl-10 h-12 transition-all duration-200 border-gray-200",
                    "focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20",
                    "hover:border-gray-300"
                  )}
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="password" className="text-sm font-medium text-gray-700">
                Password
              </Label>
              <div className="relative">
                <Lock className={cn(
                  "absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 transition-colors duration-200",
                  focusedField === "password" ? "text-emerald-500" : "text-gray-400"
                )} />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  onFocus={() => setFocusedField("password")}
                  onBlur={() => setFocusedField(null)}
                  placeholder="Enter your password"
                  className={cn(
                    "pl-10 pr-12 h-12 transition-all duration-200 border-gray-200",
                    "focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20",
                    "hover:border-gray-300"
                  )}
                  required
                />
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  className="absolute right-2 top-1/2 transform -translate-y-1/2 h-8 w-8 p-0 hover:bg-gray-100"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeOff className="h-4 w-4 text-gray-400" />
                  ) : (
                    <Eye className="h-4 w-4 text-gray-400" />
                  )}
                </Button>
              </div>
            </div>

            <Button 
              type="submit" 
              className={cn(
                "w-full h-12 bg-gradient-to-r from-emerald-500 to-blue-600",
                "hover:from-emerald-600 hover:to-blue-700 text-white font-semibold",
                "shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
              )}
              disabled={loading}
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  Signing In...
                </>
              ) : (
                <>
                  Sign In
                  <ArrowRight className="ml-2 h-4 w-4" />
                </>
              )}
            </Button>
          </form>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t border-gray-200" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-4 text-gray-500 font-medium">Quick Demo Access</span>
            </div>
          </div>

          <div className="space-y-3">
            {demoAccounts.map((account, index) => {
              const IconComponent = account.icon
              return (
                <Button
                  key={account.email}
                  variant="outline"
                  onClick={() => handleDemoLogin(account.email)}
                  disabled={loading}
                  className={cn(
                    "w-full h-14 justify-start text-left border-gray-200 hover:border-gray-300",
                    "transition-all duration-200 transform hover:-translate-y-0.5 hover:shadow-md",
                    "group"
                  )}
                  style={{ animationDelay: `${index * 50}ms` }}
                >
                  <div className={cn(
                    "w-8 h-8 rounded-lg flex items-center justify-center mr-3 transition-colors duration-200",
                    account.color.replace('hover:', 'group-hover:'),
                    account.color.split(' ')[0]
                  )}>
                    <IconComponent className="w-4 h-4 text-white" />
                  </div>
                  <div className="flex-1">
                    <div className="font-medium text-gray-900 group-hover:text-gray-700">
                      {account.label}
                    </div>
                    <div className="text-xs text-gray-500 group-hover:text-gray-600">
                      {account.description}
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600 transition-colors duration-200" />
                </Button>
              )
            })}
          </div>

          <div className="text-center pt-4">
            <p className="text-sm text-gray-600">
              Don't have an account?{" "}
              <a href="/auth/register" className="text-emerald-600 hover:text-emerald-700 font-medium transition-colors duration-200">
                Create Account
              </a>
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
