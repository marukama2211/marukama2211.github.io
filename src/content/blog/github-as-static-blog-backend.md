---
title: GitHub DiscussionsとActionsを静的ブログの疑似バックエンドにする設計
subtitle: 独自認証もDBも持たず、GitHubの公開情報とActionsキャッシュで参加型メディアを運用する
description: GitHub Pagesの静的ホスティング制約の中で、Discussions・Issues・Actionsを組み合わせて安全なコメント・リアクション連携を実現するアーキテクチャを解説します。
publishDate: 2026-12-10
updatedDate: 2026-12-12
author: marukama
category: Architecture
tags:
  - GitHub Actions
  - GitHub Discussions
  - Astro
  - Security
cover:
  src: /images/covers/github-backend.svg
  alt: GitHub Discussions、GitHub Actions、Astro SSGの連携構成図
  caption: GitHub APIをブラウザから直接叩かず、Actions経由でサニタイズ済みJSONへキャッシュする構成
draft: false
featured: true
---

静的サイトジェネレーター（SSG）と GitHub Pages の組み合わせは、運用コストが低く堅牢です。しかし、読者からのコメント、リアクション、バグ報告といった双方向性を取り入れようとすると、途端に認証基盤やデータベース、あるいは外部のコメントSaaSへの依存が問題になります。

本サイトでは **「サイト独自のユーザー認証・投稿APIを一切作らない」** という前提に立ち、GitHub そのものをコミュニティ基盤兼疑似バックエンドとして活用する構成を採用しました。

## 全体アーキテクチャと責務分離

ブラウザがページ表示のたびに GitHub API を直接呼び出す設計にすると、未認証 API のレート制限（1時間あたり60回）にすぐ到達し、表示遅延やエラーの原因になります。そこで、データ取得と表示を完全に分離します。

| レイヤー | 担当コンポーネント | 責務 |
| --- | --- | --- |
| 投稿・認証・通知 | GitHub Discussions / Issues | アカウント認証、コメント投稿、リアクション集計、スパム対策 |
| 同期バッチ | GitHub Actions (`sync-github.yml`) | GraphQL / REST API からの公開情報取得、サニタイズ、JSON生成 |
| キャッシュ | `src/data/github/*.json` | ビルド時に型安全に参照される静的スナップショット |
| 表示・誘導 | Astro ビルド成果物 | 取得済みデータの描画、および GitHub 上の該当スレッドへの導線 |

## 外部投稿データのサニタイズとフェイルセーフ

GitHub Discussions や Issues に書き込まれる内容は、第三者による**信頼できない外部入力**です。同期スクリプト側で HTML/スクリプトの無害化、シェルインジェクション防止、既存正常データの保護を徹底しています。

```ts
export function sanitizePlainText(input: string, maxLength = 320): string {
  const stripped = input
    .replace(/<script[\s\S]*?>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/javascript:/gi, '')
    .replace(/\s+/g, ' ')
    .trim();

  return stripped.length <= maxLength
    ? stripped
    : `${stripped.slice(0, maxLength - 1)}…`;
}
```

## 参考資料

- [GitHub Docs: GraphQL API for Discussions](https://docs.github.com/en/graphql/guides/using-the-graphql-api-for-discussions)
- [Astro Docs: Deploy to GitHub Pages](https://docs.astro.build/en/guides/deploy/github/)
