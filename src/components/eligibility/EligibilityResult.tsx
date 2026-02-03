import React from 'react';
import { CheckCircle, Shield, MapPin, Store, ChevronRight } from 'lucide-react';
import { Scheme } from '@/types/finternet';

interface EligibilityResultProps {
  scheme: Scheme;
  onApply: () => void;
}

const EligibilityResult: React.FC<EligibilityResultProps> = ({ scheme, onApply }) => {
  return (
    <div className="space-y-4 animate-slide-in-bottom">
      {/* Success Banner */}
      <div className="bg-success/10 border border-success/30 rounded-xl p-4 flex items-center gap-3">
        <div className="p-2 bg-success/20 rounded-full">
          <CheckCircle className="w-6 h-6 text-success" />
        </div>
        <div>
          <p className="text-sm font-semibold text-success">Eligible!</p>
          <p className="text-xs text-muted-foreground">
            You qualify for the following scheme
          </p>
        </div>
      </div>

      {/* Scheme Details */}
      <div className="section-card">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-primary" />
          <h3 className="text-base font-semibold text-foreground">{scheme.name}</h3>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Coverage Amount</span>
            <span className="text-lg font-bold text-primary">
              ₦{scheme.coverage.toLocaleString()}
            </span>
          </div>

          <div className="flex justify-between items-center py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Purpose</span>
            <span className="text-sm font-medium text-foreground">{scheme.purpose}</span>
          </div>

          <div className="py-2">
            <div className="flex items-center gap-2 mb-2">
              <Store className="w-4 h-4 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">Approved Vendors</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {scheme.approvedVendors.map((vendor, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-secondary rounded-full text-xs font-medium text-foreground"
                >
                  {vendor}
                </span>
              ))}
            </div>
          </div>

          <div className="flex justify-between items-center py-2">
            <span className="text-sm text-muted-foreground">Validity</span>
            <span className="text-sm font-medium text-foreground">
              {scheme.validityDays} days from issuance
            </span>
          </div>
        </div>
      </div>

      {/* Important Notice */}
      <div className="bg-primary/5 border border-primary/20 rounded-xl p-4">
        <p className="text-xs text-muted-foreground leading-relaxed">
          <strong className="text-foreground">Note:</strong> This voucher can only be used
          at registered pharmacies and medical stores for medical equipment purchases.
          It cannot be converted to cash.
        </p>
      </div>

      {/* Apply Button */}
      <button
        onClick={onApply}
        className="btn-primary w-full flex items-center justify-center gap-2"
      >
        <span>Apply for this scheme</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};

export default EligibilityResult;
