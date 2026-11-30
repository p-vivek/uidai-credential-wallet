import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { render, screen } from '@testing-library/react';
import credentialsReducer from '../store/credentialsSlice';
import Dashboard from './Dashboard';

function renderDashboard(preloadedState?: { credentials: ReturnType<typeof credentialsReducer> }) {
  const store = configureStore({
    reducer: { credentials: credentialsReducer },
    preloadedState
  });
  return render(<Provider store={store}><Dashboard /></Provider>);
}

describe('Dashboard states', () => {
  it('shows loading state', () => {
    renderDashboard({ credentials: { items: [], status: 'loading', error: null } });
    expect(screen.getByRole('status')).toHaveTextContent(/loading credentials/i);
  });

  it('shows error state', () => {
    renderDashboard({ credentials: { items: [], status: 'failed', error: 'Network error' } });
    expect(screen.getByRole('alert')).toHaveTextContent('Network error');
  });

  it('shows empty state', () => {
    renderDashboard({ credentials: { items: [], status: 'succeeded', error: null } });
    expect(screen.getByText(/no credentials yet/i)).toBeInTheDocument();
  });
});