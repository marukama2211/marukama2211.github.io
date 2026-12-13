---
title: Astroエディトリアルサイト再設計の実装録
subtitle: 白・黒・金のデザインシステムから自作Dropdown、数値検証、GitHub連携の投稿基盤まで
description: 白・黒・金を基調としたエディトリアルデザインへの全面再設計から、自作Dropdownコンポーネント、数値検証、GitHub連携の記事投稿基盤まで、一連のセッションで行った実装の記録。
publishDate: 2026-12-13
category: Engineering
tags:
  - Astro
  - Accessibility
  - Design System
  - WCAG
draft: false
---

## はじめに

本サイトを「サンプルっぽい」状態から、白・グレー・黒を基調に金と淡いブルーをアクセントとするエディトリアルなデザインへと全面再設計した。この記事は、その一連のセッションで行った判断と実装、そして数値で確認した検証結果の記録である。

設計方針として最初に固めたのは次の三点だ。

- 同系色で濃淡を分けない。配色は白(背景)・グレー・黒に絞り、アクセントは金とリンクホバーの淡いブルーのみ
- 絵文字は使用禁止。アイコンもプレースホルダー画像も、ヒーローイメージもすべて SVG で描く
- 明朝とゴシックを混在させ、ウェブフォントでコントラストを作る

## ページ構成の整理

再設計と並行して、情報設計の重複を解消した。

| ページ | 当初の問題 | 最終的な判断 |
|---|---|---|
| Home | ピックアップが多すぎて縦長 | ピックアップを削減し、ページ全体の高さを圧縮 |
| Categories | 記事一覧と役割が重複 | 廃止。一覧の絞り込みで代替 |
| Search | 個別ページにする必要がない | 廃止。記事一覧のキーワード検索に統合 |
| Archive | 一度メニューから外した | フッターに復活。日付軸の閲覧として役割を明確化 |

ヘッダーメニューからは Home を外し、ロゴをホームへのリンクとした。ハンバーガーメニューは展開時に画面全体を覆いつつヘッダー(ロゴ)は常に表示される。フッターは中央揃えに統一し、最上部に GitHub と Tumblr の SNS リンクを置いた。

## 数値で検証するスタイル

「色の重なりがおかしい場所はないか」への答えとして、視認性を感覚ではなく数値で判定する監査スクリプトを整備した。

```bash
npm run audit:contrast   # WCAG AA 基準のコントラスト比を 21 ペア検証
npm run audit:css        # スコープをまたぐ同一ルールの重複を検出
npm run verify           # dist の必須ファイル・秘密情報混入を検査
```

コントラスト監査は 21 ペアすべてが基準を満たすことを CI 相当のチェックで毎回確認する。たとえばフッターの金色タイトルは 8.36:1、リンクホバーの青は 8.30:1 で、どちらも AA の要求値(通常文字 4.5:1)を大きく上回る。アクセントカラーを「文字色として使える濃さ」(`--accent-gold-hover` など)と「装飾用の原色」(`--accent-gold`)に分けたのは、この監査を通すためだ。

CSS 監査の結果、コンポーネントのスコープスタイルと global.css の重複集約候補は 0 件まで削減した。共通要素のスタイルは global.css、ページ固有のものはコンポーネントの scoped style に閉じる、という Astro の設計に沿った住み分けを監査で機械的に担保している。

## ネイティブ select を捨てた Dropdown

記事一覧の絞り込み UI は当初、`appearance: none` でリセットしたネイティブ `<select>` だった。ブラウザごとの描画差異を消し切れず、結局「そのものを自作する」ことにした。

`Dropdown.astro` は次の構成を持つ完全自作コンポーネントである。

```html
<div class="dropdown" data-dropdown data-value="all">
  <button type="button" class="dropdown__trigger" aria-haspopup="listbox" aria-expanded="false">
    <span class="dropdown__label">すべて</span>
    <svg class="dropdown__chevron" ...></svg>
  </button>
  <ul role="listbox">
    <li role="option" aria-selected="true" data-value="all">すべて</li>
  </ul>
</div>
```

ポイントは既存スクリプトとの互換レイヤーだ。ルート要素に `value` プロパティを getter/setter で定義し、選択時にバブリングする `change` イベントを発火させる。

```ts
Object.defineProperty(root, 'value', {
  get: () => root.dataset.value ?? '',
  set(next) {
    /* aria-selected と表示ラベルを更新 */
  },
});

root.dispatchEvent(new Event('change', { bubbles: true }));
```

これにより、フィルタ側のスクリプトは `select.value` を読み書きし `change` を購読するだけの従来のコードを一行も変えずに済んだ。キーボード操作(矢印 / Home / End / Enter / Space / Escape)と外側クリックでの閉じ方も実装し、`astro check` を通すためにスクリプトには型を明示している。

## GitHub を投稿基盤にする

記事の投稿手段はサイト内にフォームを持たず、GitHub 側に置いた。

1. `npm run post -- "タイトル" --category X --tags a,b` で frontmatter 付きの雛形を生成
2. GitHub の Issue Form(`article.yml`)からも meta 情報を投稿できる
3. 疑似バックエンドとしての Discussions / Issues 連携と Admin エディタは Issue #44 に Phase 計画として整理済み

本記事も、この仕組み(`npm run post` で雛形を生成し本文を書く)を使って投稿している。

## PR 運用の規律

作業中に一度 main への直接 push を行ってしまったことを機に、運用を明文化した。

- main への直接 push は禁止。変更が同一箇所の上書きであっても、必ず新しい PR を作る
- 前提の変更に依存する PR は stacked にし、マージ後に base を追随させる
- コミット前に `git status --short` で成果物以外が混入していないことを確認する

## おわりに

再設計の結果として、最終的な検証は次の状態で安定している。

| チェック | 結果 |
|---|---|
| `npm run build`(astro check 含む) | 0 errors |
| `npm run verify` | 必須ファイル 6 件 / スキャン 45 ファイル / 秘密情報 0 件 |
| `npm run audit:contrast` | 21 ペアすべて PASS |
| `npm run audit:css` | 重複集約候補 0 件 |

「それっぽいデザイン」で終わらせず、色はコントラスト比で、構成は監査スクリプトで、運用は PR の規律で、それぞれ検証可能な形に落とす。これが今回の再設計で最も大事にしたことである。
