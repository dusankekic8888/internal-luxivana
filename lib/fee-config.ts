export interface FeeConfiguration {
  // Administrative Fees
  luxivanaAdminFee: number
  platformFee: number
  paymentProcessingFee: number
  managementFee: number
  performanceFee: number
  
  // Profit Sharing Structure (should total 100%)
  developerShare: number
  investorShare: number
  
  // Fee Calculation Settings
  feeCalculationMethod: "percentage" | "tiered" | "fixed"
  minimumFee: number
  maximumFee: number
  
  // Special Configurations
  accreditedInvestorDiscount: number
  bulkInvestmentDiscount: number
  earlyBirdDiscount: number
  
  // Metadata
  lastUpdated: Date
  updatedBy: string
}

// Default fee configuration - can be overridden by admin settings
const DEFAULT_FEE_CONFIG: FeeConfiguration = {
  // Administrative Fees (percentages)
  luxivanaAdminFee: 5.0,
  platformFee: 1.5,
  paymentProcessingFee: 2.9,
  managementFee: 1.0,
  performanceFee: 15.0,
  
  // Profit Sharing Structure
  developerShare: 15.0,
  investorShare: 80.0,
  
  // Fee Calculation Settings
  feeCalculationMethod: "percentage",
  minimumFee: 100,
  maximumFee: 50000,
  
  // Special Configurations
  accreditedInvestorDiscount: 0.5,
  bulkInvestmentDiscount: 1.0,
  earlyBirdDiscount: 0.25,
  
  // Metadata
  lastUpdated: new Date(),
  updatedBy: "system"
}

// In-memory storage for demo purposes
// In production, this would be stored in a database
let currentFeeConfig: FeeConfiguration = { ...DEFAULT_FEE_CONFIG }

export class FeeConfigurationService {
  /**
   * Get current fee configuration
   */
  static getCurrentConfig(): FeeConfiguration {
    return { ...currentFeeConfig }
  }

  /**
   * Update fee configuration (admin only)
   */
  static updateConfig(newConfig: Partial<FeeConfiguration>, updatedBy: string): FeeConfiguration {
    // Validate profit sharing structure
    const totalShare = (newConfig.developerShare || currentFeeConfig.developerShare) + 
                      (newConfig.investorShare || currentFeeConfig.investorShare) + 
                      (newConfig.luxivanaAdminFee || currentFeeConfig.luxivanaAdminFee)
    
    if (Math.abs(totalShare - 100) > 0.01) {
      throw new Error(`Profit sharing structure must total 100%. Current total: ${totalShare.toFixed(2)}%`)
    }

    currentFeeConfig = {
      ...currentFeeConfig,
      ...newConfig,
      lastUpdated: new Date(),
      updatedBy
    }

    return { ...currentFeeConfig }
  }

  /**
   * Calculate investment fees based on current configuration
   */
  static calculateInvestmentFees(amount: number, investorType: "standard" | "accredited" = "standard"): {
    subtotal: number
    platformFee: number
    paymentFee: number
    totalFees: number
    totalDue: number
    discount: number
  } {
    const config = this.getCurrentConfig()
    
    let discount = 0
    if (investorType === "accredited") {
      discount = config.accreditedInvestorDiscount
    }

    const platformFeeAmount = Math.max(
      Math.min(
        amount * (config.platformFee - discount) / 100,
        config.maximumFee
      ),
      config.minimumFee
    )

    const paymentFeeAmount = amount * config.paymentProcessingFee / 100
    const totalFees = platformFeeAmount + paymentFeeAmount

    return {
      subtotal: amount,
      platformFee: platformFeeAmount,
      paymentFee: paymentFeeAmount,
      totalFees,
      totalDue: amount + totalFees,
      discount
    }
  }

  /**
   * Calculate profit distribution based on current configuration
   */
  static calculateProfitDistribution(totalProfit: number): {
    developerAmount: number
    investorAmount: number
    luxivanaAmount: number
    totalDistributed: number
  } {
    const config = this.getCurrentConfig()

    const developerAmount = totalProfit * config.developerShare / 100
    const investorAmount = totalProfit * config.investorShare / 100
    const luxivanaAmount = totalProfit * config.luxivanaAdminFee / 100

    return {
      developerAmount,
      investorAmount,
      luxivanaAmount,
      totalDistributed: developerAmount + investorAmount + luxivanaAmount
    }
  }

  /**
   * Get profit sharing structure for use in investment terms
   */
  static getProfitSharingStructure(): {
    developerShare: number
    investorShare: number
    luxivanaFee: number
  } {
    const config = this.getCurrentConfig()
    return {
      developerShare: config.developerShare,
      investorShare: config.investorShare,
      luxivanaFee: config.luxivanaAdminFee
    }
  }

  /**
   * Calculate effective investor return after all fees
   */
  static calculateEffectiveReturn(grossReturn: number, annualManagementApplied: boolean = false): number {
    const config = this.getCurrentConfig()
    
    // Apply management fee only if it's annual and applicable
    let afterManagementFee = grossReturn
    if (annualManagementApplied) {
      afterManagementFee = grossReturn * (1 - config.managementFee / 100)
    }

    // Platform and admin fees are typically applied to profits, not returns
    return afterManagementFee
  }

  /**
   * Reset to default configuration
   */
  static resetToDefaults(): FeeConfiguration {
    currentFeeConfig = { 
      ...DEFAULT_FEE_CONFIG,
      lastUpdated: new Date(),
      updatedBy: "system_reset"
    }
    return { ...currentFeeConfig }
  }

  /**
   * Validate fee configuration
   */
  static validateConfig(config: Partial<FeeConfiguration>): { isValid: boolean; errors: string[] } {
    const errors: string[] = []

    // Check profit sharing totals 100%
    if (config.developerShare !== undefined && config.investorShare !== undefined && config.luxivanaAdminFee !== undefined) {
      const total = config.developerShare + config.investorShare + config.luxivanaAdminFee
      if (Math.abs(total - 100) > 0.01) {
        errors.push(`Profit sharing must total 100%. Current: ${total.toFixed(2)}%`)
      }
    }

    // Check reasonable fee ranges
    if (config.luxivanaAdminFee !== undefined && (config.luxivanaAdminFee < 0 || config.luxivanaAdminFee > 20)) {
      errors.push("Administrative fee should be between 0% and 20%")
    }

    if (config.platformFee !== undefined && (config.platformFee < 0 || config.platformFee > 10)) {
      errors.push("Platform fee should be between 0% and 10%")
    }

    if (config.investorShare !== undefined && config.investorShare < 50) {
      errors.push("Investor share should be at least 50%")
    }

    return {
      isValid: errors.length === 0,
      errors
    }
  }
}

// Export for backward compatibility with existing code
export const getCurrentFeeConfig = () => FeeConfigurationService.getCurrentConfig()
export const updateFeeConfig = (config: Partial<FeeConfiguration>, updatedBy: string) => 
  FeeConfigurationService.updateConfig(config, updatedBy)