import { MilestoneFundManagement } from "@/components/admin/milestone-fund-management"

export default function AdminMilestonesPage() {
  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto">
        <MilestoneFundManagement
          milestoneAudits={[]}
          fundFlows={[]}
          onApproveMilestone={(id, notes) => console.log("Approve milestone", id, notes)}
          onRejectMilestone={(id, reason) => console.log("Reject milestone", id, reason)}
          onReleaseFunds={(id, amount) => console.log("Release funds", id, amount)}
          onAuditTransaction={(id) => console.log("Audit transaction", id)}
        />
      </div>
    </div>
  )
}