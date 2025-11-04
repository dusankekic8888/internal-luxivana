"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Building2, Mail, Calendar, Eye } from "lucide-react"
import Link from "next/link"

export default function InvitationsPage() {
  // Sample invitations for demonstration
  const sampleInvitations = [
    {
      id: "inv-hardy-st-001",
      projectName: "25 Hardy St Duplex Development",
      projectType: "Luxury Duplex",
      developerName: "Premier Development Group",
      role: "Property Manager", 
      status: "pending",
      invitedAt: new Date("2025-10-08"),
      expiresAt: new Date("2025-10-30"),
      projectValue: "$2,850,000",
      location: "South Yarra, VIC"
    },
    {
      id: "inv-chapel-st-002", 
      projectName: "Chapel Street Apartments",
      projectType: "Apartment Complex",
      developerName: "Melbourne Development Corp",
      role: "Property Manager",
      status: "accepted",
      invitedAt: new Date("2025-09-15"),
      expiresAt: new Date("2025-09-30"),
      projectValue: "$5,200,000",
      location: "South Yarra, VIC"
    },
    {
      id: "inv-toorak-003",
      projectName: "Toorak Luxury Townhouses", 
      projectType: "Townhouse Development",
      developerName: "Elite Property Developments",
      role: "Property Manager",
      status: "declined",
      invitedAt: new Date("2025-09-01"),
      expiresAt: new Date("2025-09-15"),
      projectValue: "$8,500,000",
      location: "Toorak, VIC"
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case "pending": return "bg-yellow-100 text-yellow-800"
      case "accepted": return "bg-green-100 text-green-800"
      case "declined": return "bg-red-100 text-red-800"
      case "expired": return "bg-gray-100 text-gray-800"
      default: return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="container mx-auto px-4 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Project Invitations</h1>
        <p className="text-gray-600">
          Manage your project invitations and respond to developer requests
        </p>
      </div>

      {/* Invitations List */}
      <div className="space-y-6">
        {sampleInvitations.map((invitation) => (
          <Card key={invitation.id} className="hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Building2 className="h-6 w-6 text-blue-600" />
                  <div>
                    <CardTitle className="text-lg">{invitation.projectName}</CardTitle>
                    <p className="text-sm text-gray-600">{invitation.projectType}</p>
                  </div>
                </div>
                <Badge className={getStatusColor(invitation.status)}>
                  {invitation.status.charAt(0).toUpperCase() + invitation.status.slice(1)}
                </Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-4">
                <div className="flex items-center gap-2">
                  <Mail className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-xs text-gray-500">Developer</p>
                    <p className="text-sm font-medium">{invitation.developerName}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Building2 className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-xs text-gray-500">Project Value</p>
                    <p className="text-sm font-medium">{invitation.projectValue}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-xs text-gray-500">Invited</p>
                    <p className="text-sm font-medium">{invitation.invitedAt.toLocaleDateString()}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-gray-500" />
                  <div>
                    <p className="text-xs text-gray-500">Expires</p>
                    <p className="text-sm font-medium">{invitation.expiresAt.toLocaleDateString()}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-600">
                  Role: <span className="font-medium">{invitation.role}</span> • 
                  Location: <span className="font-medium">{invitation.location}</span>
                </div>
                
                <div className="flex gap-2">
                  {invitation.status === "pending" && (
                    <>
                      <Link href={`/invitations/${invitation.id}`}>
                        <Button size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View Details
                        </Button>
                      </Link>
                    </>
                  )}
                  {invitation.status === "accepted" && (
                    <Link href={`/projects/${invitation.id.replace('inv-', 'proj-')}`}>
                      <Button size="sm" variant="outline">
                        <Building2 className="h-4 w-4 mr-2" />
                        View Project
                      </Button>
                    </Link>
                  )}
                  {(invitation.status === "declined" || invitation.status === "expired") && (
                    <Button size="sm" variant="ghost" disabled>
                      No Action Available
                    </Button>
                  )}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Help Section */}
      <Card className="mt-8 bg-blue-50">
        <CardHeader>
          <CardTitle className="text-lg">How to Respond to Invitations</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2 text-sm">
            <p>• <strong>Pending invitations</strong> require your response before they expire</p>
            <p>• Click <strong>"View Details"</strong> to see full project information and respond</p>
            <p>• <strong>Accepted invitations</strong> give you access to the project dashboard</p>
            <p>• You can view project details, milestones, and communicate with stakeholders</p>
          </div>
        </CardContent>
      </Card>

      {/* Quick Demo Links */}
      <Card className="mt-6 bg-green-50">
        <CardHeader>
          <CardTitle className="text-lg">Demo Links</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex gap-4">
            <Link href="/invitations/inv-hardy-st-001">
              <Button>
                <Eye className="h-4 w-4 mr-2" />
                View Hardy St Invitation
              </Button>
            </Link>
            <Link href="/projects/proj-004">
              <Button variant="outline">
                <Building2 className="h-4 w-4 mr-2" />
                View Project Dashboard
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}