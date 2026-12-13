# AGENTS.md

## プロジェクト概要
- **サイト名**: marukama Technical Publisher
- **公開 URL**: https://marukama2211.github.io/
- **リポジトリ**: https://github.com/marukama2211/marukama2211.github.io
- **技術構成**: Astro 7 + TypeScript (`strict`) + CSS (`tokens.css` / `global.css`) + Markdown Content Collections (`glob()` / `astro/zod`) + GitHub Pages / Actions

## エージェント向けコマンド運用ガイド
作業の開始前・編集後・PR作成前には、以下の npm コマンドをそのまま使用してください。

- **コマンド一覧確認**: `npm run help`（非対話環境でも一覧のみ表示） / 対話実行は `npm run palette`
- **ブランチ確認・切替**:
  - `npm run branch -- --list` : 現在のブランチ・ローカル/リモートブランチ一覧を確認
  - `npm run branch -- <branch-name>` : 既存ブランチへ切替（未作成なら新規作成して切替）。`--from-main` で `main` 基点作成
- **個別検証**:
  - `npm run check` : `astro check` で型・テンプレート構文を検証
  - `npm run build` : `astro check && astro build` 実行
  - `npm run verify` : `dist/` の必須ファイル・検索インデックス・リンク・秘密情報混入を検証
  - `npm run audit:contrast` : tokens.css ベースの文字色/背景ペアの WCAG コントラスト検証
  - `npm run audit:css` : `.astro` 複数ファイルで重複定義されたクラスセレクタのレポート（集約は Issue #40）
  - `npm run post -- "タイトル" --category <c> --tags a,b` : 記事雛形（frontmatter 済み .md）を生成
  - `npm run sync:github` : `scripts/sync-github.mjs` で `src/data/github/*.json` を安全に更新
- **PR前の一括検証（推奨）**:
  - `npm run verify:all` : `sync:github` → `build:base`（サブパス配信確認） → `build` → `verify` を一括実行し、全通過を確認してから PR を作成する

## 厳守ルール
- **main への直接プッシュ禁止**: 変更は必ず `npm run branch -- <feature-branch>` 等で作業ブランチを切ってから Pull Request 経由で行う。
- **変更1件につき新規 PR**: 同一箇所の再修正・追調整でも既存 PR への追加ではなく、直前の PR の head ブランチを起点に積み上げた新規ブランチ + 新規 PR を作成する。
- **ゼロ認証・静的運用**: 独自のログイン・DB・コメント投稿APIを作らない。コミュニティ操作はすべて GitHub Discussions / Issues へ委譲する。
- **秘密情報非露出**: `GITHUB_TOKEN` や PAT をソース・設定・`dist/` に絶対に含めない。
- **同期の安全性**: `scripts/sync-github.mjs` は外部テキストをサニタイズし、API失敗やレート制限時も既存の正常な JSON を破壊しない。
- **Astro 7 規約**:
  - `src/fetch.ts` は Astro 7 の予約ファイル名のため作成しない。
  - Content Collections は `src/content.config.ts` に `glob()` ローダーと `astro/zod` で定義する。
  - カスタムフォントは `astro.config.mjs` の `fonts` と `astro:assets` の `<Font />` を使用する。
  - 依存関係を変更した場合は `package-lock.json` を `package.json` と同期させる（`withastro/action@v6` が参照するため）。

## デザイン・CSS 規約
- **絵文字禁止**: テキストに絵文字を使わない。アイコン・装飾・プレースホルダー画像はすべて SVG で作成する。
- **SVG アイコンの色付けは currentColor 継承**: 親要素に `color` を置いて継承させる。親コンポーネントのスコープ CSS で子コンポーネント内部の要素を class 指定してスタイルしない（スコープ属性が付かず一致しないため）。
- **文字色はトークンから選び WCAG AA を満たす**: 通常文字 4.5:1 / 大文字・UI 3:1。金の小文字には `--accent-gold-hover`、青の文字には `--accent-blue-hover` を使う（`--accent-gold` / `--accent-blue` は白背景上の文字には不十分）。編集後は `npm run audit:contrast` で確認する。
