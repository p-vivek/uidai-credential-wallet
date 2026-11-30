import { useEffect, useRef, useState } from 'react';

interface SecureDataMaskProps {
  value: string;
  maskedValue?: string;
  label?: string;
  timeoutMs?: number;
}

export default function SecureDataMask({
  value,
  maskedValue,
  label = 'Sensitive information',
  timeoutMs = 10_000
}: SecureDataMaskProps) {
  const [revealedValue, setRevealedValue] = useState<string | null>(null);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const isRevealed = revealedValue !== null;

  const maskValue = maskedValue ?? maskString(value);

  const hide = () => {
    if (timerRef.current) {
      clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    // Remove the plaintext from component state.
    setRevealedValue(null);
  };

  const reveal = () => {
    if (timerRef.current) clearTimeout(timerRef.current);
    setRevealedValue(value);
    timerRef.current = setTimeout(() => {
      setRevealedValue(null);
      timerRef.current = null;
    }, timeoutMs);
  };

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
      // Component unmount clears its local revealed state.
    };
  }, []);

  return (
    <div className="secure-data" aria-label={label}>
      <span id="secure-data-value" className="secure-data__value" aria-label={`${label} value`}>
        {isRevealed ? revealedValue : maskValue}
      </span>
      <button
        type="button"
        className="reveal-button"
        onClick={isRevealed ? hide : reveal}
        aria-controls="secure-data-value"
        aria-expanded={isRevealed}
        aria-label={isRevealed ? `Hide ${label}` : `Reveal ${label}`}
      >
        {isRevealed ? 'Hide' : 'Tap to reveal'}
      </button>
      <span className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {isRevealed ? `${label} revealed. It will be hidden automatically in 10 seconds.` : `${label} is hidden.`}
      </span>
    </div>
  );
}

function maskString(value: string): string {
  if (!value) return '';
  const lastFour = value.slice(-4);
  return `${'•'.repeat(Math.max(4, value.length - 4))}${lastFour}`;
}