import React from 'react';
import { Eye, EyeOff } from 'lucide-react';
import { CredentialClaim } from '@/types/credentials';

interface ClaimToggleProps {
  claim: CredentialClaim;
  isRevealed: boolean;
  isDisabledByPredicate: boolean;
  onToggle: (path: string) => void;
}

const ClaimToggle: React.FC<ClaimToggleProps> = ({
  claim,
  isRevealed,
  isDisabledByPredicate,
  onToggle,
}) => {
  const handleClick = () => {
    if (!isDisabledByPredicate) {
      onToggle(claim.path);
    }
  };

  return (
    <button
      onClick={handleClick}
      disabled={isDisabledByPredicate}
      className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
        isDisabledByPredicate
          ? 'bg-yellow-500/10 border border-yellow-500/30 opacity-70 cursor-not-allowed'
          : isRevealed
          ? 'bg-success/10 border border-success/30'
          : 'bg-secondary/50 border border-border/50 hover:border-primary/30'
      }`}
    >
      <div
        className={`p-1.5 rounded-md transition-colors ${
          isDisabledByPredicate
            ? 'bg-yellow-500/20'
            : isRevealed
            ? 'bg-success/20'
            : 'bg-secondary'
        }`}
      >
        {isRevealed ? (
          <Eye className="w-4 h-4 text-success" />
        ) : (
          <EyeOff className="w-4 h-4 text-muted-foreground" />
        )}
      </div>

      <div className="flex-1 text-left">
        <p className="text-sm font-medium text-foreground">{claim.label}</p>
        <p className={`text-xs ${isRevealed ? 'text-foreground' : 'text-muted-foreground line-through'}`}>
          {isDisabledByPredicate
            ? 'Using ZK proof instead'
            : isRevealed
            ? String(claim.value)
            : '••••••'}
        </p>
      </div>

      <div
        className={`w-10 h-6 rounded-full transition-colors relative ${
          isDisabledByPredicate
            ? 'bg-yellow-500/30'
            : isRevealed
            ? 'bg-success'
            : 'bg-muted-foreground/30'
        }`}
      >
        <div
          className={`absolute top-1 w-4 h-4 rounded-full bg-white transition-transform ${
            isRevealed || isDisabledByPredicate ? 'translate-x-5' : 'translate-x-1'
          }`}
        />
      </div>
    </button>
  );
};

export default ClaimToggle;
