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
  DollarSign,
  User,
  Shield,
  Home,
  Eye,
  FileText,
  Bell,
  Settings,
  BarChart3
} from 'lucide-react';

// Role-specific data
const ROLES = [
  {
    id: 'developer',
    name: 'Developer',
    persona: 'Sarah Chen - Project Director',
    company: 'Melbourne Property Development Ltd',
    icon: Building2,
    color: 'bg-blue-500',
    description: 'Project delivery, funding management, stakeholder coordination',
    keyMetrics: {
      'Project Status': 'Completed Successfully',
      'Time Saved': '40% vs traditional',
      'Cost Reduction': '15% admin overhead',
      'Investor Confidence': '98/100 score'
    }
  },
  {
    id: 'investor',
    name: 'Investor',
    persona: 'Michael Thompson - SMSF Trustee',
    company: 'Thompson Family SMSF',
    icon: TrendingUp,
    color: 'bg-green-500',
    description: 'Long-term wealth building through property investment',
    keyMetrics: {
      'Total Return': '59.8%',
      'Annualized Return': '18.9%',
      'Distributions Received': '$756,400',
      'Outperformance': '+12.3% vs market'
    }
  },
  {
    id: 'property_manager',
    name: 'Property Manager',
    persona: 'Lisa Rodriguez - Asset Manager',
    company: 'Premium Asset Management',
    icon: Home,
    color: 'bg-purple-500',
    description: 'Day-to-day operations and tenant management',
    keyMetrics: {
      'Occupancy Rate': '98.5%',
      'Tenant Satisfaction': '4.8/5',
      'Efficiency Gain': '+25%',
      'Operating Ratio': '22%'
    }
  },
  {
    id: 'admin',
    name: 'Admin',
    persona: 'David Kim - Platform Administrator',
    company: 'Platform Operations',
    icon: Shield,
    color: 'bg-orange-500',
    description: 'System oversight, compliance monitoring, user support',
    keyMetrics: {
      'Compliance Score': '100%',
      'System Uptime': '99.97%',
      'User Satisfaction': '4.9/5',
      'Platform ROI': '340%'
    }
  }
];

// Role-specific stage interactions
const ROLE_INTERACTIONS = {
  developer: {
    'setup': {
      title: 'Project Creation & Setup',
      actions: [
        'Create new project in platform',
        'Configure project structure and milestones',
        'Upload development approvals and documentation',
        'Set up team access and approval workflows',
        'Submit for regulatory approval'
      ],
      outcomes: [
        'Project setup completed in 28 days',
        '100% compliance score achieved',
        'Investment-ready status obtained',
        'Team onboarded and trained'
      ]
    },
    'investment': {
      title: 'Capital Raising Management',
      actions: [
        'Launch capital raising campaign',
        'Host investor webinars and presentations',
        'Respond to due diligence queries',
        'Monitor capital raising progress real-time',
        'Approve final investor allocations'
      ],
      outcomes: [
        '$50M capital raised in 22 days',
        '12 institutional investors onboarded',
        '8 days ahead of schedule',
        'Automated reporting systems active'
      ]
    },
    'operations': {
      title: 'Project Execution & Monitoring',
      actions: [
        'Submit milestone completion evidence',
        'Coordinate with construction teams',
        'Manage fund release requests',
        'Monitor project progress and budgets',
        'Oversee digital asset management'
      ],
      outcomes: [
        '4/4 milestones completed on schedule',
        '$47.5M funds released automatically',
        '2 days ahead of construction schedule',
        'Digital wallet integration successful'
      ]
    },
    'returns': {
      title: 'Distribution & Exit Management',
      actions: [
        'Report rental income and distributions',
        'Coordinate property sale process',
        'Calculate final distribution amounts',
        'Support secondary market activities',
        'Provide ongoing project updates'
      ],
      outcomes: [
        'Property sold for $75M (50% premium)',
        '54.2% average investor returns',
        'Successful project completion',
        'Active secondary market established'
      ]
    }
  },
  investor: {
    'setup': {
      title: 'Investment Discovery & Due Diligence',
      actions: [
        'Receive investment opportunity notification',
        'Review project information memorandum',
        'Assess SMSF compliance requirements',
        'Conduct independent due diligence',
        'Consult with financial advisors'
      ],
      outcomes: [
        'Investment opportunity validated',
        'SMSF compliance confirmed',
        'Risk-return profile assessed',
        'Investment decision approved'
      ]
    },
    'investment': {
      title: 'Investment Commitment & Onboarding',
      actions: [
        'Complete KYC verification process',
        'Submit investment application',
        'Transfer funds to secure escrow',
        'Sign digital investment agreements',
        'Set up investor portal access'
      ],
      outcomes: [
        '$6.1M investment committed',
        '6,100 units allocated (12.2%)',
        'KYC verification completed',
        'Portal access configured'
      ]
    },
    'operations': {
      title: 'Investment Monitoring & Tracking',
      actions: [
        'Monitor monthly performance reports',
        'Track milestone progress notifications',
        'Review financial statements',
        'Receive automated project updates',
        'Monitor digital wallet balance'
      ],
      outcomes: [
        'Real-time performance visibility',
        'All milestones completed on time',
        'Investment value tracking available',
        'Risk alerts monitored'
      ]
    },
    'returns': {
      title: 'Return Realization & Liquidity',
      actions: [
        'Receive quarterly distributions',
        'Download tax optimization reports',
        'Access final exit distribution',
        'Explore secondary market trading',
        'Plan portfolio rebalancing'
      ],
      outcomes: [
        '$756,400 distributions received',
        '59.8% total return achieved',
        '18.9% annualized return',
        'Secondary market liquidity available'
      ]
    }
  },
  property_manager: {
    'setup': {
      title: 'Pre-Operational Planning',
      actions: [
        'Review building specifications',
        'Plan operational procedures',
        'Set up vendor relationships',
        'Prepare management systems',
        'Coordinate handover process'
      ],
      outcomes: [
        'Operational plan finalized',
        'Vendor contracts established',
        'Management systems ready',
        'Staff training completed'
      ]
    },
    'investment': {
      title: 'System Integration Preparation',
      actions: [
        'Review investor requirements',
        'Plan reporting procedures',
        'Set up communication channels',
        'Prepare compliance documentation',
        'Configure management software'
      ],
      outcomes: [
        'Investor requirements mapped',
        'Reporting systems configured',
        'Compliance procedures established',
        'Software integration complete'
      ]
    },
    'operations': {
      title: 'Active Property Management',
      actions: [
        'Monitor building systems daily',
        'Coordinate tenant services',
        'Manage maintenance requests',
        'Track rental income and expenses',
        'Prepare monthly operational reports'
      ],
      outcomes: [
        '98.5% occupancy rate maintained',
        '4.8/5 tenant satisfaction score',
        '22% operating ratio achieved',
        'Monthly reports automated'
      ]
    },
    'returns': {
      title: 'Exit Support & Transition',
      actions: [
        'Prepare due diligence data',
        'Coordinate buyer inspections',
        'Support valuation process',
        'Provide operational handover',
        'Maintain market insights'
      ],
      outcomes: [
        'Smooth sale process supported',
        'Premium valuation achieved',
        'Successful operational handover',
        'Ongoing market insights provided'
      ]
    }
  },
  admin: {
    'setup': {
      title: 'Platform Setup & Compliance',
      actions: [
        'Review project documentation',
        'Verify regulatory compliance',
        'Approve platform onboarding',
        'Configure system parameters',
        'Set up audit trail systems'
      ],
      outcomes: [
        'Project approved for platform',
        '100% compliance score maintained',
        'System parameters optimized',
        'Audit trails established'
      ]
    },
    'investment': {
      title: 'User Management & Oversight',
      actions: [
        'Monitor KYC completion rates',
        'Review high-risk applications',
        'Approve sophisticated investor status',
        'Audit compliance documentation',
        'Monitor transaction flows'
      ],
      outcomes: [
        '100% KYC completion achieved',
        'All investors verified',
        '$50M funds securely processed',
        'Zero compliance issues'
      ]
    },
    'operations': {
      title: 'System Monitoring & Security',
      actions: [
        'Monitor system performance',
        'Review security metrics',
        'Audit fund release processes',
        'Track user activity patterns',
        'Investigate any anomalies'
      ],
      outcomes: [
        '99.97% system uptime maintained',
        '98/100 security score',
        'Zero security incidents',
        'All processes audited successfully'
      ]
    },
    'returns': {
      title: 'Market Surveillance & Analytics',
      actions: [
        'Monitor trading patterns',
        'Review price movements',
        'Generate performance reports',
        'Track user satisfaction',
        'Plan system enhancements'
      ],
      outcomes: [
        'Market integrity maintained',
        'Platform performance excellent',
        '4.9/5 user satisfaction',
        '340% platform ROI achieved'
      ]
    }
  }
};

const STAGE_NAMES = {
  'setup': 'Setup & Onboarding',
  'investment': 'Investment Management', 
  'operations': 'Project Operations',
  'returns': 'Returns & Exit'
};

export default function RoleSpecificFlowDemo() {
  const [selectedRole, setSelectedRole] = useState('developer');
  const [selectedStage, setSelectedStage] = useState('setup');

  const currentRole = ROLES.find(r => r.id === selectedRole);
  const currentInteractions = ROLE_INTERACTIONS[selectedRole as keyof typeof ROLE_INTERACTIONS];

  return (
    <div className="max-w-7xl mx-auto p-6 space-y-6">
      {/* Header */}
      <div className="text-center space-y-4">
        <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Role-Specific Platform Demonstrations
        </h1>
        <p className="text-xl text-gray-600">
          Experience the investment lifecycle from each stakeholder's perspective
        </p>
      </div>

      {/* Role Selection */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {ROLES.map((role) => (
          <Card 
            key={role.id}
            className={`cursor-pointer transition-all hover:shadow-lg ${
              selectedRole === role.id ? 'ring-2 ring-blue-500' : ''
            }`}
            onClick={() => setSelectedRole(role.id)}
          >
            <CardHeader className="pb-3">
              <div className="flex items-center gap-3">
                <div className={`p-2 rounded-lg ${role.color}`}>
                  <role.icon className="h-5 w-5 text-white" />
                </div>
                <div>
                  <CardTitle className="text-lg">{role.name}</CardTitle>
                  <CardDescription className="text-sm">{role.persona}</CardDescription>
                </div>
              </div>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-gray-600">{role.description}</p>
              <div className="text-xs text-gray-500">{role.company}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Selected Role Detail */}
      {currentRole && (
        <Card>
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-lg ${currentRole.color}`}>
                <currentRole.icon className="h-6 w-6 text-white" />
              </div>
              <div>
                <CardTitle className="text-2xl">{currentRole.persona}</CardTitle>
                <CardDescription className="text-lg">{currentRole.company}</CardDescription>
                <p className="text-gray-600 mt-1">{currentRole.description}</p>
              </div>
            </div>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {Object.entries(currentRole.keyMetrics).map(([key, value]) => (
                <div key={key} className="text-center p-4 bg-gray-50 rounded-lg">
                  <div className="text-xl font-bold text-gray-900">{value}</div>
                  <div className="text-sm text-gray-500">{key}</div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Stage-by-Stage Journey */}
      <Tabs value={selectedStage} onValueChange={setSelectedStage} className="w-full">
        <TabsList className="grid w-full grid-cols-4">
          {Object.entries(STAGE_NAMES).map(([key, name]) => (
            <TabsTrigger key={key} value={key} className="text-sm">
              {name.split(' ')[0]}
            </TabsTrigger>
          ))}
        </TabsList>

        {Object.entries(STAGE_NAMES).map(([stageKey, stageName]) => (
          <TabsContent key={stageKey} value={stageKey} className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <div className={`w-4 h-4 rounded-full ${currentRole?.color}`} />
                  {currentInteractions[stageKey as keyof typeof currentInteractions]?.title}
                </CardTitle>
                <CardDescription>
                  {currentRole?.name}'s role during {stageName}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  {/* Actions */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <User className="h-4 w-4" />
                      Key Actions
                    </h4>
                    <div className="space-y-2">
                      {currentInteractions[stageKey as keyof typeof currentInteractions]?.actions.map((action, index) => (
                        <div key={index} className="flex items-start gap-2 p-2 bg-blue-50 rounded">
                          <CheckCircle className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{action}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Outcomes */}
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                      <BarChart3 className="h-4 w-4" />
                      Outcomes & Results
                    </h4>
                    <div className="space-y-2">
                      {currentInteractions[stageKey as keyof typeof currentInteractions]?.outcomes.map((outcome, index) => (
                        <div key={index} className="flex items-start gap-2 p-2 bg-green-50 rounded">
                          <TrendingUp className="h-4 w-4 text-green-500 mt-0.5 flex-shrink-0" />
                          <span className="text-sm text-gray-700">{outcome}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Stage Navigation */}
                <div className="flex justify-between items-center pt-4 border-t">
                  <Button 
                    variant="outline" 
                    onClick={() => {
                      const stages = Object.keys(STAGE_NAMES);
                      const currentIndex = stages.indexOf(selectedStage);
                      if (currentIndex > 0) {
                        setSelectedStage(stages[currentIndex - 1]);
                      }
                    }}
                    disabled={selectedStage === Object.keys(STAGE_NAMES)[0]}
                  >
                    Previous Stage
                  </Button>
                  
                  <div className="text-sm text-gray-500">
                    Stage {Object.keys(STAGE_NAMES).indexOf(selectedStage) + 1} of {Object.keys(STAGE_NAMES).length}
                  </div>
                  
                  <Button 
                    onClick={() => {
                      const stages = Object.keys(STAGE_NAMES);
                      const currentIndex = stages.indexOf(selectedStage);
                      if (currentIndex < stages.length - 1) {
                        setSelectedStage(stages[currentIndex + 1]);
                      }
                    }}
                    disabled={selectedStage === Object.keys(STAGE_NAMES)[Object.keys(STAGE_NAMES).length - 1]}
                  >
                    Next Stage
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </Tabs>

      {/* Cross-Role Collaboration */}
      <Card>
        <CardHeader>
          <CardTitle>Cross-Role Platform Benefits</CardTitle>
          <CardDescription>How all stakeholders benefit from integrated platform</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {ROLES.map((role) => (
              <div key={role.id} className="p-4 border rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <role.icon className="h-5 w-5 text-gray-600" />
                  <span className="font-semibold">{role.name}</span>
                </div>
                <div className="space-y-2 text-sm">
                  {role.id === 'developer' && (
                    <>
                      <div>• 40% time savings</div>
                      <div>• 15% cost reduction</div>
                      <div>• Enhanced investor confidence</div>
                    </>
                  )}
                  {role.id === 'investor' && (
                    <>
                      <div>• 59.8% total returns</div>
                      <div>• Enhanced liquidity</div>
                      <div>• Real-time transparency</div>
                    </>
                  )}
                  {role.id === 'property_manager' && (
                    <>
                      <div>• 25% efficiency gain</div>
                      <div>• 4.8/5 tenant satisfaction</div>
                      <div>• Automated workflows</div>
                    </>
                  )}
                  {role.id === 'admin' && (
                    <>
                      <div>• 100% compliance</div>
                      <div>• 99.97% uptime</div>
                      <div>• 340% platform ROI</div>
                    </>
                  )}
                </div>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Call to Action */}
      <Card className="bg-gradient-to-r from-blue-50 to-purple-50">
        <CardContent className="p-6">
          <div className="text-center space-y-4">
            <h3 className="text-2xl font-bold text-gray-900">
              Experience Your Role in the Platform
            </h3>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Each stakeholder has a tailored experience designed to maximize value and minimize complexity. 
              The platform seamlessly integrates all roles for optimal outcomes.
            </p>
            <div className="flex justify-center gap-4">
              <Button onClick={() => window.open('/dashboard', '_blank')}>
                Try Interactive Dashboard
              </Button>
              <Button variant="outline" onClick={() => window.open('/flow', '_blank')}>
                View Complete Flow
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}