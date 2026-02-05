import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/layout/MobileLayout';
import { useWallet } from '@/context/WalletContext';
import {
    ArrowLeft,
    ScanLine,
    Check,
    Upload,
    ShoppingCart,
    Pill,
    Building2,
    Wallet,
    Building,
    Gift,
    CheckCircle,
    XCircle,
    RefreshCw,
} from 'lucide-react';

type Step = 'scan' | 'amount' | 'pay-method' | 'payment-success' | 'upload' | 'review' | 'reimbursement';

interface ReceiptItem {
    name: string;
    price: number;
}

interface ReceiptData {
    store: string;
    category: 'grocery' | 'medical' | 'chronic';
    items: ReceiptItem[];
    total: number;
}

const RECEIPTS: Record<string, ReceiptData> = {
    walmart: {
        store: 'Walmart Store',
        category: 'grocery',
        items: [
            { name: 'Rice (5kg)', price: 15 },
            { name: 'Cooking Oil', price: 8 },
            { name: 'Sugar (2kg)', price: 5 },
        ],
        total: 28,
    },
    apollo: {
        store: 'Apollo Pharmacy',
        category: 'medical',
        items: [
            { name: 'Blood Pressure Monitor', price: 45 },
            { name: 'First Aid Kit', price: 20 },
            { name: 'Vitamins', price: 15 },
        ],
        total: 80,
    },
    aiims: {
        store: 'AIIMS Hospital',
        category: 'chronic',
        items: [
            { name: 'Chemotherapy Session', price: 350 },
            { name: 'Oncology Consultation', price: 200 },
            { name: 'Cancer Medication', price: 150 },
        ],
        total: 700,
    },
};

const ReimbursePay: React.FC = () => {
    const navigate = useNavigate();
    const {
        bankBalance,
        walletBalance,
        vouchers,
        updateBankBalance,
        updateWalletBalance,
        redeemVoucher,
    } = useWallet();

    const [step, setStep] = useState<Step>('scan');
    const [paymentAmount, setPaymentAmount] = useState<string>('');
    const [paymentMethod, setPaymentMethod] = useState<'wallet' | 'bank' | null>(null);
    const [selectedReceipt, setSelectedReceipt] = useState<ReceiptData | null>(null);
    const [showReceiptChoice, setShowReceiptChoice] = useState(false);
    const [reimbursementResult, setReimbursementResult] = useState<{
        eligible: boolean;
        voucherName?: string;
        amount?: number;
    } | null>(null);

    const amount = parseFloat(paymentAmount) || 0;

    const handleQRScan = () => {
        setTimeout(() => {
            setStep('amount');
        }, 1000);
    };

    const handleProceedToPayment = () => {
        if (amount > 0) {
            setStep('pay-method');
        }
    };

    const handlePayment = () => {
        if (!paymentMethod || amount <= 0) return;

        if (paymentMethod === 'wallet') {
            updateWalletBalance(amount);
        } else {
            updateBankBalance(amount);
        }

        setStep('payment-success');
    };

    const handleUploadReceipt = () => {
        setStep('upload');
    };

    const handleSkipReceipt = () => {
        navigate('/');
    };

    const handleReceiptSelect = (receiptKey: string) => {
        const receipt = RECEIPTS[receiptKey];
        setSelectedReceipt(receipt);
        setPaymentAmount(receipt.total.toString());
        setShowReceiptChoice(false);
        setStep('review');
    };

    const handleClaimReimbursement = () => {
        if (selectedReceipt) {
            checkReimbursementEligibility(selectedReceipt);
        }
    };

    const checkReimbursementEligibility = (receipt: ReceiptData) => {
        // Find matching voucher based on category
        let matchingVoucher = null;

        if (receipt.category === 'medical') {
            matchingVoucher = vouchers.find(v => v.status === 'active' && v.type === 'health');
        } else if (receipt.category === 'chronic') {
            matchingVoucher = vouchers.find(v => v.status === 'active' && v.type === 'chronic');
        }

        if (matchingVoucher) {
            const availableBalance = matchingVoucher.value - matchingVoucher.usedAmount;
            const reimbursementAmount = Math.min(amount, availableBalance);

            if (reimbursementAmount > 0) {
                // Process reimbursement
                redeemVoucher(matchingVoucher.id, reimbursementAmount);

                // Return money to wallet/bank
                if (paymentMethod === 'wallet') {
                    // Add back to wallet (negative deduction)
                    updateWalletBalance(-reimbursementAmount);
                } else {
                    updateBankBalance(-reimbursementAmount);
                }

                setReimbursementResult({
                    eligible: true,
                    voucherName: matchingVoucher.shortLabel || matchingVoucher.scheme,
                    amount: reimbursementAmount,
                });
            } else {
                setReimbursementResult({ eligible: false });
            }
        } else {
            setReimbursementResult({ eligible: false });
        }

        setStep('reimbursement');
    };

    const getStepTitle = () => {
        switch (step) {
            case 'scan': return 'Scan & Pay';
            case 'amount': return 'Enter Amount';
            case 'pay-method': return 'Payment Method';
            case 'payment-success': return 'Payment Complete';
            case 'upload': return 'Upload Receipt';
            case 'review': return 'Review Receipt';
            case 'reimbursement': return 'Reimbursement';
            default: return 'Pay';
        }
    };

    const renderScan = () => (
        <div className="flex flex-col items-center justify-center min-h-[60vh]">
            <div className="relative w-48 h-48 mb-8">
                <div className="absolute inset-0 border-2 border-primary/30 rounded-2xl" />
                <div className="absolute top-0 left-0 w-8 h-8 border-t-4 border-l-4 border-primary rounded-tl-2xl" />
                <div className="absolute top-0 right-0 w-8 h-8 border-t-4 border-r-4 border-primary rounded-tr-2xl" />
                <div className="absolute bottom-0 left-0 w-8 h-8 border-b-4 border-l-4 border-primary rounded-bl-2xl" />
                <div className="absolute bottom-0 right-0 w-8 h-8 border-b-4 border-r-4 border-primary rounded-br-2xl" />
                <div className="absolute inset-0 flex items-center justify-center">
                    <ScanLine className="w-16 h-16 text-primary/50" />
                </div>
                <div className="absolute inset-x-4 top-1/2 h-0.5 bg-primary/50 animate-pulse" />
            </div>
            <p className="text-muted-foreground text-center mb-6">
                Point camera at QR code to scan
            </p>
            <button
                onClick={handleQRScan}
                className="btn-primary px-8"
            >
                Scan
            </button>
        </div>
    );

    const renderAmountEntry = () => (
        <div className="space-y-6">
            <div className="text-center py-8">
                <p className="text-muted-foreground mb-4">Enter payment amount</p>
                <div className="flex items-center justify-center gap-2">
                    <span className="text-4xl font-bold text-foreground">¤</span>
                    <input
                        type="number"
                        value={paymentAmount}
                        onChange={(e) => setPaymentAmount(e.target.value)}
                        placeholder="0"
                        className="text-5xl font-bold text-foreground bg-transparent border-none outline-none w-40 text-center"
                        autoFocus
                    />
                </div>
            </div>

            <div className="grid grid-cols-3 gap-3">
                {[50, 100, 200, 500, 1000, 2000].map((preset) => (
                    <button
                        key={preset}
                        onClick={() => setPaymentAmount(preset.toString())}
                        className="p-3 border border-border rounded-xl text-foreground hover:bg-accent/10 transition-colors"
                    >
                        ¤{preset}
                    </button>
                ))}
            </div>

            <button
                onClick={handleProceedToPayment}
                disabled={amount <= 0}
                className="btn-primary w-full disabled:opacity-50"
            >
                Continue
            </button>
        </div>
    );

    const renderPaymentMethod = () => (
        <div className="space-y-6">
            <div className="text-center py-4">
                <p className="text-muted-foreground">Amount to pay</p>
                <p className="text-3xl font-bold text-foreground">¤{amount}</p>
            </div>

            <div className="space-y-3">
                <p className="text-sm text-muted-foreground font-medium">Select Payment Method</p>

                <button
                    onClick={() => setPaymentMethod('bank')}
                    disabled={bankBalance < amount}
                    className={`w-full p-4 border rounded-xl flex items-center gap-3 transition-colors ${paymentMethod === 'bank'
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:bg-accent/5'
                        } ${bankBalance < amount ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    <div className="p-2 bg-blue-500/10 rounded-lg">
                        <Building className="w-5 h-5 text-blue-500" />
                    </div>
                    <div className="text-left flex-1">
                        <p className="font-medium text-foreground">Bank Account</p>
                        <p className="text-sm text-muted-foreground">Balance: ¤{bankBalance}</p>
                    </div>
                    {paymentMethod === 'bank' && <Check className="w-5 h-5 text-primary" />}
                </button>

                <button
                    onClick={() => setPaymentMethod('wallet')}
                    disabled={walletBalance < amount}
                    className={`w-full p-4 border rounded-xl flex items-center gap-3 transition-colors ${paymentMethod === 'wallet'
                        ? 'border-primary bg-primary/5'
                        : 'border-border hover:bg-accent/5'
                        } ${walletBalance < amount ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                    <div className="p-2 bg-primary/10 rounded-lg">
                        <Wallet className="w-5 h-5 text-primary" />
                    </div>
                    <div className="text-left flex-1">
                        <p className="font-medium text-foreground">Wallet</p>
                        <p className="text-sm text-muted-foreground">Balance: ¤{walletBalance}</p>
                    </div>
                    {paymentMethod === 'wallet' && <Check className="w-5 h-5 text-primary" />}
                </button>
            </div>

            <button
                onClick={handlePayment}
                disabled={!paymentMethod}
                className="btn-primary w-full disabled:opacity-50"
            >
                Pay ¤{amount}
            </button>
        </div>
    );

    const renderPaymentSuccess = () => (
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
            <div className="relative w-20 h-20 mb-6">
                <div className="absolute inset-0 bg-success/20 rounded-full animate-pulse" />
                <div className="absolute inset-0 flex items-center justify-center bg-success rounded-full">
                    <Check className="w-10 h-10 text-white" />
                </div>
            </div>
            <h2 className="text-2xl font-bold text-foreground mb-2">Payment Successful!</h2>
            <p className="text-muted-foreground mb-6">¤{amount} paid from {paymentMethod}</p>

            <div className="w-full space-y-3">
                <button
                    onClick={handleUploadReceipt}
                    className="btn-primary w-full flex items-center justify-center gap-2"
                >
                    <Upload className="w-5 h-5" />
                    Upload Receipt
                </button>
                <button
                    onClick={handleSkipReceipt}
                    className="btn-secondary w-full"
                >
                    Skip & Go Home
                </button>
            </div>
        </div>
    );

    const renderUpload = () => (
        <div className="space-y-6">
            <div className="text-center py-4">
                <p className="text-muted-foreground">
                    Upload receipt to check if you're eligible for reimbursement
                </p>
            </div>

            {/* Upload Button */}
            <button
                onClick={() => setShowReceiptChoice(true)}
                className="w-full p-8 border-2 border-dashed border-primary/30 rounded-xl flex flex-col items-center gap-3 hover:bg-primary/5 transition-colors"
            >
                <div className="p-4 bg-primary/10 rounded-full">
                    <Upload className="w-8 h-8 text-primary" />
                </div>
                <p className="text-foreground font-medium">Tap to Upload Receipt</p>
                <p className="text-sm text-muted-foreground">Select from demo receipts</p>
            </button>

            {/* Receipt Selection Modal */}
            {showReceiptChoice && (
                <div className="fixed inset-0 bg-black/50 flex items-end justify-center z-50">
                    <div className="bg-card w-full max-w-md rounded-t-2xl p-6 space-y-4 animate-slide-up">
                        <div className="flex items-center justify-between">
                            <p className="text-lg font-semibold text-foreground">Select Receipt</p>
                            <button
                                onClick={() => setShowReceiptChoice(false)}
                                className="p-2 hover:bg-accent/10 rounded-lg"
                            >
                                ✕
                            </button>
                        </div>
                        <p className="text-sm text-muted-foreground">Choose a receipt for demo purposes</p>

                        <div className="space-y-3">
                            <button
                                onClick={() => handleReceiptSelect('walmart')}
                                className="w-full p-4 bg-background border border-border rounded-xl flex items-center gap-4 hover:bg-accent/5 transition-colors"
                            >
                                <div className="p-3 bg-blue-500/10 rounded-lg">
                                    <ShoppingCart className="w-6 h-6 text-blue-500" />
                                </div>
                                <div className="text-left flex-1">
                                    <p className="font-medium text-foreground">Walmart Store</p>
                                    <p className="text-sm text-muted-foreground">Grocery Items • ¤28</p>
                                </div>
                            </button>

                            <button
                                onClick={() => handleReceiptSelect('apollo')}
                                className="w-full p-4 bg-background border border-border rounded-xl flex items-center gap-4 hover:bg-accent/5 transition-colors"
                            >
                                <div className="p-3 bg-green-500/10 rounded-lg">
                                    <Pill className="w-6 h-6 text-green-500" />
                                </div>
                                <div className="text-left flex-1">
                                    <p className="font-medium text-foreground">Apollo Pharmacy</p>
                                    <p className="text-sm text-muted-foreground">Medical Items • ¤80</p>
                                </div>
                            </button>

                            <button
                                onClick={() => handleReceiptSelect('aiims')}
                                className="w-full p-4 bg-background border border-border rounded-xl flex items-center gap-4 hover:bg-accent/5 transition-colors"
                            >
                                <div className="p-3 bg-red-500/10 rounded-lg">
                                    <Building2 className="w-6 h-6 text-red-500" />
                                </div>
                                <div className="text-left flex-1">
                                    <p className="font-medium text-foreground">AIIMS Hospital</p>
                                    <p className="text-sm text-muted-foreground">Cancer Treatment • ¤700</p>
                                </div>
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );

    const renderReview = () => {
        if (!selectedReceipt) return null;

        const getCategoryIcon = () => {
            switch (selectedReceipt.category) {
                case 'grocery': return <ShoppingCart className="w-6 h-6 text-blue-500" />;
                case 'medical': return <Pill className="w-6 h-6 text-green-500" />;
                case 'chronic': return <Building2 className="w-6 h-6 text-red-500" />;
            }
        };

        const getCategoryLabel = () => {
            switch (selectedReceipt.category) {
                case 'grocery': return 'Grocery';
                case 'medical': return 'Medical';
                case 'chronic': return 'Cancer Treatment';
            }
        };

        return (
            <div className="space-y-6">
                {/* Store Info */}
                <div className="flex items-center gap-4 p-4 bg-card border border-border rounded-xl">
                    <div className="p-3 bg-primary/10 rounded-lg">
                        {getCategoryIcon()}
                    </div>
                    <div>
                        <p className="font-semibold text-foreground">{selectedReceipt.store}</p>
                        <p className="text-sm text-muted-foreground">{getCategoryLabel()}</p>
                    </div>
                </div>

                {/* Items */}
                <div className="bg-card border border-border rounded-xl overflow-hidden">
                    <div className="p-4 border-b border-border">
                        <p className="font-medium text-foreground">Receipt Items</p>
                    </div>
                    <div className="divide-y divide-border">
                        {selectedReceipt.items.map((item, index) => (
                            <div key={index} className="p-4 flex items-center justify-between">
                                <p className="text-foreground">{item.name}</p>
                                <p className="font-medium text-foreground">¤{item.price}</p>
                            </div>
                        ))}
                    </div>
                    <div className="p-4 border-t border-border bg-accent/5">
                        <div className="flex items-center justify-between">
                            <p className="font-semibold text-foreground">Receipt Total</p>
                            <p className="text-lg font-bold text-foreground">¤{selectedReceipt.total}</p>
                        </div>
                    </div>
                </div>

                {/* Payment Info */}
                <div className="p-4 bg-primary/5 border border-primary/20 rounded-xl">
                    <div className="flex items-center justify-between">
                        <p className="text-muted-foreground">You Paid</p>
                        <p className="font-bold text-foreground">¤{amount}</p>
                    </div>
                </div>

                {/* Claim Button */}
                <button
                    onClick={handleClaimReimbursement}
                    className="btn-primary w-full"
                >
                    Claim Reimbursement
                </button>
            </div>
        );
    };

    const renderReimbursement = () => (
        <div className="flex flex-col items-center justify-center min-h-[50vh]">
            {reimbursementResult?.eligible ? (
                <>
                    <div className="relative w-20 h-20 mb-6">
                        <div className="absolute inset-0 bg-success/20 rounded-full animate-pulse" />
                        <div className="absolute inset-0 flex items-center justify-center bg-success rounded-full">
                            <RefreshCw className="w-10 h-10 text-white" />
                        </div>
                    </div>
                    <h2 className="text-2xl font-bold text-foreground mb-2">Reimbursed!</h2>
                    <p className="text-muted-foreground text-center mb-4">
                        ¤{reimbursementResult.amount} has been returned to your {paymentMethod}
                    </p>
                    <div className="p-4 bg-success/10 rounded-xl w-full mb-6">
                        <div className="flex items-center gap-3">
                            <Gift className="w-6 h-6 text-success" />
                            <div>
                                <p className="font-medium text-foreground">Voucher Used</p>
                                <p className="text-sm text-muted-foreground">{reimbursementResult.voucherName}</p>
                            </div>
                        </div>
                    </div>
                </>
            ) : (
                <>
                    <div className="relative w-20 h-20 mb-6">
                        <div className="absolute inset-0 bg-muted/20 rounded-full" />
                        <div className="absolute inset-0 flex items-center justify-center bg-muted rounded-full">
                            <XCircle className="w-10 h-10 text-muted-foreground" />
                        </div>
                    </div>
                    <h2 className="text-xl font-bold text-foreground mb-2">Not Eligible for Reimbursement</h2>
                    <p className="text-muted-foreground text-center mb-6">
                        {selectedReceipt?.category === 'grocery'
                            ? 'Grocery purchases are not covered by any voucher'
                            : 'No matching voucher found for this receipt type'}
                    </p>
                </>
            )}

            <button
                onClick={() => navigate('/')}
                className="btn-primary w-full"
            >
                Back to Home
            </button>
        </div>
    );

    return (
        <MobileLayout>
            <div className="min-h-screen bg-background flex flex-col">
                {/* Header */}
                <div className="sticky top-0 z-10 bg-background border-b border-border">
                    <div className="flex items-center gap-3 p-4">
                        <button
                            onClick={() => {
                                if (step === 'scan') {
                                    navigate('/');
                                } else if (step === 'amount') {
                                    setStep('scan');
                                } else if (step === 'pay-method') {
                                    setStep('amount');
                                } else if (step === 'upload') {
                                    setStep('payment-success');
                                } else if (step === 'review') {
                                    setStep('upload');
                                } else {
                                    navigate('/');
                                }
                            }}
                            className="p-2 hover:bg-accent rounded-lg transition-colors"
                        >
                            <ArrowLeft className="w-5 h-5 text-foreground" />
                        </button>
                        <h1 className="text-lg font-semibold text-foreground">{getStepTitle()}</h1>
                    </div>
                </div>

                {/* Content */}
                <div className="flex-1 p-4">
                    {step === 'scan' && renderScan()}
                    {step === 'amount' && renderAmountEntry()}
                    {step === 'pay-method' && renderPaymentMethod()}
                    {step === 'payment-success' && renderPaymentSuccess()}
                    {step === 'upload' && renderUpload()}
                    {step === 'review' && renderReview()}
                    {step === 'reimbursement' && renderReimbursement()}
                </div>
            </div>
        </MobileLayout>
    );
};

export default ReimbursePay;
