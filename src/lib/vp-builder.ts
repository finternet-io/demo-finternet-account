/**
 * VP Builder — Verifiable Presentation Construction Engine
 *
 * This utility takes a full Verifiable Credential, a set of claims the user
 * chose to reveal, and a set of ZK predicates, and assembles a W3C VC 2.0
 * compliant Verifiable Presentation JSON payload.
 *
 * In production, this would call BBS+ / Longfellow-ZK libraries to generate
 * real cryptographic proofs. For this demo, we generate structurally-valid
 * mock proofs to demonstrate the data flow.
 */

import { VerifiableCredential, VerifiablePresentation, PredicateProof } from '@/types/credentials';

/**
 * Build a Verifiable Presentation from a credential.
 *
 * @param credential - The full VC from the holder's credential store
 * @param revealedClaimPaths - Which claim paths the user chose to reveal (BBS+ selective disclosure)
 * @param predicates - ZK predicate proofs to include (prove conditions without revealing values)
 * @returns A W3C VC 2.0 compliant VerifiablePresentation
 */
export function buildVerifiablePresentation(
  credential: VerifiableCredential,
  revealedClaimPaths: string[],
  predicates: PredicateProof[]
): VerifiablePresentation {
  // Step 1: Build a derived credential containing ONLY the revealed claims
  const derivedSubject: Record<string, unknown> = {
    id: credential.credentialSubject.id,
  };

  for (const path of revealedClaimPaths) {
    const fieldName = path.split('.').pop();
    if (fieldName && fieldName in credential.credentialSubject) {
      derivedSubject[fieldName] =
        credential.credentialSubject[fieldName as keyof typeof credential.credentialSubject];
    }
  }

  // Step 2: Determine cryptosuite based on which proof modes are used
  const hasPredicates = predicates.length > 0;
  const hasRevealed = revealedClaimPaths.length > 0;
  const cryptosuite = hasPredicates ? 'longfellow-zk-2026' : 'bbs-2023';
  const proofType = hasPredicates ? 'ZeroKnowledgeProof' : 'DataIntegrityProof';

  // Step 3: Construct the VP
  const vp: VerifiablePresentation = {
    '@context': [
      'https://www.w3.org/ns/credentials/v2',
      'https://finternet.io/ns/credentials/v1',
    ],
    type: ['VerifiablePresentation'],
    holder: credential.credentialSubject.id,
    verifiableCredential: [
      {
        '@context': credential['@context'],
        type: credential.type,
        credentialSubject: derivedSubject as VerifiableCredential['credentialSubject'],
      },
    ],
    selectiveDisclosure: {
      revealedClaims: revealedClaimPaths,
      predicateProofs: predicates.map(({ label, ...rest }) => rest),
    },
    proof: {
      type: proofType,
      cryptosuite,
      verificationMethod: `${credential.credentialSubject.id}#key-1`,
      proofPurpose: 'authentication',
      challenge: `units-transfer-challenge-${Date.now().toString(36)}`,
      proofValue: generateMockProofValue(),
    },
  };

  return vp;
}

/** Generate a mock base64url-encoded proof string for demo purposes */
function generateMockProofValue(): string {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
  let result = 'z';
  for (let i = 0; i < 43; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result + '...';
}
