import React from 'react';
import { Menu } from 'lucide-react';
import { useWallet } from '@/context/WalletContext';

const Header: React.FC = () => {
  const { user } = useWallet();

  return (
    <header className="bg-card px-4 py-3 flex items-center justify-between border-b border-border">
      <div className="flex items-center gap-1">
        <button className="p-1.5 hover:bg-secondary rounded-lg transition-colors">
          <Menu className="w-5 h-5 text-muted-foreground" />
        </button>
        <div className="flex items-center gap-2">
          <img
            src="/fnet-logo-blue-1-scaled.png"
            alt="Finternet"
            className="h-8 w-auto"
          />
        </div>
      </div>

      <div className="text-center">
        <span className="text-sm font-medium text-muted-foreground">Home</span>
      </div>

      <div className="text-right">
        <span className="text-sm text-muted-foreground">Hey, </span>
        <span className="text-sm font-semibold text-foreground">{user.name}</span>
      </div>
    </header>
  );
};

export default Header;
