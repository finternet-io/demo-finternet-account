import { HealthScheme } from '@/types/finternet';

export const healthSchemes: HealthScheme[] = [
  {
    id: 'scheme-1',
    name: 'Medical Equipment Support Scheme',
    description: 'Coverage for essential medical devices and home monitoring equipment',
    coverage: 10000,
    purpose: 'Medical equipment only',
    approvedVendors: ['Registered pharmacies', 'Medical stores'],
    validityDays: 30,
    eligibilityReason: 'Recommended based on your doctor\'s advice for home BP monitoring',
    isRecommended: true,
  },
  {
    id: 'scheme-2',
    name: 'Chronic Disease Support Scheme',
    description: 'Ongoing support for management of chronic health conditions',
    coverage: 15000,
    purpose: 'Chronic disease management',
    approvedVendors: ['Hospitals', 'Clinics', 'Pharmacies'],
    validityDays: 90,
    eligibilityReason: 'Your hypertension diagnosis qualifies you for ongoing support',
    isRecommended: true,
  },
  {
    id: 'scheme-3',
    name: 'Diagnostic & Lab Test Assistance',
    description: 'Coverage for laboratory tests and diagnostic procedures',
    coverage: 8000,
    purpose: 'Diagnostic tests only',
    approvedVendors: ['Approved diagnostic centers', 'Hospital labs'],
    validityDays: 60,
    eligibilityReason: 'Regular monitoring advised per your treatment plan',
    isRecommended: false,
  },
  {
    id: 'scheme-4',
    name: 'Essential Medicines Subsidy',
    description: 'Subsidized access to essential prescription medications',
    coverage: 5000,
    purpose: 'Prescription medicines only',
    approvedVendors: ['Licensed pharmacies'],
    validityDays: 30,
    eligibilityReason: 'Supports your ongoing medication requirements',
    isRecommended: false,
  },
  {
    id: 'scheme-5',
    name: 'Emergency Medical Fund',
    description: 'Emergency coverage for unexpected medical situations',
    coverage: 25000,
    purpose: 'Emergency treatment',
    approvedVendors: ['Hospitals', 'Emergency centers'],
    validityDays: 365,
    eligibilityReason: 'Available as safety net coverage',
    isRecommended: false,
  },
  {
    id: 'scheme-6',
    name: 'Primary & Preventive Care Coverage',
    description: 'Routine checkups, vaccinations, and preventive screenings',
    coverage: 7500,
    purpose: 'Preventive care',
    approvedVendors: ['Primary health centers', 'Clinics'],
    validityDays: 180,
    eligibilityReason: 'Regular health monitoring recommended',
    isRecommended: false,
  },
];

export const getEligibleSchemes = (activeSchemeIds: string[] = []): HealthScheme[] => {
  return healthSchemes.filter(s => s.eligibilityReason && !activeSchemeIds.includes(s.id));
};
