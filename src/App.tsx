import Dashboard from './components/Dashboard';

export default function App() {
  return (
    <div className="app-shell">
      <header className="app-header">
        <a className="brand" href="/" aria-label="Credential Wallet home">
          <span className="brand-mark" aria-hidden="true">◈</span>
          <span>Credential<span className="brand-light">Wallet</span></span>
        </a>
        <div className="header-right">
          <span className="environment"><span className="environment-dot" /> Sandbox</span>
          <button type="button" className="profile-button" aria-label="Demo user profile">AS</button>
        </div>
      </header>
      <Dashboard />
      <footer className="app-footer">
        <span>Demo environment · Simulated credentials only</span>
        <span>Privacy first</span>
      </footer>
    </div>
  );
}