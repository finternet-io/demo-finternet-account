import React from 'react';
import { Coins } from 'lucide-react';
import { Asset } from '@/types/finternet';

const assets: Asset[] = [
  { id: '1', name: 'Agri Warehouse Receipt', value: 8000, currency: '₦' },
  { id: '2', name: 'Household Gold', value: 2000, currency: '₦' },
  { id: '3', name: 'Agri Warehouse Receipt', value: 4000, currency: '₦' },
  { id: '4', name: 'Govt. Securities', value: 500, currency: '₦' },
];

const totalValue = assets.reduce((sum, asset) => sum + asset.value, 0);

const AssetsSection: React.FC = () => {
  return (
    <div className="section-card animate-slide-in-bottom" style={{ animationDelay: '100ms' }}>
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-finternet-gold/10 rounded-lg">
            <Coins className="w-5 h-5 text-finternet-gold" />
          </div>
          <h2 className="text-base font-semibold text-foreground underline underline-offset-2">
            Assets
          </h2>
        </div>
        <span className="text-lg font-bold text-primary">
          ₦ {totalValue.toLocaleString()}
        </span>
      </div>

      <div className="space-y-2">
        {assets.slice(0, 4).map((asset, index) => (
          <div
            key={asset.id + index}
            className="asset-row"
          >
            <span className="text-sm text-foreground">{asset.name}</span>
            <span className="text-sm font-medium text-muted-foreground">
              ₦ {asset.value.toLocaleString()}
            </span>
          </div>
        ))}
      </div>

      <button className="w-full text-center text-sm text-muted-foreground mt-3 hover:text-primary transition-colors">
        See more
      </button>
    </div>
  );
};

export default AssetsSection;
