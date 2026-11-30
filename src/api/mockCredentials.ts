import type { Credential } from '../types/credential';

export const mockCredentials: Credential[] = [
  {
    id: 'cred-001',
    title: 'Identity Credential',
    issuer: 'Demo Identity Authority',
    type: 'identity',
    issuedAt: '2025-03-12',
    status: 'verified',
    holderName: 'Aarav Sharma',
    maskedIdentifier: 'XXXX-XXXX-4821',
    sensitiveIdentifier: '1234-5678-4821',
    description: 'Simulated identity credential for sandbox testing.'
  },
  {
    id: 'cred-002',
    title: 'Address Credential',
    issuer: 'Demo Address Verification',
    type: 'address',
    issuedAt: '2025-01-08',
    status: 'verified',
    holderName: 'Aarav Sharma',
    maskedIdentifier: 'Address hidden',
    sensitiveIdentifier: '42 Demo Street, Bengaluru, Karnataka',
    description: 'Mock proof of address.'
  },
  {
    id: 'cred-003',
    title: 'eKYC Credential',
    issuer: 'Sandbox KYC Provider',
    type: 'kyc',
    issuedAt: '2024-12-20',
    status: 'pending',
    holderName: 'Aarav Sharma',
    maskedIdentifier: 'XXXX-XXXX-9306',
    sensitiveIdentifier: '9988-7766-9306',
    description: 'Simulated KYC profile awaiting verification.'
  }
];
