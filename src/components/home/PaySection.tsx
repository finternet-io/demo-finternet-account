import React from 'react';
import { useNavigate } from 'react-router-dom';
import { CreditCard, ChevronRight } from 'lucide-react';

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
                        <p className="text-xs text-muted-foreground">Scan QR to pay</p>
                    </div>
                </div>
                <ChevronRight className="w-5 h-5 text-muted-foreground" />
            </button>
        </div>
    );
};

export default PaySection;
