"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, CheckCircle, FileText, Users, DollarSign } from "lucide-react"

interface Activity {
  id: string
  type: "kyc_approved" | "document_uploaded" | "investment_made" | "team_joined" | "project_funded"
  title: string
  description: string
  timestamp: Date
  user?: string
  amount?: number
}

interface ActivityFeedProps {
  activities?: Activity[]
}

export function ActivityFeed({ activities = [] }: ActivityFeedProps) {
  // Mock activities if none provided
  const defaultActivities: Activity[] = [
    {
      id: "1",
      type: "kyc_approved",
      title: "KYC Verification Approved",
      description: "Your identity verification has been completed successfully",
      timestamp: new Date("2024-01-20T10:30:00"),
    },
    {
      id: "2",
      type: "investment_made",
      title: "Investment Completed",
      description: "Successfully invested in Sunset Towers project",
      timestamp: new Date("2024-01-19T14:15:00"),
      amount: 50000,
    },
    {
      id: "3",
      type: "document_uploaded",
      title: "Document Uploaded",
      description: "Financial statement uploaded for review",
      timestamp: new Date("2024-01-18T09:45:00"),
    },
    {
      id: "4",
      type: "team_joined",
      title: "Team Member Added",
      description: "Sarah Johnson joined as Property Manager",
      timestamp: new Date("2024-01-17T16:20:00"),
      user: "Sarah Johnson",
    },
  ]

  const displayActivities = activities.length > 0 ? activities : defaultActivities

  const getActivityIcon = (type: string) => {
    switch (type) {
      case "kyc_approved":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "document_uploaded":
        return <FileText className="h-4 w-4 text-blue-600" />
      case "investment_made":
        return <DollarSign className="h-4 w-4 text-green-600" />
      case "team_joined":
        return <Users className="h-4 w-4 text-purple-600" />
      case "project_funded":
        return <DollarSign className="h-4 w-4 text-amber-600" />
      default:
        return <Bell className="h-4 w-4 text-muted-foreground" />
    }
  }

  const getActivityColor = (type: string) => {
    switch (type) {
      case "kyc_approved":
        return "bg-green-100 text-green-800"
      case "document_uploaded":
        return "bg-blue-100 text-blue-800"
      case "investment_made":
        return "bg-green-100 text-green-800"
      case "team_joined":
        return "bg-purple-100 text-purple-800"
      case "project_funded":
        return "bg-amber-100 text-amber-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatTimeAgo = (date: Date) => {
    const now = new Date()
    const diffInHours = Math.floor((now.getTime() - date.getTime()) / (1000 * 60 * 60))

    if (diffInHours < 1) return "Just now"
    if (diffInHours < 24) return `${diffInHours}h ago`

    const diffInDays = Math.floor(diffInHours / 24)
    if (diffInDays < 7) return `${diffInDays}d ago`

    return date.toLocaleDateString()
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bell className="h-5 w-5" />
          Recent Activity
        </CardTitle>
        <CardDescription>Stay updated with your latest platform activities</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {displayActivities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3 p-3 border rounded-lg">
              <div className="flex-shrink-0 mt-1">{getActivityIcon(activity.type)}</div>
              <div className="flex-1 min-w-0">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-sm">{activity.title}</h4>
                    <p className="text-sm text-muted-foreground mt-1">
                      {activity.description}
                      {activity.amount && (
                        <span className="font-medium text-green-600"> • ${activity.amount.toLocaleString()}</span>
                      )}
                    </p>
                  </div>
                  <div className="flex flex-col items-end gap-2">
                    <Badge className={getActivityColor(activity.type)} variant="outline">
                      {activity.type.replace("_", " ")}
                    </Badge>
                    <span className="text-xs text-muted-foreground">{formatTimeAgo(activity.timestamp)}</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
