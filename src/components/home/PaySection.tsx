import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, RefreshCw, ChevronRight } from 'lucide-react';

const PaySection: React.FC = () => {
    const navigate = useNavigate();

    return (
        <div className="section-card animate-slide-in-bottom" style={{ animationDelay: '300ms' }}>
            <button
                onClick={() => navigate('/pay')}
                className="w-full flex items-center justify-between p-2 hover:bg-accent/5 rounded-lg transition-colors"
            >
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-primary/10 rounded-lg">
                        <CreditCard className="w-5 h-5 text-primary" />
                    </div>
                    <div className="text-left">
                        <h2 className="text-base font-semibold text-foreground">Pay Now</h2>
                        <p className="text-xs text-muted-foreground">Scan QR, upload receipt, pay with voucher</p>
                    </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>

            <div className="border-t border-border my-2" />

            <button
                onClick={() => navigate('/reimburse')}
                className="w-full flex items-center justify-between p-2 hover:bg-accent/5 rounded-lg transition-colors"
            >
                <div className="flex items-center gap-2">
                    <div className="p-2 bg-success/10 rounded-lg">
                        <RefreshCw className="w-5 h-5 text-success" />
                    </div>
                    <div className="text-left">
                        <h2 className="text-base font-semibold text-foreground">Pay & Reimburse</h2>
                        <p className="text-xs text-muted-foreground">Pay first, upload receipt for reimbursement</p>
                    </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
        </div>
    );
};

export default PaySection;
