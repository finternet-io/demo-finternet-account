import React from 'react';
import { Store, ShoppingBag, Tv, CheckCircle, XCircle } from 'lucide-react';
import { RedemptionScenario } from '@/types/finternet';

interface VoucherScenarioCardProps {
  scenario: RedemptionScenario;
  onSelect: () => void;
  disabled?: boolean;
}

const iconMap = {
  'medical': Store,
  'supermarket': ShoppingBag,
  'electronics': Tv,
};

const VoucherScenarioCard: React.FC<VoucherScenarioCardProps> = ({
  scenario,
  onSelect,
  disabled = false,
}) => {
  const Icon = iconMap[scenario.vendorType as keyof typeof iconMap] || Store;
  
  const isSuccess = scenario.resultType === 'success';
  const borderClass = isSuccess 
    ? 'border-success/30 hover:border-success/50' 
    : 'border-destructive/30 hover:border-destructive/50';

  return (
    <button
      onClick={onSelect}
      disabled={disabled}
      className={`w-full text-left p-4 rounded-xl border-2 transition-all ${borderClass} 
        bg-card hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed`}
    >
      <div className="flex items-start gap-3">
        <div className={`p-2 rounded-lg ${isSuccess ? 'bg-success/10' : 'bg-destructive/10'}`}>
          <Icon className={`w-5 h-5 ${isSuccess ? 'text-success' : 'text-destructive'}`} />
        </div>
        
        <div className="flex-1">
          <div className="flex items-center justify-between mb-1">
            <h4 className="text-sm font-semibold text-foreground">{scenario.title}</h4>
            {isSuccess ? (
              <CheckCircle className="w-4 h-4 text-success" />
            ) : (
              <XCircle className="w-4 h-4 text-destructive" />
            )}
          </div>
          <p className="text-xs text-muted-foreground mb-2">{scenario.vendor}</p>
          
          <div className="flex items-center gap-4 text-xs">
            <div className="flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${scenario.isVendorApproved ? 'bg-success' : 'bg-destructive'}`} />
              <span className="text-muted-foreground">
                Vendor {scenario.isVendorApproved ? 'approved' : 'not approved'}
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className={`w-2 h-2 rounded-full ${scenario.isPurposeMatch ? 'bg-success' : 'bg-destructive'}`} />
              <span className="text-muted-foreground">
                Purpose {scenario.isPurposeMatch ? 'matches' : 'mismatch'}
              </span>
            </div>
          </div>
        </div>
      </div>
      
      <div className="mt-3 pt-3 border-t border-border flex justify-between items-center">
        <span className="text-sm text-muted-foreground">Amount</span>
        <span className="text-sm font-semibold text-foreground">
          ₦{scenario.amount.toLocaleString()}
        </span>
      </div>
    </button>
  );
};

export default VoucherScenarioCard;
