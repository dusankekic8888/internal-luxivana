import { ProjectVettingComponent } from "@/components/admin/project-vetting"

export default function AdminVettingPage() {
  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto">
        <ProjectVettingComponent
          vettings={[]}
          onApprove={(id, notes) => console.log("Approve", id, notes)}
          onReject={(id, reason, changes) => console.log("Reject", id, reason, changes)}
          onRequestChanges={(id, changes) => console.log("Request changes", id, changes)}
        />
      </div>
    </div>
  )
}