import React, { useEffect, useState, useRef } from 'react';
import { CheckCircle, Gift, Sparkles, CheckSquare, XSquare, ChevronRight } from 'lucide-react';
import { HealthScheme } from '@/types/finternet';
import { useWallet } from '@/context/WalletContext';
import { Voucher, AuditEntry } from '@/types/finternet';

interface ApprovalResultProps {
  selectedSchemes: HealthScheme[];
  onUseVoucher: () => void;
  onBackToHome: () => void;
}

const ApprovalResult: React.FC<ApprovalResultProps> = ({
  selectedSchemes,
  onUseVoucher,
  onBackToHome
}) => {
  const { addVoucher, addAuditEntry } = useWallet();
  const [stage, setStage] = useState<'processing' | 'approved' | 'complete'>('processing');
  const hasProcessed = useRef(false);

  // For demo, we'll issue the first (most recommended) scheme as the primary voucher
  const primaryScheme = selectedSchemes[0];
  const totalCoverage = selectedSchemes.reduce((sum, s) => sum + s.coverage, 0);

  useEffect(() => {
    if (hasProcessed.current) return;
    hasProcessed.current = true;

    const timer1 = setTimeout(() => setStage('approved'), 1500);
    const timer2 = setTimeout(() => {
      setStage('complete');

      // Create voucher for each selected scheme
      selectedSchemes.forEach((scheme, index) => {
        const validUntil = new Date();
        validUntil.setDate(validUntil.getDate() + scheme.validityDays);

        // Determine voucher type based on scheme
        const isChronicScheme = scheme.name.toLowerCase().includes('chronic');
        const voucherType = isChronicScheme ? 'chronic' : 'health';
        const label = isChronicScheme
          ? `Chronic Disease Voucher – ${scheme.purpose}`
          : `Health Voucher – ${scheme.purpose}`;

        const newVoucher: Voucher = {
          id: `voucher-${Date.now()}-${index}`,
          type: voucherType,
          value: scheme.coverage,
          currency: '¤',
          purpose: scheme.purpose,
          validUntil: validUntil.toISOString(),
          approvedVendors: scheme.approvedVendors,
          usedAmount: 0,
          status: 'active',
          issuedAt: new Date().toISOString(),
          scheme: scheme.name,
          schemeId: scheme.id,
          shortLabel: label,
        };

        addVoucher(newVoucher);
      });

      // Add audit entries
      const auditEntries: AuditEntry[] = [
        {
          id: `audit-1-${Date.now()}`,
          timestamp: new Date().toISOString(),
          action: 'Eligibility checked',
          status: 'completed',
          icon: 'check',
        },
        {
          id: `audit-2-${Date.now()}`,
          timestamp: new Date().toISOString(),
          action: 'Consent verified',
          status: 'completed',
          icon: 'shield',
        },
        {
          id: `audit-3-${Date.now()}`,
          timestamp: new Date().toISOString(),
          action: 'Scheme approved',
          status: 'completed',
          icon: 'shield',
        },
        {
          id: `audit-4-${Date.now()}`,
          timestamp: new Date().toISOString(),
          action: 'Voucher issued',
          status: 'completed',
          icon: 'credit-card',
        },
      ];

      auditEntries.forEach(addAuditEntry);
    }, 2500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
    };
  }, [selectedSchemes, addVoucher, addAuditEntry]);

  const dos = [
    'Use at registered pharmacies and medical stores',
    'Purchase medical equipment as per voucher purpose',
    'Complete purchase within validity period',
    'Keep receipt for your records',
  ];

  const donts = [
    'Cannot be used for non-medical purchases',
    'Cannot be converted to cash',
    'Cannot be used at unapproved vendors',
    'Cannot be transferred to another person',
  ];

  if (stage === 'processing') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh]">
        <div className="relative w-20 h-20 mx-auto mb-6">
          <div className="absolute inset-0 border-4 border-primary/30 rounded-full" />
          <div className="absolute inset-0 border-4 border-primary rounded-full border-t-transparent animate-spin" />
        </div>
        <h2 className="text-xl font-semibold text-foreground mb-2">
          Processing Application
        </h2>
        <p className="text-sm text-muted-foreground">
          Please wait while we process your request...
        </p>
      </div>
    );
  }

  if (stage === 'approved') {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] animate-scale-in">
        <div className="relative w-24 h-24 mx-auto mb-6">
          <div className="absolute inset-0 bg-success/20 rounded-full animate-pulse-ring" />
          <div className="absolute inset-0 flex items-center justify-center bg-success rounded-full">
            <CheckCircle className="w-12 h-12 text-white" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-success mb-2">
          Application Approved!
        </h2>
        <p className="text-sm text-muted-foreground">
          Generating your purpose-bound voucher...
        </p>
      </div>
    );
  }

  // Get scheme-specific do's and don'ts
  const getSchemeDos = (scheme: HealthScheme) => {
    const baseDos = [
      `Use at ${scheme.approvedVendors.join(' or ')}`,
      `Complete purchase within ${scheme.validityDays} days`,
      'Keep receipt for your records',
    ];

    if (scheme.purpose.toLowerCase().includes('equipment')) {
      baseDos.push('Purchase medical equipment as per voucher purpose');
    } else if (scheme.purpose.toLowerCase().includes('chronic')) {
      baseDos.push('Use for chronic disease management expenses');
    } else if (scheme.purpose.toLowerCase().includes('diagnostic')) {
      baseDos.push('Use for laboratory tests and diagnostic procedures');
    } else if (scheme.purpose.toLowerCase().includes('medicine')) {
      baseDos.push('Use for prescribed medications only');
    } else {
      baseDos.push('Use for approved medical expenses');
    }

    return baseDos;
  };

  const getSchemeDonts = (scheme: HealthScheme) => {
    return [
      'Cannot be used for non-medical purchases',
      'Cannot be converted to cash',
      `Cannot be used at unapproved vendors`,
      'Cannot be transferred to another person',
    ];
  };

  return (
    <div className="animate-slide-in-bottom">
      {/* Success Header */}
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 rounded-full mb-4">
          <Sparkles className="w-4 h-4 text-success" />
          <span className="text-sm font-medium text-success">
            {selectedSchemes.length} Benefit{selectedSchemes.length > 1 ? 's' : ''} Approved!
          </span>
        </div>
        <p className="text-sm text-muted-foreground">
          Total Coverage: <span className="font-bold text-foreground">¤{totalCoverage.toLocaleString()}</span>
        </p>
      </div>

      {/* Show each voucher with its do's and don'ts */}
      <div className="space-y-6">
        {selectedSchemes.map((scheme, index) => (
          <div key={scheme.id} className="space-y-4">
            {/* Voucher number indicator */}
            {selectedSchemes.length > 1 && (
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 bg-primary text-white rounded-full text-xs flex items-center justify-center font-bold">
                  {index + 1}
                </span>
                <span className="text-sm font-medium text-foreground">of {selectedSchemes.length} vouchers</span>
              </div>
            )}

            {/* Voucher Card */}
            <div className="voucher-card">
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Gift className="w-5 h-5" />
                    <span className="text-sm font-medium opacity-90">
                      Purpose-Bound Health Voucher
                    </span>
                  </div>
                  <span className="px-2 py-1 bg-white/20 rounded-full text-xs">
                    Active
                  </span>
                </div>

                <p className="text-3xl font-bold mb-2">
                  ¤{scheme.coverage.toLocaleString()}
                </p>

                <div className="space-y-2 text-sm opacity-90">
                  <p><strong>Scheme:</strong> {scheme.name}</p>
                  <p><strong>Purpose:</strong> {scheme.purpose}</p>
                  <p><strong>Validity:</strong> {scheme.validityDays} days</p>
                  <p><strong>Valid at:</strong> {scheme.approvedVendors.join(', ')}</p>
                </div>
              </div>
            </div>

            {/* Do's and Don'ts for this voucher */}
            <div className="grid grid-cols-2 gap-3">
              <div className="section-card">
                <div className="flex items-center gap-2 mb-3">
                  <CheckSquare className="w-4 h-4 text-success" />
                  <h3 className="text-sm font-semibold text-foreground">Do's</h3>
                </div>
                <ul className="space-y-2">
                  {getSchemeDos(scheme).map((item, idx) => (
                    <li key={idx} className="text-xs text-muted-foreground flex items-start gap-1">
                      <CheckCircle className="w-3 h-3 text-success mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="section-card">
                <div className="flex items-center gap-2 mb-3">
                  <XSquare className="w-4 h-4 text-destructive" />
                  <h3 className="text-sm font-semibold text-foreground">Don'ts</h3>
                </div>
                <ul className="space-y-2">
                  {getSchemeDonts(scheme).map((item, idx) => (
                    <li key={idx} className="text-xs text-muted-foreground flex items-start gap-1">
                      <XSquare className="w-3 h-3 text-destructive mt-0.5 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Separator between vouchers */}
            {index < selectedSchemes.length - 1 && (
              <div className="border-t border-border my-4" />
            )}
          </div>
        ))}
      </div>

      {/* Wallet Update Notice */}
      <div className="bg-secondary rounded-xl p-4 my-6">
        <p className="text-sm text-muted-foreground text-center">
          {selectedSchemes.length > 1 ? 'These vouchers have' : 'This voucher has'} been added to your <strong className="text-foreground">Wallet</strong> and
          <strong className="text-foreground"> Health Entitlements</strong>.
        </p>
      </div>

      {/* Actions */}
      <div className="space-y-3">
        <button
          onClick={onUseVoucher}
          className="btn-primary w-full flex items-center justify-center gap-2"
        >
          <span>Use Voucher Now</span>
          <ChevronRight className="w-4 h-4" />
        </button>
        <button
          onClick={onBackToHome}
          className="btn-secondary w-full"
        >
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default ApprovalResult;
