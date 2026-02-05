import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/layout/MobileLayout';
import EligibilitySteps from '@/components/eligibility/EligibilitySteps';
import SchemeSelectionStep from '@/components/eligibility/SchemeSelectionStep';
import ConsentStep from '@/components/eligibility/ConsentStep';
import EligibilityConfirmation from '@/components/eligibility/EligibilityConfirmation';
import ApprovalResult from '@/components/eligibility/ApprovalResult';
import { HealthScheme } from '@/types/finternet';
import { getEligibleSchemes } from '@/data/healthSchemes';
import { useWallet } from '@/context/WalletContext';

type FlowStage = 'checking' | 'scheme-selection' | 'consent' | 'confirmation' | 'approval';

const EligibilityCheck: React.FC = () => {
  const navigate = useNavigate();
  const { vouchers } = useWallet();
  const [stage, setStage] = useState<FlowStage>('checking');
  const [eligibleSchemes, setEligibleSchemes] = useState<HealthScheme[]>([]);
  const [selectedSchemes, setSelectedSchemes] = useState<HealthScheme[]>([]);

  const handleCheckComplete = () => {
    // Get active voucher scheme IDs to filter them out
    const activeSchemeIds = vouchers
      .filter(v => v.status === 'active' && v.schemeId)
      .map(v => v.schemeId as string);
    setEligibleSchemes(getEligibleSchemes(activeSchemeIds));
    setStage('scheme-selection');
  };

  const handleSchemeSelection = (schemes: HealthScheme[]) => {
    setSelectedSchemes(schemes);
    setStage('consent');
  };

  const handleConsentComplete = () => {
    setStage('confirmation');
  };

  const handleApply = () => {
    setStage('approval');
  };

  const handleApprovalComplete = () => {
    navigate('/voucher-use');
  };

  const handleBackToHome = () => {
    navigate('/');
  };

  const getTitle = () => {
    switch (stage) {
      case 'checking': return 'Eligibility Check';
      case 'scheme-selection': return 'Select Schemes';
      case 'consent': return 'Consent Required';
      case 'confirmation': return 'Confirm Eligibility';
      case 'approval': return 'Application Status';
      default: return 'Eligibility Check';
    }
  };

  return (
    <MobileLayout title={getTitle()} showBack showNav={false}>
      <div className="screen-padding">
        {stage === 'checking' && (
          <div className="animate-fade-in">
            <div className="text-center mb-6">
              <h2 className="text-lg font-semibold text-foreground mb-2">
                Checking Eligibility
              </h2>
              <p className="text-sm text-muted-foreground">
                Verifying your credentials with national health schemes...
              </p>
            </div>
            <EligibilitySteps onComplete={handleCheckComplete} />
          </div>
        )}

        {stage === 'scheme-selection' && (
          <SchemeSelectionStep
            schemes={eligibleSchemes}
            onContinue={handleSchemeSelection}
          />
        )}

        {stage === 'consent' && (
          <ConsentStep
            selectedSchemes={selectedSchemes}
            onConsent={handleConsentComplete}
          />
        )}

        {stage === 'confirmation' && (
          <EligibilityConfirmation
            selectedSchemes={selectedSchemes}
            onApply={handleApply}
          />
        )}

        {stage === 'approval' && (
          <ApprovalResult
            selectedSchemes={selectedSchemes}
            onUseVoucher={handleApprovalComplete}
            onBackToHome={handleBackToHome}
          />
        )}
      </div>
    </MobileLayout>
  );
};

export default EligibilityCheck;
