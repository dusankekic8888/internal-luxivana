# Project Creation Flow Documentation

## Overview
The Project Creation Flow is a comprehensive 4-step wizard that allows developers to create investment projects with integrated milestone management. This documentation covers the complete process, validation rules, and troubleshooting guide.

## Table of Contents
1. [Flow Steps](#flow-steps)
2. [Validation Rules](#validation-rules) 
3. [Common Issues & Fixes](#common-issues--fixes)
4. [Technical Implementation](#technical-implementation)
5. [Testing Guide](#testing-guide)

## Flow Steps

### Step 1: Basic Information
**Purpose**: Capture core project details
**Required Fields**:
- Project Name (required) - Must be non-empty
- Project Type - Auto-filled (Real Estate, Boat, Plane, Other)
- Project Summary - Optional detailed description

**Validation**: 
- Project name cannot be empty or just whitespace
- Visual feedback with red border for invalid fields

### Step 2: Location
**Purpose**: Define project geographical location
**Required Fields**:
- Country - Pre-selected (Australia, New Zealand, US, Canada, UK)
- State/Province (required) - Must be non-empty
- City (required) - Must be non-empty

**Validation**:
- State and City fields must contain actual text (not just whitespace)
- Visual feedback with red borders and error messages

### Step 3: Investment Structure
**Purpose**: Define financial structure and returns
**Required Fields**:
- Total Investment (required) - Must be greater than 0
- Target IRR (required) - Must be greater than 0
- Investment Type - Pre-selected (Equity, Debt, Mixed)
- Minimum Investment - Optional with default value
- Project Duration - Optional with default value

**Validation**:
- Numeric fields must be positive values
- Visual feedback for invalid amounts

### Step 4: Milestones
**Purpose**: Create project milestones for tracking and funding
**Features**:
- Auto-generate from templates based on project type
- Add custom milestones manually
- Edit and delete existing milestones
- Budget allocation tracking

**Validation**:
- At least one milestone required to create project
- Each milestone needs title and planned date

## Validation Rules

### Next Button Logic
```javascript
const canProceedToStep = (step: number) => {
  switch (step) {
    case 2: // From Step 1 to Step 2
      return formData.name.trim().length > 0
    case 3: // From Step 2 to Step 3  
      return formData.name.trim().length > 0 && 
             formData.location.state.trim().length > 0 && 
             formData.location.city.trim().length > 0
    case 4: // From Step 3 to Step 4
      return formData.totalInvestment > 0 && formData.targetIRR > 0
    default:
      return true
  }
}
```

### Visual Validation Indicators
- **Red Border**: Invalid or empty required fields
- **Error Message**: Text below field explaining issue
- **Status Indicator**: Shows "✅ Ready to proceed" or "❌ Please fill required fields"
- **Disabled Next Button**: Grayed out when validation fails

## Common Issues & Fixes

### Issue 1: Next Button Disabled/Grayed Out
**Symptoms**: Cannot click Next button on any step
**Causes**:
1. Required fields are empty
2. Validation logic not passing
3. Whitespace-only input in required fields

**Solutions**:
1. **Check Required Fields**: Look for red borders around input fields
2. **Fill Project Name**: Step 1 requires a non-empty project name
3. **Fill Location**: Step 2 requires State and City
4. **Fill Investment**: Step 3 requires Total Investment and Target IRR > 0
5. **Check Status Indicator**: Look at the status message between Previous and Next buttons

**Example Fix for Step 1**:
```
❌ Problem: Project name is empty
✅ Solution: Enter "Melbourne CBD Development" in Project Name field
```

**Example Fix for Step 2**:
```
❌ Problem: State or City is empty  
✅ Solution: Enter "VIC" in State and "Melbourne" in City
```

**Example Fix for Step 3**:
```
❌ Problem: Total Investment is 0
✅ Solution: Enter "5000000" for $5M investment
```

### Issue 2: Form Data Not Saving
**Symptoms**: Data disappears when navigating between steps
**Causes**: State management issues or component re-rendering

**Solutions**:
1. **Check Console**: Look for JavaScript errors
2. **Refresh Page**: Start over if data is corrupted
3. **Fill Required Fields First**: Complete Step 1 before proceeding

### Issue 3: Cannot Create Project (Step 4)
**Symptoms**: Create Project button is disabled
**Causes**: No milestones defined

**Solutions**:
1. **Generate from Template**: Click "Generate Milestones" button
2. **Add Custom Milestone**: Click "Add Custom Milestone" 
3. **Check Milestone Count**: Must have at least 1 milestone

## Technical Implementation

### Component Structure
```
ProjectCreationWithMilestones (Main Component)
├── Step Navigation (Tabs)
├── Form State Management (useState)
├── Validation Logic (canProceedToStep)
├── Step 1: Basic Info
├── Step 2: Location  
├── Step 3: Investment
├── Step 4: Milestones
└── Navigation Controls
```

### State Management
```typescript
interface ProjectFormData {
  name: string                    // Required for Step 2
  shortSummary: string           // Optional
  type: ProjectType              // Auto-selected
  location: {                    // Required for Step 3
    country: string              // Pre-selected
    state: string               // Required
    city: string                // Required
  }
  totalInvestment: number        // Required > 0 for Step 4
  targetIRR: number             // Required > 0 for Step 4
  investmentType: InvestmentType // Auto-selected
  minimumInvestment: number      // Optional
  projectDuration: number        // Optional
  milestones: ProjectMilestone[] // Required 1+ for submission
}
```

### Milestone Templates
Different project types have predefined milestone templates:
- **Real Estate**: Site Prep → Structure → Envelope → MEP → Interior → Handover
- **Boat**: Hull → Engine → Interior → Systems → Testing
- **Plane**: Fuselage → Wings → Engine → Avionics → Testing
- **Other**: Generic planning and implementation phases

## Testing Guide

### Manual Testing Steps

#### Test 1: Complete Happy Path
1. **Step 1**: Enter "Test Project" as name
2. **Step 2**: Enter "VIC" as state, "Melbourne" as city
3. **Step 3**: Enter "1000000" investment, "15" IRR
4. **Step 4**: Click "Generate Milestones"
5. **Verify**: Can create project successfully

#### Test 2: Validation Errors
1. **Step 1**: Leave project name empty, try Next
2. **Verify**: Next button disabled, red border on field
3. **Step 2**: Fill name, leave state empty, try Next
4. **Verify**: Next button disabled, error message
5. **Step 3**: Fill location, leave investment as 0, try Next
6. **Verify**: Next button disabled, validation message

#### Test 3: Milestone Management
1. **Complete Steps 1-3** with valid data
2. **Step 4**: Click "Generate Milestones"
3. **Verify**: Milestones created based on project type
4. **Test**: Add custom milestone
5. **Test**: Delete a milestone
6. **Verify**: Create Project button enables/disables appropriately

### Browser Console Testing
```javascript
// Check form state in browser console
console.log('Form Data:', formData)
console.log('Current Step:', currentStep)
console.log('Can Proceed:', canProceedToStep(currentStep + 1))
```

### Accessibility Testing
- **Keyboard Navigation**: Tab through all fields
- **Screen Reader**: Verify labels and error messages
- **Color Contrast**: Check red error indicators
- **Focus Management**: Ensure focus moves logically

## Troubleshooting Commands

### Reset Form Data (Browser Console)
```javascript
// Clear form and start over
setFormData({
  name: "",
  shortSummary: "",
  type: "Real Estate",
  location: { country: "Australia", state: "", city: "" },
  totalInvestment: 0,
  targetIRR: 0,
  investmentType: "Equity",
  minimumInvestment: 50000,
  projectDuration: 24,
  milestones: []
})
setCurrentStep(1)
```

### Check Current Validation Status
```javascript
console.log('Validation Status:', {
  step1Valid: formData.name.trim().length > 0,
  step2Valid: formData.location.state.trim().length > 0 && formData.location.city.trim().length > 0,
  step3Valid: formData.totalInvestment > 0 && formData.targetIRR > 0,
  step4Valid: formData.milestones.length > 0
})
```

## API Integration

### Project Submission Format
```typescript
const completeProject = {
  id: "proj_123456",
  name: formData.name,
  description: formData.shortSummary,
  type: formData.type,
  location: formData.location,
  totalInvestment: formData.totalInvestment,
  targetIRR: formData.targetIRR,
  investmentType: formData.investmentType,
  minimumInvestment: formData.minimumInvestment,
  projectDuration: formData.projectDuration,
  milestones: formData.milestones,
  status: "pending_approval",
  createdAt: new Date().toISOString()
}
```

### Error Handling
```typescript
try {
  await createProject(completeProject)
  router.push('/projects') // Redirect on success
} catch (error) {
  console.error('Project creation failed:', error)
  // Show error message to user
}
```

## Performance Considerations

### Form State Optimization
- Debounce validation checks for better performance
- Use React.memo for milestone components
- Minimize re-renders with useCallback

### Large Form Handling
- Consider pagination for projects with many milestones
- Implement auto-save for longer forms
- Add progress indicators for complex validations

---

This documentation should be updated as the project creation flow evolves. For additional support, check the component code in `/components/projects/project-creation-with-milestones.tsx`.