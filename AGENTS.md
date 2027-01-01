# AGENTS.md

## プロジェクト概要
- **サイト名**: MaruKama — Publisher & Works
- **公開 URL**: https://marukama2211.github.io/
- **リポジトリ**: https://github.com/marukama2211/marukama2211.github.io
- **技術構成**: Vite 8 + Preact 11 + TypeScript (`strict`) + Tailwind CSS v4 (`@tailwindcss/vite`) + GitHub Pages / Actions

## 開発・検証コマンド
編集後・PR 作成前には以下のコマンドで型・テスト・ビルドを確認してください。

- **依存インストール**: `npm ci`
- **開発サーバー起動**: `npm run dev`（`0.0.0.0:3000`）
- **型チェック**: `npm run lint`（`tsc --noEmit`）
- **本番ビルド**: `npm run build`（`vite build`、`dist/` 出力）
- **サブパス配信確認**: `VITE_BASE_PATH=/test-repo/ npm run build`
- **README ツリー自動更新 / 検証**: `npm run docs:tree` / `npm run docs:tree:check`
- **単体テスト**:
  - `npx --yes tsx --test src/lib/app-logic.test.ts src/lib/sacred-geometry.test.ts src/lib/marukama-logo.test.ts src/lib/seo.test.ts scripts/update-readme-tree.test.mjs`

## アーキテクチャ・運用ルール
- **ブランチ運用**: `main` への直接プッシュは避け、作業ブランチを作成して Pull Request 経由で変更を反映する。
- **ゼロ認証・静的 SPA**: 独自のログイン・DB・バックエンド API は構築しない。すべての機能はクライアント側で完結させ、GitHub Pages でそのまま静的配信できる構成を維持する。
- **秘密情報非露出**: API キーやトークン、認証情報をソースコード・設定ファイル・`dist/` に一切含めない。
- **ハッシュルーティングと 404 フォールバック**: ルート解決は `src/lib/router.ts`（`#/`、`#/index`、`#/about`、`#/article/<id>`）に集約する。GitHub Pages 用の `public/.nojekyll` と `public/404.html` を削除しない。
- **単一データソース**: 記事一覧、テレメトリデータ、連絡先メールアドレス（`CONTACT_EMAIL`）は `src/data/articles.ts` で一元管理する。
- **テーマトークンの一貫性**: 5 テーマ（`default` / `dark-luxury` / `editorial-serif` / `data-terminal` / `craft-minimal`）は `src/lib/themes.ts` で管理する。テーマを追加・変更する場合は `bodyClass`、`headerClass`、`drawerClass`、`drawerDividerClass`、`footerClass`、`toastClass`、`progressBarClass` を漏れなく定義する。
- **依存関係の同期**: `package.json` を変更した場合は必ず `package-lock.json` を同期させる（`.github/workflows/deploy.yml` の `npm ci` が参照するため）。
- **純粋ロジックの分離とテスト**: ルーティング・フィルタ・幾何学計算・ロゴメトリクスなどの純粋ロジックは `src/lib/` に置き、`node:test` のテストで回帰を防ぐ。

## デザイン・UI 規約
- **絵文字・外部画像サービス禁止**: テキストや UI に絵文字を使わない。また Unsplash 等の外部画像 URL を使用せず、アートワーク・アイコン・ロゴはすべてインライン SVG（`src/components/art/` など）で作成する。
- **ブランドロゴ規約**: `src/lib/marukama-logo.ts` / `src/components/MaruKamaLogo.tsx` の `MaruKama` ロゴは完全オリジナルの微斜体（-10°）・モノクロ（`currentColor` 継承）設計であり、既存他社ブランドのロゴ形状を模倣・参照しない。「マルカーマ」の読みを示す独自記号（マル長音）の造形とテスト整合性を維持する。
- **SVG の配色継承**: UI アイコンやロゴの色付けは `currentColor` を継承させ、親要素のテキストカラーとテーマ切替に追従させる。
- **レスポンシブ設計**: デスクトップ（`md:` / 768px 以上）はインラインナビゲーション、モバイル（768px 未満）は開閉式ドロワーメニューとする。`320px` 幅でも横スクロールやヘッダー見切れが発生しないこと、モバイルのタップ領域が 44px 以上であることを維持する。
- **アクセシビリティとモーション**: 全テーマで WCAG AA 基準（通常文字 4.5:1 / UI 3:1）のコントラスト、`:focus-visible` フォーカスリング、キーボード操作（`Escape` でのドロワー閉鎖等）、および `prefers-reduced-motion` を尊重する。
- **スタイリング**: Tailwind CSS v4（`src/index.css` の `@import "tailwindcss";` および `@theme` 変数）を使用し、不要なインラインスタイルや別 CSS ファイルを増やさない。

## CI / デプロイ規約
- `.github/workflows/deploy.yml` が `npm ci` → `npm run lint` → `npm run build` → `dist/` 必須ファイル確認（`index.html` / `.nojekyll` / `404.html` / `robots.txt` / `sitemap.xml` / `og-card.png`）を実行し、`main` へのプッシュまたは `workflow_dispatch` 時に GitHub Pages へ自動デプロイする。
- **非営利 SEO 規約**: `src/lib/seo.ts` および `index.html` では `isAccessibleForFree: true` を維持し、商用 `Offer` / `Product` スキーマや広告・営利トラッキングタグを追加しない。
- `vite.config.ts` の `base: process.env.VITE_BASE_PATH || './'` はルート配信・サブパス配信の両対応に必要なため維持する。
