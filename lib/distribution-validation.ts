/**
 * Validation and error handling utilities for distribution choices
 */

export interface DistributionChoice {
  type: 'cashout' | 'reinvest' | 'split'
  cashoutAmount?: number
  reinvestAmount?: number
  reinvestProjectId?: string
  splitPercentage?: number
}

export interface AvailableProject {
  id: string
  name: string
  type: 'residential' | 'commercial' | 'mixed'
  minInvestment: number
  expectedROI: number
  duration: string
  status: 'open' | 'funding' | 'construction'
}

export interface ValidationError {
  field: string
  message: string
}

export interface ValidationResult {
  isValid: boolean
  errors: ValidationError[]
}

/**
 * Validates a distribution choice
 */
export function validateDistributionChoice(
  choice: DistributionChoice,
  totalReturnAmount: number,
  availableProjects: AvailableProject[]
): ValidationResult {
  const errors: ValidationError[] = []

  // Validate distribution type
  if (!choice.type || !['cashout', 'reinvest', 'split'].includes(choice.type)) {
    errors.push({
      field: 'type',
      message: 'Please select a valid distribution type'
    })
    return { isValid: false, errors }
  }

  // Validate reinvestment selections
  if (choice.type === 'reinvest' || choice.type === 'split') {
    if (!choice.reinvestProjectId) {
      errors.push({
        field: 'reinvestProjectId',
        message: 'Please select a project for reinvestment'
      })
    } else {
      // Validate project exists and is available
      const selectedProject = availableProjects.find(p => p.id === choice.reinvestProjectId)
      if (!selectedProject) {
        errors.push({
          field: 'reinvestProjectId',
          message: 'Selected project is no longer available'
        })
      } else if (selectedProject.status !== 'open' && selectedProject.status !== 'funding') {
        errors.push({
          field: 'reinvestProjectId',
          message: 'Selected project is not currently accepting investments'
        })
      }
    }
  }

  // Validate split percentage
  if (choice.type === 'split') {
    if (choice.splitPercentage === undefined || choice.splitPercentage === null) {
      errors.push({
        field: 'splitPercentage',
        message: 'Please specify a split percentage'
      })
    } else if (choice.splitPercentage < 0 || choice.splitPercentage > 100) {
      errors.push({
        field: 'splitPercentage',
        message: 'Split percentage must be between 0 and 100'
      })
    } else if (choice.splitPercentage % 5 !== 0) {
      errors.push({
        field: 'splitPercentage',
        message: 'Split percentage must be in increments of 5%'
      })
    }
  }

  // Validate amounts
  if (choice.cashoutAmount !== undefined) {
    if (choice.cashoutAmount < 0) {
      errors.push({
        field: 'cashoutAmount',
        message: 'Cashout amount cannot be negative'
      })
    } else if (choice.cashoutAmount > totalReturnAmount) {
      errors.push({
        field: 'cashoutAmount',
        message: 'Cashout amount cannot exceed total return amount'
      })
    }
  }

  if (choice.reinvestAmount !== undefined) {
    if (choice.reinvestAmount < 0) {
      errors.push({
        field: 'reinvestAmount',
        message: 'Reinvestment amount cannot be negative'
      })
    } else if (choice.reinvestAmount > totalReturnAmount) {
      errors.push({
        field: 'reinvestAmount',
        message: 'Reinvestment amount cannot exceed total return amount'
      })
    } else if (choice.reinvestProjectId) {
      // Check minimum investment requirement
      const selectedProject = availableProjects.find(p => p.id === choice.reinvestProjectId)
      if (selectedProject && choice.reinvestAmount < selectedProject.minInvestment) {
        errors.push({
          field: 'reinvestAmount',
          message: `Minimum investment for ${selectedProject.name} is ${formatCurrency(selectedProject.minInvestment)}`
        })
      }
    }
  }

  // Validate total amounts don't exceed return
  if (choice.type === 'split' && choice.cashoutAmount && choice.reinvestAmount) {
    const total = choice.cashoutAmount + choice.reinvestAmount
    if (total > totalReturnAmount) {
      errors.push({
        field: 'amounts',
        message: 'Total cashout and reinvestment amounts cannot exceed your return'
      })
    }
  }

  return {
    isValid: errors.length === 0,
    errors
  }
}

/**
 * Calculates distribution amounts based on choice type
 */
export function calculateDistributionAmounts(
  choice: DistributionChoice,
  totalReturnAmount: number
): { cashoutAmount: number; reinvestAmount: number } {
  switch (choice.type) {
    case 'cashout':
      return {
        cashoutAmount: totalReturnAmount,
        reinvestAmount: 0
      }
    
    case 'reinvest':
      const reinvestAmount = choice.reinvestAmount || totalReturnAmount
      return {
        cashoutAmount: totalReturnAmount - reinvestAmount,
        reinvestAmount: reinvestAmount
      }
    
    case 'split':
      const percentage = choice.splitPercentage || 50
      const cashout = Math.round((totalReturnAmount * percentage) / 100)
      return {
        cashoutAmount: cashout,
        reinvestAmount: totalReturnAmount - cashout
      }
    
    default:
      return {
        cashoutAmount: 0,
        reinvestAmount: 0
      }
  }
}

/**
 * Formats validation errors for display
 */
export function formatValidationErrors(errors: ValidationError[]): string {
  if (errors.length === 0) return ''
  
  if (errors.length === 1) {
    return errors[0].message
  }
  
  return `Please fix the following issues:\n${errors.map(e => `• ${e.message}`).join('\n')}`
}

/**
 * Checks if a distribution choice is ready for submission
 */
export function isDistributionChoiceReady(
  choice: DistributionChoice,
  totalReturnAmount: number,
  availableProjects: AvailableProject[]
): boolean {
  const validation = validateDistributionChoice(choice, totalReturnAmount, availableProjects)
  return validation.isValid
}

/**
 * Gets user-friendly success message based on distribution choice
 */
export function getDistributionSuccessMessage(choice: DistributionChoice): string {
  const amounts = calculateDistributionAmounts(choice, 0) // We'll pass actual amounts from API

  switch (choice.type) {
    case 'cashout':
      return '✅ Cashout request submitted successfully! Your payment will be processed within 1-3 business days and you\'ll receive email confirmation with tracking details.'
    
    case 'reinvest':
      return '✅ Reinvestment request submitted successfully! Your investment will be allocated to the selected project within 24 hours and you\'ll receive confirmation of your new investment position.'
    
    case 'split':
      return `✅ Split distribution request submitted successfully! Your cashout will be processed within 1-3 business days, and your reinvestment will be allocated within 24 hours. You'll receive separate confirmations for each transaction.`
    
    default:
      return '✅ Distribution request submitted successfully!'
  }
}

/**
 * Gets warning messages for specific distribution choices
 */
export function getDistributionWarnings(
  choice: DistributionChoice,
  totalReturnAmount: number,
  availableProjects: AvailableProject[]
): string[] {
  const warnings: string[] = []
  
  if (choice.type === 'reinvest' || choice.type === 'split') {
    const selectedProject = availableProjects.find(p => p.id === choice.reinvestProjectId)
    
    if (selectedProject) {
      // Warn about project risk level based on type
      if (selectedProject.type === 'commercial') {
        warnings.push('Commercial projects typically have higher risk but potentially higher returns.')
      }
      
      // Warn about funding status
      if (selectedProject.status === 'funding') {
        warnings.push('This project is currently in funding phase and may have limited available positions.')
      }
      
      // Warn about duration for long projects
      const durationMonths = parseInt(selectedProject.duration.split(' ')[0])
      if (durationMonths > 24) {
        warnings.push(`This project has a ${selectedProject.duration} duration - please ensure this aligns with your investment timeline.`)
      }
    }
  }
  
  // Warn about tax implications for large cashouts
  if (choice.type === 'cashout' || (choice.type === 'split' && choice.cashoutAmount && choice.cashoutAmount > 100000)) {
    warnings.push('Large distributions may have tax implications. Consider consulting with a tax advisor.')
  }
  
  return warnings
}

/**
 * Format currency for display
 */
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-AU', {
    style: 'currency',
    currency: 'AUD',
    minimumFractionDigits: 0,
  }).format(amount)
}

/**
 * Sanitize and validate numeric input
 */
export function sanitizeNumericInput(value: string, max?: number): number | null {
  const cleaned = value.replace(/[^0-9.]/g, '')
  const parsed = parseFloat(cleaned)
  
  if (isNaN(parsed)) return null
  if (max !== undefined && parsed > max) return max
  
  return Math.max(0, parsed)
}