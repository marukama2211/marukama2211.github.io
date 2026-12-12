---
title: Astroで作る技術誌風エディトリアルデザインシステム
subtitle: トークン設計、720pxの本文幅、FOUCを起こさないライト／ダークテーマ切替の実装記録
description: 一般的なブログテンプレートから脱却し、読みやすさと情報密度を両立するCSS Custom Propertiesベースのデザインシステム設計を解説します。
publishDate: 2026-12-08
updatedDate: 2026-12-11
author: marukama
category: Engineering
tags:
  - Astro
  - CSS
  - Design System
  - Typography
cover:
  src: /images/covers/design-system.svg
  alt: エディトリアルデザインシステムのカラーパレットとタイポグラフィ構成図
  caption: ダーク基調（#0E0F11）とライト紙面基調（#F6F5F0）を同一のCSS変数インターフェースで切替
draft: false
featured: true
---

技術ブログが「よくあるテンプレート」に見えてしまう最大の原因は、装飾の不足ではなく、**情報階層・余白・本文幅の設計が曖昧なこと**にあります。

本サイトでは、技術雑誌やデジタル出版物のレイアウト思想を参考に、CSS Custom Properties を核としたエディトリアルデザインシステムを構築しました。

## カラートークンとコントラスト設計

| トークン名 | ダークテーマ | ライトテーマ | 用途 |
| --- | --- | --- | --- |
| `--bg-page` | `#0E0F11` | `#F6F5F0` | ページ背景 |
| `--bg-surface-1` | `#16181C` | `#FFFFFF` | カード・パネル背景 |
| `--ink-primary` | `#F3F4F6` | `#17191C` | 見出し・本文テキスト |
| `--accent-gold` | `#C9A86A` | `#8C6B2D` | 主要アクセント・フォーカス枠 |
| `--accent-blue` | `#8BAEC9` | `#365B78` | 補助アクセント・更新ラベル |

## Shiki シンタックスハイライトのデュアルテーマ対応

Astro 組み込みの Shiki は、`themes: { light, dark }` と `defaultColor: false` を指定すると CSS 変数を出力します。テーマ属性に応じて参照先を切り替えるだけで、クライアントJSなしにコードブロックの配色を連動できます。

## 参考資料

- [Astro Docs: Syntax Highlighting](https://docs.astro.build/en/guides/syntax-highlighting/)
- [WCAG 2.1 Contrast Guidelines](https://www.w3.org/WAI/WCAG21/Understanding/contrast-minimum.html)
