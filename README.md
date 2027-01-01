# MaruKama — Publisher & Works

Vite 8 + Preact 11 + TypeScript + Tailwind CSS v4 で構築された、静的配信型のデジタル・パブリッシャー＆作品アーカイブ SPA です。  
外部サーバーやデータベースを持たず、GitHub Actions でビルドした静的アセットを GitHub Pages 上で配信します。

- **公開サイト URL**: https://marukama2211.github.io/
- **リポジトリ**: https://github.com/marukama2211/marukama2211.github.io

---

## 主な特徴

- **ゼロバックエンド・ハッシュルーティング SPA**: `#/`、`#/index`、`#/about`、`#/article/<id>` のクライアントサイドルーティングと `public/404.html` フォールバックにより、GitHub Pages 上でリロードや直リンクでも安定動作します。
- **記事ごとの専用テーマ設計**: `default`、`dark-luxury`、`editorial-serif`、`data-terminal`、`craft-minimal` の 5 テーマをルートに応じて動的に切り替え、ヘッダー・モバイルドロワー・フッター・読了プログレスバーまで一貫したトーンで表現します。
- **完全オリジナル SVG ブランドロゴ**: 微斜体（-10°）・モノクロ（`currentColor` 継承）の独自ワードマーク `MaruKama` と、「マルカーマ」と自然に読ませる独自記号（マル長音）をベクターパスで実装しています。
- **インタラクティブ幾何学 SVG アート**: 外部画像サービスに一切依存せず、黄金比・透視図法・多面体投影・音響共鳴などをテーマにした 5 種類のインタラクティブ SVG 作品を内蔵しています。
- **レスポンシブ・ナビゲーション**: デスクトップ（768px 以上）ではインラインのヘッダーナビゲーション、モバイル（768px 未満）ではテーマ連動のスライドドロワーメニュー（`Escape` キー閉鎖・背景タップ閉鎖・連絡先ワンタップコピー対応）を表示します。

---

## ディレクトリ構成

```text
.
├── .github/
│   └── workflows/
│       └── deploy.yml                  # GitHub Actions ビルド・型チェック・GitHub Pages デプロイ
├── public/
│   ├── .nojekyll                       # GitHub Pages の Jekyll 処理無効化
│   ├── 404.html                        # SPA ルートフォールバック
│   ├── favicon.svg                     # SVG ファビコン
│   ├── manifest.webmanifest            # Web App Manifest
│   ├── og-card.png                     # OGP / Twitter 共有カード（1200x630）
│   ├── robots.txt                      # クローラー制御＆サイトマップ参照
│   └── sitemap.xml                     # XML サイトマップ
├── src/
│   ├── components/
│   │   ├── art/                        # インタラクティブ幾何学 SVG アート（5 作品 + 共通ラッパー）
│   │   ├── GlobalFooter.tsx            # フッター＆連絡先コピー導線
│   │   ├── GlobalHeader.tsx            # デスクトップナビ＆モバイルドロワー＆読了バー
│   │   ├── MaruKamaLogo.tsx            # オリジナル SVG ワードマーク
│   │   └── Toast.tsx                   # コピー完了通知トースト
│   ├── data/
│   │   └── articles.ts                 # 記事メタデータ・テレメトリデータ・連絡先メールアドレス
│   ├── lib/
│   │   ├── app-logic.test.ts           # ルーター・フィルタ・テーマ・連絡先の単体テスト
│   │   ├── catalog.ts                  # カテゴリフィルタ・テレメトリ取得ロジック
│   │   ├── marukama-logo.ts            # ロゴの幾何学メトリクス・パス定義
│   │   ├── marukama-logo.test.ts       # ロゴメトリクス・位置整合性の単体テスト
│   │   ├── router.ts                   # ハッシュルーター＆次記事解決
│   │   ├── sacred-geometry.ts          # SVG アート用幾何学計算ロジック
│   │   ├── sacred-geometry.test.ts     # 幾何学計算の単体テスト
│   │   ├── seo.ts                      # 非営利 SEO メタ情報・Schema.org JSON-LD 同期
│   │   ├── seo.test.ts                 # SEO・構造化データの単体テスト
│   │   └── themes.ts                   # 5 テーマの配色・ドロワー・ヘッダー/フッタートークン
│   ├── views/
│   │   ├── articles/                   # 各記事専用ビュー（Optics / Macro / Data / Craft）
│   │   ├── AboutView.tsx               # Editorial Policy ページ
│   │   ├── ArticleView.tsx             # 記事ルーター＆前後導線
│   │   ├── HomeView.tsx                # トップページ（Overview）
│   │   └── IndexView.tsx               # 作品一覧＆カテゴリ絞り込み
│   ├── App.tsx                         # ルートコンポーネント
│   ├── index.css                       # Tailwind CSS v4・デザイントークン・ベーススタイル
│   └── main.tsx                        # Preact エントリポイント
├── AGENTS.md                           # AI エージェント・開発者向けの規約
├── index.html                          # HTML エントリポイント＆メタ情報
├── package.json
├── package-lock.json
├── tsconfig.json
└── vite.config.ts
```

---

## ローカル開発・検証コマンド

Node.js `>= 22.0.0` を推奨します。

```sh
npm ci
npm run dev
```

| コマンド | 内容 |
| --- | --- |
| `npm run dev` | Vite 開発サーバーを起動（`http://localhost:3000`） |
| `npm run lint` | `tsc --noEmit` による TypeScript 型チェック |
| `npm run build` | Vite 本番ビルドを実行（`dist/` へ出力） |
| `npm run preview` | ビルド済み `dist/` をローカルプレビュー（ポート 3000） |

### 単体テストの実行

ルーティング・テーマ・ロゴ幾何学・SVG 計算の純粋ロジックは `node:test` で検証できます。

```sh
npx --yes tsx --test src/lib/app-logic.test.ts src/lib/sacred-geometry.test.ts src/lib/marukama-logo.test.ts src/lib/seo.test.ts
```

### サブパス配信ビルドの確認

ユーザーサイト以外のリポジトリ配下（例: `https://<user>.github.io/<repo>/`）で公開する際のビルドは `VITE_BASE_PATH` を指定して確認できます。

```sh
VITE_BASE_PATH=/repo-name/ npm run build
```

---

## GitHub Pages デプロイ

`.github/workflows/deploy.yml` が `main` ブランチへのプッシュ・プルリクエスト・手動実行（`workflow_dispatch`）をトリガーに以下を自動実行します。

1. `npm ci` で `package-lock.json` に従い依存をインストール
2. `npm run lint` で TypeScript 型チェック
3. `actions/configure-pages` から公開ベースパスを取得し、`VITE_BASE_PATH` を渡して `npm run build`
4. `dist/index.html`、`dist/.nojekyll`、`dist/404.html` の存在を確認
5. `main` プッシュまたは手動実行時のみ GitHub Pages へデプロイ

初回のみ、GitHub リポジトリの **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選択してください。
