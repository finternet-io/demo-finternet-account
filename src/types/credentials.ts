/**
 * Finternet UNITS — Credential Type Definitions
 *
 * These TypeScript interfaces mirror the W3C Verifiable Credentials 2.0
 * schemas defined in finternet-io/specs (schemas/ directory).
 * They provide type safety for the Selective Disclosure VP Builder UI.
 */

/** A single claim inside a credential that can be selectively disclosed */
export interface CredentialClaim {
  path: string;
  label: string;
  value: string | number | boolean;
  type: 'string' | 'number' | 'boolean';
}

/** W3C VC 2.0 compliant Verifiable Credential for UNITS */
export interface VerifiableCredential {
  '@context': string[];
  id: string;
  type: string[];
  issuer: {
    id: string;
    name: string;
  };
  validFrom: string;
  validUntil: string;
  credentialSubject: {
    id: string;
    kycStatus: string;
    jurisdiction: string;
    dateOfBirth: string;
    ageOver: number;
    creditScore: number;
    accreditedInvestor: boolean;
  };
}

/** A Zero-Knowledge predicate proof — proves a condition without revealing the raw value */
export interface PredicateProof {
  claimPath: string;
  predicateType: 'greaterThan' | 'greaterThanOrEqual' | 'lessThan' | 'lessThanOrEqual' | 'memberOf';
  threshold?: number;
  memberSet?: string[];
  label: string;
}

/** W3C VC 2.0 compliant Verifiable Presentation for UNITS */
export interface VerifiablePresentation {
  '@context': string[];
  type: string[];
  holder: string;
  verifiableCredential: Array<Partial<VerifiableCredential>>;
  selectiveDisclosure: {
    revealedClaims: string[];
    predicateProofs: Omit<PredicateProof, 'label'>[];
  };
  proof: {
    type: string;
    cryptosuite: string;
    verificationMethod: string;
    proofPurpose: string;
    challenge: string;
    proofValue: string;
  };
}
