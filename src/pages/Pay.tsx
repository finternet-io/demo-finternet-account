import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import MobileLayout from '@/components/layout/MobileLayout';
import { useWallet } from '@/context/WalletContext';
import {
    ArrowLeft,
    ScanLine,
    Check,
    Receipt,
    ShoppingCart,
    Pill,
    Building2,
    Wallet,
    Gift,
    AlertCircle,
    CheckCircle,
    XCircle,
} from 'lucide-react';

type Step = 'scan' | 'receipt' | 'review' | 'payment' | 'success';

// Item categories for voucher policy validation
type ItemCategory = 'medical-equipment' | 'first-aid' | 'vitamins-supplements' | 'prescription-medicine' |
    'diagnostic' | 'consultation' | 'treatment' | 'grocery' | 'preventive-care';

interface ReceiptItem {
    name: string;
    price: number;
    category: ItemCategory;
}

interface ReceiptData {
    store: string;
    category: 'grocery' | 'medical' | 'chronic';
    items: ReceiptItem[];
    total: number;
}

// Voucher purpose to allowed item categories mapping
const VOUCHER_POLICY: Record<string, ItemCategory[]> = {
    'Medical equipment only': ['medical-equipment', 'first-aid'],
    'Chronic disease management': ['prescription-medicine', 'consultation', 'treatment', 'diagnostic'],
    'Diagnostic tests only': ['diagnostic'],
    'Prescription medicines only': ['prescription-medicine'],
    'Emergency treatment': ['treatment', 'consultation', 'prescription-medicine', 'diagnostic', 'medical-equipment'],
    'Preventive care': ['preventive-care', 'diagnostic', 'consultation', 'vitamins-supplements'],
};

const RECEIPTS: Record<string, ReceiptData> = {
    walmart: {
        store: 'Walmart Store',
        category: 'grocery',
        items: [
            { name: 'Rice (5kg)', price: 15, category: 'grocery' },
            { name: 'Cooking Oil', price: 8, category: 'grocery' },
            { name: 'Sugar (2kg)', price: 5, category: 'grocery' },
        ],
        total: 28,
    },
    apollo: {
        store: 'Apollo Pharmacy',
        category: 'medical',
        items: [
            { name: 'Blood Pressure Monitor', price: 45, category: 'medical-equipment' },
            { name: 'First Aid Kit', price: 20, category: 'first-aid' },
            { name: 'Vitamins', price: 15, category: 'vitamins-supplements' },
        ],
        total: 80,
    },
    aiims: {
        store: 'AIIMS Hospital',
        category: 'chronic',
        items: [
            { name: 'Chemotherapy Session', price: 350, category: 'treatment' },
            { name: 'Oncology Consultation', price: 200, category: 'consultation' },
            { name: 'Cancer Medication', price: 150, category: 'prescription-medicine' },
            { name: 'Wheelchair Rental', price: 50, category: 'medical-equipment' },
        ],
        total: 750,
    },
};

// Per-transaction limit is 20% of voucher value
const VOUCHER_LIMIT_PERCENTAGE = 0.2;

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

    const [step, setStep] = useState<Step>('scan');
    const [selectedReceipt, setSelectedReceipt] = useState<ReceiptData | null>(null);
    const [paymentMethod, setPaymentMethod] = useState<'wallet' | 'bank' | 'split' | null>(null);
    const [selectedVoucherId, setSelectedVoucherId] = useState<string | null>(null);
    const [voucherAmount, setVoucherAmount] = useState(0);
    const [bankAmount, setBankAmount] = useState(0);
    const [useSplitPayment, setUseSplitPayment] = useState(false);
    const [showReceiptChoice, setShowReceiptChoice] = useState(false);
    const [approvedItems, setApprovedItems] = useState<{ name: string; price: number }[]>([]);
    const [rejectedItems, setRejectedItems] = useState<{ name: string; price: number; reason: string }[]>([]);
    const [approvedTotal, setApprovedTotal] = useState(0);

    // Get applicable vouchers based on receipt category
    const getApplicableVouchers = () => {
        if (!selectedReceipt) return [];
        if (selectedReceipt.category === 'medical') {
            return vouchers.filter((v) => v.status === 'active' && v.type === 'health');
        }
        if (selectedReceipt.category === 'chronic') {
            return vouchers.filter((v) => v.status === 'active' && v.type === 'chronic');
        }
        return []; // No vouchers for grocery
    };

    const applicableVouchers = getApplicableVouchers();
    const selectedVoucher = vouchers.find((v) => v.id === selectedVoucherId);
    const voucherBalance = selectedVoucher ? selectedVoucher.value - selectedVoucher.usedAmount : 0;

    const canUseVoucher = applicableVouchers.length > 0;

    // Calculate approved items based on voucher policy
    const calculateApprovedItems = (voucher: typeof selectedVoucher) => {
        if (!selectedReceipt || !voucher) {
            setApprovedItems([]);
            setRejectedItems([]);
            setApprovedTotal(0);
            return 0;
        }

        const voucherPurpose = voucher.purpose;
        const voucherTypeName = voucher.type === 'health' ? 'Health Voucher' : 'Chronic Disease Voucher';
        const allowedCategories = VOUCHER_POLICY[voucherPurpose] || [];

        const approved: { name: string; price: number }[] = [];
        const rejected: { name: string; price: number; reason: string }[] = [];

        selectedReceipt.items.forEach((item) => {
            if (allowedCategories.includes(item.category)) {
                approved.push({ name: item.name, price: item.price });
            } else {
                rejected.push({
                    name: item.name,
                    price: item.price,
                    reason: `Not covered under ${voucherTypeName} - ${voucherPurpose}`,
                });
            }
        });

        const totalApproved = approved.reduce((sum, i) => sum + i.price, 0);

        setApprovedItems(approved);
        setRejectedItems(rejected);
        setApprovedTotal(totalApproved);

        return totalApproved;
    };

    // Calculate max voucher amount for this transaction (20% of voucher value, but only for approved items)
    const getMaxVoucherAmount = () => {
        if (!selectedReceipt || !selectedVoucher) return 0;
        const perTransactionLimit = selectedVoucher.value * VOUCHER_LIMIT_PERCENTAGE;
        // Only approved items can be reimbursed
        return Math.min(voucherBalance, approvedTotal, perTransactionLimit);
    };

    const handleQRScan = () => {
        setTimeout(() => {
            setStep('receipt');
        }, 1000);
    };

    const handleReceiptSelect = (receiptKey: string) => {
        setSelectedReceipt(RECEIPTS[receiptKey]);
        setStep('review');
    };

    const handleProceedToPayment = () => {
        if (selectedReceipt) {
            // Reset payment state
            setPaymentMethod(null);
            setSelectedVoucherId(null);
            setVoucherAmount(0);
            setBankAmount(selectedReceipt.total);
            setUseSplitPayment(false);
            setStep('payment');
        }
    };

    const handleVoucherSelect = (voucherId: string) => {
        setSelectedVoucherId(voucherId);
        setUseSplitPayment(true);
        setPaymentMethod('split');
        // Initialize with default amounts
        if (selectedReceipt) {
            const voucher = vouchers.find((v) => v.id === voucherId);
            if (voucher) {
                // Calculate approved items based on voucher policy
                const totalApproved = calculateApprovedItems(voucher);

                const perTransactionLimit = voucher.value * VOUCHER_LIMIT_PERCENTAGE;
                const maxVoucher = Math.min(
                    voucher.value - voucher.usedAmount,
                    totalApproved, // Only approved items can use voucher
                    perTransactionLimit
                );
                setVoucherAmount(maxVoucher);
                setBankAmount(selectedReceipt.total - maxVoucher);
            }
        }
    };

    const handleVoucherAmountChange = (value: string) => {
        const amount = parseFloat(value) || 0;
        const maxAllowed = getMaxVoucherAmount();
        const clampedAmount = Math.min(Math.max(0, amount), maxAllowed);
        setVoucherAmount(clampedAmount);
        if (selectedReceipt) {
            setBankAmount(selectedReceipt.total - clampedAmount);
        }
    };

    const handleBankAmountChange = (value: string) => {
        if (!selectedReceipt) return;
        const amount = parseFloat(value) || 0;
        const clampedAmount = Math.min(Math.max(0, amount), selectedReceipt.total);
        setBankAmount(clampedAmount);
        const remainingForVoucher = selectedReceipt.total - clampedAmount;
        const maxVoucher = getMaxVoucherAmount();
        setVoucherAmount(Math.min(remainingForVoucher, maxVoucher));
    };

    const isSplitPaymentValid = () => {
        if (!selectedReceipt) return false;
        const total = voucherAmount + bankAmount;
        return Math.abs(total - selectedReceipt.total) < 0.01 && bankAmount <= bankBalance;
    };

    const handleConfirmPayment = () => {
        if (!selectedReceipt) return;

        // Process payment
        if (paymentMethod === 'wallet') {
            updateWalletBalance(selectedReceipt.total);
        } else if (paymentMethod === 'bank') {
            updateBankBalance(selectedReceipt.total);
        } else if (paymentMethod === 'split' && selectedVoucherId) {
            if (voucherAmount > 0) {
                redeemVoucher(selectedVoucherId, voucherAmount);
            }
            if (bankAmount > 0) {
                updateBankBalance(bankAmount);
            }
        }

        setStep('success');
    };

    const renderScan = () => (
        <div className="flex flex-col items-center justify-center min-h-[60vh] space-y-6">
            <div className="relative w-64 h-64 border-2 border-dashed border-primary rounded-2xl flex items-center justify-center bg-primary/5">
                <ScanLine className="w-16 h-16 text-primary animate-pulse" />
                <div className="absolute inset-4 border-2 border-primary/30 rounded-xl" />
            </div>
            <div className="text-center">
                <p className="text-lg font-medium text-foreground">Scan QR Code</p>
                <p className="text-sm text-muted-foreground">Position the merchant QR code within the frame</p>
            </div>
            <button
                onClick={handleQRScan}
                className="px-6 py-3 bg-primary text-primary-foreground rounded-xl font-medium"
            >
                Scan
            </button>
        </div>
    );

    const renderReceipt = () => (
        <div className="space-y-6">
            <div className="text-center">
                <p className="text-lg font-semibold text-foreground">Upload Receipt</p>
                <p className="text-sm text-muted-foreground">Upload your receipt to verify the purchase</p>
            </div>

            {/* Upload Button */}
            <button
                onClick={() => setShowReceiptChoice(true)}
                className="w-full p-8 border-2 border-dashed border-primary/50 rounded-2xl flex flex-col items-center justify-center gap-4 hover:bg-primary/5 transition-colors"
            >
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center">
                    <Receipt className="w-8 h-8 text-primary" />
                </div>
                <div className="text-center">
                    <p className="font-medium text-foreground">Tap to Upload Receipt</p>
                    <p className="text-sm text-muted-foreground">Supported: JPG, PNG, PDF</p>
                </div>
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
                                onClick={() => {
                                    setShowReceiptChoice(false);
                                    handleReceiptSelect('walmart');
                                }}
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
                                onClick={() => {
                                    setShowReceiptChoice(false);
                                    handleReceiptSelect('apollo');
                                }}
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
                                onClick={() => {
                                    setShowReceiptChoice(false);
                                    handleReceiptSelect('aiims');
                                }}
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

        // Find matching voucher for eligibility preview
        let matchingVoucher = null;
        if (selectedReceipt.category === 'medical') {
            matchingVoucher = vouchers.find(v => v.status === 'active' && v.type === 'health');
        } else if (selectedReceipt.category === 'chronic') {
            matchingVoucher = vouchers.find(v => v.status === 'active' && v.type === 'chronic');
        }

        // Calculate eligibility preview
        let eligibilityPreview: {
            hasVoucher: boolean;
            voucherName?: string;
            voucherPurpose?: string;
            approvedItems: { name: string; price: number }[];
            rejectedItems: { name: string; price: number; reason: string }[];
            totalApproved: number;
            totalRejected: number;
            maxVoucherAmount: number;
        } | null = null;

        if (matchingVoucher) {
            const voucherPurpose = matchingVoucher.purpose;
            const voucherTypeName = matchingVoucher.type === 'health' ? 'Health Voucher' : 'Chronic Disease Voucher';
            const allowedCategories = VOUCHER_POLICY[voucherPurpose] || [];

            const approvedItems: { name: string; price: number }[] = [];
            const rejectedItems: { name: string; price: number; reason: string }[] = [];

            selectedReceipt.items.forEach((item) => {
                if (allowedCategories.includes(item.category)) {
                    approvedItems.push({ name: item.name, price: item.price });
                } else {
                    rejectedItems.push({
                        name: item.name,
                        price: item.price,
                        reason: `Not covered under ${voucherTypeName} - ${voucherPurpose}`
                    });
                }
            });

            const totalApproved = approvedItems.reduce((sum, i) => sum + i.price, 0);
            const totalRejected = rejectedItems.reduce((sum, i) => sum + i.price, 0);
            const availableBalance = matchingVoucher.value - matchingVoucher.usedAmount;
            const perTransactionLimit = matchingVoucher.value * 0.2;
            const maxVoucherAmount = Math.min(totalApproved, availableBalance, perTransactionLimit);

            eligibilityPreview = {
                hasVoucher: true,
                voucherName: matchingVoucher.shortLabel || matchingVoucher.scheme,
                voucherPurpose,
                approvedItems,
                rejectedItems,
                totalApproved,
                totalRejected,
                maxVoucherAmount,
            };
        }

        return (
            <div className="space-y-6">
                <div className="p-4 bg-card border border-border rounded-xl">
                    <div className="flex items-center gap-3 mb-4">
                        {selectedReceipt.category === 'grocery' ? (
                            <ShoppingCart className="w-6 h-6 text-blue-500" />
                        ) : selectedReceipt.category === 'chronic' ? (
                            <Building2 className="w-6 h-6 text-red-500" />
                        ) : (
                            <Pill className="w-6 h-6 text-green-500" />
                        )}
                        <div>
                            <p className="font-semibold text-foreground">{selectedReceipt.store}</p>
                            <p className="text-sm text-muted-foreground capitalize">{selectedReceipt.category === 'chronic' ? 'Cancer Treatment' : selectedReceipt.category}</p>
                        </div>
                    </div>

                    <div className="space-y-2 border-t border-border pt-4">
                        {selectedReceipt.items.map((item, idx) => (
                            <div key={idx} className="flex justify-between text-sm">
                                <span className="text-muted-foreground">{item.name}</span>
                                <span className="font-medium text-foreground">¤{item.price}</span>
                            </div>
                        ))}
                        <div className="flex justify-between pt-2 border-t border-border">
                            <span className="font-semibold text-foreground">Total</span>
                            <span className="font-bold text-foreground text-lg">¤{selectedReceipt.total}</span>
                        </div>
                    </div>
                </div>

                {/* Eligibility Preview */}
                {eligibilityPreview ? (
                    <div className="bg-card border border-border rounded-xl overflow-hidden">
                        <div className="p-4 border-b border-border bg-primary/5">
                            <div className="flex items-center gap-2">
                                <Gift className="w-5 h-5 text-primary" />
                                <p className="font-medium text-foreground">Voucher Coverage Preview</p>
                            </div>
                            <p className="text-sm text-muted-foreground mt-1">
                                {eligibilityPreview.voucherName}
                            </p>
                        </div>

                        {/* Approved Items */}
                        {eligibilityPreview.approvedItems.length > 0 && (
                            <div className="p-4 border-b border-border">
                                <div className="flex items-center gap-2 mb-3">
                                    <CheckCircle className="w-4 h-4 text-success" />
                                    <p className="text-sm font-medium text-success">Covered Items</p>
                                </div>
                                <div className="space-y-2">
                                    {eligibilityPreview.approvedItems.map((item, index) => (
                                        <div key={index} className="flex items-center justify-between text-sm">
                                            <span className="text-foreground">{item.name}</span>
                                            <span className="font-medium text-success">¤{item.price}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Rejected Items */}
                        {eligibilityPreview.rejectedItems.length > 0 && (
                            <div className="p-4 border-b border-border">
                                <div className="flex items-center gap-2 mb-3">
                                    <XCircle className="w-4 h-4 text-destructive" />
                                    <p className="text-sm font-medium text-destructive">Not Covered</p>
                                </div>
                                <div className="space-y-2">
                                    {eligibilityPreview.rejectedItems.map((item, index) => (
                                        <div key={index} className="text-sm">
                                            <div className="flex items-center justify-between">
                                                <span className="text-muted-foreground">{item.name}</span>
                                                <span className="font-medium text-muted-foreground">¤{item.price}</span>
                                            </div>
                                            <p className="text-xs text-destructive/70 mt-0.5">{item.reason}</p>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        )}

                        {/* Summary */}
                        <div className="p-4 bg-success/5">
                            <div className="flex items-center justify-between">
                                <p className="font-medium text-foreground">Max Voucher Amount</p>
                                <p className="text-lg font-bold text-success">
                                    ¤{eligibilityPreview.maxVoucherAmount.toFixed(2)}
                                </p>
                            </div>
                            {eligibilityPreview.totalApproved > eligibilityPreview.maxVoucherAmount && (
                                <p className="text-xs text-muted-foreground mt-1">
                                    (Limited by per-transaction cap or voucher balance)
                                </p>
                            )}
                        </div>
                    </div>
                ) : selectedReceipt.category === 'grocery' ? (
                    <div className="p-4 bg-warning/10 border border-warning/30 rounded-xl">
                        <div className="flex items-center gap-2">
                            <AlertCircle className="w-5 h-5 text-warning" />
                            <p className="font-medium text-foreground">No Voucher Available</p>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                            Grocery items are not covered under health or chronic disease vouchers. Full amount will be paid from bank/wallet.
                        </p>
                    </div>
                ) : (
                    <div className="p-4 bg-warning/10 border border-warning/30 rounded-xl">
                        <div className="flex items-center gap-2">
                            <AlertCircle className="w-5 h-5 text-warning" />
                            <p className="font-medium text-foreground">No Active Voucher</p>
                        </div>
                        <p className="text-sm text-muted-foreground mt-1">
                            You don't have an active voucher for this type of expense. Full amount will be paid from bank/wallet.
                        </p>
                    </div>
                )}

                <button
                    onClick={handleProceedToPayment}
                    className="w-full py-4 bg-primary text-primary-foreground rounded-xl font-semibold"
                >
                    Proceed to Payment
                </button>
            </div>
        );
    };

    const renderPayment = () => (
        <div className="space-y-6">
            <div className="p-4 bg-card border border-border rounded-xl">
                <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Amount to Pay</span>
                    <span className="text-2xl font-bold text-foreground">¤{selectedReceipt?.total}</span>
                </div>
                <p className="text-sm text-muted-foreground mt-1">{selectedReceipt?.store}</p>
            </div>

            {!useSplitPayment && (
                <div className="space-y-3">
                    <p className="text-sm font-medium text-foreground">Select Payment Method</p>

                    {/* Bank Option */}
                    <button
                        onClick={() => {
                            setPaymentMethod('bank');
                            setSelectedVoucherId(null);
                            setUseSplitPayment(false);
                        }}
                        className={`w-full p-4 border rounded-xl flex items-center gap-3 transition-colors ${paymentMethod === 'bank' ? 'border-primary bg-primary/5' : 'border-border bg-card hover:bg-accent/5'
                            }`}
                    >
                        <div className="p-2 bg-blue-500/10 rounded-lg">
                            <Building2 className="w-5 h-5 text-blue-500" />
                        </div>
                        <div className="text-left flex-1">
                            <p className="font-medium text-foreground">Bank Account</p>
                            <p className="text-sm text-muted-foreground">Balance: ¤{bankBalance}</p>
                        </div>
                        {paymentMethod === 'bank' && <Check className="w-5 h-5 text-primary" />}
                    </button>

                    {/* Wallet Option */}
                    <button
                        onClick={() => {
                            setPaymentMethod('wallet');
                            setSelectedVoucherId(null);
                            setUseSplitPayment(false);
                        }}
                        className={`w-full p-4 border rounded-xl flex items-center gap-3 transition-colors ${paymentMethod === 'wallet' ? 'border-primary bg-primary/5' : 'border-border bg-card hover:bg-accent/5'
                            }`}
                    >
                        <div className="p-2 bg-green-500/10 rounded-lg">
                            <Wallet className="w-5 h-5 text-green-500" />
                        </div>
                        <div className="text-left flex-1">
                            <p className="font-medium text-foreground">Wallet</p>
                            <p className="text-sm text-muted-foreground">Balance: ¤{walletBalance}</p>
                        </div>
                        {paymentMethod === 'wallet' && <Check className="w-5 h-5 text-primary" />}
                    </button>

                    {/* Voucher Options - Based on receipt category */}
                    {canUseVoucher && (
                        <div className="space-y-2">
                            <p className="text-sm text-muted-foreground font-medium mt-4">
                                {selectedReceipt?.category === 'chronic' ? 'Use Chronic Disease Voucher' : 'Use Health Voucher'} (Split Payment)
                            </p>
                            {applicableVouchers.map((v) => {
                                const available = v.value - v.usedAmount;
                                return (
                                    <button
                                        key={v.id}
                                        onClick={() => handleVoucherSelect(v.id)}
                                        className="w-full p-4 border border-primary/30 bg-card rounded-xl flex items-center gap-3 hover:bg-primary/5 transition-colors"
                                    >
                                        <div className="p-2 bg-primary/10 rounded-lg">
                                            <Gift className="w-5 h-5 text-primary" />
                                        </div>
                                        <div className="text-left flex-1">
                                            <p className="font-medium text-foreground">{v.shortLabel || v.scheme}</p>
                                            <p className="text-sm text-muted-foreground">Available: ¤{available}</p>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    )}

                    {/* No voucher message for grocery */}
                    {selectedReceipt?.category === 'grocery' && (
                        <div className="p-3 bg-muted/50 rounded-lg">
                            <p className="text-sm text-muted-foreground">
                                💡 Health and chronic disease vouchers cannot be used for grocery purchases
                            </p>
                        </div>
                    )}
                </div>
            )}

            {/* Split Payment UI */}
            {useSplitPayment && selectedVoucher && (
                <div className="space-y-4">
                    <div className="flex items-center justify-between">
                        <p className="text-sm font-medium text-foreground">Split Payment</p>
                        <button
                            onClick={() => {
                                setUseSplitPayment(false);
                                setPaymentMethod(null);
                                setSelectedVoucherId(null);
                            }}
                            className="text-sm text-primary hover:underline"
                        >
                            Cancel
                        </button>
                    </div>

                    {/* Voucher Info */}
                    <div className="p-3 bg-primary/5 border border-primary/20 rounded-lg">
                        <div className="flex items-center gap-2 mb-2">
                            <Gift className="w-4 h-4 text-primary" />
                            <span className="text-sm font-medium text-foreground">
                                {selectedVoucher.shortLabel || selectedVoucher.scheme}
                            </span>
                        </div>
                        <p className="text-xs text-muted-foreground mb-1">
                            Purpose: {selectedVoucher.purpose}
                        </p>
                        <p className="text-xs text-muted-foreground">
                            Available: ¤{voucherBalance} • Max per transaction: ¤{Math.round(selectedVoucher.value * VOUCHER_LIMIT_PERCENTAGE)}
                        </p>
                    </div>

                    {/* Approved Items */}
                    {approvedItems.length > 0 && (
                        <div className="bg-card border border-success/30 rounded-lg overflow-hidden">
                            <div className="p-2 bg-success/5 flex items-center gap-2">
                                <CheckCircle className="w-3.5 h-3.5 text-success" />
                                <p className="text-xs font-medium text-foreground">Covered by Voucher</p>
                            </div>
                            <div className="divide-y divide-border">
                                {approvedItems.map((item, index) => (
                                    <div key={index} className="px-3 py-2 flex items-center justify-between">
                                        <p className="text-sm text-foreground">{item.name}</p>
                                        <p className="text-sm font-medium text-success">¤{item.price}</p>
                                    </div>
                                ))}
                            </div>
                            <div className="p-2 bg-success/5 flex items-center justify-between">
                                <p className="text-xs font-medium text-foreground">Total Eligible</p>
                                <p className="text-sm font-bold text-success">¤{approvedTotal}</p>
                            </div>
                        </div>
                    )}

                    {/* Rejected Items */}
                    {rejectedItems.length > 0 && (
                        <div className="bg-card border border-destructive/30 rounded-lg overflow-hidden">
                            <div className="p-2 bg-destructive/5 flex items-center gap-2">
                                <XCircle className="w-3.5 h-3.5 text-destructive" />
                                <p className="text-xs font-medium text-foreground">Not Covered</p>
                            </div>
                            <div className="divide-y divide-border">
                                {rejectedItems.map((item, index) => (
                                    <div key={index} className="px-3 py-2">
                                        <div className="flex items-center justify-between">
                                            <p className="text-sm text-foreground">{item.name}</p>
                                            <p className="text-sm text-muted-foreground">¤{item.price}</p>
                                        </div>
                                        <p className="text-xs text-destructive">{item.reason}</p>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Voucher Amount Input */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground flex items-center gap-2">
                            <Gift className="w-4 h-4 text-primary" />
                            Voucher
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">¤</span>
                            <input
                                type="number"
                                value={voucherAmount || ''}
                                onChange={(e) => handleVoucherAmountChange(e.target.value)}
                                min={0}
                                max={getMaxVoucherAmount()}
                                className="w-full pl-8 pr-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Max: ¤{getMaxVoucherAmount()}
                        </p>
                    </div>

                    {/* Bank Amount Input */}
                    <div className="space-y-2">
                        <label className="text-sm font-medium text-foreground flex items-center gap-2">
                            <Building2 className="w-4 h-4 text-blue-500" />
                            Bank Account
                        </label>
                        <div className="relative">
                            <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground">¤</span>
                            <input
                                type="number"
                                value={bankAmount || ''}
                                onChange={(e) => handleBankAmountChange(e.target.value)}
                                min={0}
                                max={selectedReceipt?.total || 0}
                                className="w-full pl-8 pr-4 py-3 bg-card border border-border rounded-xl focus:outline-none focus:ring-2 focus:ring-primary"
                            />
                        </div>
                        <p className="text-xs text-muted-foreground">
                            Bank Balance: ¤{bankBalance}
                        </p>
                    </div>

                    {/* Total Summary */}
                    <div className="p-3 bg-card border border-border rounded-lg space-y-2">
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Voucher</span>
                            <span className="font-medium">¤{voucherAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm">
                            <span className="text-muted-foreground">Bank</span>
                            <span className="font-medium">¤{bankAmount.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between text-sm pt-2 border-t border-border">
                            <span className="font-semibold">Total</span>
                            <span className={`font-bold ${Math.abs(voucherAmount + bankAmount - (selectedReceipt?.total || 0)) < 0.01 ? 'text-green-600' : 'text-red-500'}`}>
                                ¤{(voucherAmount + bankAmount).toFixed(2)}
                            </span>
                        </div>
                    </div>

                    {/* Validation Warning */}
                    {!isSplitPaymentValid() && (
                        <div className="flex items-center gap-2 p-3 bg-red-500/10 border border-red-500/20 rounded-lg">
                            <AlertCircle className="w-4 h-4 text-red-500" />
                            <p className="text-sm text-red-600">
                                {bankAmount > bankBalance
                                    ? 'Insufficient bank balance'
                                    : `Total must equal ¤${selectedReceipt?.total}`}
                            </p>
                        </div>
                    )}
                </div>
            )}

            <button
                onClick={handleConfirmPayment}
                disabled={!paymentMethod || (useSplitPayment && !isSplitPaymentValid())}
                className="w-full py-4 bg-primary text-primary-foreground rounded-xl font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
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
                <p className="text-muted-foreground">¤{selectedReceipt?.total} paid to {selectedReceipt?.store}</p>
                {paymentMethod === 'split' && (
                    <p className="text-sm text-muted-foreground mt-2">
                        (¤{voucherAmount} from voucher + ¤{bankAmount} from bank)
                    </p>
                )}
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
            case 'scan': return 'Scan QR';
            case 'receipt': return 'Upload Receipt';
            case 'review': return 'Review';
            case 'payment': return 'Payment';
            case 'success': return 'Success';
            default: return 'Pay';
        }
    };

    const handleBack = () => {
        if (step === 'scan') {
            navigate('/');
        } else if (step === 'receipt') {
            setStep('scan');
        } else if (step === 'review') {
            setStep('receipt');
        } else if (step === 'payment') {
            setStep('review');
        } else if (step === 'success') {
            navigate('/');
        }
    };

    return (
        <MobileLayout>
            <div className="screen-padding">
                <div className="flex items-center gap-3 mb-6">
                    <button
                        onClick={handleBack}
                        className="p-2 hover:bg-accent/10 rounded-lg transition-colors"
                    >
                        <ArrowLeft className="w-5 h-5 text-foreground" />
                    </button>
                    <h1 className="text-xl font-bold text-foreground">{getTitle()}</h1>
                </div>

                {step === 'scan' && renderScan()}
                {step === 'receipt' && renderReceipt()}
                {step === 'review' && renderReview()}
                {step === 'payment' && renderPayment()}
                {step === 'success' && renderSuccess()}
            </div>
        </MobileLayout>
    );
};

export default Pay;
