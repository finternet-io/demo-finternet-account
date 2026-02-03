import React, { useState } from 'react';
import MobileLayout from '@/components/layout/MobileLayout';
import HealthRecordsTab from '@/components/health/HealthRecordsTab';
import CoverageTab from '@/components/health/CoverageTab';

const Health: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'records' | 'coverage'>('coverage');

  return (
    <MobileLayout title="Health" showBack>
      {/* Tab Navigation */}
      <div className="px-4 pt-4">
        <div className="flex bg-secondary rounded-xl p-1">
          <button
            onClick={() => setActiveTab('records')}
            className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'records' ? 'tab-active' : 'tab-inactive'
            }`}
          >
            Health Records
          </button>
          <button
            onClick={() => setActiveTab('coverage')}
            className={`flex-1 py-2.5 px-4 rounded-lg text-sm font-medium transition-all ${
              activeTab === 'coverage' ? 'tab-active' : 'tab-inactive'
            }`}
          >
            Coverage & Entitlements
          </button>
        </div>
      </div>

      {/* Tab Content */}
      <div className="animate-fade-in">
        {activeTab === 'records' && <HealthRecordsTab />}
        {activeTab === 'coverage' && <CoverageTab />}
      </div>
    </MobileLayout>
  );
};

export default Health;
