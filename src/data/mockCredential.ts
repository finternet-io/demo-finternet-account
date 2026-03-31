/**
 * Mock KYC Credential — Realistic test data for the VP Builder UI
 *
 * This simulates a credential issued by a Trust Provider (like a KYC authority)
 * and stored in the holder's Finternet credential store.
 */

import { VerifiableCredential, CredentialClaim, PredicateProof } from '@/types/credentials';

/** A sample W3C VC 2.0 KYC credential for demo purposes */
export const mockKYCCredential: VerifiableCredential = {
  '@context': [
    'https://www.w3.org/ns/credentials/v2',
    'https://finternet.io/ns/credentials/v1',
  ],
  id: 'urn:uuid:a1b2c3d4-e5f6-7890-abcd-ef1234567890',
  type: ['VerifiableCredential', 'FinternetKYCCredential'],
  issuer: {
    id: 'did:finternet:trust-provider:kyc-authority-india',
    name: 'KYC Authority India',
  },
  validFrom: '2026-01-15T00:00:00Z',
  validUntil: '2027-01-15T00:00:00Z',
  credentialSubject: {
    id: 'did:finternet:account:0xabc123def456',
    kycStatus: 'verified',
    jurisdiction: 'IN',
    dateOfBirth: '2004-06-15',
    ageOver: 18,
    creditScore: 782,
    accreditedInvestor: false,
  },
};

/** Extractable claims from the mock credential — these are what the user can toggle on/off */
export const extractableClaims: CredentialClaim[] = [
  { path: 'credentialSubject.kycStatus', label: 'KYC Status', value: 'verified', type: 'string' },
  { path: 'credentialSubject.jurisdiction', label: 'Jurisdiction', value: 'IN', type: 'string' },
  { path: 'credentialSubject.dateOfBirth', label: 'Date of Birth', value: '2004-06-15', type: 'string' },
  { path: 'credentialSubject.ageOver', label: 'Age Over', value: 18, type: 'number' },
  { path: 'credentialSubject.creditScore', label: 'Credit Score', value: 782, type: 'number' },
  { path: 'credentialSubject.accreditedInvestor', label: 'Accredited Investor', value: false, type: 'boolean' },
];

/** Available ZK predicates the user can apply instead of revealing raw values */
export const availablePredicates: PredicateProof[] = [
  {
    claimPath: 'credentialSubject.creditScore',
    predicateType: 'greaterThan',
    threshold: 750,
    label: 'Credit Score > 750',
  },
  {
    claimPath: 'credentialSubject.ageOver',
    predicateType: 'greaterThanOrEqual',
    threshold: 18,
    label: 'Age ≥ 18',
  },
  {
    claimPath: 'credentialSubject.jurisdiction',
    predicateType: 'memberOf',
    memberSet: ['IN', 'SG', 'US'],
    label: 'Jurisdiction ∈ {IN, SG, US}',
  },
];
