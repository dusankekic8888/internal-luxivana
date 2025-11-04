"use client"

import { useState } from "react"
import { LoginForm } from "@/components/auth/login-form"
import { RegisterForm } from "@/components/auth/register-form"
import { Button } from "@/components/ui/button"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { cn } from "@/lib/utils"
import Link from "next/link"

export default function HomePage() {
  const [isLogin, setIsLogin] = useState(true)
  const { user, logout } = useAuth()

  if (user) {
    return (
      <div className="min-h-screen bg-background p-4">
        <div className="max-w-4xl mx-auto">
          <header className="flex items-center justify-between mb-8">
            <div>
              <h1 className="text-3xl font-bold text-balance">KYC Platform</h1>
              <p className="text-muted-foreground text-pretty">
                Welcome back, {user.firstName} {user.lastName}
              </p>
            </div>
            <div className="flex items-center gap-3">
              <Button asChild>
                <Link href="/dashboard">Dashboard</Link>
              </Button>
              <Button variant="outline" onClick={logout}>
                Sign Out
              </Button>
            </div>
          </header>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  Account Status
                  <Badge variant={user.kycStatus === "approved" ? "default" : "secondary"}>{user.kycStatus}</Badge>
                </CardTitle>
                <CardDescription>Your current verification status</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground">
                  Role: <span className="font-medium capitalize">{user.role?.replace("_", " ") || "Not specified"}</span>
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Projects</CardTitle>
                <CardDescription>View and manage investment projects</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/projects">
                  <Button className="w-full">View Projects</Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>KYC Documents</CardTitle>
                <CardDescription>Upload and manage your verification documents</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/kyc">
                  <Button className="w-full" variant="secondary">
                    Manage Documents
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Financial Dashboard</CardTitle>
                <CardDescription>Track portfolio performance and cash flow</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/financial">
                  <Button className="w-full" variant="secondary">
                    View Financials
                  </Button>
                </Link>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Approvals</CardTitle>
                <CardDescription>Review pending approvals and workflows</CardDescription>
              </CardHeader>
              <CardContent>
                <Link href="/approvals">
                  <Button className="w-full" variant="secondary">
                    View Approvals
                  </Button>
                </Link>
              </CardContent>
            </Card>

            {user.role === "developer" && (
              <Card>
                <CardHeader>
                  <CardTitle>Team Management</CardTitle>
                  <CardDescription>Invite and manage property managers</CardDescription>
                </CardHeader>
                <CardContent>
                  <Link href="/team">
                    <Button className="w-full" variant="secondary">
                      Manage Team
                    </Button>
                  </Link>
                </CardContent>
              </Card>
            )}

            {user.role === "luxivana_admin" && (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>Admin Dashboard</CardTitle>
                    <CardDescription>Manage users and review KYC documents</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href="/admin">
                      <Button className="w-full" variant="secondary">
                        Admin Panel
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
                <Card>
                  <CardHeader>
                    <CardTitle>Email Management</CardTitle>
                    <CardDescription>Manage email templates and communications</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Link href="/admin/emails">
                      <Button className="w-full bg-transparent" variant="outline">
                        Email System
                      </Button>
                    </Link>
                  </CardContent>
                </Card>
              </>
            )}

            <Card>
              <CardHeader>
                <CardTitle>Profile Settings</CardTitle>
                <CardDescription>Manage your account information</CardDescription>
              </CardHeader>
              <CardContent>
                <Button variant="outline" className="w-full bg-transparent" disabled>
                  Edit Profile
                  <span className="text-xs ml-2">(Coming Soon)</span>
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-emerald-50 relative overflow-hidden">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-emerald-400/20 to-blue-500/20 rounded-full blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-blue-400/20 to-emerald-500/20 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-gradient-to-br from-emerald-300/10 to-blue-300/10 rounded-full blur-3xl" />
      </div>

      <div className="container mx-auto px-4 py-8 relative z-10">
        <div className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            <span className="bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
              Professional KYC Platform
            </span>
          </h1>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Secure, compliant, and efficient Know Your Customer verification for real estate investment professionals
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div className="space-y-8 order-2 lg:order-1">
            <div className="text-center lg:text-left">
              <h2 className="text-3xl font-bold mb-6 text-gray-900">Trusted by Industry Leaders</h2>
              <div className="grid grid-cols-2 gap-6">
                <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                      500+
                    </div>
                    <div className="text-sm text-gray-600 font-medium">Verified Investors</div>
                  </CardContent>
                </Card>
                <Card className="bg-white/80 backdrop-blur-sm border-0 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  <CardContent className="p-6 text-center">
                    <div className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-blue-600 bg-clip-text text-transparent">
                      50+
                    </div>
                    <div className="text-sm text-gray-600 font-medium">Active Developers</div>
                  </CardContent>
                </Card>
              </div>
            </div>

            {/* Feature highlights */}
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-gray-700">Enterprise-grade security and compliance</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700">Streamlined verification process</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full"></div>
                <span className="text-gray-700">Real-time project management</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="text-gray-700">Comprehensive investment tracking</span>
              </div>
            </div>
          </div>

          <div className="space-y-6 order-1 lg:order-2">
            <div className="flex justify-center gap-3 mb-8">
              <Button 
                variant={isLogin ? "default" : "outline"} 
                onClick={() => setIsLogin(true)}
                className={cn(
                  "px-8 py-3 font-semibold transition-all duration-200",
                  isLogin 
                    ? "bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 shadow-lg" 
                    : "border-gray-300 hover:border-gray-400 hover:bg-gray-50"
                )}
              >
                Sign In
              </Button>
              <Button 
                variant={!isLogin ? "default" : "outline"} 
                onClick={() => setIsLogin(false)}
                className={cn(
                  "px-8 py-3 font-semibold transition-all duration-200",
                  !isLogin 
                    ? "bg-gradient-to-r from-emerald-500 to-blue-600 hover:from-emerald-600 hover:to-blue-700 shadow-lg" 
                    : "border-gray-300 hover:border-gray-400 hover:bg-gray-50"
                )}
              >
                Create Account
              </Button>
            </div>

            <div className="animate-in slide-in-from-bottom-4 duration-500">
              {isLogin ? <LoginForm /> : <RegisterForm />}
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
