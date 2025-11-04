"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Progress } from "@/components/ui/progress"
import { Building, Users, DollarSign, TrendingUp, Plus, Eye } from "lucide-react"
import type { User } from "@/lib/types"
import Link from "next/link"

interface DeveloperDashboardProps {
  user: User
}

export function DeveloperDashboard({ user }: DeveloperDashboardProps) {
  // Mock data - replace with actual API calls
  const projectStats = {
    activeProjects: 4,
    totalFunding: 2500000,
    teamMembers: 8,
    completedProjects: 12,
  }

  const activeProjects = [
    {
      id: "1",
      name: "Sunset Towers",
      location: "Miami, FL",
      totalValue: 5000000,
      fundingGoal: 3000000,
      currentFunding: 2250000,
      investors: 15,
      status: "funding",
      completion: 75,
    },
    {
      id: "2",
      name: "Green Valley Residences",
      location: "Austin, TX",
      totalValue: 8000000,
      fundingGoal: 5000000,
      currentFunding: 2250000,
      investors: 9,
      status: "planning",
      completion: 25,
    },
  ]

  const teamMembers = [
    {
      id: "1",
      name: "Sarah Johnson",
      role: "Property Manager",
      projects: 2,
      status: "active",
    },
    {
      id: "2",
      name: "Mike Chen",
      role: "Property Manager",
      projects: 1,
      status: "active",
    },
  ]

  const getProjectStatusColor = (status: string) => {
    switch (status) {
      case "funding":
        return "bg-blue-100 text-blue-800"
      case "construction":
        return "bg-amber-100 text-amber-800"
      case "completed":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      {/* Quick Actions */}
      <div className="flex flex-wrap gap-3">
        <Button asChild>
          <Link href="/projects/new">
            <Plus className="h-4 w-4 mr-2" />
            New Project
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/team">
            <Users className="h-4 w-4 mr-2" />
            Manage Team
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/analytics">
            <TrendingUp className="h-4 w-4 mr-2" />
            View Analytics
          </Link>
        </Button>
      </div>

      {/* Project Stats */}
      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Active Projects</CardTitle>
            <Building className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectStats.activeProjects}</div>
            <p className="text-xs text-muted-foreground">In development</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Funding</CardTitle>
            <DollarSign className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${(projectStats.totalFunding / 1000000).toFixed(1)}M</div>
            <p className="text-xs text-muted-foreground">Raised this year</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Team Members</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectStats.teamMembers}</div>
            <p className="text-xs text-muted-foreground">Property managers</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{projectStats.completedProjects}</div>
            <p className="text-xs text-muted-foreground">Successful projects</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {/* Active Projects */}
        <Card>
          <CardHeader>
            <CardTitle>Active Projects</CardTitle>
            <CardDescription>Monitor your development projects</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {activeProjects.map((project) => (
              <div key={project.id} className="p-4 border rounded-lg space-y-3">
                <div className="flex items-start justify-between">
                  <div>
                    <h4 className="font-medium">{project.name}</h4>
                    <p className="text-sm text-muted-foreground">{project.location}</p>
                  </div>
                  <Badge className={getProjectStatusColor(project.status)}>{project.status}</Badge>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Funding Progress</span>
                    <span>
                      ${(project.currentFunding / 1000000).toFixed(1)}M / ${(project.fundingGoal / 1000000).toFixed(1)}M
                    </span>
                  </div>
                  <Progress value={(project.currentFunding / project.fundingGoal) * 100} />
                </div>

                <div className="flex items-center justify-between text-sm">
                  <span>{project.investors} investors</span>
                  <Button size="sm" variant="outline">
                    <Eye className="h-4 w-4 mr-2" />
                    View Details
                  </Button>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Team Overview */}
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle>Team Overview</CardTitle>
                <CardDescription>Your property management team</CardDescription>
              </div>
              <Button size="sm" variant="outline" asChild>
                <Link href="/team">
                  <Plus className="h-4 w-4 mr-2" />
                  Invite Member
                </Link>
              </Button>
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {teamMembers.map((member) => (
              <div key={member.id} className="flex items-center justify-between p-3 border rounded-lg">
                <div>
                  <h4 className="font-medium">{member.name}</h4>
                  <p className="text-sm text-muted-foreground">
                    {member.role} • {member.projects} projects
                  </p>
                </div>
                <Badge variant="outline" className="bg-green-50 text-green-700">
                  {member.status}
                </Badge>
              </div>
            ))}

            {teamMembers.length === 0 && (
              <div className="text-center py-8 text-muted-foreground">
                <Users className="h-12 w-12 mx-auto mb-4 opacity-50" />
                <p>No team members yet</p>
                <p className="text-sm">Invite property managers to your team</p>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
