import { useEffect, useRef, useState } from 'preact/hooks';
import { CONTACT_EMAIL } from '../data/articles';
import type { NavId, RouteState } from '../lib/router';
import type { ThemeTokens } from '../lib/themes';
import { MaruKamaLogo } from './MaruKamaLogo';

interface GlobalHeaderProps {
  readonly activeNav: NavId;
  readonly routeKey: string;
  readonly articleCount: number;
  readonly theme: ThemeTokens;
  readonly readingProgress: number;
  readonly showProgress: boolean;
  readonly onNavigate: (route: RouteState) => void;
  readonly onCopyContact: () => void;
}

interface MobileNavItem {
  readonly id: NavId;
  readonly number: string;
  readonly label: string;
  readonly badge?: string;
  readonly route: RouteState;
}

export function GlobalHeader({
  activeNav,
  routeKey,
  articleCount,
  theme,
  readingProgress,
  showProgress,
  onNavigate,
  onCopyContact,
}: GlobalHeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const formattedCount = String(articleCount).padStart(2, '0');

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [routeKey]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setIsMobileMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setIsMobileMenuOpen(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [isMobileMenuOpen]);

  const handleSelectRoute = (route: RouteState) => {
    setIsMobileMenuOpen(false);
    onNavigate(route);
  };

  const handleMobileContactCopy = () => {
    setIsMobileMenuOpen(false);
    onCopyContact();
  };

  const navClass = (id: NavId) =>
    [
      'transition-opacity duration-200 hover:opacity-60 whitespace-nowrap shrink-0 py-2',
      activeNav === id
        ? 'font-semibold underline underline-offset-8'
        : 'font-normal opacity-85',
    ].join(' ');

  const mobileNavItems: readonly MobileNavItem[] = [
    {
      id: 'home',
      number: '01',
      label: 'Overview',
      route: { view: 'home' },
    },
    {
      id: 'index',
      number: '02',
      label: 'Index',
      badge: `(${formattedCount})`,
      route: { view: 'index' },
    },
    {
      id: 'about',
      number: '03',
      label: 'Editorial Policy',
      route: { view: 'about' },
    },
  ];

  return (
    <>
      <header
        class={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 backdrop-blur-md border-b ${theme.headerClass}`}
      >
        <div class="max-w-7xl mx-auto px-4 sm:px-6 md:px-12 h-16 flex items-center justify-between gap-4 md:gap-8">
          <button
            type="button"
            onClick={() => handleSelectRoute({ view: 'home' })}
            aria-label="MaruKama — Home"
            class="group inline-flex items-center text-left whitespace-nowrap shrink-0 min-h-[44px] py-1.5 -ml-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current rounded-xs"
          >
            <MaruKamaLogo className="h-[22px] sm:h-[24px] md:h-[26px] w-auto" />
          </button>

          {/* Desktop Inline Navigation */}
          <nav
            aria-label="Primary Navigation"
            class="hidden md:flex items-center gap-8 lg:gap-10 text-xs tracking-[0.12em] uppercase"
          >
            <button
              type="button"
              aria-current={activeNav === 'home' ? 'page' : undefined}
              onClick={() => handleSelectRoute({ view: 'home' })}
              class={navClass('home')}
            >
              Overview
            </button>
            <button
              type="button"
              aria-current={activeNav === 'index' ? 'page' : undefined}
              onClick={() => handleSelectRoute({ view: 'index' })}
              class={navClass('index')}
            >
              Index{' '}
              <span class="font-mono tabular-nums text-[10px] opacity-65 ml-0.5">
                ({formattedCount})
              </span>
            </button>
            <button
              type="button"
              aria-current={activeNav === 'about' ? 'page' : undefined}
              onClick={() => handleSelectRoute({ view: 'about' })}
              class={navClass('about')}
            >
              Editorial Policy
            </button>
          </nav>

          {/* Mobile Menu Toggle Button */}
          <button
            ref={menuButtonRef}
            type="button"
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={isMobileMenuOpen ? 'メニューを閉じる' : 'メニューを開く'}
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            class="md:hidden inline-flex items-center justify-end gap-2.5 min-h-[44px] min-w-[44px] px-2 -mr-2 text-[11px] font-mono tracking-[0.14em] uppercase transition-opacity duration-200 hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current rounded-xs shrink-0"
          >
            <span class="select-none">{isMobileMenuOpen ? 'Close' : 'Menu'}</span>
            <span
              aria-hidden="true"
              class="relative w-5 h-5 flex items-center justify-center"
            >
              {/* Hamburger bars icon (Menu) */}
              <svg
                viewBox="0 0 20 20"
                class={`absolute inset-0 w-5 h-5 transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
                  isMobileMenuOpen
                    ? 'opacity-0 scale-90 -translate-x-1'
                    : 'opacity-100 scale-100 translate-x-0'
                }`}
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="square"
              >
                <path d="M 2.5 7 H 17.5" />
                <path d="M 2.5 13 H 17.5" />
              </svg>

              {/* Frameless curved return arrow icon (Close / ↩) */}
              <svg
                viewBox="0 0 20 20"
                data-mobile-close-icon="return-arrow"
                class={`absolute inset-0 w-5 h-5 transition-[opacity,transform] duration-200 ease-out motion-reduce:transition-none ${
                  isMobileMenuOpen
                    ? 'opacity-100 scale-100 translate-x-0'
                    : 'opacity-0 scale-90 translate-x-1'
                }`}
                fill="none"
                stroke="currentColor"
                stroke-width="1.5"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <path d="M 7.5 15.75 H 12.5 A 4.25 4.25 0 0 0 12.5 7.25 H 3.5" />
                <path d="M 7 3.75 L 3.5 7.25 L 7 10.75" />
              </svg>
            </span>
          </button>
        </div>

        {showProgress && readingProgress > 0.005 && (
          <div
            aria-hidden="true"
            class="h-[2px] w-full overflow-hidden bg-transparent"
          >
            <div
              class={`h-full origin-left transition-transform duration-150 ${theme.progressBarClass}`}
              style={{
                transform: `scaleX(${Math.max(0, Math.min(1, readingProgress))})`,
              }}
            />
          </div>
        )}
      </header>

      {/* Mobile Interactive Navigation Drawer (sibling of header to avoid backdrop-filter fixed containment) */}
      <div
        id="mobile-nav-drawer"
        aria-hidden={!isMobileMenuOpen}
        class={`md:hidden fixed inset-x-0 top-16 bottom-0 z-40 transition-[opacity,visibility] duration-200 ease-out motion-reduce:transition-none ${
          isMobileMenuOpen
            ? 'opacity-100 visible pointer-events-auto'
            : 'opacity-0 invisible pointer-events-none'
        }`}
      >
        <div
          aria-hidden="true"
          onClick={() => setIsMobileMenuOpen(false)}
          class="absolute inset-0 bg-black/40 backdrop-blur-[2px]"
        />

        <nav
          aria-label="Mobile Navigation"
          class={`relative border-b shadow-2xl transition-transform duration-200 ease-out motion-reduce:transition-none ${theme.drawerClass} ${
            isMobileMenuOpen ? 'translate-y-0' : '-translate-y-3'
          }`}
        >
          <div class="px-5 sm:px-6 pt-2 pb-5">
            <ul class="divide-y divide-current/10">
              {mobileNavItems.map((item) => {
                const isActive = activeNav === item.id;
                return (
                  <li key={item.id}>
                    <button
                      type="button"
                      tabIndex={isMobileMenuOpen ? 0 : -1}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={() => handleSelectRoute(item.route)}
                      class={`w-full min-h-[56px] py-3.5 flex items-center justify-between text-left transition-opacity duration-150 hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current rounded-xs ${
                        isActive ? 'opacity-100' : 'opacity-80'
                      }`}
                    >
                      <span class="flex items-baseline gap-4 min-w-0">
                        <span class="font-mono text-[11px] tracking-[0.14em] opacity-55 tabular-nums shrink-0">
                          {item.number}
                        </span>
                        <span
                          class={`text-sm tracking-[0.1em] uppercase truncate ${
                            isActive ? 'font-semibold' : 'font-normal'
                          }`}
                        >
                          {item.label}
                          {item.badge && (
                            <span class="font-mono tabular-nums text-[11px] opacity-65 ml-1.5">
                              {item.badge}
                            </span>
                          )}
                        </span>
                      </span>

                      <span class="flex items-center gap-2 shrink-0 pl-3">
                        {isActive && (
                          <span
                            aria-hidden="true"
                            class="w-1.5 h-1.5 rounded-full bg-current"
                          />
                        )}
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 16 16"
                          class="w-3.5 h-3.5 opacity-45"
                          fill="none"
                          stroke="currentColor"
                          stroke-width="1.4"
                        >
                          <path d="M5.5 3.5L10.5 8L5.5 12.5" />
                        </svg>
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>

            <div class={`mt-2 pt-4 border-t ${theme.drawerDividerClass}`}>
              <button
                type="button"
                tabIndex={isMobileMenuOpen ? 0 : -1}
                onClick={handleMobileContactCopy}
                class="w-full min-h-[48px] py-2 flex items-center justify-between gap-3 text-left transition-opacity duration-150 hover:opacity-70 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-current rounded-xs"
              >
                <span class="min-w-0">
                  <span class="block font-mono text-[10px] tracking-[0.16em] uppercase opacity-55">
                    Contact — Tap to copy
                  </span>
                  <span class="block font-mono text-xs tracking-wide mt-0.5 truncate">
                    {CONTACT_EMAIL}
                  </span>
                </span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  class="w-4 h-4 opacity-60 shrink-0"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="1.4"
                >
                  <rect x="5.5" y="5.5" width="8" height="8" rx="1" />
                  <path d="M10.5 5.5V3.5C10.5 2.95 10.05 2.5 9.5 2.5H3.5C2.95 2.5 2.5 2.95 2.5 3.5V9.5C2.5 10.05 2.95 10.5 3.5 10.5H5.5" />
                </svg>
              </button>
            </div>
          </div>
        </nav>
      </div>
    </>
  );
}
