import { MilestoneComparison } from "@/components/milestones/milestone-comparison"

// Mock data based on the provided example
const mockMilestoneData = {
  name: "Project 25 Hardy St Duplex",
  projected: {
    landCost: 7000000,
    constructionCost: 3000000,
    totalCost: 10000000,
    duration: 4,
  },
  actual: {
    landCost: 7000000,
    constructionCost: 4000000,
    totalCost: 11000000,
    duration: 5,
  },
}

export default function MilestoneComparisonPage() {
  return (
    <div className="container mx-auto py-6">
      <MilestoneComparison projectName="Project 25 Hardy St Duplex" milestoneData={mockMilestoneData} />
    </div>
  )
}
