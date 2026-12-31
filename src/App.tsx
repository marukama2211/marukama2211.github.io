import { useCallback, useEffect, useRef, useState } from 'preact/hooks';
import { ARTICLES, CONTACT_EMAIL } from './data/articles';
import { ALL_CATEGORY, type FilterCategory } from './lib/catalog';
import {
  getActiveNavId,
  getArticleById,
  parseHashToRoute,
  routeToHash,
  type RouteState,
} from './lib/router';
import { resolveThemeForRoute } from './lib/themes';
import { GlobalHeader } from './components/GlobalHeader';
import { GlobalFooter } from './components/GlobalFooter';
import { Toast } from './components/Toast';
import { HomeView } from './views/HomeView';
import { IndexView } from './views/IndexView';
import { AboutView } from './views/AboutView';
import { ArticleView } from './views/ArticleView';

function copyTextFallback(text: string): boolean {
  const input = document.createElement('input');
  input.value = text;
  input.setAttribute('readonly', '');
  input.style.position = 'fixed';
  input.style.opacity = '0';
  document.body.appendChild(input);
  input.select();
  let ok = false;
  try {
    ok = document.execCommand('copy');
  } catch {
    ok = false;
  }
  document.body.removeChild(input);
  return ok;
}

export function App() {
  const [route, setRoute] = useState<RouteState>(() =>
    parseHashToRoute(window.location.hash, ARTICLES),
  );
  const [selectedCategory, setSelectedCategory] =
    useState<FilterCategory>(ALL_CATEGORY);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [readingProgress, setReadingProgress] = useState<number>(0);
  const toastTimerRef = useRef<number | null>(null);

  const theme = resolveThemeForRoute(route, ARTICLES);
  const activeNav = getActiveNavId(route);
  const activeArticle =
    route.view === 'article'
      ? getArticleById(route.articleId, ARTICLES)
      : null;

  const navigateTo = useCallback((nextRoute: RouteState) => {
    const nextHash = routeToHash(nextRoute);
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setReadingProgress(0);
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, []);

  useEffect(() => {
    const handleHashChange = () => {
      setReadingProgress(0);
      setRoute(parseHashToRoute(window.location.hash, ARTICLES));
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  useEffect(() => {
    document.body.className = `font-sans transition-colors duration-500 ${theme.bodyClass}`;
    document.body.dataset.theme = theme.mode;
  }, [theme]);

  useEffect(() => {
    if (activeArticle) {
      document.title = `${activeArticle.title} — MaruKama`;
    } else if (route.view === 'index') {
      document.title = 'Index — MaruKama';
    } else if (route.view === 'about') {
      document.title = 'Editorial Policy — MaruKama';
    } else {
      document.title = 'MaruKama — Publisher & Works';
    }
  }, [route, activeArticle]);

  useEffect(() => {
    if (route.view !== 'article') {
      setReadingProgress(0);
      return;
    }

    const updateProgress = () => {
      const scrollable =
        document.documentElement.scrollHeight - window.innerHeight;
      if (scrollable <= 0) {
        setReadingProgress(0);
        return;
      }
      setReadingProgress(Math.min(1, Math.max(0, window.scrollY / scrollable)));
    };

    updateProgress();
    window.addEventListener('scroll', updateProgress, { passive: true });
    window.addEventListener('resize', updateProgress, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateProgress);
      window.removeEventListener('resize', updateProgress);
    };
  }, [route]);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 2800);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const handleCopyContact = useCallback(() => {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard
        .writeText(CONTACT_EMAIL)
        .then(() => showToast(`${CONTACT_EMAIL} をコピーしました`))
        .catch(() => {
          const copied = copyTextFallback(CONTACT_EMAIL);
          showToast(
            copied
              ? `${CONTACT_EMAIL} をコピーしました`
              : `連絡先: ${CONTACT_EMAIL}`,
          );
        });
      return;
    }

    const copied = copyTextFallback(CONTACT_EMAIL);
    showToast(
      copied ? `${CONTACT_EMAIL} をコピーしました` : `連絡先: ${CONTACT_EMAIL}`,
    );
  }, [showToast]);

  return (
    <div class="min-h-screen flex flex-col">
      <GlobalHeader
        activeNav={activeNav}
        routeKey={routeToHash(route)}
        articleCount={ARTICLES.length}
        theme={theme}
        readingProgress={readingProgress}
        showProgress={route.view === 'article'}
        onNavigate={navigateTo}
        onCopyContact={handleCopyContact}
      />

      <main class="pt-16 flex-1" data-view={route.view}>
        {route.view === 'home' && (
          <HomeView articles={ARTICLES} onNavigate={navigateTo} />
        )}
        {route.view === 'index' && (
          <IndexView
            articles={ARTICLES}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            onNavigate={navigateTo}
          />
        )}
        {route.view === 'about' && <AboutView onNavigate={navigateTo} />}
        {route.view === 'article' && activeArticle && (
          <ArticleView
            key={activeArticle.id}
            article={activeArticle}
            allArticles={ARTICLES}
            onNavigate={navigateTo}
          />
        )}
      </main>

      <GlobalFooter
        theme={theme}
        onNavigate={navigateTo}
        onCopyContact={handleCopyContact}
      />

      <Toast message={toastMessage} theme={theme} />
    </div>
  );
}
