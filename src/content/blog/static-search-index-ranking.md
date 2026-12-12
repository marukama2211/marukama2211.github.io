---
title: 外部サービスなしで実装するビルド時検索インデックスと関連度スコアリング
subtitle: 静的サイトでも軽快に動くクライアントサイド検索の設計と実装
description: Algoliaなどの外部検索SaaSを使わずに、Astroのビルド時にJSONインデックスを生成し、日本語・英語混在テキストを関連度順に検索する仕組みを解説します。
publishDate: 2026-12-03
author: marukama
category: Engineering
tags:
  - Search
  - TypeScript
  - Astro
  - Static Site
cover:
  src: /images/covers/search-index.svg
  alt: 検索クエリとフィールド別重み付けスコアリングの概念図
  caption: タイトル・タグ・概要・本文に対して重み付けを行い、外部APIなしで関連度順に並べる
draft: false
featured: false
---

記事数が数百本規模までであれば、**ビルド時に検索用 JSON インデックスを生成し、ブラウザ側で軽量にスコアリングする方式**で十分に高速な検索体験を作れます。

| 対象フィールド | 重み（例） | 理由 |
| --- | --- | --- |
| `title` 完全一致 / 部分一致 | +10 | 記事の主題と直結するため |
| `tags` / `category` | +6 | 分類キーワードによる検索精度を高めるため |
| `description` / `subtitle` | +4 | 記事要約に含まれる主要語を評価するため |
| `body` 本文出現 | +1〜3 | 本文中の言及を拾う |

## 参考資料

- [Astro Docs: Endpoints](https://docs.astro.build/en/guides/endpoints/)
