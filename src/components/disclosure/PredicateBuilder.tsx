import React from 'react';
import { Lock, CheckCircle, Plus, X } from 'lucide-react';
import { PredicateProof } from '@/types/credentials';

interface PredicateBuilderProps {
  availablePredicates: PredicateProof[];
  activePredicates: PredicateProof[];
  onTogglePredicate: (predicate: PredicateProof) => void;
}

const PredicateBuilder: React.FC<PredicateBuilderProps> = ({
  availablePredicates,
  activePredicates,
  onTogglePredicate,
}) => {
  const isActive = (predicate: PredicateProof) =>
    activePredicates.some((p) => p.claimPath === predicate.claimPath);

  return (
    <div className="section-card animate-fade-in">
      <div className="flex items-center gap-2 mb-3">
        <div className="p-2 bg-purple-500/10 rounded-lg">
          <Lock className="w-5 h-5 text-purple-500" />
        </div>
        <div>
          <h3 className="text-base font-semibold text-foreground">ZK Predicate Proofs</h3>
          <p className="text-xs text-muted-foreground">
            Prove conditions without revealing actual values
          </p>
        </div>
      </div>

      <div className="space-y-2">
        {availablePredicates.map((predicate) => {
          const active = isActive(predicate);
          return (
            <button
              key={predicate.claimPath}
              onClick={() => onTogglePredicate(predicate)}
              className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-200 ${
                active
                  ? 'bg-purple-500/10 border border-purple-500/30'
                  : 'bg-secondary/50 border border-border/50 hover:border-purple-500/30'
              }`}
            >
              <div
                className={`p-1.5 rounded-md transition-colors ${
                  active ? 'bg-purple-500/20' : 'bg-secondary'
                }`}
              >
                {active ? (
                  <CheckCircle className="w-4 h-4 text-purple-500" />
                ) : (
                  <Plus className="w-4 h-4 text-muted-foreground" />
                )}
              </div>

              <div className="flex-1 text-left">
                <p className="text-sm font-medium text-foreground">{predicate.label}</p>
                <p className="text-xs text-muted-foreground">
                  {predicate.predicateType === 'memberOf'
                    ? `Proves membership in {${predicate.memberSet?.join(', ')}}`
                    : `Proves value ${predicate.predicateType === 'greaterThan' ? '>' : '≥'} ${predicate.threshold}`}
                </p>
              </div>

              {active && (
                <X className="w-4 h-4 text-purple-400 flex-shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {activePredicates.length > 0 && (
        <div className="mt-3 p-2 bg-purple-500/5 rounded-lg">
          <p className="text-xs text-purple-400 text-center">
            🔒 {activePredicates.length} predicate{activePredicates.length > 1 ? 's' : ''} active — raw values will NOT be revealed
          </p>
        </div>
      )}
    </div>
  );
};

export default PredicateBuilder;
