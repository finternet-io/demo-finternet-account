import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Banknote, Building2, Wallet, ChevronRight, Gift } from 'lucide-react';
import { useWallet } from '@/context/WalletContext';

const MoneySection: React.FC = () => {
  const navigate = useNavigate();
  const { bankBalance, walletBalance, vouchers } = useWallet();
  const activeVouchers = vouchers.filter((v) => v.status === 'active');

  // Calculate total voucher balance (value minus used amount for all active vouchers)
  const totalVoucherBalance = activeVouchers.reduce(
    (sum, v) => sum + (v.value - v.usedAmount),
    0
  );

  const totalMoney = bankBalance + walletBalance + totalVoucherBalance;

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
          ¤ {totalMoney.toLocaleString()}
        </span>
      </div>

      <div className="space-y-2">
        <div className="money-row">
          <div className="flex items-center gap-2">
            <Building2 className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-foreground">Bank</span>
          </div>
          <span className="text-sm font-medium text-foreground">
            ¤ {bankBalance.toLocaleString()}
          </span>
        </div>

        <div className="money-row">
          <div className="flex items-center gap-2">
            <Wallet className="w-4 h-4 text-muted-foreground" />
            <span className="text-sm text-foreground">Wallet</span>
          </div>
          <span className="text-sm font-medium text-foreground">
            ¤ {walletBalance.toLocaleString()}
          </span>
        </div>

        {/* Display all active vouchers */}
        {activeVouchers.map((voucher) => (
          <button
            key={voucher.id}
            onClick={() => navigate(`/voucher-use/${voucher.id}`)}
            className="w-full bg-primary/10 border border-primary/30 hover:bg-primary/20 transition-colors rounded-xl p-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Gift className="w-4 h-4 text-primary" />
                <div className="text-left">
                  <span className="text-sm font-medium text-foreground block">
                    {voucher.shortLabel || `${voucher.type.charAt(0).toUpperCase() + voucher.type.slice(1)} Voucher`}
                  </span>
                  <span className="text-xs text-muted-foreground">
                    Valid until {(() => {
                      if (voucher.validityDays && voucher.issuedAt) {
                        const issuedDate = new Date(voucher.issuedAt);
                        issuedDate.setDate(issuedDate.getDate() + voucher.validityDays);
                        return issuedDate.toLocaleDateString('en-NG');
                      }
                      return new Date(voucher.validUntil).toLocaleDateString('en-NG');
                    })()}
                  </span>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <span className="text-sm font-bold text-primary">
                  ¤{(voucher.value - voucher.usedAmount).toLocaleString()}
                </span>
                <ChevronRight className="w-4 h-4 text-primary" />
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default MoneySection;
