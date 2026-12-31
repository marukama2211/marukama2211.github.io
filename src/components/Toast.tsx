import { useEffect, useState } from 'preact/hooks';
import type { ThemeTokens } from '../lib/themes';

interface ToastProps {
  readonly message: string | null;
  readonly theme: ThemeTokens;
}

export function Toast({ message, theme }: ToastProps) {
  const [renderedMessage, setRenderedMessage] = useState<string>(message ?? '');
  const visible = Boolean(message);

  useEffect(() => {
    if (message) {
      setRenderedMessage(message);
    }
  }, [message]);

  return (
    <div
      role="status"
      aria-live="polite"
      aria-atomic="true"
      class={[
        'fixed bottom-20 left-4 right-4 sm:left-auto sm:right-6 z-50 pointer-events-none transition-[opacity,transform] duration-300 text-xs tracking-wider px-5 py-3 rounded-sm shadow-lg text-center sm:text-left',
        theme.toastClass,
        visible
          ? 'opacity-100 translate-y-0 visible'
          : 'opacity-0 translate-y-2 invisible',
      ].join(' ')}
    >
      {renderedMessage}
    </div>
  );
}
