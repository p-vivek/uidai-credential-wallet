export type CredentialType = 'identity' | 'address' | 'kyc';

export interface Credential {
  id: string;
  title: string;
  issuer: string;
  type: CredentialType;
  issuedAt: string;
  status: 'verified' | 'pending' | 'expired';
  holderName: string;
  maskedIdentifier: string;
  sensitiveIdentifier: string;
  description: string;
}