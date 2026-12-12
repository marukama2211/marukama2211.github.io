---
title: NeovimとGitHub Actionsで回す個人技術メディアの執筆・公開フロー
subtitle: 記事執筆から型検証、ビルド、GitHub Pages公開までを最小の摩擦で継続する工夫
description: 管理画面を持たないMarkdownベースのブログを、ローカルのNeovim環境とGitHub Actionsの自動検証を組み合わせて無理なく運用するためのワークフローを紹介します。
publishDate: 2026-12-01
author: marukama
category: Field Notes
tags:
  - Neovim
  - Markdown
  - GitHub Pages
  - Workflow
cover:
  src: /images/covers/cli-workflow.svg
  alt: NeovimでのMarkdown執筆からGitHub Pages公開までのワークフロー図
  caption: エディタでMarkdownを書き、git pushするだけで型検査・ビルド・デプロイが完了する
draft: false
featured: false
---

普段のコード開発と同じエディタ（Neovim）でそのまま記事を書き、`git push` するだけで公開まで完結する環境を作っておくと、実験メモや設計記録を鮮度の高いうちに公開できます。

## 継続のための3つのルール

1. **完璧な長文を目指さない**: 1つの実験や設計判断につき1本の記事として小さく公開し、後から `updatedDate` を更新して育てる。
2. **図解は軽量なSVGや表で済ませる**: 重い画像編集ソフトを開かなくても、Markdown の表や軽量な SVG で構造を伝える。
3. **コメント対応をGitHubに集約する**: 通知を GitHub に一本化することで、コード開発と記事フィードバックの確認場所を統一する。

## 参考資料

- [Astro Docs: Content Collections](https://docs.astro.build/en/guides/content-collections/)
