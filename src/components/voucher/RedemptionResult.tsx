import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle, XCircle, AlertTriangle, ArrowRight } from 'lucide-react';
import { RedemptionScenario } from '@/types/finternet';

interface RedemptionResultProps {
  scenario: RedemptionScenario;
  voucherBalance: number;
  onTryAnother: () => void;
  onComplete: () => void;
}

const RedemptionResult: React.FC<RedemptionResultProps> = ({
  scenario,
  voucherBalance,
  onTryAnother,
  onComplete,
}) => {
  const navigate = useNavigate();
  const isSuccess = scenario.resultType === 'success';
  const isPurposeBlocked = scenario.resultType === 'purpose_blocked';
  const isVendorBlocked = scenario.resultType === 'vendor_blocked';

  return (
    <div className="animate-scale-in">
      {/* Result Icon */}
      <div className="flex justify-center mb-6">
        <div
          className={`w-20 h-20 rounded-full flex items-center justify-center ${
            isSuccess ? 'bg-success/10' : 'bg-destructive/10'
          }`}
        >
          {isSuccess ? (
            <CheckCircle className="w-10 h-10 text-success" />
          ) : (
            <XCircle className="w-10 h-10 text-destructive" />
          )}
        </div>
      </div>

      {/* Result Message */}
      <div className="text-center mb-6">
        {isSuccess && (
          <>
            <h2 className="text-xl font-bold text-success mb-2">
              Voucher Successfully Redeemed!
            </h2>
            <p className="text-sm text-muted-foreground">
              Your purchase of ₦{scenario.amount.toLocaleString()} has been processed.
            </p>
          </>
        )}

        {isPurposeBlocked && (
          <>
            <h2 className="text-xl font-bold text-destructive mb-2">
              Transaction Blocked
            </h2>
            <p className="text-sm text-muted-foreground">
              This voucher can only be used for medical equipment.
            </p>
          </>
        )}

        {isVendorBlocked && (
          <>
            <h2 className="text-xl font-bold text-destructive mb-2">
              Vendor Not Approved
            </h2>
            <p className="text-sm text-muted-foreground">
              This vendor is not registered for this voucher scheme.
            </p>
          </>
        )}
      </div>

      {/* Transaction Details */}
      <div className="section-card mb-6">
        <h3 className="text-sm font-semibold text-foreground mb-3">Transaction Details</h3>
        
        <div className="space-y-2">
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Item</span>
            <span className="text-sm font-medium text-foreground">{scenario.title}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Vendor</span>
            <span className="text-sm font-medium text-foreground">{scenario.vendor}</span>
          </div>
          <div className="flex justify-between py-2 border-b border-border">
            <span className="text-sm text-muted-foreground">Amount</span>
            <span className="text-sm font-medium text-foreground">
              ₦{scenario.amount.toLocaleString()}
            </span>
          </div>
          <div className="flex justify-between py-2">
            <span className="text-sm text-muted-foreground">Status</span>
            <span
              className={`text-sm font-medium ${
                isSuccess ? 'text-success' : 'text-destructive'
              }`}
            >
              {isSuccess ? 'Completed' : 'Blocked'}
            </span>
          </div>
        </div>
      </div>

      {/* Remaining Balance (for success) */}
      {isSuccess && (
        <div className="bg-success/10 border border-success/30 rounded-xl p-4 mb-6">
          <div className="flex justify-between items-center">
            <span className="text-sm text-muted-foreground">Remaining Voucher Balance</span>
            <span className="text-lg font-bold text-success">
              ₦{(voucherBalance - scenario.amount).toLocaleString()}
            </span>
          </div>
        </div>
      )}

      {/* Block Reason (for failures) */}
      {!isSuccess && (
        <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-4 mb-6">
          <div className="flex items-start gap-3">
            <AlertTriangle className="w-5 h-5 text-destructive flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-foreground">Why was this blocked?</p>
              <p className="text-xs text-muted-foreground mt-1">
                {isPurposeBlocked
                  ? 'Purpose-bound vouchers can only be used for their designated purpose. This ensures benefits are used as intended.'
                  : 'Only registered and approved vendors can accept this voucher. This protects against fraud and ensures quality service.'}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* No money deducted notice */}
      {!isSuccess && (
        <div className="bg-secondary rounded-xl p-4 mb-6 text-center">
          <p className="text-sm text-muted-foreground">
            <strong className="text-foreground">No money was deducted.</strong> Your voucher
            balance remains unchanged.
          </p>
        </div>
      )}

      {/* Actions */}
      <div className="space-y-3">
        {isSuccess ? (
          <button onClick={onComplete} className="btn-primary w-full flex items-center justify-center gap-2">
            <span>View Final Summary</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        ) : (
          <button onClick={onTryAnother} className="btn-primary w-full">
            Try Another Scenario
          </button>
        )}
        <button onClick={() => navigate('/')} className="btn-secondary w-full">
          Back to Home
        </button>
      </div>
    </div>
  );
};

export default RedemptionResult;
