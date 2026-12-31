import type { RouteState } from '../lib/router';
import type { ThemeTokens } from '../lib/themes';

interface GlobalFooterProps {
  readonly theme: ThemeTokens;
  readonly onNavigate: (route: RouteState) => void;
  readonly onCopyContact: () => void;
}

export function GlobalFooter({
  theme,
  onNavigate,
  onCopyContact,
}: GlobalFooterProps) {
  return (
    <footer
      class={`border-t transition-colors duration-500 py-12 px-6 md:px-12 text-xs ${theme.footerClass}`}
    >
      <div class="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div class="font-mono tracking-wider">
          &copy; 2026 MaruKama / TOKYO. ALL RIGHTS RESERVED.
        </div>
        <div class="flex items-center gap-6 tracking-widest uppercase">
          <button
            type="button"
            onClick={() => onNavigate({ view: 'home' })}
            class="hover:opacity-70 transition-opacity py-1 whitespace-nowrap"
          >
            Top
          </button>
          <button
            type="button"
            onClick={() => onNavigate({ view: 'index' })}
            class="hover:opacity-70 transition-opacity py-1 whitespace-nowrap"
          >
            Index
          </button>
          <button
            type="button"
            onClick={onCopyContact}
            class="hover:opacity-70 transition-opacity py-1 whitespace-nowrap"
          >
            Contact
          </button>
        </div>
      </div>
    </footer>
  );
}
