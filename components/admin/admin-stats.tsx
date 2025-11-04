"use client"

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Users, CheckCircle, Clock, TrendingUp } from "lucide-react"

interface AdminStatsProps {
  stats: {
    totalUsers: number
    pendingDocuments: number
    approvedDocuments: number
    rejectedDocuments: number
    completedKYCs: number
    newUsersThisWeek: number
  }
}

export function AdminStats({ stats }: AdminStatsProps) {
  const totalDocuments = stats.pendingDocuments + stats.approvedDocuments + stats.rejectedDocuments
  const approvalRate = totalDocuments > 0 ? (stats.approvedDocuments / totalDocuments) * 100 : 0

  const statCards = [
    {
      title: "Total Users",
      value: stats.totalUsers,
      description: `+${stats.newUsersThisWeek} this week`,
      icon: <Users className="h-4 w-4" />,
      color: "text-blue-600",
    },
    {
      title: "Pending Reviews",
      value: stats.pendingDocuments,
      description: "Documents awaiting review",
      icon: <Clock className="h-4 w-4" />,
      color: "text-amber-600",
    },
    {
      title: "Approved Documents",
      value: stats.approvedDocuments,
      description: `${approvalRate.toFixed(1)}% approval rate`,
      icon: <CheckCircle className="h-4 w-4" />,
      color: "text-green-600",
    },
    {
      title: "Completed KYCs",
      value: stats.completedKYCs,
      description: "Fully verified users",
      icon: <TrendingUp className="h-4 w-4" />,
      color: "text-primary",
    },
  ]

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      {statCards.map((stat, index) => (
        <Card key={index}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
            <div className={stat.color}>{stat.icon}</div>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{stat.value}</div>
            <p className="text-xs text-muted-foreground">{stat.description}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
