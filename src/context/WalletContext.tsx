import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Voucher, AuditEntry } from '@/types/finternet';

interface WalletContextType {
  user: User;
  vouchers: Voucher[];
  auditTrail: AuditEntry[];
  bankBalance: number;
  walletBalance: number;
  addVoucher: (voucher: Voucher) => void;
  updateVoucher: (id: string, updates: Partial<Voucher>) => void;
  addAuditEntry: (entry: AuditEntry) => void;
  hasActiveHealthVoucher: boolean;
}

const WalletContext = createContext<WalletContextType | undefined>(undefined);

export const useWallet = () => {
  const context = useContext(WalletContext);
  if (!context) {
    throw new Error('useWallet must be used within a WalletProvider');
  }
  return context;
};

interface WalletProviderProps {
  children: ReactNode;
}

export const WalletProvider: React.FC<WalletProviderProps> = ({ children }) => {
  const [user] = useState<User>({
    name: 'Vincent',
    location: 'Nigeria',
  });

  const [vouchers, setVouchers] = useState<Voucher[]>([]);
  const [auditTrail, setAuditTrail] = useState<AuditEntry[]>([]);
  const [bankBalance] = useState(200);
  const [walletBalance] = useState(100);

  const addVoucher = (voucher: Voucher) => {
    setVouchers((prev) => [...prev, voucher]);
  };

  const updateVoucher = (id: string, updates: Partial<Voucher>) => {
    setVouchers((prev) =>
      prev.map((v) => (v.id === id ? { ...v, ...updates } : v))
    );
  };

  const addAuditEntry = (entry: AuditEntry) => {
    setAuditTrail((prev) => [...prev, entry]);
  };

  const hasActiveHealthVoucher = vouchers.some(
    (v) => v.type === 'health' && v.status === 'active'
  );

  return (
    <WalletContext.Provider
      value={{
        user,
        vouchers,
        auditTrail,
        bankBalance,
        walletBalance,
        addVoucher,
        updateVoucher,
        addAuditEntry,
        hasActiveHealthVoucher,
      }}
    >
      {children}
    </WalletContext.Provider>
  );
};
