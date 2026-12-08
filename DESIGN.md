# デザインガイド（TADEKU WORKS サイト）

**白黒基調のフラットデザイン**。変更時は `src/styles/global.css` の `@theme` とこの文書を揃える。

## プリミティブ（デザイントークン）

カラー・フォント・レイアウト幅は CSS で `@theme` に宣言。コンポーネントからは `var(--color-black)` のように参照する。

| トークン | 値 | 用途の目安 |
|----------|-----|------------|
| `--color-black` | `#000000` | テキスト・枠線・ボタン背景 |
| `--color-white` | `#ffffff` | ページ背景・カード背景 |
| `--color-surface-alt` | `#f5f5f5` | 交互セクション背景（特徴など） |
| `--color-surface-dark` | `#000000` | 反転セクション背景（サービスなど） |
| `--color-text-muted` | `#666666` | メタ情報・英字ラベル |
| `--color-text-body` | `#333333` | 補助テキスト |
| `--color-code-bg` | `#f5f5f5` | コードブロック背景 |
| `--color-code-border` | `#cccccc` | インラインコード枠 |
| `--color-border-soft` | `#e0e0e0` | 区切り線 |

タイポグラフィ:

- **フォントスタック**: `Helvetica, Hiragino Sans, 游ゴシック, Yu Gothic, sans-serif`（`--font-sans`）
- **和文**: `font-feature-settings: "palt"`

レイアウト:

- **コンテンツ最大幅**: `--width-content` = `1080px`
- **記事カード内本文エリア**: `--width-post` = `800px`
- **ガター（モバイル）**: `--space-gutter` = `16px`
- **ガター（デスクトップ相当）**: `--space-gutter-lg` = `24px`

## デザイン原則

- **白黒のみ** — アクセントカラーは使わず、黒・白・グレーで構成
- **フラット** — 影・グラデーション・装飾的 stroke なし。角丸も使わない
- **太枠** — カード・画像は `2px solid black` の直線ボーダー
- **反転セクション** — サービス等は黒背景 + 白カードでコントラストを出す
- **ホバー** — 色反転（黒↔白）または下線のみ。浮き上がり・シャドウは使わない

## コンポーネント・パターン

- **セクション見出し**: 日本語タイトル + 小さな英字ラベル（`WORKS` 等、グレー）
- **カード**: 白背景 + `border: 2px solid black`、角丸なし
- **ボタン**: 黒背景・白文字。ホバーで白背景・黒文字に反転
- **下層ページ h2**: 左に `4px solid black` の縦線

## ブレークポイント

- **768px 以下**: 1 カラム・ガター 16px。リスト・カードは幅 100% で左右端を揃える
- **900px 以下**: ヒーロー・制作日誌グリッドを 1 カラムに（中間幅）

## ファイル分割

| 領域 | 主な置き場所 |
|------|----------------|
| トークン + ベースリセット | `src/styles/global.css` |
| 記事（Markdown スロット含む） | `src/styles/post-article.css` |
| セクション単位 | 各 `*.astro` の `<style>`（scoped） |

## アクセシビリティ（最低限）

- インタラクティブ要素に **`:focus-visible`** のフォーカスリング
- **`<a>` 内に `<p>` を入れない**
- マーキーは **JavaScript（requestAnimationFrame）** で駆動し、OS の「視差効果を減らす」設定の影響を受けない
- CSS トランジションは `global.css` で `prefers-reduced-motion` の UA 短縮を上書き
