"use client"

import { AdminDepositNotification } from "@/components/project-completion/admin-deposit-notification"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { 
  Bell, 
  Clock, 
  CheckCircle, 
  AlertTriangle, 
  DollarSign,
  Users,
  Building2,
  TrendingUp
} from "lucide-react"

export default function AdminNotificationsPage() {
  // Sample notification data - in real app this would come from API
  const pendingNotifications = [
    {
      id: "hardy-st-deposit",
      projectId: "hardy-st-duplex",
      projectName: "25 Hardy St Duplex",
      depositAmount: 350000,
      depositedAt: "2025-10-13 14:23:45",
      transactionId: "TXN-1760324927905-HDY",
      investorCount: 3,
      totalProfit: 350000,
      urgency: "HIGH",
      timeRemaining: "47 minutes"
    }
  ]

  const recentActivity = [
    {
      id: "melbourne-dist",
      action: "Distribution Started",
      project: "Collins Street Tower",
      timestamp: "1 hour ago",
      status: "IN_PROGRESS"
    },
    {
      id: "sydney-hold",
      action: "Title Hold Activated",
      project: "Darling Harbour Waterfront", 
      timestamp: "3 hours ago",
      status: "COMPLETED"
    },
    {
      id: "brisbane-complete",
      action: "All Distributions Complete",
      project: "Brisbane Complex",
      timestamp: "1 day ago",
      status: "COMPLETED"
    }
  ]

  const stats = {
    pendingActions: 1,
    activeProjects: 4,
    totalValue: 8950000,
    completedToday: 2
  }

  const handleActivateTitleHold = () => {
    console.log("Title hold activated")
    // In real app, this would call the API
  }

  const handleViewProject = () => {
    console.log("Navigate to project")
    // In real app, this would navigate to the project
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto p-6 space-y-6">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold">Admin Notifications</h1>
          <p className="text-muted-foreground">Monitor project completions and required actions</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-4 gap-6">
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Pending Actions</p>
                  <p className="text-2xl font-bold text-orange-600">{stats.pendingActions}</p>
                </div>
                <AlertTriangle className="w-8 h-8 text-orange-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Active Projects</p>
                  <p className="text-2xl font-bold text-blue-600">{stats.activeProjects}</p>
                </div>
                <Building2 className="w-8 h-8 text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Total Value</p>
                  <p className="text-2xl font-bold text-green-600">${stats.totalValue.toLocaleString()}</p>
                </div>
                <DollarSign className="w-8 h-8 text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm text-muted-foreground">Completed Today</p>
                  <p className="text-2xl font-bold text-purple-600">{stats.completedToday}</p>
                </div>
                <TrendingUp className="w-8 h-8 text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Urgent Notifications */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold flex items-center gap-2">
              <Bell className="w-5 h-5 text-orange-600" />
              Urgent Actions Required
              {pendingNotifications.length > 0 && (
                <Badge className="bg-orange-100 text-orange-800 ml-2">
                  {pendingNotifications.length}
                </Badge>
              )}
            </h2>
            <Button variant="outline" size="sm">
              Mark All as Read
            </Button>
          </div>

          {pendingNotifications.length > 0 ? (
            <div className="space-y-4">
              {pendingNotifications.map(notification => (
                <AdminDepositNotification
                  key={notification.id}
                  projectId={notification.projectId}
                  projectName={notification.projectName}
                  depositAmount={notification.depositAmount}
                  depositedAt={notification.depositedAt}
                  transactionId={notification.transactionId}
                  investorCount={notification.investorCount}
                  totalProfit={notification.totalProfit}
                  onActivateTitleHold={handleActivateTitleHold}
                  onViewProject={handleViewProject}
                />
              ))}
            </div>
          ) : (
            <Card>
              <CardContent className="p-6">
                <div className="text-center">
                  <CheckCircle className="w-12 h-12 text-green-600 mx-auto mb-4" />
                  <h3 className="text-lg font-medium mb-2">All caught up!</h3>
                  <p className="text-muted-foreground">No urgent actions required at this time.</p>
                </div>
              </CardContent>
            </Card>
          )}
        </div>

        {/* Recent Activity */}
        <div className="space-y-4">
          <h2 className="text-xl font-semibold">Recent Activity</h2>
          
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Project Completion Activity</CardTitle>
              <CardDescription>Latest updates from all active projects</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {recentActivity.map(activity => (
                  <div key={activity.id} className="flex items-center justify-between py-3 border-b last:border-b-0">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${
                        activity.status === 'COMPLETED' ? 'bg-green-600' : 
                        activity.status === 'IN_PROGRESS' ? 'bg-blue-600' : 'bg-gray-400'
                      }`} />
                      <div>
                        <p className="font-medium">{activity.action}</p>
                        <p className="text-sm text-muted-foreground">{activity.project}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm text-muted-foreground">{activity.timestamp}</p>
                      <Badge 
                        variant={activity.status === 'COMPLETED' ? 'default' : 'secondary'}
                        className={
                          activity.status === 'COMPLETED' ? 'bg-green-100 text-green-800' :
                          activity.status === 'IN_PROGRESS' ? 'bg-blue-100 text-blue-800' : ''
                        }
                      >
                        {activity.status === 'COMPLETED' ? 'Complete' : 
                         activity.status === 'IN_PROGRESS' ? 'In Progress' : 'Pending'}
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}