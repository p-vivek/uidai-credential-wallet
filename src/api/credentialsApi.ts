import type { Credential } from '../types/credential';
import { mockCredentials } from './mockCredentials';

export async function getCredentials(): Promise<Credential[]> {
  const params = new URLSearchParams(window.location.search);
  if (params.get('apiError') === 'true') {
    throw new Error('Unable to load credentials. Please try again.');
  }

  const basePath = new URL(document.baseURI).pathname;
  if (basePath !== '/') {
    return mockCredentials;
  }

  const response = await fetch(`${basePath}api/credentials`, { method: 'GET' });
  if (!response.ok) {
    throw new Error(`Credential API returned ${response.status}`);
  }
  return response.json() as Promise<Credential[]>;
}