"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Building2, Calendar, ArrowRight, CheckCircle } from "lucide-react"
import Link from "next/link"

export default function QuarterlyUpdatesPage() {
  return (
    <div className="container mx-auto py-6 space-y-6">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-3xl font-bold tracking-tight flex items-center justify-center gap-3">
          <Calendar className="w-8 h-8 text-blue-600" />
          Quarterly Updates
        </h1>
        <p className="text-muted-foreground mt-2">
          Manage quarterly updates for your projects
        </p>
      </div>

      {/* Redirect Info Card */}
      <Card className="max-w-2xl mx-auto">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-blue-600" />
            Updates Now in Project Completion
          </CardTitle>
          <CardDescription>
            Quarterly updates are now managed through the Project Completion dashboard for better workflow integration.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            To create or manage quarterly updates:
          </p>
          <ol className="text-sm space-y-2 list-decimal list-inside text-muted-foreground">
            <li>Go to the <strong>Project Completion</strong> page</li>
            <li>Select the project you want to update</li>
            <li>As a property manager, you'll see a <strong>"Quarterly Updates"</strong> tab</li>
            <li>Create, edit, and send your quarterly updates directly from there</li>
          </ol>
          
          <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
            <div className="flex items-center gap-2 mb-2">
              <Calendar className="w-4 h-4 text-blue-600" />
              <span className="font-medium text-blue-800">Why the change?</span>
            </div>
            <p className="text-sm text-blue-700">
              Quarterly updates are now part of the project completion flow, making it easier to manage investor communications alongside project milestones and distributions.
            </p>
          </div>
          
          <div className="pt-4">
            <Link href="/project-completion">
              <Button className="w-full">
                <CheckCircle className="w-4 h-4 mr-2" />
                Go to Project Completion
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Quick Links for Common Projects */}
      <div className="max-w-2xl mx-auto">
        <h2 className="text-lg font-semibold mb-4 text-center">Quick Access to Project Completion</h2>
        <div className="grid gap-3">
          <Link href="/project-completion/hardy-st-duplex">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="flex items-center justify-between p-4">
                <div>
                  <h3 className="font-medium">25 Hardy St Duplex</h3>
                  <p className="text-sm text-muted-foreground">Project Completion Dashboard</p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/project-completion/melbourne-tower">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="flex items-center justify-between p-4">
                <div>
                  <h3 className="font-medium">Collins Street Tower</h3>
                  <p className="text-sm text-muted-foreground">Project Completion Dashboard</p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
          
          <Link href="/project-completion/sydney-waterfront">
            <Card className="hover:shadow-md transition-shadow cursor-pointer">
              <CardContent className="flex items-center justify-between p-4">
                <div>
                  <h3 className="font-medium">Darling Harbour Waterfront</h3>
                  <p className="text-sm text-muted-foreground">Project Completion Dashboard</p>
                </div>
                <ArrowRight className="w-4 h-4 text-muted-foreground" />
              </CardContent>
            </Card>
          </Link>
        </div>
      </div>
    </div>
  )
}