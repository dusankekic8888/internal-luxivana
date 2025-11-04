"use client"

import { WalletManagement } from "@/components/wallet/wallet-management"

export default function WalletPage() {
  const sampleBalance = {
    total: 350000,
    available: 296250,
    pending: 0,
    invested: 53750
  }

  const sampleTransactions = [
    {
      id: "tx-001",
      type: "return" as const,
      amount: 296250,
      description: "Investment return - 25 Hardy St Duplex",
      projectName: "25 Hardy St Duplex",
      status: "completed" as const,
      date: "2025-03-20"
    },
    {
      id: "tx-002",
      type: "investment" as const,
      amount: 250000,
      description: "Initial investment - 25 Hardy St Duplex",
      projectName: "25 Hardy St Duplex", 
      status: "completed" as const,
      date: "2023-04-01"
    },
    {
      id: "tx-003",
      type: "deposit" as const,
      amount: 100000,
      description: "Bank transfer deposit",
      status: "completed" as const,
      date: "2023-03-15"
    },
    {
      id: "tx-004",
      type: "withdrawal" as const,
      amount: 25000,
      description: "Bank withdrawal",
      status: "completed" as const,
      date: "2023-05-10",
      fee: 25
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <WalletManagement
        userId="user-001"
        balance={sampleBalance}
        transactions={sampleTransactions}
        onDeposit={(amount) => {
          console.log("Deposit:", amount)
          alert(`Depositing ${amount}`)
        }}
        onWithdraw={(amount, method) => {
          console.log("Withdraw:", amount, method)
          alert(`Withdrawing ${amount} via ${method}`)
        }}
        onReinvest={(amount, investmentId) => {
          console.log("Reinvest:", amount, investmentId)
          alert(`Reinvesting ${amount} in ${investmentId}`)
        }}
      />
    </div>
  )
}