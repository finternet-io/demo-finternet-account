import React from 'react';
import MobileLayout from '@/components/layout/MobileLayout';
import Header from '@/components/home/Header';
import CredentialsSection from '@/components/home/CredentialsSection';
import AssetsSection from '@/components/home/AssetsSection';
import MoneySection from '@/components/home/MoneySection';
import PaySection from '@/components/home/PaySection';

const Index: React.FC = () => {
  return (
    <MobileLayout>
      <Header />
      <div className="screen-padding space-y-4">
        <CredentialsSection />
        <AssetsSection />
        <MoneySection />
        <PaySection />
      </div>
    </MobileLayout>
  );
};

export default Index;
