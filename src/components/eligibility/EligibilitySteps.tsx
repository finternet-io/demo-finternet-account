import React, { useEffect, useState } from 'react';
import { Fingerprint, DollarSign, MapPin, Heart, Loader2, CheckCircle } from 'lucide-react';
import { EligibilityCheck } from '@/types/finternet';

const steps: EligibilityCheck[] = [
  { step: '1', status: 'pending', label: 'Verifying identity credentials' },
  { step: '2', status: 'pending', label: 'Verifying income / economic credentials' },
  { step: '3', status: 'pending', label: 'Verifying location eligibility' },
  { step: '4', status: 'pending', label: 'Verifying health criteria' },
];

const iconMap = {
  '1': Fingerprint,
  '2': DollarSign,
  '3': MapPin,
  '4': Heart,
};

interface EligibilityStepsProps {
  onComplete: () => void;
}

const EligibilitySteps: React.FC<EligibilityStepsProps> = ({ onComplete }) => {
  const [currentSteps, setCurrentSteps] = useState<EligibilityCheck[]>(steps);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    if (currentIndex >= steps.length) {
      setTimeout(onComplete, 500);
      return;
    }

    const timer = setTimeout(() => {
      setCurrentSteps((prev) =>
        prev.map((step, index) => {
          if (index === currentIndex) {
            return { ...step, status: 'checking' };
          }
          return step;
        })
      );

      setTimeout(() => {
        setCurrentSteps((prev) =>
          prev.map((step, index) => {
            if (index === currentIndex) {
              return { ...step, status: 'success' };
            }
            return step;
          })
        );
        setCurrentIndex((prev) => prev + 1);
      }, 1200);
    }, 500);

    return () => clearTimeout(timer);
  }, [currentIndex, onComplete]);

  return (
    <div className="space-y-3">
      {currentSteps.map((step, index) => {
        const Icon = iconMap[step.step as keyof typeof iconMap];
        return (
          <div
            key={step.step}
            className={`flex items-center gap-3 p-4 rounded-xl transition-all duration-300 ${
              step.status === 'success'
                ? 'bg-success/10 border border-success/30'
                : step.status === 'checking'
                ? 'bg-primary/10 border border-primary/30'
                : 'bg-secondary border border-border/50'
            }`}
          >
            <div
              className={`p-2 rounded-lg transition-colors ${
                step.status === 'success'
                  ? 'bg-success/20'
                  : step.status === 'checking'
                  ? 'bg-primary/20'
                  : 'bg-secondary'
              }`}
            >
              <Icon
                className={`w-5 h-5 ${
                  step.status === 'success'
                    ? 'text-success'
                    : step.status === 'checking'
                    ? 'text-primary'
                    : 'text-muted-foreground'
                }`}
              />
            </div>
            <div className="flex-1">
              <p
                className={`text-sm font-medium ${
                  step.status === 'success' || step.status === 'checking'
                    ? 'text-foreground'
                    : 'text-muted-foreground'
                }`}
              >
                {step.label}
              </p>
            </div>
            <div className="w-6 h-6 flex items-center justify-center">
              {step.status === 'checking' && (
                <Loader2 className="w-5 h-5 text-primary animate-spin" />
              )}
              {step.status === 'success' && (
                <CheckCircle className="w-5 h-5 text-success" />
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};

export default EligibilitySteps;
