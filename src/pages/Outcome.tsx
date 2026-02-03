import React from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/layout/MobileLayout';
import PaymentFlowExplainer from '@/components/outcome/PaymentFlowExplainer';
import AuditTrail from '@/components/outcome/AuditTrail';
import { useWallet } from '@/context/WalletContext';
import { CheckCircle, Shield, Wallet, Heart, RefreshCcw } from 'lucide-react';

const Outcome: React.FC = () => {
  const navigate = useNavigate();
  const { auditTrail, bankBalance, walletBalance, vouchers } = useWallet();

  const activeVoucher = vouchers.find((v) => v.type === 'health');
  const remainingVoucherBalance = activeVoucher
    ? activeVoucher.value - activeVoucher.usedAmount
    : 0;

  return (
    <MobileLayout title="Summary" showBack showNav={false}>
      <div className="screen-padding space-y-4">
        {/* Success Banner */}
        <div className="bg-success/10 border border-success/30 rounded-xl p-4 text-center animate-scale-in">
          <div className="w-16 h-16 mx-auto mb-3 bg-success/20 rounded-full flex items-center justify-center">
            <CheckCircle className="w-8 h-8 text-success" />
          </div>
          <h2 className="text-lg font-bold text-success mb-1">
            Benefit Used Correctly!
          </h2>
          <p className="text-sm text-muted-foreground">
            Care delivered without misuse.
          </p>
        </div>

        {/* Outcome Summary */}
        <div className="section-card">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <Heart className="w-4 h-4 text-primary" />
            What Happened
          </h3>
          
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-success" />
              <span className="text-sm text-foreground">Medical equipment purchased</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
              <CheckCircle className="w-5 h-5 text-success" />
              <span className="text-sm text-foreground">Voucher used correctly</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-secondary/50 rounded-lg">
              <Shield className="w-5 h-5 text-success" />
              <span className="text-sm text-foreground">Misuse automatically blocked</span>
            </div>
          </div>
        </div>

        {/* Balance Summary */}
        <div className="section-card">
          <h3 className="text-sm font-semibold text-foreground mb-4 flex items-center gap-2">
            <Wallet className="w-4 h-4 text-primary" />
            Your Balances (Unchanged)
          </h3>
          
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-secondary/50 rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground mb-1">Bank</p>
              <p className="text-lg font-bold text-foreground">¤{bankBalance}</p>
            </div>
            <div className="bg-secondary/50 rounded-lg p-3 text-center">
              <p className="text-xs text-muted-foreground mb-1">Wallet</p>
              <p className="text-lg font-bold text-foreground">¤{walletBalance}</p>
            </div>
          </div>
          
          {activeVoucher && (
            <div className="mt-3 p-3 bg-accent/10 rounded-lg text-center">
              <p className="text-xs text-muted-foreground mb-1">Remaining Voucher</p>
              <p className="text-lg font-bold text-accent">
                ¤{remainingVoucherBalance.toLocaleString()}
              </p>
            </div>
          )}
        </div>

        {/* Payment Flow */}
        <PaymentFlowExplainer />

        {/* Audit Trail */}
        <AuditTrail entries={auditTrail} />

        {/* Key Principles */}
        <div className="section-card">
          <h3 className="text-sm font-semibold text-foreground mb-3">
            Key Principles
          </h3>
          <ul className="space-y-2 text-sm text-muted-foreground">
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              User controls data and consent
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Credentials enable eligibility, not money
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Vouchers are purpose-bound
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              System blocks misuse automatically
            </li>
            <li className="flex items-start gap-2">
              <span className="text-primary">•</span>
              Clear visibility for user
            </li>
          </ul>
        </div>

        {/* Actions */}
        <div className="space-y-3 pb-4">
          <button
            onClick={() => {
              // Reset and start over
              window.location.href = '/';
            }}
            className="btn-primary w-full flex items-center justify-center gap-2"
          >
            <RefreshCcw className="w-4 h-4" />
            <span>Start Demo Again</span>
          </button>
          <button onClick={() => navigate('/')} className="btn-secondary w-full">
            Back to Home
          </button>
        </div>
      </div>
    </MobileLayout>
  );
};

export default Outcome;
