"use client"

import { useEffect } from "react"
import { useRouter } from "next/navigation"

export default function FinancialStatementsPage() {
  const router = useRouter()
  
  useEffect(() => {
    // Redirect to main financial page with statements tab
    router.push("/financial?tab=statements")
  }, [router])

  return (
    <div className="flex items-center justify-center min-h-screen">
      <p>Redirecting to Financial Management...</p>
    </div>
  )
}