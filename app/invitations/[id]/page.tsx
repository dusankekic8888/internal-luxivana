import { PropertyManagerInvitationResponse } from "@/components/projects/property-manager-invitation-response"

// This would be a dynamic route like /invitations/[id]/page.tsx
export default function InvitationResponsePage({ 
  params 
}: { 
  params: { id: string } 
}) {
  // In a real app, you would fetch invitation data based on params.id
  const sampleInvitation = {
    id: params.id || 'inv-hardy-st-001',
    projectName: '25 Hardy St Duplex Development',
    projectDescription: 'Premium duplex development featuring two luxury residential units with modern amenities and prime location. This project offers exceptional investment potential with projected 30% IRR and strong market fundamentals in the South Yarra area.',
    projectLocation: '25 Hardy Street, South Yarra VIC 3141',
    projectValue: 2850000,
    projectDuration: '18 months',
    projectProgress: '0% (Just Starting)',
    targetIRR: '30%',
    minimumInvestment: 100000,
    totalInvestors: 0,
    milestones: 6,
    developerName: 'Premier Development Group',
    developerEmail: 'sarah.mitchell@premierdevelopment.com.au',
    developerPhone: '+61 3 9876 5432',
    role: 'Property Manager',
    permissions: [
      'Milestone reporting and progress updates',
      'Contractor management and coordination', 
      'Quality control and site inspections',
      'Investor communication and reporting',
      'Budget monitoring and expense tracking',
      'Event creation and issue management'
    ],
    responsibilities: [
      'Monitor daily construction progress and quality',
      'Coordinate with contractors and suppliers',
      'Provide weekly progress reports to developer',
      'Communicate updates to project investors',
      'Manage project timeline and milestone delivery',
      'Handle issue escalation and resolution'
    ],
    managementFee: '$25,000/month',
    projectTimeline: [
      'Months 1-3: Site Preparation & Foundation',
      'Months 4-6: Structural Framework', 
      'Months 7-12: Interior & Utilities',
      'Months 13-15: Final Finishing',
      'Months 16-18: Inspections & Handover'
    ],
    customMessage: 'Hi there! We were impressed by your 12 years of experience in luxury residential development and would love to have you join our team for this exciting duplex project in South Yarra. Your expertise in investor relations and milestone-driven project management makes you the perfect fit for this high-value development.',
    invitedAt: new Date('2025-10-08'),
    expiresAt: new Date('2025-10-30')
  }

  return (
    <PropertyManagerInvitationResponse 
      invitation={sampleInvitation}
    />
  )
}