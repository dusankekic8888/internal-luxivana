'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Progress } from '@/components/ui/progress';
import { 
  Building2, 
  Users, 
  Calculator, 
  Target, 
  Wallet, 
  TrendingUp, 
  LogOut, 
  ShoppingCart,
  ArrowRight,
  CheckCircle,
  Clock,
  AlertCircle,
  DollarSign
} from 'lucide-react';

// Investment Lifecycle Stages
const LIFECYCLE_STAGES = [
  {
    id: 'setup',
    name: 'Project Setup & Onboarding',
    description: 'Foundation setup and investor acquisition',
    phases: [
      { id: 1, name: 'Project Creation', icon: Building2, status: 'completed' },
      { id: 2, name: 'Investment Registration', icon: Users, status: 'completed' }
    ],
    color: 'bg-blue-500',
    progress: 100
  },
  {
    id: 'investment',
    name: 'Investment Management',
    description: 'Investor onboarding and capital deployment',
    phases: [
      { id: 3, name: 'Investor Onboarding', icon: Users, status: 'completed' },
      { id: 4, name: 'Financial Management', icon: Calculator, status: 'completed' }
    ],
    color: 'bg-green-500',
    progress: 100
  },
  {
    id: 'operations',
    name: 'Project Operations',
    description: 'Milestone tracking and digital infrastructure',
    phases: [
      { id: 5, name: 'Milestone Funding', icon: Target, status: 'completed' },
      { id: 6, name: 'Digital Wallet', icon: Wallet, status: 'completed' }
    ],
    color: 'bg-purple-500',
    progress: 100
  },
  {
    id: 'returns',
    name: 'Returns & Exit',
    description: 'Distribution management and exit strategies',
    phases: [
      { id: 7, name: 'Investor Returns', icon: TrendingUp, status: 'completed' },
      { id: 8, name: 'Developer Exit', icon: LogOut, status: 'completed' },
      { id: 9, name: 'Investor Exit', icon: ShoppingCart, status: 'completed' }
    ],
    color: 'bg-orange-500',
    progress: 100
  }
];

// Sample Flow Data
const FLOW_TIMELINE = [
  {
    date: '2024-01-15',
    stage: 'setup',
    title: 'Project Inception',
    description: 'Melbourne CBD Development project created with $50M target',
    amount: '$50,000,000',
    status: 'completed',
    participants: ['Developer Team', 'Legal Team']
  },
  {
    date: '2024-02-01',
    stage: 'setup',
    title: 'Investment Structure Setup',
    description: 'SMSF-compliant investment structure established',
    amount: null,
    status: 'completed',
    participants: ['Compliance Team', 'Fund Administrators']
  },
  {
    date: '2024-02-15',
    stage: 'investment',
    title: 'Investor Onboarding Begins',
    description: 'KYC processes initiated for institutional investors',
    amount: null,
    status: 'completed',
    participants: ['AusSuper', 'PropTrust', 'RetireFund']
  },
  {
    date: '2024-03-01',
    stage: 'investment',
    title: 'Capital Raising Complete',
    description: 'Successfully raised full $50M from 12 institutional investors',
    amount: '$50,000,000',
    status: 'completed',
    participants: ['12 Institutional Investors']
  },
  {
    date: '2024-03-15',
    stage: 'investment',
    title: 'Financial Systems Live',
    description: 'Automated financial reporting and compliance tracking active',
    amount: null,
    status: 'completed',
    participants: ['Finance Team', 'Investors']
  },
  {
    date: '2024-04-01',
    stage: 'operations',
    title: 'Construction Milestone 1',
    description: 'Foundation work completed, $12.5M milestone funding released',
    amount: '$12,500,000',
    status: 'completed',
    participants: ['Construction Team', 'Project Managers']
  },
  {
    date: '2024-06-01',
    stage: 'operations',
    title: 'Digital Wallet Integration',
    description: 'Blockchain-based ownership tracking and transfers implemented',
    amount: null,
    status: 'completed',
    participants: ['Tech Team', 'All Stakeholders']
  },
  {
    date: '2024-09-15',
    stage: 'operations',
    title: 'Construction Milestone 2',
    description: 'Structural completion, $15M milestone funding released',
    amount: '$15,000,000',
    status: 'completed',
    participants: ['Construction Team', 'Engineers']
  },
  {
    date: '2024-12-01',
    stage: 'returns',
    title: 'First Distribution',
    description: 'Quarterly returns distributed to all investors',
    amount: '$2,100,000',
    status: 'completed',
    participants: ['All Investors']
  },
  {
    date: '2025-06-01',
    stage: 'returns',
    title: 'Project Completion',
    description: 'Construction completed, leasing commenced',
    amount: null,
    status: 'completed',
    participants: ['Developer Team', 'Leasing Team']
  },
  {
    date: '2025-08-15',
    stage: 'returns',
    title: 'Developer Exit Event',
    description: 'Property sold to institutional buyer, final distributions',
    amount: '$75,000,000',
    status: 'completed',
    participants: ['Developer', 'Institutional Buyer', 'All Investors']
  },
  {
    date: '2025-10-07',
    stage: 'returns',
    title: 'Secondary Market Active',
    description: 'Investor-to-investor trading marketplace now operational',
    amount: '$15,750,000',
    status: 'active',
    participants: ['Trading Investors']
  }
];

const STAGE_METRICS = {
  setup: {
    totalProjects: 1,
    successRate: 100,
    avgSetupTime: '45 days',
    compliance: 'Fully Compliant'
  },
  investment: {
    totalRaised: '$50,000,000',
    investors: 12,
    avgTicketSize: '$4,166,667',
    timeToClose: '30 days'
  },
  operations: {
    milestonesCompleted: 4,
    fundsReleased: '$42,500,000',
    avgMilestoneTime: '90 days',
    complianceScore: '98/100'
  },
  returns: {
    totalDistributed: '$77,100,000',
    avgReturn: '54.2%',
    tradingVolume: '$15,750,000',
    liquidityIndex: '68/100'
  }
};

export default function InvestmentLifecycleFlow() {
  const [selectedStage, setSelectedStage] = useState('setup');
  const [selectedPhase, setSelectedPhase] = useState<number | null>(null);

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'completed': return <CheckCircle className="h-4 w-4 text-green-500" />;
      case 'active': return <Clock className="h-4 w-4 text-blue-500" />;
      case 'pending': return <AlertCircle className="h-4 w-4 text-yellow-500" />;
      default: return null;
    }
  };

  const formatCurrency = (amount: string | null) => {
    if (!amount) return null;
    return new Intl.NumberFormat('en-AU', {
      style: 'currency',
      currency: 'AUD',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0
    }).format(parseInt(amount.replace(/[$,]/g, '')));
  };

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Investment Lifecycle Management
        </h1>
        <p className="text-xl text-gray-600">
          End-to-End Platform: From Project Creation to Secondary Market Trading
        </p>
        <div className="flex justify-center space-x-4 text-sm text-gray-500">
          <span>🏗️ Melbourne CBD Development</span>
          <span>•</span>
          <span>💰 $50M Target</span>
          <span>•</span>
          <span>👥 12 Investors</span>
          <span>•</span>
          <span>📈 54.2% Returns</span>
        </div>
      </div>

      {/* Stage Overview */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {LIFECYCLE_STAGES.map((stage) => (
          <Card 
            key={stage.id} 
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedStage === stage.id ? 'ring-2 ring-blue-500' : ''
            }`}
            onClick={() => setSelectedStage(stage.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center justify-between">
                <div className={`w-3 h-3 rounded-full ${stage.color}`} />
                <Badge variant={stage.progress === 100 ? "default" : "secondary"}>
                  {stage.progress === 100 ? 'Complete' : 'In Progress'}
                </Badge>
              </div>
              <CardTitle className="text-lg">{stage.name}</CardTitle>
              <CardDescription className="text-sm">{stage.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <Progress value={stage.progress} className="h-2" />
                <div className="flex flex-wrap gap-1">
                  {stage.phases.map((phase) => (
                    <Badge 
                      key={phase.id} 
                      variant="outline" 
                      className="text-xs"
                      onClick={(e) => {
                        e.stopPropagation();
                        setSelectedPhase(phase.id);
                      }}
                    >
                      <phase.icon className="h-3 w-3 mr-1" />
                      Phase {phase.id}
                    </Badge>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed View */}
      <Tabs value={selectedStage} onValueChange={setSelectedStage} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          {LIFECYCLE_STAGES.map((stage) => (
            <TabsTrigger key={stage.id} value={stage.id} className="text-sm">
              {stage.name.split(' ')[0]}
            </TabsTrigger>
          ))}
        </TabsList>

        {LIFECYCLE_STAGES.map((stage) => (
          <TabsContent key={stage.id} value={stage.id} className="space-y-6">
            {/* Stage Metrics */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded-full ${stage.color}`} />
                  {stage.name} - Key Metrics
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {Object.entries(STAGE_METRICS[stage.id as keyof typeof STAGE_METRICS]).map(([key, value]) => (
                    <div key={key} className="text-center p-4 bg-gray-50 rounded-lg">
                      <div className="text-2xl font-bold text-gray-900">{value}</div>
                      <div className="text-sm text-gray-500 capitalize">
                        {key.replace(/([A-Z])/g, ' $1').trim()}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Phase Details */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {stage.phases.map((phase) => (
                <Card key={phase.id} className={selectedPhase === phase.id ? 'ring-2 ring-blue-500' : ''}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <phase.icon className="h-5 w-5" />
                      Phase {phase.id}: {phase.name}
                      {getStatusIcon(phase.status)}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-3">
                      <div className="text-sm text-gray-600">
                        {phase.id === 1 && "Establish project structure, legal framework, and initial documentation"}
                        {phase.id === 2 && "Setup SMSF-compliant investment vehicles and regulatory compliance"}
                        {phase.id === 3 && "Investor KYC, onboarding, and allocation management"}
                        {phase.id === 4 && "Financial reporting, statements, and performance tracking"}
                        {phase.id === 5 && "Milestone-based funding releases and progress tracking"}
                        {phase.id === 6 && "Blockchain wallet integration for ownership and transfers"}
                        {phase.id === 7 && "Automated distribution calculations and payments"}
                        {phase.id === 8 && "Developer exit events and final distributions"}
                        {phase.id === 9 && "Secondary marketplace for investor-to-investor trading"}
                      </div>
                      
                      <Button 
                        variant="outline" 
                        size="sm" 
                        className="w-full"
                        onClick={() => {
                          // Navigate to specific phase
                          const routes = {
                            1: '/projects',
                            2: '/investments', 
                            3: '/dashboard',
                            4: '/financial',
                            5: '/funding',
                            6: '/dashboard', // wallet integration
                            7: '/distributions',
                            8: '/exit', // would need to be created
                            9: '/marketplace'
                          };
                          window.open(routes[phase.id as keyof typeof routes], '_blank');
                        }}
                      >
                        View Phase {phase.id} Dashboard
                        <ArrowRight className="h-4 w-4 ml-2" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>

            {/* Timeline for Selected Stage */}
            <Card>
              <CardHeader>
                <CardTitle>Timeline - {stage.name}</CardTitle>
                <CardDescription>Key events and milestones for this stage</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {FLOW_TIMELINE
                    .filter(event => event.stage === stage.id)
                    .map((event, index) => (
                      <div key={index} className="flex items-start gap-4 p-4 border rounded-lg">
                        <div className="flex-shrink-0">
                          {getStatusIcon(event.status)}
                        </div>
                        <div className="flex-grow">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-semibold text-gray-900">{event.title}</h4>
                            <div className="text-sm text-gray-500">
                              {new Date(event.date).toLocaleDateString('en-AU')}
                            </div>
                          </div>
                          <p className="text-sm text-gray-600 mb-2">{event.description}</p>
                          {event.amount && (
                            <div className="flex items-center gap-2 text-sm">
                              <DollarSign className="h-4 w-4 text-green-500" />
                              <span className="font-semibold text-green-600">
                                {formatCurrency(event.amount)}
                              </span>
                            </div>
                          )}
                          <div className="flex flex-wrap gap-1 mt-2">
                            {event.participants.map((participant, i) => (
                              <Badge key={i} variant="secondary" className="text-xs">
                                {participant}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                    ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      {/* Flow Navigation */}
      <Card>
        <CardHeader>
          <CardTitle>Complete Investment Journey</CardTitle>
          <CardDescription>Navigate through the entire lifecycle</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex items-center justify-between p-4 bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg">
            <div className="flex items-center space-x-4">
              {LIFECYCLE_STAGES.map((stage, index) => (
                <React.Fragment key={stage.id}>
                  <div 
                    className={`flex items-center space-x-2 px-3 py-2 rounded-lg cursor-pointer transition-all ${
                      selectedStage === stage.id 
                        ? 'bg-white shadow-md' 
                        : 'hover:bg-white/50'
                    }`}
                    onClick={() => setSelectedStage(stage.id)}
                  >
                    <div className={`w-3 h-3 rounded-full ${stage.color}`} />
                    <span className="text-sm font-medium">{stage.name.split(' ')[0]}</span>
                  </div>
                  {index < LIFECYCLE_STAGES.length - 1 && (
                    <ArrowRight className="h-4 w-4 text-gray-400" />
                  )}
                </React.Fragment>
              ))}
            </div>
            
            <div className="text-right">
              <div className="text-2xl font-bold text-green-600">54.2%</div>
              <div className="text-sm text-gray-500">Total Return</div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}