import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import SecureDataMask from './SecureDataMask';

describe('SecureDataMask', () => {
  beforeEach(() => jest.useFakeTimers());
  afterEach(() => {
    act(() => jest.runOnlyPendingTimers());
  });
  afterEach(() => jest.useRealTimers());

  it('masks sensitive text by default', () => {
    render(<SecureDataMask value="1234-5678-9012" maskedValue="XXXX-XXXX-9012" />);
    expect(screen.getByText('XXXX-XXXX-9012')).toBeInTheDocument();
    expect(screen.queryByText('1234-5678-9012')).not.toBeInTheDocument();
  });

  it('reveals after click and masks again after ten seconds', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    render(<SecureDataMask value="1234-5678-9012" maskedValue="XXXX-XXXX-9012" />);

    await user.click(screen.getByRole('button', { name: /reveal/i }));
    expect(screen.getByText('1234-5678-9012')).toBeInTheDocument();

    act(() => jest.advanceTimersByTime(9_999));
    expect(screen.getByText('1234-5678-9012')).toBeInTheDocument();

    act(() => jest.advanceTimersByTime(1));
    expect(screen.getByText('XXXX-XXXX-9012')).toBeInTheDocument();
    expect(screen.queryByText('1234-5678-9012')).not.toBeInTheDocument();
    expect(screen.getByRole('button', { name: /reveal/i })).toHaveAttribute('aria-expanded', 'false');
  });

  it('allows the user to hide immediately', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    render(<SecureDataMask value="secret-value" maskedValue="••••" />);
    await user.click(screen.getByRole('button', { name: /reveal/i }));
    expect(screen.getByText('secret-value')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: /hide/i }));
    expect(screen.getByText('••••')).toBeInTheDocument();
  });

  it('announces reveal/hide changes', async () => {
    const user = userEvent.setup({ advanceTimers: jest.advanceTimersByTime });
    render(<SecureDataMask value="secret-value" maskedValue="••••" label="Identity number" />);
    await user.click(screen.getByRole('button', { name: /reveal identity number/i }));
    expect(screen.getByRole('status')).toHaveTextContent(/revealed/i);
  });
});