"use client"

import { useState, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, XCircle, User } from "lucide-react"
import type { Invitation } from "@/lib/invitation-types"
import { invitationService } from "@/lib/invitation-service"
import { useAuth } from "@/contexts/auth-context"

interface AcceptInvitationProps {
  token: string
}

export function AcceptInvitation({ token }: AcceptInvitationProps) {
  const { user, register } = useAuth()
  const [invitation, setInvitation] = useState<Invitation | null>(null)
  const [loading, setLoading] = useState(true)
  const [processing, setProcessing] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    const loadInvitation = () => {
      const inv = invitationService.getInvitationByToken(token)
      setInvitation(inv)
      setLoading(false)

      if (!inv) {
        setError("Invitation not found or invalid")
      } else if (inv.status !== "pending") {
        setError("This invitation has already been processed")
      } else if (new Date() > inv.expiresAt) {
        setError("This invitation has expired")
      }
    }

    loadInvitation()
  }, [token])

  const handleAccept = async () => {
    if (!invitation) return

    setProcessing(true)
    setError("")

    try {
      if (!user) {
        // If user is not logged in, redirect to registration with invitation context
        // In a real app, you'd handle this with proper routing
        setError("Please create an account first to accept this invitation")
        return
      }

      await invitationService.acceptInvitation(token)
      setSuccess("Invitation accepted successfully! Welcome to the team.")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to accept invitation")
    } finally {
      setProcessing(false)
    }
  }

  const handleDecline = async () => {
    if (!invitation) return

    setProcessing(true)
    setError("")

    try {
      await invitationService.declineInvitation(token)
      setSuccess("Invitation declined")
    } catch (err) {
      setError(err instanceof Error ? err.message : "Failed to decline invitation")
    } finally {
      setProcessing(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardContent className="p-6 text-center">
            <div className="animate-spin h-8 w-8 border-2 border-primary border-t-transparent rounded-full mx-auto mb-4"></div>
            <p>Loading invitation...</p>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (!invitation || error) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <XCircle className="h-12 w-12 mx-auto mb-4 text-red-600" />
            <CardTitle>Invalid Invitation</CardTitle>
            <CardDescription>{error}</CardDescription>
          </CardHeader>
        </Card>
      </div>
    )
  }

  if (success) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center">
            <CheckCircle className="h-12 w-12 mx-auto mb-4 text-green-600" />
            <CardTitle>Success!</CardTitle>
            <CardDescription>{success}</CardDescription>
          </CardHeader>
          <CardContent className="text-center">
            <Button onClick={() => (window.location.href = "/")}>Go to Dashboard</Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="h-12 w-12 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
            <User className="h-6 w-6 text-primary" />
          </div>
          <CardTitle>Team Invitation</CardTitle>
          <CardDescription>You've been invited to join a development team</CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="space-y-4">
            <div className="p-4 bg-muted rounded-lg space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">From:</span>
                <span className="text-sm">{invitation.inviterName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Role:</span>
                <Badge variant="outline">Property Manager</Badge>
              </div>
              {invitation.projectName && (
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium">Project:</span>
                  <span className="text-sm">{invitation.projectName}</span>
                </div>
              )}
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium">Expires:</span>
                <span className="text-sm">{new Date(invitation.expiresAt).toLocaleDateString()}</span>
              </div>
            </div>

            <div className="text-sm text-muted-foreground">
              <p>As a Property Manager, you'll be able to:</p>
              <ul className="list-disc list-inside mt-2 space-y-1">
                <li>Manage property listings and details</li>
                <li>Coordinate with investors and developers</li>
                <li>Access project management tools</li>
                <li>Generate reports and analytics</li>
              </ul>
            </div>
          </div>

          {error && (
            <Alert variant="destructive">
              <AlertDescription>{error}</AlertDescription>
            </Alert>
          )}

          <div className="flex gap-3">
            <Button variant="outline" onClick={handleDecline} disabled={processing} className="flex-1 bg-transparent">
              <XCircle className="h-4 w-4 mr-2" />
              {processing ? "Processing..." : "Decline"}
            </Button>
            <Button onClick={handleAccept} disabled={processing} className="flex-1">
              <CheckCircle className="h-4 w-4 mr-2" />
              {processing ? "Processing..." : "Accept"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
