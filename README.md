# marukama Technical Publisher

Astro + TypeScript で構築された、**GitHub 連携型テクニカルパブリッシャーサイト**です。  
独自のユーザー認証・データベース・コメント投稿 API を一切持たず、**GitHub Discussions / Issues / Actions** を疑似バックエンドとして活用し、GitHub Pages 上で静的配信します。

- **公開サイト URL**: https://marukama2211.github.io/
- **リポジトリ**: https://github.com/marukama2211/marukama2211.github.io
- **GitHub Discussions**: https://github.com/marukama2211/marukama2211.github.io/discussions
- **GitHub Issues**: https://github.com/marukama2211/marukama2211.github.io/issues
- **RSS フィード**: https://marukama2211.github.io/rss.xml

---

## 主な特徴

- **ゼロ認証・GitHub 連携コミュニティ**: コメント、リアクション、質問、バグ報告、機能要望はすべて GitHub 側の認証・画面に委譲し、サイト側は安全なキャッシュ JSON を表示します。
- **GitHub Actions による疑似バックエンド同期**: `discussion` / `discussion_comment` / `issues` / `issue_comment` のイベント駆動、6時間ごとの定期同期（`schedule`）、および手動実行（`workflow_dispatch`）で `src/data/github/*.json` を更新します。
- **セキュリティ設計**: 外部投稿テキストはすべてサニタイズし、HTML/スクリプトを実行させません。`GITHUB_TOKEN` は Actions 環境内でのみ最小権限で使用し、ブラウザや公開成果物には一切含めません。
- **エディトリアルデザインシステム**: 白・グレー・黒を基調に金（`#A5834B`）と淡いブルー（`#8FB0C9`、リンクホバー）をアクセントに据え、明朝（Cormorant Garamond / Shippori Mincho）× ゴシック（Noto Sans JP）のWebフォント混在で構成しています。絵文字は使わず、アイコン・イラストはすべてSVGです。
- **静的検索・SEO・フィード**: ビルド時生成の `/search-index.json` による関連度順検索、`/rss.xml`、`/sitemap-index.xml`、`robots.txt`、JSON-LD 構造化データを完備しています。

---

## ディレクトリ構成

```text
.
├── .github/
│   ├── ISSUE_TEMPLATE/         # Issue Forms（バグ報告・機能リクエスト・Discussions導線）
│   └── workflows/
│       ├── deploy.yml          # GitHub Pages ビルド・デプロイ
│       └── sync-github.yml     # GitHub Discussions/Issues/統計の同期
├── public/
│   ├── images/covers/          # 記事アイキャッチSVG
│   ├── favicon.svg
│   ├── manifest.webmanifest
│   └── robots.txt
├── scripts/
│   ├── git-branch.mjs          # ブランチ一覧・切り替え・新規作成スクリプト
│   ├── palette.mjs             # 開発用 npm コマンドパレット
│   ├── sync-github.mjs         # GitHub GraphQL/REST 同期＆サニタイズスクリプト
│   ├── verify-dist.mjs         # dist/ 必須ファイル＆機密混入ゼロ自動検証
│   ├── audit-contrast.mjs      # WCAG コントラスト比の自動監査
│   └── audit-css-dup.mjs       # .astro 間の重複クラス定義レポート
├── AGENTS.md                   # AIエージェント・開発者向けの簡潔な規約
└── src/
    ├── config/site.ts          # サイト・GitHub・著者・記事マッピングの一元管理設定
    ├── content/blog/           # Markdown 記事
    ├── data/github/            # 同期されたキャッシュJSON（4ファイル）
    ├── layouts/BaseLayout.astro
    ├── lib/                    # URL・記事集計・GitHubデータ読み込みヘルパー
    ├── pages/                  # 各ルート（/, /blog/, /categories/[category]/, /tags/, /community/, /about/, /404, /rss.xml, /search-index.json）
    ├── styles/                 # tokens.css / global.css
    └── types/github.ts         # JSON スキーマ型定義
```

---

## セットアップ・公開手順

### 1. 設定ファイルの確認（`src/config/site.ts` / `astro.config.mjs`）

`src/config/site.ts` にサイト名、URL、GitHub ユーザー名・リポジトリ名、Discussions カテゴリ、著者プロフィールが集約されています。

- ユーザーサイト（`https://<user>.github.io/`）で公開する場合：`astro.config.mjs` の `base` は `/` のままにします。
- リポジトリ名ベースの URL（`https://<user>.github.io/<repo>/`）で公開する場合：`SITE_BASE=/<repo>/` を環境変数で渡すか、`astro.config.mjs` の `basePath` を設定します。
- カスタムドメインを使う場合：`public/CNAME` を配置し、`SITE_URL` にカスタムドメインを設定します。

### 2. GitHub リポジトリ側の設定

1. **GitHub Pages の有効化**  
   リポジトリの **Settings → Pages → Build and deployment → Source** で **GitHub Actions** を選択します。
2. **GitHub Discussions の有効化とカテゴリ作成**  
   **Settings → General → Features → Discussions** にチェックを入れ、以下のカテゴリを用意します：
   - `General`（一般的な話題）
   - `Questions`（質問）
   - `Ideas`（アイデア・改善提案）
   - `Show and tell`（作品紹介）
   - `Feedback`（サイトへの感想）
3. **Actions 権限の確認**  
   **Settings → Actions → General → Workflow permissions** で、`sync-github.yml` がキャッシュ JSON を自動コミットできるよう、ワークフローごとの権限付与が許可されていることを確認してください。

### 3. 記事と GitHub Discussion の紐付け

記事のフロントマターに `githubDiscussionId`（Discussion 番号）または `githubIssueNumber` を記載するか、`src/config/site.ts` の `ARTICLE_GITHUB_MAP` に記述します。

```yaml
---
title: 記事タイトル
description: 記事の概要
publishDate: 2026-12-10
category: Architecture
tags:
  - Astro
githubDiscussionId: 1
---
```

---

## ローカル開発コマンド＆コマンドパレット

Node.js `>=22.23.4`（GitHub Actions 上では Node 24）を推奨します。

```sh
npm ci
npm run palette    # 対話式コマンドパレット（非TTY時は一覧表示）
npm run dev        # ローカル開発サーバー起動
npm run verify:all # 同期・サブパスビルド・本番ビルド・dist/検証を一括実行
```

| コマンド | 内容 |
| --- | --- |
| `npm run palette` | 対話式の npm コマンドパレットを表示・実行 |
| `npm run help` | コマンドパレットの一覧のみ表示 |
| `npm run dev` | Astro ローカル開発サーバーを起動 |
| `npm run check` | `astro check` による型・テンプレート構文検証 |
| `npm run build` | `astro check && astro build` で本番ビルド |
| `npm run verify` | `dist/` の必須ファイル・検索インデックス・機密混入を検証 |
| `npm run audit:contrast` | トークンから実際の文字色/背景ペアの WCAG コントラスト比を検証 |
| `npm run audit:css` | `.astro` 間で重複定義されたクラスセレクタをレポート |
| `npm run post` | 記事雛形（frontmatter 済み .md）を `npm run post -- "タイトル" --category <c>` で生成 |
| `npm run ci:check` | ビルドと成果物検証を一括実行 |
| `npm run verify:all` | `sync:github` → `build:base` → `build` → `verify` を一括実行 |
| `npm run branch` | 対話式、または `npm run branch -- <name>` でブランチ切替・新規作成 |
| `npm run build:base` | `SITE_BASE=/test-repo/` 付きサブパス配信ビルド確認 |
| `npm run sync:github` | `src/data/github/*.json` を安全に同期 |

GitHub データのローカル同期テスト（公開 API の範囲、または `GITHUB_TOKEN` 環境変数を渡して実行）：

```sh
GITHUB_TOKEN=your_token_only_in_local_env npm run sync:github
```

> **注意**: Personal Access Token をソースコードやリポジトリ内のファイルに絶対に埋め込まないでください。
