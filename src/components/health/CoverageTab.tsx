import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Shield, AlertCircle, ChevronRight, Gift, CheckCircle, Sparkles, Star } from 'lucide-react';
import { useWallet } from '@/context/WalletContext';
import { HealthScheme } from '@/types/finternet';

const availableSchemes: HealthScheme[] = [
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
  {
    id: 'scheme-7',
    name: 'Maternal & Child Health Support',
    description: 'Comprehensive care for expectant mothers and children under 5',
    coverage: 20000,
    purpose: 'Maternal and child health',
    approvedVendors: ['Hospitals', 'Maternity centers', 'Pediatric clinics'],
    validityDays: 365,
    eligibilityReason: null,
    isRecommended: false,
  },
];

const CoverageTab: React.FC = () => {
  const navigate = useNavigate();
  const { hasActiveHealthVoucher, vouchers } = useWallet();

  // Get ALL active health-related vouchers (both 'health' and 'chronic')
  const activeHealthVouchers = vouchers.filter(
    (v) => (v.type === 'health' || v.type === 'chronic') && v.status === 'active'
  );

  const eligibleSchemes = availableSchemes.filter(s => s.eligibilityReason);
  const otherSchemes = availableSchemes.filter(s => !s.eligibilityReason);

  return (
    <div className="space-y-4 p-4">
      {/* Current Coverage Status */}
      <div className="section-card">
        <div className="flex items-center gap-2 mb-3">
          <Shield className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Coverage Status</h3>
        </div>

        {!hasActiveHealthVoucher ? (
          <>
            <div className="bg-warning/10 border border-warning/30 rounded-lg p-4 flex items-start gap-3">
              <AlertCircle className="w-5 h-5 text-warning flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  No active government health benefit
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  You may be eligible for health schemes based on your verified credentials.
                </p>
              </div>
            </div>

            <button
              onClick={() => navigate('/eligibility-check')}
              className="btn-primary w-full mt-4 flex items-center justify-center gap-2"
            >
              <span>Check eligibility for health schemes</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </>
        ) : (
          <>
            <div className="bg-success/10 border border-success/30 rounded-lg p-4 flex items-start gap-3">
              <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-foreground">
                  {activeHealthVouchers.length} active health benefit{activeHealthVouchers.length > 1 ? 's' : ''} available
                </p>
                <p className="text-xs text-muted-foreground mt-1">
                  You have approved health vouchers ready to use.
                </p>
              </div>
            </div>

            {/* Display ALL active vouchers */}
            <div className="space-y-3 mt-4">
              {activeHealthVouchers.map((voucher) => (
                <div key={voucher.id} className="voucher-card">
                  <div className="relative z-10">
                    <div className="flex items-center gap-2 mb-3">
                      <Gift className="w-5 h-5" />
                      <span className="text-sm font-medium opacity-90">
                        Purpose-Bound Voucher
                      </span>
                    </div>
                    <p className="text-2xl font-bold mb-1">
                      ¤{(voucher.value - voucher.usedAmount).toLocaleString()}
                    </p>
                    <p className="text-sm opacity-90">{voucher.purpose}</p>
                    <p className="text-xs opacity-75 mt-2">
                      Valid until: {new Date(voucher.validUntil).toLocaleDateString('en-NG')}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="flex gap-2 mt-4">
              <button
                onClick={() => navigate('/voucher-use')}
                className="btn-primary flex-1 flex items-center justify-center gap-2"
              >
                <span>Use Voucher</span>
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                onClick={() => navigate('/eligibility-check')}
                className="btn-secondary flex-1 flex items-center justify-center gap-2"
              >
                <span>Check More</span>
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Profile-Driven Eligibility Section */}
      <div className="section-card">
        <div className="flex items-center gap-2 mb-2">
          <Sparkles className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">
            Government Health Schemes
          </h3>
        </div>
        <p className="text-xs text-muted-foreground mb-4">
          Based on your profile, you may be eligible for the following schemes
        </p>

        <div className="space-y-3">
          {eligibleSchemes.map((scheme) => (
            <div
              key={scheme.id}
              className={`rounded-xl p-4 border ${scheme.isRecommended
                ? 'bg-primary/5 border-primary/30'
                : 'bg-secondary/50 border-border'
                }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {scheme.isRecommended && (
                      <Star className="w-3.5 h-3.5 text-primary fill-primary" />
                    )}
                    <p className="text-sm font-semibold text-foreground">
                      {scheme.name}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {scheme.description}
                  </p>
                </div>
                <span className="text-xs px-2 py-1 bg-success/20 text-success rounded-full whitespace-nowrap">
                  Potentially eligible
                </span>
              </div>
              {scheme.eligibilityReason && (
                <div className="mt-2 pt-2 border-t border-border/50">
                  <p className="text-xs text-primary flex items-start gap-1">
                    <CheckCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                    {scheme.eligibilityReason}
                  </p>
                </div>
              )}
              <div className="flex items-center justify-between mt-3">
                <span className="text-xs text-muted-foreground">
                  Coverage: <span className="font-semibold text-foreground">¤{scheme.coverage.toLocaleString()}</span>
                </span>
                <span className="text-xs text-muted-foreground">
                  Valid: {scheme.validityDays} days
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Other Schemes */}
      {otherSchemes.length > 0 && (
        <div className="section-card">
          <h3 className="text-sm font-semibold text-foreground mb-3">
            Other Available Schemes
          </h3>
          <div className="space-y-2">
            {otherSchemes.map((scheme) => (
              <div key={scheme.id} className="bg-secondary/50 rounded-lg p-3 opacity-70">
                <p className="text-sm font-medium text-foreground">
                  {scheme.name}
                </p>
                <p className="text-xs text-muted-foreground">
                  {scheme.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default CoverageTab;
