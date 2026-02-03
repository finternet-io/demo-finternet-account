import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Banknote, Building2, Wallet, ChevronRight, Gift } from 'lucide-react';
import { useWallet } from '@/context/WalletContext';

const MoneySection: React.FC = () => {
  const navigate = useNavigate();
  const { bankBalance, walletBalance, vouchers } = useWallet();
  const totalMoney = bankBalance + walletBalance;
  const activeVouchers = vouchers.filter((v) => v.status === 'active');
  const activeHealthVoucher = vouchers.find((v) => v.type === 'health' && v.status === 'active');

  return (
    <div className="section-card animate-slide-in-bottom" style={{ animationDelay: '200ms' }}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-success/10 rounded-lg">
            <Banknote className="w-5 h-5 text-success" />
          </div>
          <h2 className="text-base font-semibold text-foreground underline underline-offset-2">
            Money
          </h2>
        </div>
        <span className="text-lg font-bold text-primary">
          ₦ {totalMoney.toLocaleString()}
        </span>
      </div>

      <div className="space-y-2">
        <div className="money-row">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-foreground">Bank</span>
          </div>
          <span className="text-sm font-medium text-foreground">
            ₦ {bankBalance.toLocaleString()}
          </span>
        </div>

        <div className="money-row">
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-foreground">Wallet</span>
          </div>
          <span className="text-sm font-medium text-foreground">
            ₦ {walletBalance.toLocaleString()}
          </span>
        </div>

        {activeHealthVoucher && (
          <button
            onClick={() => navigate('/voucher-use')}
            className="w-full bg-primary/10 border border-primary/30 hover:bg-primary/20 transition-colors rounded-xl p-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4 text-primary" />
                <div className="text-left">
                  <span className="text-sm font-medium text-foreground block">
                    Health Voucher – {activeHealthVoucher.purpose}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Valid until {new Date(activeHealthVoucher.validUntil).toLocaleDateString('en-NG')}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-bold text-primary">
                  ₦{(activeHealthVoucher.value - activeHealthVoucher.usedAmount).toLocaleString()}
                </span>
                <ChevronRight className="w-4 h-4 text-primary" />
              </div>
            </div>
          </button>
        )}

        {activeVouchers.length > 0 && !activeHealthVoucher && (
          <button
            onClick={() => navigate('/vouchers')}
            className="money-row w-full bg-accent/10 border-accent/30 hover:bg-accent/20 transition-colors"
          >
            <div className="flex items-center gap-2">
              <Gift className="w-4 h-4 text-accent" />
              <span className="text-sm text-foreground font-medium">
                Purpose-Bound Vouchers
              </span>
            </div>
            <div className="flex items-center gap-1">
              <span className="text-sm font-semibold text-accent">
                {activeVouchers.length}
              </span>
              <ChevronRight className="w-4 h-4 text-accent" />
            </div>
          </button>
        )}
      </div>
    </div>
  );
};

export default MoneySection;
