import type { Article } from '../data/articles';
import { getNextArticle, type RouteState } from '../lib/router';
import { OpticsArticleView } from './articles/OpticsArticleView';
import { MacroEssayArticleView } from './articles/MacroEssayArticleView';
import { DataTerminalArticleView } from './articles/DataTerminalArticleView';
import { CraftMinimalArticleView } from './articles/CraftMinimalArticleView';

interface ArticleViewProps {
  readonly article: Article;
  readonly allArticles: readonly Article[];
  readonly onNavigate: (route: RouteState) => void;
}

export function ArticleView({
  article,
  allArticles,
  onNavigate,
}: ArticleViewProps) {
  const nextArticle = getNextArticle(article.id, allArticles);

  switch (article.id) {
    case 'optics-medium-format':
      return (
        <OpticsArticleView
          article={article}
          nextArticle={nextArticle}
          onNavigate={onNavigate}
        />
      );
    case 'sovereign-debt-architecture':
      return (
        <MacroEssayArticleView
          article={article}
          nextArticle={nextArticle}
          onNavigate={onNavigate}
        />
      );
    case 'compute-grid-telemetry':
      return (
        <DataTerminalArticleView
          article={article}
          nextArticle={nextArticle}
          onNavigate={onNavigate}
        />
      );
    case 'minimal-acoustics-craft':
    default:
      return (
        <CraftMinimalArticleView
          article={article}
          nextArticle={nextArticle}
          onNavigate={onNavigate}
        />
      );
  }
}
