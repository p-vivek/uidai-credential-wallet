import { useEffect } from 'react';
import { fetchCredentials } from '../store/credentialsSlice';
import { useAppDispatch, useAppSelector } from '../store/hooks';
import CredentialCard from './CredentialCard';

export default function Dashboard() {
  const dispatch = useAppDispatch();
  const { items, status, error } = useAppSelector((state) => state.credentials);

  useEffect(() => {
    if (status === 'idle') dispatch(fetchCredentials());
  }, [dispatch, status]);

  const retry = () => dispatch(fetchCredentials());

  return (
    <main className="dashboard">
      <section className="welcome">
        <div>
          <p className="eyebrow">SANDBOX · DEMO WALLET</p>
          <h1>Your credentials</h1>
          <p className="welcome__description">Manage and selectively share your simulated digital identity credentials.</p>
        </div>
        <div className="wallet-summary" aria-label={`${items.length} credentials`}>
          <span className="wallet-summary__number">{items.length}</span>
          <span>Credentials</span>
        </div>
      </section>

      <div className="section-heading">
        <h2>Credential wallet</h2>
        {status === 'succeeded' && <span>{items.length} {items.length === 1 ? 'credential' : 'credentials'}</span>}
      </div>

      {status === 'loading' && (
        <div className="state-panel" role="status">
          <div className="spinner" aria-hidden="true" />
          <h2>Loading credentials</h2>
          <p>Please wait while your wallet is retrieved.</p>
        </div>
      )}

      {status === 'failed' && (
        <div className="state-panel state-panel--error" role="alert">
          <div className="state-icon" aria-hidden="true">!</div>
          <h2>We couldn't load your credentials</h2>
          <p>{error}</p>
          <button className="primary-button" onClick={retry}>Try again</button>
        </div>
      )}

      {status === 'succeeded' && items.length === 0 && (
        <div className="state-panel">
          <div className="state-icon" aria-hidden="true">＋</div>
          <h2>No credentials yet</h2>
          <p>Your wallet is empty. Credentials will appear here when issued.</p>
        </div>
      )}

      {status === 'succeeded' && items.length > 0 && (
        <div className="credential-grid">
          {items.map((credential) => <CredentialCard key={credential.id} credential={credential} />)}
        </div>
      )}
    </main>
  );
}