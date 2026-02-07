import React, { useState } from 'react';
import { Shield, FileCheck, Lock, ChevronRight, CheckCircle } from 'lucide-react';
import { HealthScheme } from '@/types/finternet';
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp';

interface ConsentStepProps {
  selectedSchemes: HealthScheme[];
  onConsent: () => void;
}

const ConsentStep: React.FC<ConsentStepProps> = ({ selectedSchemes, onConsent }) => {
  const [otp, setOtp] = useState('');
  const [isVerifying, setIsVerifying] = useState(false);
  const [isVerified, setIsVerified] = useState(false);

  const handleOtpComplete = (value: string) => {
    setOtp(value);
    if (value.length === 6) {
      setIsVerifying(true);
      // Simulate OTP verification
      setTimeout(() => {
        setIsVerifying(false);
        setIsVerified(true);
      }, 1500);
    }
  };

  const handleContinue = () => {
    onConsent();
  };

  const credentialsToShare = [
    { icon: '🪪', label: 'Identity Credentials' },
    { icon: '💰', label: 'Income Verification' },
    { icon: '📍', label: 'Location Data' },
    { icon: '🏥', label: 'Health Records' },
  ];

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-6">
        <div className="w-16 h-16 mx-auto mb-4 bg-primary/10 rounded-full flex items-center justify-center">
          <Shield className="w-8 h-8 text-primary" />
        </div>
        <h2 className="text-lg font-semibold text-foreground mb-2">
          Consent Required
        </h2>
        <p className="text-sm text-muted-foreground">
          To apply for the selected scheme{selectedSchemes.length > 1 ? 's' : ''}, we need your consent to share relevant verified credentials with the scheme provider.
        </p>
      </div>

      {/* Selected Schemes Summary */}
      <div className="section-card mb-4">
        <div className="flex items-center gap-2 mb-3">
          <FileCheck className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Applying for:</h3>
        </div>
        <div className="space-y-2">
          {selectedSchemes.map((scheme) => (
            <div key={scheme.id} className="bg-secondary/50 rounded-lg p-3 flex items-center justify-between">
              <span className="text-sm font-medium text-foreground">{scheme.name}</span>
              <span className="text-xs text-primary font-semibold">¤{scheme.coverage.toLocaleString()}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Credentials to Share */}
      <div className="section-card mb-4">
        <div className="flex items-center gap-2 mb-3">
          <Lock className="w-4 h-4 text-primary" />
          <h3 className="text-sm font-semibold text-foreground">Credentials to be shared:</h3>
        </div>
        <div className="grid grid-cols-2 gap-2">
          {credentialsToShare.map((cred, index) => (
            <div key={index} className="bg-secondary/50 rounded-lg p-3 flex items-center gap-2">
              <span className="text-lg">{cred.icon}</span>
              <span className="text-xs text-foreground">{cred.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* OTP Verification */}
      <div className="section-card mb-6">
        <div className="text-center">
          <p className="text-sm text-muted-foreground mb-4">
            Enter the 6-digit OTP sent to your registered mobile number
          </p>
          
          {!isVerified ? (
            <>
              <div className="flex justify-center mb-4">
                <InputOTP
                  maxLength={6}
                  value={otp}
                  onChange={handleOtpComplete}
                  disabled={isVerifying}
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>
              
              {isVerifying && (
                <div className="flex items-center justify-center gap-2 text-sm text-muted-foreground">
                  <div className="w-4 h-4 border-2 border-primary border-t-transparent rounded-full animate-spin" />
                  <span>Verifying...</span>
                </div>
              )}
              
              <p className="text-xs text-muted-foreground mt-3">
                Demo: Enter any 6 digits (e.g., 123456)
              </p>
            </>
          ) : (
            <div className="flex items-center justify-center gap-2 text-success">
              <CheckCircle className="w-5 h-5" />
              <span className="text-sm font-medium">Consent verified successfully</span>
            </div>
          )}
        </div>
      </div>

      <button
        onClick={handleContinue}
        disabled={!isVerified}
        className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span>Give Consent & Continue</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};

export default ConsentStep;
