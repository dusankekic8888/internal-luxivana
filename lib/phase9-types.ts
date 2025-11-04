// Phase 9: Investor Exit - Marketplace / Bulletin Board Types
// Secondary market for investor-to-investor transfers via bulletin board style marketplace

export type ListingStatus = 'ACTIVE' | 'PAUSED' | 'EXPIRED' | 'CANCELLED' | 'FILLED';
export type OfferStatus = 'PENDING' | 'ACCEPTED' | 'REJECTED' | 'EXPIRED' | 'CANCELLED';
export type TradeStatus = 'PENDING' | 'SETTLING' | 'SETTLED' | 'FAILED' | 'REVERSED';
export type HoldStatus = 'ACTIVE' | 'RELEASED';
export type PriceSource = 'LAST_TRADE' | 'NAV' | 'ADMIN_OVERRIDE';
export type MarketplaceUserType = 'SELLER' | 'BUYER' | 'BOTH';
export type ComplianceAction = 'APPROVE' | 'REJECT' | 'HOLD' | 'FREEZE' | 'UNFREEZE';

// Core Marketplace Entities
export interface Listing {
  id: string;
  sellerId: string;
  sellerAlias: string; // Anonymized display name
  projectId: string;
  projectName: string;
  instrumentType: 'EQUITY' | 'DEBT';
  quantity: number;
  originalQuantity: number;
  askPrice: number;
  minPrice: number;
  maxPrice: number;
  referencePrice: number;
  status: ListingStatus;
  createdAt: Date;
  updatedAt: Date;
  expiresAt: Date;
  notes?: string;
  lockupExpiry?: Date;
  fees: MarketplaceFees;
  metadata: ListingMetadata;
}

export interface ListingMetadata {
  unitType: string; // e.g., "Class A Units", "Senior Notes"
  yieldEstimate?: number;
  maturityDate?: Date;
  lastDividendDate?: Date;
  nextDistributionEstimate?: Date;
  riskRating?: 'LOW' | 'MEDIUM' | 'HIGH';
  liquidityScore?: number; // 0-100
  historicalVolatility?: number;
  isOwnedListing?: boolean; // True if this is the current user's listing (for sell functionality)
}

export interface Offer {
  id: string;
  listingId: string;
  buyerId: string;
  buyerAlias: string;
  sellerId: string;
  price: number;
  quantity: number;
  status: OfferStatus;
  createdAt: Date;
  updatedAt: Date;
  expiresAt: Date;
  fundsHoldRef?: string;
  negotiationRound: number;
  parentOfferId?: string; // For counter-offers
  message?: string;
  compliance: OfferCompliance;
}

export interface OfferCompliance {
  kycVerified: boolean;
  walletActive: boolean;
  lockupRespected: boolean;
  priceInBand: boolean;
  sufficientFunds: boolean;
  sanctionsCheck: boolean;
  riskScore: number;
  flags: string[];
}

export interface Trade {
  id: string;
  listingId: string;
  offerId: string;
  sellerId: string;
  sellerAlias: string;
  buyerId: string;
  buyerAlias: string;
  projectId: string;
  price: number;
  quantity: number;
  grossAmount: number;
  fees: TradeFees;
  tax: TradeTax;
  netToSeller: number;
  netFromBuyer: number;
  status: TradeStatus;
  settledAt?: Date;
  reversedAt?: Date;
  txRefs: TradeTransactionRefs;
  compliance: TradeCompliance;
  settlement: SettlementDetails;
}

export interface TradeFees {
  platformFee: number;
  sellerFee: number;
  buyerFee: number;
  transferFee: number;
  total: number;
  feeStructure: FeeStructure;
}

export interface FeeStructure {
  platformFeeRate: number; // e.g., 0.005 = 0.5%
  sellerFeeRate: number;
  buyerFeeRate: number;
  minimumFee: number;
  maximumFee: number;
  feeModel: 'PERCENTAGE' | 'FLAT' | 'TIERED';
}

export interface TradeTax {
  capitalGainsTax: number;
  transactionTax: number;
  stampDuty: number;
  withholdingTax: number;
  total: number;
  taxJurisdiction: string;
}

export interface TradeTransactionRefs {
  sellerWalletTxId?: string;
  buyerWalletTxId?: string;
  escrowTxId?: string;
  payoutId?: string;
  ledgerEntries: string[];
  blockchainTxHash?: string;
}

export interface TradeCompliance {
  reviewed: boolean;
  reviewedBy?: string;
  reviewedAt?: Date;
  approved: boolean;
  flags: string[];
  riskScore: number;
  coolingOffExpiry?: Date;
  reversible: boolean;
}

export interface SettlementDetails {
  escrowAccount: string;
  clearingTime: Date;
  confirmationNumber: string;
  receiptGenerated: boolean;
  statementsUpdated: boolean;
  capTableUpdated: boolean;
  auditTrailComplete: boolean;
}

// Compliance & Risk Management
export interface ComplianceHold {
  id: string;
  userId?: string;
  instrumentId?: string;
  projectId?: string;
  reason: string;
  holdType: 'USER_FREEZE' | 'INSTRUMENT_FREEZE' | 'PROJECT_FREEZE';
  status: HoldStatus;
  placedBy: string;
  placedAt: Date;
  releasedBy?: string;
  releasedAt?: Date;
  expiresAt?: Date;
  metadata?: Record<string, any>;
}

export interface PriceReference {
  id: string;
  projectId: string;
  instrumentType: 'EQUITY' | 'DEBT';
  referencePrice: number;
  source: PriceSource;
  asOf: Date;
  validUntil: Date;
  confidence: number; // 0-100
  metadata: PriceMetadata;
}

export interface PriceMetadata {
  lastTradePrice?: number;
  lastTradeDate?: Date;
  lastTradeVolume?: number;
  navPerUnit?: number;
  navDate?: Date;
  adminOverrideReason?: string;
  marketCondition: 'NORMAL' | 'VOLATILE' | 'STRESSED' | 'CLOSED';
  volumeWeightedAverage?: number;
  dayChange?: number;
  dayChangePercent?: number;
}

export interface MarketplaceFees {
  listingFee: number;
  successFee: number;
  platformFee: number;
  transferFee: number;
  total: number;
}

// Market Data & Analytics
export interface MarketplaceStats {
  totalListings: number;
  activeListings: number;
  totalVolume: number;
  averagePrice: number;
  averageDiscount: number; // vs NAV
  averagePremium: number; // vs NAV
  totalTrades: number;
  averageTimeToTrade: number; // hours
  liquidityIndex: number; // 0-100
  priceVolatility: number;
  marketStats: ProjectMarketStats[];
}

export interface ProjectMarketStats {
  projectId: string;
  projectName: string;
  listingCount: number;
  averagePrice: number;
  lastTradePrice?: number;
  volume24h: number;
  volume7d: number;
  volume30d: number;
  priceChange24h: number;
  priceChange7d: number;
  bid: number;
  ask: number;
  spread: number;
  liquidityScore: number;
}

export interface MarketplaceActivity {
  listings: MarketplaceActivityItem[];
  offers: MarketplaceActivityItem[];
  trades: MarketplaceActivityItem[];
}

export interface MarketplaceActivityItem {
  id: string;
  type: 'LISTING_CREATED' | 'LISTING_UPDATED' | 'OFFER_MADE' | 'OFFER_ACCEPTED' | 'TRADE_SETTLED';
  timestamp: Date;
  projectId: string;
  projectName: string;
  userAlias: string;
  price: number;
  quantity: number;
  description: string;
}

// User Portfolio & Holdings
export interface UserMarketplaceProfile {
  userId: string;
  alias: string;
  kycStatus: 'PENDING' | 'VERIFIED' | 'FAILED' | 'EXPIRED';
  walletStatus: 'ACTIVE' | 'FROZEN' | 'SUSPENDED';
  tradingEnabled: boolean;
  complianceScore: number;
  lastActivity: Date;
  holds: ComplianceHold[];
  statistics: UserTradingStats;
  preferences: TradingPreferences;
}

export interface UserTradingStats {
  totalTrades: number;
  totalVolume: number;
  averageHoldingPeriod: number; // days
  successfulTrades: number;
  cancelledTrades: number;
  averageTradeSize: number;
  favoriteProjects: string[];
  riskProfile: 'CONSERVATIVE' | 'MODERATE' | 'AGGRESSIVE';
}

export interface TradingPreferences {
  autoAcceptEnabled: boolean;
  maxAutoAcceptAmount: number;
  notificationSettings: NotificationSettings;
  defaultListingDuration: number; // hours
  preferredFeeStructure: 'SELLER_PAYS' | 'BUYER_PAYS' | 'SPLIT';
  priceTolerancePercent: number;
}

export interface NotificationSettings {
  emailEnabled: boolean;
  smsEnabled: boolean;
  pushEnabled: boolean;
  newListingAlerts: boolean;
  priceChangeAlerts: boolean;
  tradeConfirmations: boolean;
  marketUpdates: boolean;
}

export interface UserHolding {
  userId: string;
  projectId: string;
  instrumentType: 'EQUITY' | 'DEBT';
  totalUnits: number;
  availableUnits: number;
  lockedUnits: number;
  averageCostBasis: number;
  currentMarketValue: number;
  unrealizedGainLoss: number;
  lockupExpiry?: Date;
  restrictions: HoldingRestriction[];
}

export interface HoldingRestriction {
  type: 'LOCKUP' | 'COMPLIANCE_HOLD' | 'PLEDGE' | 'LIEN';
  unitsAffected: number;
  expiresAt?: Date;
  reason: string;
  releasable: boolean;
}

// Market Making & Liquidity
export interface LiquidityProvider {
  id: string;
  name: string;
  type: 'INSTITUTIONAL' | 'ALGORITHMIC' | 'MANUAL';
  projectIds: string[];
  minSpread: number;
  maxPosition: number;
  active: boolean;
  performance: LiquidityProviderStats;
}

export interface LiquidityProviderStats {
  totalTrades: number;
  totalVolume: number;
  averageSpread: number;
  uptimePercent: number;
  profitLoss: number;
  sharpeRatio: number;
}

// API Request/Response Types
export interface CreateListingRequest {
  projectId: string;
  quantity: number;
  askPrice: number;
  expiresAt: Date;
  notes?: string;
}

export interface CreateOfferRequest {
  listingId: string;
  price: number;
  quantity: number;
  message?: string;
}

export interface UpdateListingRequest {
  askPrice?: number;
  quantity?: number;
  expiresAt?: Date;
  notes?: string;
  status?: 'ACTIVE' | 'PAUSED';
}

export interface MarketplaceSearchRequest {
  projectId?: string;
  instrumentType?: 'EQUITY' | 'DEBT';
  minPrice?: number;
  maxPrice?: number;
  minQuantity?: number;
  maxQuantity?: number;
  status?: ListingStatus[];
  sortBy?: 'price' | 'quantity' | 'created' | 'expiry';
  sortOrder?: 'asc' | 'desc';
  limit?: number;
  offset?: number;
}

export interface MarketplaceSearchResponse {
  listings: Listing[];
  total: number;
  priceRange: {
    min: number;
    max: number;
    average: number;
  };
  metadata: {
    searchTime: number;
    filters: MarketplaceSearchRequest;
    suggestions: string[];
  };
}

export interface TradeSettlementRequest {
  tradeId: string;
  executeTransfers: boolean;
  generateReceipts: boolean;
  updateStatements: boolean;
}

// Dashboard & Reporting
export interface MarketplaceDashboardData {
  overview: MarketplaceStats;
  recentActivity: MarketplaceActivity;
  topProjects: ProjectMarketStats[];
  userProfile: UserMarketplaceProfile;
  userHoldings: UserHolding[];
  alerts: MarketplaceAlert[];
  priceReferences: PriceReference[];
}

export interface MarketplaceAlert {
  id: string;
  type: 'PRICE_CHANGE' | 'NEW_LISTING' | 'TRADE_OPPORTUNITY' | 'COMPLIANCE_ISSUE';
  severity: 'INFO' | 'WARNING' | 'CRITICAL';
  projectId: string;
  projectName: string;
  message: string;
  actionRequired?: string;
  createdAt: Date;
  readAt?: Date;
  resolvedAt?: Date;
}

// Error Types
export interface MarketplaceError {
  code: string;
  message: string;
  details?: Record<string, any>;
}

export const MARKETPLACE_ERROR_CODES = {
  INSUFFICIENT_HOLDINGS: 'INSUFFICIENT_HOLDINGS',
  PRICE_OUT_OF_BAND: 'PRICE_OUT_OF_BAND',
  LOCKUP_VIOLATION: 'LOCKUP_VIOLATION',
  COMPLIANCE_FREEZE: 'COMPLIANCE_FREEZE',
  INSUFFICIENT_FUNDS: 'INSUFFICIENT_FUNDS',
  LISTING_EXPIRED: 'LISTING_EXPIRED',
  OFFER_EXPIRED: 'OFFER_EXPIRED',
  INVALID_QUANTITY: 'INVALID_QUANTITY',
  KYC_REQUIRED: 'KYC_REQUIRED',
  WALLET_INACTIVE: 'WALLET_INACTIVE',
  TRADING_SUSPENDED: 'TRADING_SUSPENDED',
  STALE_REFERENCE_PRICE: 'STALE_REFERENCE_PRICE',
  SANCTIONS_CHECK_FAILED: 'SANCTIONS_CHECK_FAILED',
} as const;

// Configuration
export interface MarketplaceConfig {
  priceBandPercent: number; // default ±10%
  minLotSize: number;
  stepSize: number;
  maxListingDuration: number; // hours
  defaultOfferExpiry: number; // hours
  coolingOffPeriod: number; // hours
  referenceStalenessDays: number;
  feeStructure: FeeStructure;
  complianceRules: ComplianceRule[];
}

export interface ComplianceRule {
  id: string;
  name: string;
  description: string;
  active: boolean;
  conditions: Record<string, any>;
  actions: ComplianceAction[];
  priority: number;
}

export type MarketplaceEvent = 
  | 'LISTING_CREATED'
  | 'LISTING_UPDATED' 
  | 'LISTING_EXPIRED'
  | 'LISTING_CANCELLED'
  | 'OFFER_MADE'
  | 'OFFER_ACCEPTED'
  | 'OFFER_REJECTED'
  | 'OFFER_EXPIRED'
  | 'TRADE_SETTLED'
  | 'TRADE_FAILED'
  | 'COMPLIANCE_HOLD_PLACED'
  | 'COMPLIANCE_HOLD_RELEASED';