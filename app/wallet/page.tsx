"use client"

import { Phase6WalletDashboard } from "@/components/wallet/phase6-wallet-dashboard"
import { AdminWalletManagement } from "@/components/wallet/admin-wallet-management"
import { WalletTopupInterface } from "@/components/wallet/wallet-topup-interface"
import { WalletWithdrawInterface } from "@/components/wallet/wallet-withdraw-interface"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { useAuth } from "@/contexts/auth-context"
import { Wallet, Shield, Building2, Users, Settings } from "lucide-react"

export default function WalletPage() {
  const { user } = useAuth()
  const userRole = user?.role || "investor"

  // Role-specific tab configurations
  const getRoleBasedTabs = () => {
    switch (userRole) {
      case 'luxivana_admin':
        return [
          { value: "dashboard", label: "Wallet Dashboard", icon: Wallet },
          { value: "topup", label: "Add Funds", icon: null },
          { value: "withdraw", label: "Withdraw", icon: null },
          { value: "admin", label: "Admin Management", icon: Shield },
          { value: "user-management", label: "User Wallets", icon: Users },
        ]
      case 'developer':
        return [
          { value: "dashboard", label: "Developer Wallet", icon: Building2 },
          { value: "topup", label: "Add Funds", icon: null },
          { value: "withdraw", label: "Withdraw Profits", icon: null },
          { value: "project-earnings", label: "Project Earnings", icon: null },
        ]
      case 'property_manager':
        return [
          { value: "dashboard", label: "Management Wallet", icon: Settings },
          { value: "topup", label: "Add Funds", icon: null },
          { value: "withdraw", label: "Withdraw Fees", icon: null },
          { value: "contract-payments", label: "Contract Payments", icon: null },
        ]
      default: // investor
        return [
          { value: "dashboard", label: "Investment Wallet", icon: Wallet },
          { value: "topup", label: "Add Funds", icon: null },
          { value: "withdraw", label: "Withdraw", icon: null },
          { value: "distributions", label: "Distributions", icon: null },
        ]
    }
  }

  const tabs = getRoleBasedTabs()

  return (
    <div className="container mx-auto py-6">
      {/* Role-specific header */}
      <div className="mb-6">
        <Card className="border-2 border-blue-200 bg-blue-50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              {userRole === 'luxivana_admin' && <Shield className="w-6 h-6 text-blue-600" />}
              {userRole === 'developer' && <Building2 className="w-6 h-6 text-purple-600" />}
              {userRole === 'property_manager' && <Settings className="w-6 h-6 text-green-600" />}
              {userRole === 'investor' && <Wallet className="w-6 h-6 text-blue-600" />}
              
              {userRole === 'luxivana_admin' && 'Platform Wallet Management'}
              {userRole === 'developer' && 'Developer Financial Hub'}
              {userRole === 'property_manager' && 'Property Manager Wallet'}
              {userRole === 'investor' && 'Investment Wallet'}
              
              <Badge variant="outline" className="ml-2">
                {userRole.replace('_', ' ').toUpperCase()}
              </Badge>
            </CardTitle>
            <CardDescription>
              {userRole === 'luxivana_admin' && 'Manage platform wallets, monitor transactions, and oversee financial operations across all users and projects'}
              {userRole === 'developer' && 'Track development profits, manage project earnings, and handle financial transactions for your developments'}
              {userRole === 'property_manager' && 'Manage contract payments, track management fees, and handle property-related financial transactions'}
              {userRole === 'investor' && 'Manage your investment funds, track distributions, and handle deposits and withdrawals for property investments'}
            </CardDescription>
          </CardHeader>
        </Card>
      </div>

      <Tabs defaultValue="dashboard" className="space-y-6">
        <TabsList className={`grid w-full grid-cols-${tabs.length}`}>
          {tabs.map((tab) => (
            <TabsTrigger key={tab.value} value={tab.value} className="flex items-center gap-2">
              {tab.icon && <tab.icon className="w-4 h-4" />}
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>
        
        <TabsContent value="dashboard">
          <Phase6WalletDashboard />
        </TabsContent>
        
        <TabsContent value="topup">
          <WalletTopupInterface />
        </TabsContent>
        
        <TabsContent value="withdraw">
          <WalletWithdrawInterface />
        </TabsContent>
        
        {userRole === 'luxivana_admin' && (
          <>
            <TabsContent value="admin">
              <AdminWalletManagement />
            </TabsContent>
            <TabsContent value="user-management">
              <UserWalletManagement />
            </TabsContent>
          </>
        )}
        
        {userRole === 'developer' && (
          <TabsContent value="project-earnings">
            <DeveloperEarningsManagement />
          </TabsContent>
        )}
        
        {userRole === 'property_manager' && (
          <TabsContent value="contract-payments">
            <PropertyManagerPayments />
          </TabsContent>
        )}
        
        {userRole === 'investor' && (
          <TabsContent value="distributions">
            <InvestorDistributions />
          </TabsContent>
        )}
      </Tabs>
    </div>
  )
}

// Role-specific components
function UserWalletManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Users className="w-5 h-5" />
          User Wallet Management
        </CardTitle>
        <CardDescription>
          Monitor and manage wallets across all platform users
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-blue-600">1,247</div>
                <p className="text-xs text-muted-foreground">Total Users</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-green-600">$45.2M</div>
                <p className="text-xs text-muted-foreground">Total Wallet Value</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-purple-600">$2.1M</div>
                <p className="text-xs text-muted-foreground">Today's Transactions</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-orange-600">23</div>
                <p className="text-xs text-muted-foreground">Pending Reviews</p>
              </CardContent>
            </Card>
          </div>
          
          <div className="text-center py-8 text-gray-500">
            <Shield className="w-12 h-12 mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Admin Wallet Management</h3>
            <p>Comprehensive user wallet monitoring and management tools</p>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function DeveloperEarningsManagement() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Building2 className="w-5 h-5" />
          Development Project Earnings
        </CardTitle>
        <CardDescription>
          Track earnings and profits from your development projects
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-green-600">$1.2M</div>
                <p className="text-xs text-muted-foreground">Total Earnings</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-blue-600">$450K</div>
                <p className="text-xs text-muted-foreground">Management Fees</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-purple-600">$300K</div>
                <p className="text-xs text-muted-foreground">Performance Bonuses</p>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h4 className="font-medium">25 Hardy St Duplex</h4>
                <p className="text-sm text-gray-600">Development profit share</p>
              </div>
              <div className="text-right">
                <div className="font-medium text-green-600">$750,000</div>
                <p className="text-xs text-gray-500">Available June 2025</p>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h4 className="font-medium">Monthly Management Fees</h4>
                <p className="text-sm text-gray-600">Ongoing project management</p>
              </div>
              <div className="text-right">
                <div className="font-medium text-blue-600">$25,000</div>
                <p className="text-xs text-gray-500">Per month</p>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function PropertyManagerPayments() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Settings className="w-5 h-5" />
          Property Management Payments
        </CardTitle>
        <CardDescription>
          Track contract payments and management fee distributions
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-green-600">$25,000</div>
                <p className="text-xs text-muted-foreground">Monthly Fee</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-blue-600">$375,000</div>
                <p className="text-xs text-muted-foreground">Total Earned</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-purple-600">$90,000</div>
                <p className="text-xs text-muted-foreground">Potential Bonus</p>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h4 className="font-medium">October 2025 Payment</h4>
                <p className="text-sm text-gray-600">Monthly management fee</p>
              </div>
              <div className="text-right">
                <div className="font-medium text-green-600">$25,000</div>
                <Badge className="bg-green-100 text-green-800">Paid</Badge>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h4 className="font-medium">Performance Bonus Tracking</h4>
                <p className="text-sm text-gray-600">Based on project completion</p>
              </div>
              <div className="text-right">
                <div className="font-medium text-orange-600">$90,000</div>
                <Badge variant="outline">Pending</Badge>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function InvestorDistributions() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Wallet className="w-5 h-5" />
          Investment Distributions
        </CardTitle>
        <CardDescription>
          Track distributions and returns from your property investments
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-green-600">$126,150</div>
                <p className="text-xs text-muted-foreground">Expected Returns</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-blue-600">26.1%</div>
                <p className="text-xs text-muted-foreground">Projected ROI</p>
              </CardContent>
            </Card>
            <Card>
              <CardContent className="pt-6">
                <div className="text-2xl font-bold text-purple-600">June 2025</div>
                <p className="text-xs text-muted-foreground">Expected Distribution</p>
              </CardContent>
            </Card>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h4 className="font-medium">25 Hardy St Duplex</h4>
                <p className="text-sm text-gray-600">Final distribution expected</p>
              </div>
              <div className="text-right">
                <div className="font-medium text-green-600">$126,150</div>
                <Badge variant="outline">June 2025</Badge>
              </div>
            </div>
            <div className="flex items-center justify-between p-4 border rounded-lg">
              <div>
                <h4 className="font-medium">Interim Distributions</h4>
                <p className="text-sm text-gray-600">Quarterly profit sharing</p>
              </div>
              <div className="text-right">
                <div className="font-medium text-blue-600">Available</div>
                <Badge className="bg-blue-100 text-blue-800">Coming Soon</Badge>
              </div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}