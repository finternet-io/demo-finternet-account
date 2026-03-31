import React, { useState, useMemo } from 'react';
import MobileLayout from '@/components/layout/MobileLayout';
import CredentialViewer from '@/components/disclosure/CredentialViewer';
import ClaimToggle from '@/components/disclosure/ClaimToggle';
import PredicateBuilder from '@/components/disclosure/PredicateBuilder';
import VPOutput from '@/components/disclosure/VPOutput';
import { Eye, Zap } from 'lucide-react';
import { PredicateProof, VerifiablePresentation } from '@/types/credentials';
import { mockKYCCredential, extractableClaims, availablePredicates } from '@/data/mockCredential';
import { buildVerifiablePresentation } from '@/lib/vp-builder';

const SelectiveDisclosure: React.FC = () => {
  // State: which claim paths the user has toggled ON (to reveal)
  const [revealedPaths, setRevealedPaths] = useState<Set<string>>(new Set());
  // State: which ZK predicates the user has activated
  const [activePredicates, setActivePredicates] = useState<PredicateProof[]>([]);
  // State: the generated VP (null until user clicks Generate)
  const [generatedVP, setGeneratedVP] = useState<VerifiablePresentation | null>(null);

  // Which claim paths are covered by ZK predicates (these can't be toggled as revealed)
  const predicateCoveredPaths = useMemo(
    () => new Set(activePredicates.map((p) => p.claimPath)),
    [activePredicates]
  );

  const handleToggleClaim = (path: string) => {
    setRevealedPaths((prev) => {
      const next = new Set(prev);
      if (next.has(path)) {
        next.delete(path);
      } else {
        next.add(path);
      }
      return next;
    });
    setGeneratedVP(null); // Reset output when user changes selection
  };

  const handleTogglePredicate = (predicate: PredicateProof) => {
    setActivePredicates((prev) => {
      const exists = prev.some((p) => p.claimPath === predicate.claimPath);
      if (exists) {
        return prev.filter((p) => p.claimPath !== predicate.claimPath);
      }
      return [...prev, predicate];
    });
    // Remove from revealed if predicate is activated for same field
    setRevealedPaths((prev) => {
      const next = new Set(prev);
      next.delete(predicate.claimPath);
      return next;
    });
    setGeneratedVP(null);
  };

  const handleGenerate = () => {
    const vp = buildVerifiablePresentation(
      mockKYCCredential,
      Array.from(revealedPaths),
      activePredicates
    );
    setGeneratedVP(vp);
  };

  const hasSelection = revealedPaths.size > 0 || activePredicates.length > 0;

  return (
    <MobileLayout title="Selective Disclosure" showBack showNav={false}>
      <div className="screen-padding space-y-4">
        {/* Section 1: View the full credential */}
        <CredentialViewer credential={mockKYCCredential} />

        {/* Section 2: Choose which claims to reveal (BBS+ selective disclosure) */}
        <div className="section-card animate-fade-in">
          <div className="flex items-center gap-2 mb-3">
            <div className="p-2 bg-success/10 rounded-lg">
              <Eye className="w-5 h-5 text-success" />
            </div>
            <div>
              <h3 className="text-base font-semibold text-foreground">Selective Disclosure</h3>
              <p className="text-xs text-muted-foreground">
                Choose which claims to reveal (BBS+)
              </p>
            </div>
          </div>

          <div className="space-y-2">
            {extractableClaims.map((claim) => (
              <ClaimToggle
                key={claim.path}
                claim={claim}
                isRevealed={revealedPaths.has(claim.path)}
                isDisabledByPredicate={predicateCoveredPaths.has(claim.path)}
                onToggle={handleToggleClaim}
              />
            ))}
          </div>
        </div>

        {/* Section 3: ZK Predicate Proofs */}
        <PredicateBuilder
          availablePredicates={availablePredicates}
          activePredicates={activePredicates}
          onTogglePredicate={handleTogglePredicate}
        />

        {/* Generate Button */}
        <button
          onClick={handleGenerate}
          disabled={!hasSelection}
          className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Zap className="w-4 h-4" />
          <span>Generate Verifiable Presentation</span>
        </button>

        {/* Section 4: Output */}
        <VPOutput presentation={generatedVP} />
      </div>
    </MobileLayout>
  );
};

export default SelectiveDisclosure;
