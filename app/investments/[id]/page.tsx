"use client"

import { useAuth } from "@/contexts/auth-context"
import { InvestmentDetail } from "@/components/investments/investment-detail"
import { redirect, useRouter } from "next/navigation"
import { sampleInvestments } from "@/lib/phase3-sample-data"
import type { Investment } from "@/lib/investment-types"

interface InvestmentDetailPageProps {
  params: {
    id: string
  }
}

export default function InvestmentDetailPage({ params }: InvestmentDetailPageProps) {
  const { user, loading } = useAuth()
  const router = useRouter()

  if (loading) {
    return <div className="flex items-center justify-center min-h-screen">Loading...</div>
  }

  if (!user) {
    redirect("/")
  }

  // Find investment by ID
  const investment = sampleInvestments.find(inv => inv.id === params.id)

  if (!investment) {
    return (
      <div className="container mx-auto px-4 py-8">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Investment Not Found</h1>
          <p className="text-gray-600 mb-6">The requested investment opportunity could not be found.</p>
          <button 
            onClick={() => router.push('/investments')}
            className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700"
          >
            Back to Investments
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <InvestmentDetail 
        investment={investment} 
        onBack={() => router.push('/investments')}
      />
    </div>
  )
}
