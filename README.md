# production-tadeku

GitHub リポジトリの説明どおり、**蓼食う本の虫制作室**（TADEKU WORKS）の Web サイトを構築・公開するためのソースです。熊本市の制作プロダクション「TADEKU WORKS」の公式サイトを、[Astro](https://astro.build/) の静的サイトとして配信しています。

## 公開URL（動作確認済み）

| URL | 確認結果 |
|-----|----------|
| [https://works.tadeku.net/](https://works.tadeku.net/) | **HTTP 200** — 本番（GitHub Pages のカスタムドメイン。`astro.config.mjs` の `site`・`public/CNAME` と一致） |
| [https://atohsaaa.github.io/production-tadeku/](https://atohsaaa.github.io/production-tadeku/) | **HTTP 301** — `https://works.tadeku.net/` へリダイレクト |
| [https://works.tadeku.net/sitemap-index.xml](https://works.tadeku.net/sitemap-index.xml) | **HTTP 200** — サイトマップ（`robots.txt` から参照） |

GitHub Pages（API 確認）: ビルド種別は workflow、`main` ブランチ、公開 URL は `https://works.tadeku.net/`、CNAME は `works.tadeku.net`。

**デプロイ**: `main` への push または手動実行で、`.github/workflows/astro.yml` が GitHub Actions 経由で Pages にデプロイします。

※ リポジトリの GitHub「Homepage」フィールドは未設定（`homepage: null`）。公開の正は上記カスタムドメインです。

## 主な機能

### サイト（閲覧者向け）

- **トップ**（`/`）: ヒーロー、制作実績、特徴、提供サービス
- **当制作室について**（`/about`）
- **サービス紹介**
  - Web担当代行（`/web-master-agancy`）
  - Webサイト制作（`/website`）
  - 広報支援（`/pr-support`）
- **制作日誌**（`/blog/`）: Markdown 記事の一覧（現時点では記事未公開のため「まだ記事はありません」と表示）
- **お問い合わせ**: ヘッダー・フッターから Google フォーム（外部リンク）

**ナビゲーション**: ヘッダーは「制作室」「実績」「サービス」「お問い合わせ」のみ。制作日誌（`/blog/`）はヘッダーに載せず、URL を直接開いてアクセスする構成です（意図したデザインのまま）。

### リポジトリ（開発向け）

- 共通文言: `src/site.ts`（サイト名 `TADEKU WORKS` など）
- デザイン方針・トークン: `DESIGN.md` と `src/styles/global.css`
- サイトマップ: `@astrojs/sitemap`（ビルド時に生成）
- アクセス解析: `BaseLayout.astro` に Google Analytics（gtag）を組み込み

## 使い方

### 閲覧

本番は [https://works.tadeku.net/](https://works.tadeku.net/) をブラウザで開きます。

### コンテンツ更新

| 変更内容 | 編集場所 |
|----------|----------|
| サイト名・ページタイトル形式 | `src/site.ts` |
| トップの実績 | `src/components/top-components/WorksContainer.astro` |
| 特徴・サービス | `FeatureContainer.astro`、`ServiceContainer.astro` |
| 固定ページ本文 | `src/pages/*.astro` |
| 制作日誌の記事 | `src/pages/blog/*.md`（一覧は `BlogPosts.astro` が `import.meta.glob` で読み込み） |
| 記事の見た目 | `src/layouts/PostLayout.astro`（記事用。frontmatter で `layout` を指定して利用） |
| 全体スタイル | `src/styles/global.css` ほか |

反映手順: 変更を `main` にマージ → GitHub Actions のデプロイ完了を待つ。

## ローカルでの動かし方

### 前提

- [Node.js](https://nodejs.org/)（CI では `withastro/action` のデフォルトである Node 20 を使用）

### コマンド

```sh
npm install          # 依存関係のインストール
npm run dev          # 開発サーバー（http://localhost:4321）
npm run build        # 本番ビルド（出力: ./dist/）
npm run preview      # ビルド成果物のプレビュー
npm run astro -- --help   # Astro CLI ヘルプなど
```

npm パッケージ名は `production-tadeku`（`package.json` の `name`）。

## 使っている技術

- Astro 5.x、`@astrojs/sitemap`
- Tailwind CSS 4.x（`@tailwindcss/vite`）
- TypeScript
- ホスティング: GitHub Pages（Actions: `withastro/action@v3`、`actions/deploy-pages@v4`）

## 作者

- **伊藤祥太（あとーす）**
- https://atohs.me
- X: [@atohsaaa](https://x.com/atohsaaa)

代表プロフィールはサイト内 [当制作室について](https://works.tadeku.net/about/) にも記載があります。