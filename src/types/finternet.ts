export interface User {
  name: string;
  location: string;
  avatar?: string;
}

export interface Credential {
  id: string;
  type: 'profile' | 'identities' | 'health' | 'economic' | 'education' | 'livelihood';
  label: string;
  verified: boolean;
}

export interface Asset {
  id: string;
  name: string;
  value: number;
  currency: string;
}

export interface MoneyAccount {
  id: string;
  type: 'bank' | 'wallet';
  label: string;
  balance: number;
  currency: string;
}

export interface MedicalCondition {
  id: string;
  condition: string;
  diagnosedDate: string;
  status: 'active' | 'managed' | 'resolved';
}

export interface OngoingTreatment {
  id: string;
  treatment: string;
  frequency: string;
  startDate: string;
}

export interface DoctorRecommendation {
  id: string;
  recommendation: string;
  doctor: string;
  date: string;
  priority: 'high' | 'medium' | 'low';
}

export interface HealthRecord {
  id: string;
  date: string;
  type: string;
  description: string;
  provider: string;
}

export interface HealthPolicy {
  id: string;
  name: string;
  provider: string;
  coverage: number;
  validUntil: string;
  active: boolean;
}

export interface HealthScheme {
  id: string;
  name: string;
  description: string;
  coverage: number;
  purpose: string;
  approvedVendors: string[];
  validityDays: number;
  eligibilityReason?: string;
  isRecommended?: boolean;
}

export interface Voucher {
  id: string;
  type: 'health' | 'education' | 'food' | 'chronic';
  value: number;
  currency: string;
  purpose: string;
  validUntil: string;
  validityDays: number;
  approvedVendors: string[];
  usedAmount: number;
  status: 'active' | 'used' | 'expired';
  issuedAt: string;
  scheme: string;
  schemeId?: string;
  shortLabel?: string;
}

export interface EligibilityCheck {
  step: string;
  status: 'pending' | 'checking' | 'success' | 'failed';
  label: string;
}

export interface Scheme {
  id: string;
  name: string;
  coverage: number;
  purpose: string;
  approvedVendors: string[];
  validityDays: number;
}

export interface RedemptionScenario {
  id: string;
  title: string;
  vendor: string;
  vendorType: string;
  amount: number;
  isVendorApproved: boolean;
  isPurposeMatch: boolean;
  resultType: 'success' | 'purpose_blocked' | 'vendor_blocked';
}

export interface AuditEntry {
  id: string;
  timestamp: string;
  action: string;
  status: 'completed' | 'pending';
  icon: 'check' | 'clock' | 'shield' | 'credit-card' | 'building';
}
