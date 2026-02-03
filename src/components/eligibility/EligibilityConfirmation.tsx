import React from 'react';
import { CheckCircle, Shield, ChevronRight } from 'lucide-react';
import { HealthScheme } from '@/types/finternet';

interface EligibilityConfirmationProps {
  selectedSchemes: HealthScheme[];
  onApply: () => void;
}

const EligibilityConfirmation: React.FC<EligibilityConfirmationProps> = ({ 
  selectedSchemes, 
  onApply 
}) => {
  const totalCoverage = selectedSchemes.reduce((sum, s) => sum + s.coverage, 0);

  return (
    <div className="animate-fade-in">
      {/* Success Header */}
      <div className="text-center mb-6">
        <div className="w-20 h-20 mx-auto mb-4 bg-success/10 rounded-full flex items-center justify-center">
          <CheckCircle className="w-10 h-10 text-success" />
        </div>
        <h2 className="text-xl font-bold text-success mb-2">
          You are eligible!
        </h2>
        <p className="text-sm text-muted-foreground">
          Your credentials have been verified. You qualify for the selected scheme{selectedSchemes.length > 1 ? 's' : ''}.
        </p>
      </div>

      {/* Scheme Details */}
      <div className="section-card mb-4">
        <div className="flex items-center gap-2 mb-4">
          <Shield className="w-5 h-5 text-primary" />
          <h3 className="text-base font-semibold text-foreground">Eligible Schemes</h3>
        </div>

        <div className="space-y-3">
          {selectedSchemes.map((scheme) => (
            <div 
              key={scheme.id}
              className="bg-success/5 border border-success/20 rounded-xl p-4"
            >
              <div className="flex items-start justify-between mb-2">
                <p className="text-sm font-semibold text-foreground">{scheme.name}</p>
                <span className="text-lg font-bold text-primary">
                  ₦{scheme.coverage.toLocaleString()}
                </span>
              </div>
              <div className="space-y-1">
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium">Purpose:</span> {scheme.purpose}
                </p>
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium">Validity:</span> {scheme.validityDays} days from issuance
                </p>
                <p className="text-xs text-muted-foreground">
                  <span className="font-medium">Vendors:</span> {scheme.approvedVendors.join(', ')}
                </p>
              </div>
            </div>
          ))}
        </div>

        {selectedSchemes.length > 1 && (
          <div className="mt-4 pt-4 border-t border-border flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Total Coverage</span>
            <span className="text-xl font-bold text-primary">
              ₦{totalCoverage.toLocaleString()}
            </span>
          </div>
        )}
      </div>

      {/* Apply Button */}
      <button
        onClick={onApply}
        className="btn-primary w-full flex items-center justify-center gap-2"
      >
        <span>Apply for {selectedSchemes.length > 1 ? 'these schemes' : 'this scheme'}</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};

export default EligibilityConfirmation;
