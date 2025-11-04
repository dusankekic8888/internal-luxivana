import { KYCAMLCompliance } from "@/components/admin/kyc-aml-compliance"

export default function AdminKYCAMLPage() {
  return (
    <div className="min-h-screen bg-background p-4">
      <div className="max-w-7xl mx-auto">
        <KYCAMLCompliance
          kycRecords={[]}
          onApproveKYC={(id, notes) => console.log("Approve KYC", id, notes)}
          onRejectKYC={(id, reason) => console.log("Reject KYC", id, reason)}
          onRequestAdditionalDocs={(id, docs) => console.log("Request docs", id, docs)}
          onFlagAML={(id, reason) => console.log("Flag AML", id, reason)}
        />
      </div>
    </div>
  )
}