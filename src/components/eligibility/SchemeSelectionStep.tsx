import React, { useState } from 'react';
import { CheckCircle, Star, ChevronRight } from 'lucide-react';
import { HealthScheme } from '@/types/finternet';

interface SchemeSelectionStepProps {
  schemes: HealthScheme[];
  onContinue: (selectedSchemes: HealthScheme[]) => void;
}

const SchemeSelectionStep: React.FC<SchemeSelectionStepProps> = ({ schemes, onContinue }) => {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  const toggleScheme = (schemeId: string) => {
    setSelectedIds(prev => 
      prev.includes(schemeId) 
        ? prev.filter(id => id !== schemeId)
        : [...prev, schemeId]
    );
  };

  const handleContinue = () => {
    const selectedSchemes = schemes.filter(s => selectedIds.includes(s.id));
    onContinue(selectedSchemes);
  };

  const sortedSchemes = [...schemes].sort((a, b) => {
    if (a.isRecommended && !b.isRecommended) return -1;
    if (!a.isRecommended && b.isRecommended) return 1;
    return 0;
  });

  return (
    <div className="animate-fade-in">
      <div className="text-center mb-6">
        <div className="inline-flex items-center gap-2 px-4 py-2 bg-success/10 rounded-full mb-4">
          <CheckCircle className="w-4 h-4 text-success" />
          <span className="text-sm font-medium text-success">Verification Complete</span>
        </div>
        <h2 className="text-lg font-semibold text-foreground mb-2">
          Eligible Schemes Found
        </h2>
        <p className="text-sm text-muted-foreground">
          Based on your verified profile, you qualify for the following health schemes. Select the ones you want to apply for.
        </p>
      </div>

      <div className="space-y-3 mb-6">
        {sortedSchemes.map((scheme) => {
          const isSelected = selectedIds.includes(scheme.id);
          return (
            <button
              key={scheme.id}
              onClick={() => toggleScheme(scheme.id)}
              className={`w-full text-left rounded-xl p-4 border transition-all ${
                isSelected
                  ? 'bg-primary/10 border-primary shadow-sm'
                  : scheme.isRecommended
                  ? 'bg-primary/5 border-primary/30 hover:border-primary/50'
                  : 'bg-secondary/50 border-border hover:border-primary/30'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 mt-0.5 ${
                  isSelected 
                    ? 'border-primary bg-primary' 
                    : 'border-muted-foreground'
                }`}>
                  {isSelected && <CheckCircle className="w-3 h-3 text-white" />}
                </div>
                
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    {scheme.isRecommended && (
                      <Star className="w-3.5 h-3.5 text-primary fill-primary" />
                    )}
                    <p className="text-sm font-semibold text-foreground">
                      {scheme.name}
                    </p>
                  </div>
                  <p className="text-xs text-muted-foreground mb-2">
                    {scheme.description}
                  </p>
                  
                  {scheme.eligibilityReason && (
                    <div className="bg-success/10 rounded-lg p-2 mb-2">
                      <p className="text-xs text-success flex items-start gap-1">
                        <CheckCircle className="w-3 h-3 mt-0.5 flex-shrink-0" />
                        {scheme.eligibilityReason}
                      </p>
                    </div>
                  )}
                  
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-muted-foreground">
                      Coverage: <span className="font-semibold text-primary">¤{scheme.coverage.toLocaleString()}</span>
                    </span>
                    <span className="text-xs text-muted-foreground">
                      Valid: {scheme.validityDays} days
                    </span>
                  </div>
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <button
        onClick={handleContinue}
        disabled={selectedIds.length === 0}
        className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
      >
        <span>Continue with {selectedIds.length} scheme{selectedIds.length !== 1 ? 's' : ''}</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </div>
  );
};

export default SchemeSelectionStep;
