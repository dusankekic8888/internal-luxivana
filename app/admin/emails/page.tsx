import { EmailPreview } from "@/components/email/email-preview"
import { EmailQueue } from "@/components/email/email-queue"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function EmailManagementPage() {
  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-balance">Email Management</h1>
          <p className="text-muted-foreground text-pretty">Manage email templates and monitor communications</p>
        </div>

        <Tabs defaultValue="preview" className="space-y-6">
          <TabsList>
            <TabsTrigger value="preview">Template Preview</TabsTrigger>
            <TabsTrigger value="queue">Email Queue</TabsTrigger>
          </TabsList>

          <TabsContent value="preview">
            <EmailPreview />
          </TabsContent>

          <TabsContent value="queue">
            <EmailQueue />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}
