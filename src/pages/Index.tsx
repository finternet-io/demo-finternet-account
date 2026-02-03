import React from 'react';
import MobileLayout from '@/components/layout/MobileLayout';
import Header from '@/components/home/Header';
import CredentialsSection from '@/components/home/CredentialsSection';
import AssetsSection from '@/components/home/AssetsSection';
import MoneySection from '@/components/home/MoneySection';

const Index: React.FC = () => {
  return (
    <MobileLayout>
      <Header />
      <div className="screen-padding space-y-4">
        <CredentialsSection />
        <AssetsSection />
        <MoneySection />
      </div>
    </MobileLayout>
  );
};

export default Index;
