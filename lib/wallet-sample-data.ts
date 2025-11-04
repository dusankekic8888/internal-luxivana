// Sample wallet data for different investor scenarios

export interface InvestorWalletBalance {
  userId: string
  userName: string
  email: string
  availableBalance: number
  pendingBalance: number
  totalBalance: number
  recentTransactions: WalletTransaction[]
  accountType: 'retail' | 'accredited' | 'institutional'
  kycStatus: 'pending' | 'verified' | 'rejected'
}

export interface WalletTransaction {
  id: string
  type: 'deposit' | 'withdrawal' | 'investment' | 'distribution' | 'fee' | 'refund'
  amount: number
  status: 'completed' | 'pending' | 'failed'
  description: string
  date: string
  projectName?: string
  reference?: string
}

// Sample investor wallet balances
export const SAMPLE_WALLET_BALANCES: InvestorWalletBalance[] = [
  {
    userId: 'investor-1',
    userName: 'Sarah Chen',
    email: 'sarah.chen@email.com',
    availableBalance: 15000,
    pendingBalance: 5000,
    totalBalance: 20000,
    accountType: 'accredited',
    kycStatus: 'verified',
    recentTransactions: [
      {
        id: 'tx-001',
        type: 'distribution',
        amount: 8500,
        status: 'completed',
        description: 'Quarterly distribution from Brisbane Office Tower',
        date: '2024-10-01T09:00:00Z',
        projectName: 'Brisbane Office Tower',
        reference: 'DIST-2024-Q3-001'
      },
      {
        id: 'tx-002', 
        type: 'deposit',
        amount: 10000,
        status: 'completed',
        description: 'Bank transfer deposit',
        date: '2024-09-25T14:30:00Z',
        reference: 'DEP-20240925-001'
      },
      {
        id: 'tx-003',
        type: 'investment',
        amount: -12000,
        status: 'completed',
        description: 'Investment in Sydney Residential Complex',
        date: '2024-09-20T11:15:00Z',
        projectName: 'Sydney Residential Complex',
        reference: 'INV-2024-009-001'
      },
      {
        id: 'tx-004',
        type: 'fee',
        amount: -350,
        status: 'completed',
        description: 'Platform fee for investment transaction',
        date: '2024-09-20T11:15:00Z',
        reference: 'FEE-2024-009-001'
      },
      {
        id: 'tx-005',
        type: 'distribution',
        amount: 4200,
        status: 'completed',
        description: 'Exit proceeds from Melbourne Warehouse',
        date: '2024-08-15T16:45:00Z',
        projectName: 'Melbourne Warehouse',
        reference: 'EXIT-2024-008-001'
      }
    ]
  },
  {
    userId: 'investor-2', 
    userName: 'Michael Thompson',
    email: 'michael.thompson@email.com',
    availableBalance: 45000,
    pendingBalance: 0,
    totalBalance: 45000,
    accountType: 'institutional',
    kycStatus: 'verified',
    recentTransactions: [
      {
        id: 'tx-101',
        type: 'deposit',
        amount: 50000,
        status: 'completed',
        description: 'Wire transfer from corporate account',
        date: '2024-10-10T10:00:00Z',
        reference: 'WIRE-20241010-001'
      },
      {
        id: 'tx-102',
        type: 'investment',
        amount: -25000,
        status: 'completed', 
        description: 'Investment in Gold Coast Resort Development',
        date: '2024-10-08T15:30:00Z',
        projectName: 'Gold Coast Resort Development',
        reference: 'INV-2024-010-002'
      },
      {
        id: 'tx-103',
        type: 'distribution',
        amount: 18500,
        status: 'completed',
        description: 'Quarterly distribution from Perth Industrial Park',
        date: '2024-09-30T12:00:00Z',
        projectName: 'Perth Industrial Park', 
        reference: 'DIST-2024-Q3-002'
      },
      {
        id: 'tx-104',
        type: 'distribution',
        amount: 12200,
        status: 'completed',
        description: 'Exit distribution from Adelaide Shopping Center',
        date: '2024-09-15T14:20:00Z',
        projectName: 'Adelaide Shopping Center',
        reference: 'EXIT-2024-009-002'
      }
    ]
  },
  {
    userId: 'investor-3',
    userName: 'Emma Rodriguez',
    email: 'emma.rodriguez@email.com', 
    availableBalance: 2500,
    pendingBalance: 1000,
    totalBalance: 3500,
    accountType: 'retail',
    kycStatus: 'verified',
    recentTransactions: [
      {
        id: 'tx-201',
        type: 'deposit',
        amount: 5000,
        status: 'completed',
        description: 'Initial deposit via credit card',
        date: '2024-10-05T13:25:00Z',
        reference: 'CC-20241005-001'
      },
      {
        id: 'tx-202',
        type: 'investment',
        amount: -3000,
        status: 'completed',
        description: 'First investment in Townsville Apartments',
        date: '2024-10-03T09:45:00Z',
        projectName: 'Townsville Apartments',
        reference: 'INV-2024-010-003'
      },
      {
        id: 'tx-203',
        type: 'fee',
        amount: -87,
        status: 'completed',
        description: 'Payment processing fee',
        date: '2024-10-03T09:45:00Z',
        reference: 'FEE-2024-010-003'
      },
      {
        id: 'tx-204',
        type: 'refund',
        amount: 500,
        status: 'pending',
        description: 'Partial refund from cancelled investment',
        date: '2024-10-01T17:30:00Z',
        reference: 'REF-2024-010-001'
      }
    ]
  },
  {
    userId: 'investor-4',
    userName: 'David Kim',
    email: 'david.kim@email.com',
    availableBalance: 125000,
    pendingBalance: 25000,
    totalBalance: 150000,
    accountType: 'accredited',
    kycStatus: 'verified',
    recentTransactions: [
      {
        id: 'tx-301',
        type: 'distribution',
        amount: 75000,
        status: 'completed',
        description: 'Major distribution from Cairns Hotel Complex exit',
        date: '2024-10-12T11:00:00Z',
        projectName: 'Cairns Hotel Complex',
        reference: 'EXIT-2024-010-004'
      },
      {
        id: 'tx-302',
        type: 'deposit',
        amount: 100000,
        status: 'completed',
        description: 'Large portfolio deposit',
        date: '2024-09-28T16:15:00Z',
        reference: 'WIRE-20240928-002'
      },
      {
        id: 'tx-303',
        type: 'investment',
        amount: -80000,
        status: 'completed',
        description: 'Major investment in Darwin Commercial Plaza',
        date: '2024-09-25T10:30:00Z',
        projectName: 'Darwin Commercial Plaza',
        reference: 'INV-2024-009-004'
      },
      {
        id: 'tx-304',
        type: 'investment',
        amount: -45000,
        status: 'completed',
        description: 'Investment in Hobart Waterfront Development',
        date: '2024-09-18T14:45:00Z',
        projectName: 'Hobart Waterfront Development', 
        reference: 'INV-2024-009-005'
      }
    ]
  },
  {
    userId: 'investor-5',
    userName: 'Lisa Zhang',
    email: 'lisa.zhang@email.com',
    availableBalance: 0,
    pendingBalance: 0,
    totalBalance: 0,
    accountType: 'retail',
    kycStatus: 'verified',
    recentTransactions: [
      {
        id: 'tx-401',
        type: 'withdrawal',
        amount: -15000,
        status: 'completed',
        description: 'Withdrawal to bank account',
        date: '2024-10-08T15:20:00Z',
        reference: 'WD-20241008-001'
      },
      {
        id: 'tx-402',
        type: 'distribution',
        amount: 15500,
        status: 'completed',
        description: 'Final distribution from Canberra Office Building',
        date: '2024-10-05T12:30:00Z',
        projectName: 'Canberra Office Building',
        reference: 'EXIT-2024-010-005'
      },
      {
        id: 'tx-403',
        type: 'fee',
        amount: -25,
        status: 'completed',
        description: 'Withdrawal processing fee',
        date: '2024-10-08T15:20:00Z',
        reference: 'FEE-2024-010-008'
      }
    ]
  },
  {
    userId: 'investor-6',
    userName: 'James Wilson',
    email: 'james.wilson@email.com',
    availableBalance: 8750,
    pendingBalance: 2000,
    totalBalance: 10750,
    accountType: 'retail',
    kycStatus: 'verified',
    recentTransactions: [
      {
        id: 'tx-501',
        type: 'distribution',
        amount: 3200,
        status: 'completed',
        description: 'Quarterly interest from Newcastle Industrial Bond',
        date: '2024-10-01T09:30:00Z',
        projectName: 'Newcastle Industrial Bond',
        reference: 'INT-2024-Q3-006'
      },
      {
        id: 'tx-502',
        type: 'deposit',
        amount: 7500,
        status: 'completed',
        description: 'Monthly investment contribution',
        date: '2024-09-30T18:00:00Z',
        reference: 'MONTHLY-202409-001'
      },
      {
        id: 'tx-503',
        type: 'investment',
        amount: -5000,
        status: 'completed',
        description: 'Investment in Wollongong Student Housing',
        date: '2024-09-28T11:45:00Z',
        projectName: 'Wollongong Student Housing',
        reference: 'INV-2024-009-006'
      },
      {
        id: 'tx-504',
        type: 'distribution',
        amount: 2800,
        status: 'pending',
        description: 'Pending distribution from Geelong Retail Center',
        date: '2024-10-14T10:00:00Z',
        projectName: 'Geelong Retail Center',
        reference: 'DIST-2024-Q4-001'
      }
    ]
  }
]

// Function to get wallet balance by user ID
export function getWalletBalanceByUserId(userId: string): InvestorWalletBalance | null {
  return SAMPLE_WALLET_BALANCES.find(wallet => wallet.userId === userId) || null
}

// Function to get a random wallet balance for demo purposes
export function getRandomWalletBalance(): InvestorWalletBalance {
  const randomIndex = Math.floor(Math.random() * SAMPLE_WALLET_BALANCES.length)
  return SAMPLE_WALLET_BALANCES[randomIndex]
}

// Investment scenarios with different wallet balance situations
export const INVESTMENT_SCENARIOS = [
  {
    name: "High Balance Investor",
    description: "Investor with substantial wallet funds available",
    walletBalance: 125000,
    suggestedInvestment: 75000,
    scenario: "Can fully fund investment from wallet with savings on payment fees"
  },
  {
    name: "Moderate Balance Investor", 
    description: "Investor with some wallet funds, needs additional payment",
    walletBalance: 15000,
    suggestedInvestment: 40000,
    scenario: "Use $15K from wallet + $25K additional payment for optimal fee structure"
  },
  {
    name: "Low Balance Investor",
    description: "Investor with minimal wallet funds",
    walletBalance: 2500,
    suggestedInvestment: 75000,
    scenario: "Small wallet contribution, majority from external payment"
  },
  {
    name: "New Investor",
    description: "First-time investor with no wallet balance",
    walletBalance: 0,
    suggestedInvestment: 75000,
    scenario: "Full payment required via card or bank transfer"
  },
  {
    name: "Partial Match Scenario",
    description: "Investment amount partially matches wallet balance", 
    walletBalance: 8750,
    suggestedInvestment: 30000,
    scenario: "Use available $8,750 from wallet + $21,250 additional payment"
  },
  {
    name: "Exact Match Scenario",
    description: "Wallet balance exactly matches desired investment",
    walletBalance: 45000,
    suggestedInvestment: 45000,
    scenario: "Perfect match - no additional payment needed, maximum fee savings"
  }
]

// Recent distribution data that could show up in wallets
export const RECENT_DISTRIBUTION_SOURCES = [
  {
    projectName: "25 Hardy St Duplex Development",
    distributionAmount: 12500,
    distributionDate: "2024-10-01",
    distributionType: "quarterly_return"
  },
  {
    projectName: "Melbourne CBD Office Tower",
    distributionAmount: 28000,
    distributionDate: "2024-09-30", 
    distributionType: "exit_proceeds"
  },
  {
    projectName: "Brisbane Warehouse Development",
    distributionAmount: 8750,
    distributionDate: "2024-09-28",
    distributionType: "quarterly_return"
  },
  {
    projectName: "Sydney Residential Complex",
    distributionAmount: 15600,
    distributionDate: "2024-09-25",
    distributionType: "milestone_distribution"
  },
  {
    projectName: "Gold Coast Resort Development",
    distributionAmount: 42000,
    distributionDate: "2024-09-20",
    distributionType: "exit_proceeds"
  },
  {
    projectName: "Perth Industrial Park",
    distributionAmount: 18500,
    distributionDate: "2024-09-15",
    distributionType: "quarterly_return"
  }
]