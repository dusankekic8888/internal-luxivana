"use client"

import UserOnboardingFlow from '@/components/onboarding/user-onboarding-flow'

export default function OnboardingDemoPage() {
  const handleComplete = (data: any) => {
    console.log('Onboarding completed:', data)
    alert('Onboarding completed successfully!')
  }

  const handleStepChange = (step: number, data: any) => {
    console.log('Step changed:', { step, data })
    return Promise.resolve()
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <UserOnboardingFlow
        userRole="investor"
        userId="demo_user_001"
        currentStep={1}
        onComplete={handleComplete}
        onStepChange={handleStepChange}
      />
    </div>
  )
}