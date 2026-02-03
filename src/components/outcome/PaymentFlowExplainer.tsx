import React from 'react';
import { Building, ArrowRight, Store, User, Banknote, XCircle } from 'lucide-react';

const PaymentFlowExplainer: React.FC = () => {
  return (
    <div className="section-card">
      <h3 className="text-sm font-semibold text-foreground mb-4">
        How Payment Flows Work
      </h3>

      {/* Key Point */}
      <div className="bg-warning/10 border border-warning/30 rounded-xl p-4 mb-4">
        <div className="flex items-center gap-2 mb-2">
          <XCircle className="w-5 h-5 text-warning" />
          <span className="text-sm font-semibold text-foreground">
            Voucher ≠ Cash
          </span>
        </div>
        <p className="text-xs text-muted-foreground">
          The voucher does not convert to cash for the beneficiary.
        </p>
      </div>

      {/* Flow Diagram */}
      <div className="space-y-4">
        {/* Step 1 */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
            <Building className="w-5 h-5 text-primary" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Government</p>
            <p className="text-xs text-muted-foreground">Issues purpose-bound voucher</p>
          </div>
        </div>

        <div className="flex justify-center">
          <ArrowRight className="w-5 h-5 text-muted-foreground" />
        </div>

        {/* Step 2 */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center flex-shrink-0">
            <User className="w-5 h-5 text-accent" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Vincent (Beneficiary)</p>
            <p className="text-xs text-muted-foreground">Uses voucher at approved vendor</p>
          </div>
        </div>

        <div className="flex justify-center">
          <ArrowRight className="w-5 h-5 text-muted-foreground" />
        </div>

        {/* Step 3 */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-success/10 flex items-center justify-center flex-shrink-0">
            <Store className="w-5 h-5 text-success" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Approved Provider</p>
            <p className="text-xs text-muted-foreground">Delivers medical equipment</p>
          </div>
        </div>

        <div className="flex justify-center">
          <ArrowRight className="w-5 h-5 text-muted-foreground" />
        </div>

        {/* Step 4 */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-finternet-gold/10 flex items-center justify-center flex-shrink-0">
            <Banknote className="w-5 h-5 text-finternet-gold" />
          </div>
          <div className="flex-1">
            <p className="text-sm font-medium text-foreground">Settlement</p>
            <p className="text-xs text-muted-foreground">
              Government pays provider after redemption
            </p>
          </div>
        </div>
      </div>

      {/* Summary */}
      <div className="mt-4 pt-4 border-t border-border">
        <p className="text-xs text-muted-foreground text-center">
          Vincent never receives cash. The provider receives payment from the government
          after verifying the transaction.
        </p>
      </div>
    </div>
  );
};

export default PaymentFlowExplainer;
