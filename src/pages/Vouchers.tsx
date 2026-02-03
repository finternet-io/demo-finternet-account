import React from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/layout/MobileLayout';
import { useWallet } from '@/context/WalletContext';
import { Gift, ChevronRight, Clock, CheckCircle } from 'lucide-react';

const Vouchers: React.FC = () => {
  const navigate = useNavigate();
  const { vouchers } = useWallet();

  const activeVouchers = vouchers.filter((v) => v.status === 'active');
  const usedVouchers = vouchers.filter((v) => v.status === 'used');

  return (
    <MobileLayout title="Vouchers" showBack>
      <div className="screen-padding space-y-4">
        {/* Active Vouchers */}
        <div>
          <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
            <Gift className="w-4 h-4 text-accent" />
            Active Vouchers
          </h2>

          {activeVouchers.length === 0 ? (
            <div className="section-card text-center py-8">
              <p className="text-sm text-muted-foreground">No active vouchers</p>
            </div>
          ) : (
            <div className="space-y-3">
              {activeVouchers.map((voucher) => (
                <button
                  key={voucher.id}
                  onClick={() => navigate('/voucher-use')}
                  className="w-full voucher-card text-left"
                >
                  <div className="relative z-10">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-sm font-medium opacity-90">{voucher.scheme}</span>
                      <ChevronRight className="w-4 h-4" />
                    </div>
                    <p className="text-2xl font-bold mb-1">
                      ₦{(voucher.value - voucher.usedAmount).toLocaleString()}
                    </p>
                    <p className="text-sm opacity-90">{voucher.purpose}</p>
                    <div className="flex items-center gap-1 mt-2 text-xs opacity-75">
                      <Clock className="w-3 h-3" />
                      <span>
                        Valid until {new Date(voucher.validUntil).toLocaleDateString('en-NG')}
                      </span>
                    </div>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Used Vouchers */}
        {usedVouchers.length > 0 && (
          <div>
            <h2 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
              <CheckCircle className="w-4 h-4 text-success" />
              Used Vouchers
            </h2>

            <div className="space-y-3">
              {usedVouchers.map((voucher) => (
                <div key={voucher.id} className="section-card opacity-60">
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-foreground">{voucher.scheme}</span>
                    <span className="px-2 py-1 bg-success/10 rounded-full text-xs text-success">
                      Used
                    </span>
                  </div>
                  <p className="text-lg font-bold text-foreground">
                    ₦{voucher.value.toLocaleString()}
                  </p>
                  <p className="text-xs text-muted-foreground">{voucher.purpose}</p>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </MobileLayout>
  );
};

export default Vouchers;
