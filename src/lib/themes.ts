import type { Article, ArticleTheme } from '../data/articles';
import { getArticleById, type RouteState } from './router';

export type ThemeMode = 'default' | ArticleTheme;

export interface ThemeTokens {
  readonly mode: ThemeMode;
  readonly bodyClass: string;
  readonly headerClass: string;
  readonly drawerClass: string;
  readonly drawerDividerClass: string;
  readonly footerClass: string;
  readonly toastClass: string;
  readonly progressBarClass: string;
}

const THEME_MAP: Record<ThemeMode, ThemeTokens> = {
  'dark-luxury': {
    mode: 'dark-luxury',
    bodyClass:
      'bg-obsidian text-neutral-100 selection:bg-amber-500 selection:text-black',
    headerClass: 'bg-obsidian/85 border-neutral-800 text-neutral-200',
    drawerClass: 'bg-obsidian border-neutral-800 text-neutral-100',
    drawerDividerClass: 'border-neutral-800',
    footerClass: 'bg-obsidian border-neutral-800 text-neutral-400',
    toastClass: 'bg-neutral-100 text-obsidian',
    progressBarClass: 'bg-amber-400',
  },
  'editorial-serif': {
    mode: 'editorial-serif',
    bodyClass:
      'bg-[#F6F4EF] text-[#181818] selection:bg-[#8B2635] selection:text-white',
    headerClass: 'bg-[#F6F4EF]/90 border-[#DCD7CD] text-[#181818]',
    drawerClass: 'bg-[#F6F4EF] border-[#DCD7CD] text-[#181818]',
    drawerDividerClass: 'border-[#DCD7CD]',
    footerClass: 'bg-[#F6F4EF] border-[#DCD7CD] text-[#5C5850]',
    toastClass: 'bg-[#181818] text-[#F6F4EF]',
    progressBarClass: 'bg-[#8B2635]',
  },
  'data-terminal': {
    mode: 'data-terminal',
    bodyClass:
      'bg-white text-neutral-950 selection:bg-blue-600 selection:text-white',
    headerClass: 'bg-white/90 border-neutral-200 text-neutral-950',
    drawerClass: 'bg-white border-neutral-200 text-neutral-950',
    drawerDividerClass: 'border-neutral-200',
    footerClass: 'bg-neutral-50 border-neutral-200 text-neutral-600',
    toastClass: 'bg-neutral-950 text-white',
    progressBarClass: 'bg-blue-600',
  },
  'craft-minimal': {
    mode: 'craft-minimal',
    bodyClass: 'bg-paper text-ink selection:bg-ink selection:text-paper',
    headerClass: 'bg-paper/85 border-hairline text-ink',
    drawerClass: 'bg-paper border-hairline text-ink',
    drawerDividerClass: 'border-hairline',
    footerClass: 'bg-paper border-hairline text-muted',
    toastClass: 'bg-ink text-paper',
    progressBarClass: 'bg-ink',
  },
  default: {
    mode: 'default',
    bodyClass: 'bg-paper text-ink selection:bg-ink selection:text-paper',
    headerClass: 'bg-paper/85 border-hairline text-ink',
    drawerClass: 'bg-paper border-hairline text-ink',
    drawerDividerClass: 'border-hairline',
    footerClass: 'bg-paper border-hairline text-muted',
    toastClass: 'bg-ink text-paper',
    progressBarClass: 'bg-ink',
  },
};

export function getThemeTokens(mode: ThemeMode): ThemeTokens {
  return THEME_MAP[mode] ?? THEME_MAP.default;
}

export function resolveThemeForRoute(
  route: RouteState,
  articles: readonly Article[],
): ThemeTokens {
  if (route.view === 'article') {
    const article = getArticleById(route.articleId, articles);
    return getThemeTokens(article.theme);
  }
  return THEME_MAP.default;
}
