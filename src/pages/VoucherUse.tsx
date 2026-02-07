import React, { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import MobileLayout from '@/components/layout/MobileLayout';
import VoucherScenarioCard from '@/components/voucher/VoucherScenarioCard';
import RedemptionResult from '@/components/voucher/RedemptionResult';
import { useWallet } from '@/context/WalletContext';
import { RedemptionScenario } from '@/types/finternet';
import { Gift, AlertCircle } from 'lucide-react';

// Scenarios for health voucher
const healthScenarios: RedemptionScenario[] = [
  {
    id: 'scenario-1',
    title: 'Buy BP Monitor',
    vendor: 'HealthFirst Pharmacy (Approved Medical Store)',
    vendorType: 'medical',
    amount: 5000,
    isVendorApproved: true,
    isPurposeMatch: true,
    resultType: 'success',
  },
  {
    id: 'scenario-2',
    title: 'Buy Groceries',
    vendor: 'MegaMart Supermarket',
    vendorType: 'supermarket',
    amount: 3000,
    isVendorApproved: false,
    isPurposeMatch: false,
    resultType: 'purpose_blocked',
  },
  {
    id: 'scenario-3',
    title: 'Buy Electronics',
    vendor: 'TechZone Electronics Shop',
    vendorType: 'electronics',
    amount: 4000,
    isVendorApproved: false,
    isPurposeMatch: false,
    resultType: 'vendor_blocked',
  },
];

// Scenarios for chronic disease voucher
const chronicScenarios: RedemptionScenario[] = [
  {
    id: 'scenario-1',
    title: 'Buy Cancer Medication',
    vendor: 'AIIMS Hospital Pharmacy (Approved Hospital)',
    vendorType: 'medical',
    amount: 15000,
    isVendorApproved: true,
    isPurposeMatch: true,
    resultType: 'success',
  },
  {
    id: 'scenario-2',
    title: 'Buy Groceries',
    vendor: 'MegaMart Supermarket',
    vendorType: 'supermarket',
    amount: 3000,
    isVendorApproved: false,
    isPurposeMatch: false,
    resultType: 'purpose_blocked',
  },
  {
    id: 'scenario-3',
    title: 'Buy Electronics',
    vendor: 'TechZone Electronics Shop',
    vendorType: 'electronics',
    amount: 4000,
    isVendorApproved: false,
    isPurposeMatch: false,
    resultType: 'vendor_blocked',
  },
];

const VoucherUse: React.FC = () => {
  const navigate = useNavigate();
  const { voucherId } = useParams<{ voucherId: string }>();
  const { vouchers } = useWallet();
  const [selectedScenario, setSelectedScenario] = useState<RedemptionScenario | null>(null);
  const [showResult, setShowResult] = useState(false);

  // Find the specific voucher by ID, or fall back to first active voucher
  const activeVoucher = voucherId
    ? vouchers.find((v) => v.id === voucherId && v.status === 'active')
    : vouchers.find((v) => v.status === 'active');
  const voucherBalance = activeVoucher ? activeVoucher.value - activeVoucher.usedAmount : 0;

  // Select appropriate scenarios based on voucher type
  const scenarios = activeVoucher?.type === 'chronic' ? chronicScenarios : healthScenarios;

  const handleSelectScenario = (scenario: RedemptionScenario) => {
    setSelectedScenario(scenario);

    // Simulate processing (no actual balance changes - this is just a demo)
    setTimeout(() => {
      setShowResult(true);
    }, 1000);
  };

  const handleTryAnother = () => {
    setSelectedScenario(null);
    setShowResult(false);
  };

  const handleComplete = () => {
    navigate('/outcome');
  };

  if (!activeVoucher) {
    return (
      <MobileLayout title="Use Voucher" showBack>
        <div className="screen-padding">
          <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
            <div className="w-16 h-16 bg-warning/10 rounded-full flex items-center justify-center mb-4">
              <AlertCircle className="w-8 h-8 text-warning" />
            </div>
            <h2 className="text-lg font-semibold text-foreground mb-2">
              No Active Voucher
            </h2>
            <p className="text-sm text-muted-foreground mb-6">
              You need to apply for and receive a voucher first.
            </p>
            <button onClick={() => navigate('/health')} className="btn-primary">
              Go to Health Section
            </button>
          </div>
        </div>
      </MobileLayout>
    );
  }

  return (
    <MobileLayout title="Voucher Usage Simulator" showBack showNav={false}>
      <div className="screen-padding">
        {!showResult ? (
          <div className="animate-fade-in">
            {/* Current Voucher */}
            <div className="voucher-card mb-6">
              <div className="relative z-10">
                <div className="flex items-center gap-2 mb-2">
                  <Gift className="w-5 h-5" />
                  <span className="text-sm opacity-90">Active Voucher</span>
                </div>
                <p className="text-2xl font-bold">¤{voucherBalance.toLocaleString()}</p>
                <p className="text-sm opacity-90">{activeVoucher.purpose}</p>
              </div>
            </div>

            {/* Scenario Selection */}
            <div className="mb-4">
              <h2 className="text-base font-semibold text-foreground mb-2">
                Test Redemption Scenarios
              </h2>
              <p className="text-sm text-muted-foreground">
                Select a scenario to see how the purpose-bound voucher works.
              </p>
            </div>

            <div className="space-y-3">
              {scenarios.map((scenario) => (
                <VoucherScenarioCard
                  key={scenario.id}
                  scenario={scenario}
                  onSelect={() => handleSelectScenario(scenario)}
                  disabled={selectedScenario !== null}
                />
              ))}
            </div>

            {selectedScenario && !showResult && (
              <div className="fixed inset-0 bg-background/80 flex items-center justify-center z-50">
                <div className="text-center">
                  <div className="w-16 h-16 mx-auto mb-4">
                    <div className="w-full h-full border-4 border-primary rounded-full border-t-transparent animate-spin" />
                  </div>
                  <p className="text-sm text-muted-foreground">Processing transaction...</p>
                </div>
              </div>
            )}
          </div>
        ) : (
          selectedScenario && (
            <RedemptionResult
              scenario={selectedScenario}
              voucherBalance={voucherBalance}
              onTryAnother={handleTryAnother}
              onComplete={handleComplete}
            />
          )
        )}
      </div>
    </MobileLayout>
  );
};

export default VoucherUse;
