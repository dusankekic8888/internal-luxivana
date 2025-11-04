"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu"
import { MoreHorizontal, Mail, X, RefreshCw, Clock, CheckCircle, XCircle } from "lucide-react"
import type { Invitation } from "@/lib/invitation-types"
import { invitationService } from "@/lib/invitation-service"
import { useAuth } from "@/contexts/auth-context"

interface InvitationListProps {
  refreshTrigger?: number
}

export function InvitationList({ refreshTrigger }: InvitationListProps) {
  const { user } = useAuth()
  const [invitations, setInvitations] = useState<Invitation[]>([])
  const [loading, setLoading] = useState(false)

  const loadInvitations = () => {
    if (!user) return

    setLoading(true)
    const userInvitations = invitationService.getInvitationsByInviter(user.id)
    setInvitations(userInvitations)
    setLoading(false)
  }

  useEffect(() => {
    loadInvitations()
  }, [user, refreshTrigger])

  const handleResend = async (invitationId: string) => {
    const success = await invitationService.resendInvitation(invitationId)
    if (success) {
      loadInvitations()
    }
  }

  const handleCancel = async (invitationId: string) => {
    const success = await invitationService.cancelInvitation(invitationId)
    if (success) {
      loadInvitations()
    }
  }

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "accepted":
        return <CheckCircle className="h-4 w-4 text-green-600" />
      case "declined":
        return <XCircle className="h-4 w-4 text-red-600" />
      case "expired":
        return <XCircle className="h-4 w-4 text-gray-600" />
      default:
        return <Clock className="h-4 w-4 text-amber-600" />
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "accepted":
        return "bg-green-100 text-green-800"
      case "declined":
        return "bg-red-100 text-red-800"
      case "expired":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-amber-100 text-amber-800"
    }
  }

  const isExpired = (invitation: Invitation) => {
    return new Date() > invitation.expiresAt
  }

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle>Sent Invitations</CardTitle>
            <CardDescription>Manage your property manager invitations</CardDescription>
          </div>
          <Button variant="outline" onClick={loadInvitations} disabled={loading}>
            <RefreshCw className={`h-4 w-4 mr-2 ${loading ? "animate-spin" : ""}`} />
            Refresh
          </Button>
        </div>
      </CardHeader>
      <CardContent>
        {invitations.length > 0 ? (
          <div className="rounded-md border">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Invitee</TableHead>
                  <TableHead>Project</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Sent</TableHead>
                  <TableHead>Expires</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {invitations.map((invitation) => (
                  <TableRow key={invitation.id}>
                    <TableCell>
                      <div>
                        <div className="font-medium">{invitation.inviteeName}</div>
                        <div className="text-sm text-muted-foreground">{invitation.inviteeEmail}</div>
                      </div>
                    </TableCell>
                    <TableCell>
                      {invitation.projectName || <span className="text-muted-foreground">No project specified</span>}
                    </TableCell>
                    <TableCell>
                      <Badge className={getStatusColor(invitation.status)}>
                        <div className="flex items-center gap-1">
                          {getStatusIcon(invitation.status)}
                          {invitation.status}
                        </div>
                      </Badge>
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      {new Date(invitation.createdAt).toLocaleDateString()}
                    </TableCell>
                    <TableCell className="text-sm text-muted-foreground">
                      <span className={isExpired(invitation) ? "text-red-600" : ""}>
                        {new Date(invitation.expiresAt).toLocaleDateString()}
                      </span>
                    </TableCell>
                    <TableCell className="text-right">
                      {invitation.status === "pending" && !isExpired(invitation) && (
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="sm">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => handleResend(invitation.id)}>
                              <Mail className="h-4 w-4 mr-2" />
                              Resend
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => handleCancel(invitation.id)} className="text-red-600">
                              <X className="h-4 w-4 mr-2" />
                              Cancel
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      )}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        ) : (
          <div className="text-center py-8 text-muted-foreground">
            <Mail className="h-12 w-12 mx-auto mb-4 opacity-50" />
            <p>No invitations sent yet</p>
            <p className="text-sm">Start by inviting a property manager to your team</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
