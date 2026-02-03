import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/layout/MobileLayout';
import { useWallet } from '@/context/WalletContext';
import {
    ArrowLeft,
    Building2,
    Wallet,
    Gift,
    ScanLine,
    Check,
    Upload,
    Loader2,
    CheckCircle2,
} from 'lucide-react';

type PaymentSource = 'bank' | 'wallet' | 'voucher';
type Step = 'select' | 'qr' | 'amount' | 'confirm' | 'success' | 'receipt' | 'verifying' | 'verified';

interface VendorInfo {
    name: string;
    category: string;
    id: string;
}

const Pay: React.FC = () => {
    const navigate = useNavigate();
    const {
        bankBalance,
        walletBalance,
        vouchers,
        updateBankBalance,
        updateWalletBalance,
        redeemVoucher,
    } = useWallet();

    const [step, setStep] = useState<Step>('select');
    const [source, setSource] = useState<PaymentSource | null>(null);
    const [selectedVoucherId, setSelectedVoucherId] = useState<string | null>(null);
    const [amount, setAmount] = useState('');
    const [vendor, setVendor] = useState<VendorInfo | null>(null);
    const [receiptUploaded, setReceiptUploaded] = useState(false);

    const activeVouchers = vouchers.filter((v) => v.status === 'active');
    const selectedVoucher = vouchers.find((v) => v.id === selectedVoucherId);

    const getAvailableBalance = () => {
        if (source === 'bank') return bankBalance;
        if (source === 'wallet') return walletBalance;
        if (source === 'voucher' && selectedVoucher) {
            return selectedVoucher.value - selectedVoucher.usedAmount;
        }
        return 0;
    };

    const handleSourceSelect = (s: PaymentSource, voucherId?: string) => {
        setSource(s);
        if (voucherId) setSelectedVoucherId(voucherId);
        setStep('qr');
    };

    const handleQRScan = () => {
        // Simulate QR scan with dummy vendor data
        setTimeout(() => {
            setVendor({
                name: 'HealthPlus Pharmacy',
                category: 'Healthcare',
                id: 'vendor-001',
            });
            setStep('amount');
        }, 1500);
    };

    const handleConfirmPayment = () => {
        const paymentAmount = parseFloat(amount);
        setStep('success');

        // Process payment after showing success
        setTimeout(() => {
            if (source === 'bank') {
                updateBankBalance(paymentAmount);
            } else if (source === 'wallet') {
                updateWalletBalance(paymentAmount);
            } else if (source === 'voucher' && selectedVoucherId) {
                redeemVoucher(selectedVoucherId, paymentAmount);
            }

            // If voucher, proceed to receipt upload
            if (source === 'voucher') {
                setTimeout(() => setStep('receipt'), 1500);
            }
        }, 500);
    };

    const handleReceiptUpload = () => {
        setReceiptUploaded(true);
        setStep('verifying');
        setTimeout(() => setStep('verified'), 2000);
    };

    const renderSelectSource = () => (
        <div className="space-y-4">
            <h2 className="text-lg font-semibold text-foreground">Select Payment Source</h2>

            <button
                onClick={() => handleSourceSelect('bank')}
                className="w-full p-4 bg-card border border-border rounded-xl flex items-center justify-between hover:bg-accent/5 transition-colors"
            >
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-blue-500/10 rounded-lg">
                        <Building2 className="w-5 h-5 text-blue-500" />
                    </div>
                    <div className="text-left">
                        <p className="font-medium text-foreground">Bank Account</p>
                        <p className="text-sm text-muted-foreground">Balance: ¤{bankBalance.toLocaleString()}</p>
                    </div>
                </div>
            </button>

            <button
                onClick={() => handleSourceSelect('wallet')}
                className="w-full p-4 bg-card border border-border rounded-xl flex items-center justify-between hover:bg-accent/5 transition-colors"
            >
                <div className="flex items-center gap-3">
                    <div className="p-2 bg-green-500/10 rounded-lg">
                        <Wallet className="w-5 h-5 text-green-500" />
                    </div>
                    <div className="text-left">
                        <p className="font-medium text-foreground">Wallet</p>
                        <p className="text-sm text-muted-foreground">Balance: ¤{walletBalance.toLocaleString()}</p>
                    </div>
                </div>
            </button>

            {activeVouchers.length > 0 && (
                <div className="space-y-2">
                    <p className="text-sm text-muted-foreground font-medium">Vouchers</p>
                    {activeVouchers.map((v) => (
                        <button
                            key={v.id}
                            onClick={() => handleSourceSelect('voucher', v.id)}
                            className="w-full p-4 bg-card border border-primary/30 rounded-xl flex items-center justify-between hover:bg-primary/5 transition-colors"
                        >
                            <div className="flex items-center gap-3">
                                <div className="p-2 bg-primary/10 rounded-lg">
                                    <Gift className="w-5 h-5 text-primary" />
                                </div>
                                <div className="text-left">
                                    <p className="font-medium text-foreground">{v.shortLabel || v.scheme}</p>
                                    <p className="text-sm text-muted-foreground">
                                        Available: ¤{(v.value - v.usedAmount).toLocaleString()}
                                    </p>
                                </div>
                            </div>
                        </button>
                    ))}
                </div>
            )}
        </div>
    );

    const renderQRScan = () => (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
            <div className="relative w-64 h-64 border-2 border-dashed border-primary rounded-2xl flex items-center justify-center bg-primary/5">
                <ScanLine className="w-16 h-16 text-primary animate-pulse" />
                <div className="absolute inset-4 border-2 border-primary/30 rounded-xl" />
            </div>
            <div className="text-center">
                <p className="text-lg font-medium text-foreground">Scanning QR Code...</p>
                <p className="text-sm text-muted-foreground">Position the QR code within the frame</p>
            </div>
            <button
                onClick={handleQRScan}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium"
            >
                Scan
            </button>
        </div>
    );

    const renderAmount = () => (
        <div className="space-y-6">
            {vendor && (
                <div className="p-4 bg-card border border-border rounded-xl">
                    <p className="text-sm text-muted-foreground">Paying to</p>
                    <p className="text-lg font-semibold text-foreground">{vendor.name}</p>
                    <p className="text-sm text-muted-foreground">{vendor.category}</p>
                </div>
            )}

            <div className="space-y-2">
                <label className="text-sm font-medium text-foreground">Amount</label>
                <div className="relative">
                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-xl text-muted-foreground">¤</span>
                    <input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="0"
                        className="w-full pl-10 pr-4 py-4 text-2xl font-semibold bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                    />
                </div>
                <p className="text-sm text-muted-foreground">
                    Available: ¤{getAvailableBalance().toLocaleString()}
                </p>
            </div>

            <button
                onClick={() => setStep('confirm')}
                disabled={!amount || parseFloat(amount) <= 0 || parseFloat(amount) > getAvailableBalance()}
                className="w-full py-4 bg-primary text-primary-foreground rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
                Continue
            </button>
        </div>
    );

    const renderConfirm = () => (
        <div className="space-y-6">
            <div className="p-6 bg-card border border-border rounded-xl space-y-4">
                <div className="flex justify-between">
                    <span className="text-muted-foreground">Amount</span>
                    <span className="font-semibold text-foreground">¤{parseFloat(amount).toLocaleString()}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">To</span>
                    <span className="font-medium text-foreground">{vendor?.name}</span>
                </div>
                <div className="flex justify-between">
                    <span className="text-muted-foreground">From</span>
                    <span className="font-medium text-foreground">
                        {source === 'bank' && 'Bank Account'}
                        {source === 'wallet' && 'Wallet'}
                        {source === 'voucher' && selectedVoucher?.shortLabel}
                    </span>
                </div>
            </div>

            <button
                onClick={handleConfirmPayment}
                className="w-full py-4 bg-primary text-primary-foreground rounded-xl font-semibold"
            >
                Confirm Payment
            </button>
        </div>
    );

    const renderSuccess = () => (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center">
                <Check className="w-10 h-10 text-green-500" />
            </div>
            <div className="text-center">
                <p className="text-2xl font-bold text-foreground">Payment Successful!</p>
                <p className="text-muted-foreground">¤{parseFloat(amount).toLocaleString()} paid to {vendor?.name}</p>
            </div>
            {source !== 'voucher' && (
                <button
                    onClick={() => navigate('/')}
                    className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium"
                >
                    Done
                </button>
            )}
        </div>
    );

    const renderReceipt = () => (
        <div className="space-y-6">
            <div className="text-center">
                <p className="text-lg font-semibold text-foreground">Upload Receipt</p>
                <p className="text-sm text-muted-foreground">Please upload the receipt to verify voucher usage</p>
            </div>

            <button
                onClick={handleReceiptUpload}
                className="w-full p-8 border-2 border-dashed border-border rounded-xl flex flex-col items-center justify-center gap-3 hover:bg-accent/5 transition-colors"
            >
                <Upload className="w-10 h-10 text-muted-foreground" />
                <span className="text-muted-foreground">Tap to upload receipt</span>
            </button>
        </div>
    );

    const renderVerifying = () => (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
            <Loader2 className="w-16 h-16 text-primary animate-spin" />
            <div className="text-center">
                <p className="text-lg font-semibold text-foreground">Verifying Receipt...</p>
                <p className="text-sm text-muted-foreground">Checking if voucher was used correctly</p>
            </div>
        </div>
    );

    const renderVerified = () => (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
            <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-green-500" />
            </div>
            <div className="text-center">
                <p className="text-2xl font-bold text-foreground">Verified!</p>
                <p className="text-muted-foreground">Voucher used correctly at {vendor?.name}</p>
            </div>
            <button
                onClick={() => navigate('/')}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium"
            >
                Done
            </button>
        </div>
    );

    const getTitle = () => {
        switch (step) {
            case 'select': return 'Pay';
            case 'qr': return 'Scan QR';
            case 'amount': return 'Enter Amount';
            case 'confirm': return 'Confirm';
            case 'success': return 'Success';
            case 'receipt': return 'Upload Receipt';
            case 'verifying': return 'Verifying';
            case 'verified': return 'Verified';
            default: return 'Pay';
        }
    };

    return (
        <MobileLayout>
            <div className="screen-padding">
                <div className="flex items-center gap-3 mb-6">
                    <button
                        onClick={() => {
                            if (step === 'select' || step === 'verified' || (step === 'success' && source !== 'voucher')) {
                                navigate('/');
                            } else if (step === 'qr') {
                                setStep('select');
                            } else if (step === 'amount') {
                                setStep('qr');
                            } else if (step === 'confirm') {
                                setStep('amount');
                            }
                        }}
                        className="p-2 hover:bg-accent/10 rounded-lg transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 text-foreground" />
                    </button>
                    <h1 className="text-xl font-bold text-foreground">{getTitle()}</h1>
                </div>

                {step === 'select' && renderSelectSource()}
                {step === 'qr' && renderQRScan()}
                {step === 'amount' && renderAmount()}
                {step === 'confirm' && renderConfirm()}
                {step === 'success' && renderSuccess()}
                {step === 'receipt' && renderReceipt()}
                {step === 'verifying' && renderVerifying()}
                {step === 'verified' && renderVerified()}
            </div>
        </MobileLayout>
    );
};

export default Pay;
