import React, { useState } from 'react';
import { Code, Copy, CheckCircle } from 'lucide-react';
import { VerifiablePresentation } from '@/types/credentials';

interface VPOutputProps {
  presentation: VerifiablePresentation | null;
}

const VPOutput: React.FC<VPOutputProps> = ({ presentation }) => {
  const [copied, setCopied] = useState(false);

  if (!presentation) {
    return (
      <div className="section-card animate-fade-in">
        <div className="flex items-center gap-2 mb-3">
          <div className="p-2 bg-blue-500/10 rounded-lg">
            <Code className="w-5 h-5 text-blue-500" />
          </div>
          <h3 className="text-base font-semibold text-foreground">Generated VP</h3>
        </div>
        <div className="bg-secondary/50 rounded-lg p-6 text-center">
          <p className="text-sm text-muted-foreground">
            Select claims to reveal or ZK predicates to prove, then generate the Verifiable Presentation.
          </p>
        </div>
      </div>
    );
  }

  const jsonString = JSON.stringify(presentation, null, 2);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="section-card animate-fade-in">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <div className="p-2 bg-success/10 rounded-lg">
            <Code className="w-5 h-5 text-success" />
          </div>
          <div>
            <h3 className="text-base font-semibold text-foreground">Generated VP</h3>
            <p className="text-xs text-muted-foreground">
              W3C VC 2.0 • {presentation.proof.cryptosuite}
            </p>
          </div>
        </div>
        <button
          onClick={handleCopy}
          className="p-2 hover:bg-secondary rounded-lg transition-colors"
        >
          {copied ? (
            <CheckCircle className="w-4 h-4 text-success" />
          ) : (
            <Copy className="w-4 h-4 text-muted-foreground" />
          )}
        </button>
      </div>

      <div className="bg-gray-950 rounded-lg p-4 overflow-x-auto max-h-64 overflow-y-auto">
        <pre className="text-xs text-green-400 font-mono whitespace-pre">
          {jsonString}
        </pre>
      </div>

      <div className="mt-3 grid grid-cols-2 gap-2">
        <div className="bg-secondary/50 rounded-lg p-2 text-center">
          <p className="text-xs text-muted-foreground">Revealed Claims</p>
          <p className="text-sm font-semibold text-foreground">
            {presentation.selectiveDisclosure.revealedClaims.length}
          </p>
        </div>
        <div className="bg-secondary/50 rounded-lg p-2 text-center">
          <p className="text-xs text-muted-foreground">ZK Predicates</p>
          <p className="text-sm font-semibold text-foreground">
            {presentation.selectiveDisclosure.predicateProofs.length}
          </p>
        </div>
      </div>
    </div>
  );
};

export default VPOutput;
