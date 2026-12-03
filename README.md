# デスクケアログ

デスクワークの体の負担を減らす道具（キーボード・チェア・デスクなど）を、実際に使った目線で比べて紹介するサイトです。

- 公開URL: https://kikushima47.github.io/deskcare-log/
- 配信: GitHub Pages（`main` ブランチ直下をそのまま配信）

## 構成

```text
index.html                    トップ（カテゴリ絞り込み・人気比較）
articles/                     記事
sitemap.xml                   サイトマップ（Search Console 用）
robots.txt                    クローラー向け設定（sitemap の場所を記載）
assets/style.css              共通スタイル
assets/app.js                 絞り込み／並び替え／目次追従
assets/favicon.svg            ファビコン
```

静的HTMLのみで、外部フォント・CDN・外部画像には依存していません。

## 記事の追加

`articles/` に HTML を追加し、`index.html` の記事カードからリンクします。各ページの canonical と `og:url` は `https://kikushima47.github.io/deskcare-log/` 配下のURLに合わせてください。

あわせて `sitemap.xml` に新しい記事の `<url>`（`<loc>`・`<lastmod>`）を追加します。トップページの `<lastmod>` も更新日へ書き換えます。
