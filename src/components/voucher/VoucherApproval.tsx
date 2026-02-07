import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, Gift, Sparkles } from 'lucide-react';
import { useWallet } from '@/context/WalletContext';
import { Voucher, AuditEntry } from '@/types/finternet';

interface VoucherApprovalProps {
  scheme: {
    id: string;
    name: string;
    coverage: number;
    purpose: string;
    approvedVendors: string[];
    validityDays: number;
  };
}

const VoucherApproval: React.FC<VoucherApprovalProps> = ({ scheme }) => {
  const navigate = useNavigate();
  const { addVoucher, addAuditEntry } = useWallet();
  const [stage, setStage] = useState<'approving' | 'approved' | 'issued'>('approving');

  useEffect(() => {
    const timer1 = setTimeout(() => setStage('approved'), 1500);
    const timer2 = setTimeout(() => {
      setStage('issued');

      // Create voucher
      const validUntil = new Date();
      validUntil.setDate(validUntil.getDate() + scheme.validityDays);

      // Determine voucher type based on scheme
      const isChronicScheme = scheme.name.toLowerCase().includes('chronic');
      const voucherType = isChronicScheme ? 'chronic' : 'health';
      const label = isChronicScheme
        ? `Chronic Disease Voucher – ${scheme.purpose}`
        : `Health Voucher – ${scheme.purpose}`;

      const newVoucher: Voucher = {
        id: `voucher-${Date.now()}`,
        type: voucherType,
        value: scheme.coverage,
        currency: '¤',
        purpose: scheme.purpose,
        validUntil: validUntil.toISOString(),
        validityDays: scheme.validityDays,
        approvedVendors: scheme.approvedVendors,
        usedAmount: 0,
        status: 'active',
        issuedAt: new Date().toISOString(),
        scheme: scheme.name,
        shortLabel: label,
      };

      addVoucher(newVoucher);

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
          action: 'Scheme approved',
          status: 'completed',
          icon: 'shield',
        },
        {
          id: `audit-3-${Date.now()}`,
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
  }, [scheme, addVoucher, addAuditEntry]);

  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] p-6">
      {stage === 'approving' && (
        <div className="text-center animate-fade-in">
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
      )}

      {stage === 'approved' && (
        <div className="text-center animate-scale-in">
          <div className="relative w-24 h-24 mx-auto mb-6">
            <div className="absolute inset-0 bg-success/20 rounded-full animate-pulse-ring" />
            <div className="absolute inset-0 flex items-center justify-center bg-success rounded-full">
              <CheckCircle className="w-12 h-12 text-white" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-success mb-2">
            Scheme Approved!
          </h2>
          <p className="text-sm text-muted-foreground">
            Generating your purpose-bound voucher...
          </p>
        </div>
      )}

      {stage === 'issued' && (
        <div className="w-full animate-slide-in-bottom">
          <div className="text-center mb-6">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 rounded-full mb-4">
              <Sparkles className="w-4 h-4 text-success" />
              <span className="text-sm font-medium text-success">Voucher Issued!</span>
            </div>
          </div>

          {/* Voucher Card */}
          <div className="voucher-card mb-6">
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
                <p><strong>Purpose:</strong> {scheme.purpose}</p>
                <p><strong>Validity:</strong> {scheme.validityDays} days</p>
                <p><strong>Vendors:</strong> {scheme.approvedVendors.join(', ')}</p>
              </div>
            </div>
          </div>

          {/* Info */}
          <div className="bg-secondary rounded-xl p-4 mb-6">
            <p className="text-sm text-muted-foreground text-center">
              This voucher has been added to your <strong className="text-foreground">Wallet</strong> and
              <strong className="text-foreground"> Health Entitlements</strong>.
            </p>
          </div>

          {/* Actions */}
          <div className="space-y-3">
            <button
              onClick={() => navigate('/voucher-use')}
              className="btn-primary w-full"
            >
              Use Voucher Now
            </button>
            <button
              onClick={() => navigate('/')}
              className="btn-secondary w-full"
            >
              Back to Home
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default VoucherApproval;
