# TADEKU WORKS（production-tadeku）

熊本市の制作プロダクション「TADEKU WORKS」の公式Webサイトのソースコードです。Astro で構築した静的サイトとして公開しています。

## 公開URL

- **本番サイト**: [https://works.tadeku.net](https://works.tadeku.net)（`astro.config.mjs` の `site` と `public/CNAME` で設定）
- **デプロイ**: `main` ブランチへの push（または手動実行）で GitHub Actions により GitHub Pages へデプロイ（`.github/workflows/astro.yml`）

## 主な機能

- **トップページ**（`/`）: ヒーロー、制作実績、制作室の特徴、提供サービスの案内
- **当制作室について**（`/about`）
- **サービス紹介ページ**
  - Web担当代行（`/web-master-agancy`）
  - Webサイト制作（`/website`）
  - 広報支援（`/pr-support`）
- **制作日誌**（`/blog`）: `src/pages/blog/*.md` の Markdown 記事を一覧表示（記事がない場合はプレースホルダメッセージを表示）
- **サイトマップ**: `@astrojs/sitemap` により生成（`robots.txt` で `https://works.tadeku.net/sitemap-index.xml` を参照）
- **お問い合わせ**: ヘッダー・フッターから Google フォームへリンク

サイト名・キャッチコピーなどの共通文言は `src/site.ts` で定義しています。UI のデザイントークンや方針は `DESIGN.md` にまとめています。

## 使い方

### サイトを閲覧する

ブラウザで [https://works.tadeku.net](https://works.tadeku.net) を開いてください。

### コンテンツを更新する

| 変更したい内容 | 主な編集場所 |
|----------------|--------------|
| サイト名・タイトル形式 | `src/site.ts` |
| トップの実績カード | `src/components/top-components/WorksContainer.astro` |
| 特徴・サービス文言 | `src/components/top-components/FeatureContainer.astro`、`ServiceContainer.astro` |
| 各固定ページ | `src/pages/` 配下の `.astro` |
| 制作日誌の記事 | `src/pages/blog/` 配下に `.md` を追加（一覧は `src/components/blog/BlogPosts.astro` が読み込み） |
| 全体スタイル | `src/styles/global.css` など |

本番反映は `main` にマージ後、GitHub Actions のデプロイが完了するのを待ちます。

## ローカルでの動かし方

### 前提

- [Node.js](https://nodejs.org/)（GitHub Actions では Node 20 がデフォルト）

### 手順

```sh
# 依存関係のインストール
npm install

# 開発サーバー（デフォルト http://localhost:4321）
npm run dev

# 本番ビルド（出力先: ./dist/）
npm run build

# ビルド結果のプレビュー
npm run preview
```

`package.json` で定義されているその他のコマンド:

| コマンド | 内容 |
|----------|------|
| `npm run astro` | Astro CLI（例: `npm run astro -- --help`） |

## 使っている技術

- [Astro](https://astro.build/) 5.x
- [Tailwind CSS](https://tailwindcss.com/) 4.x（`@tailwindcss/vite`）
- [@astrojs/sitemap](https://docs.astro.build/en/guides/integrations-guide/sitemap/)
- TypeScript（`tsconfig.json`）
- デプロイ: GitHub Actions（`withastro/action` + `deploy-pages`）

## 作者

- **伊藤祥太（あとーす）**
- Web: [https://atohs.me](https://atohs.me)
- X: [@atohsaaa](https://x.com/atohsaaa)

※ 制作室の代表プロフィールはサイト内の [当制作室について](https://works.tadeku.net/about) にも記載されています。