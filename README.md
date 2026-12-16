# デスクケアログ

デスクワークの体の負担を減らす道具（キーボード・チェア・デスクなど）を、実際に使った目線で比べて紹介するサイトです。

- 公開URL: https://kikushima47.github.io/deskcare-log/
- 配信: GitHub Pages（`main` ブランチ直下をそのまま配信）

## 構成

```text
index.html                    トップ（カテゴリ絞り込み・人気比較）
about.html                    運営者情報・編集方針
privacy.html                  プライバシーポリシー
contact.html                  お問い合わせ
articles/                     記事（各記事：BlogPosting＋FAQPage・関連3本・更新日）
sitemap.xml                   サイトマップ（Search Console 用）
robots.txt                    クローラー向け設定（sitemap の場所を記載）
assets/style.css              共通スタイル
assets/app.js                 絞り込み／並び替え／目次追従
assets/favicon.svg            ファビコン
```

静的HTMLのみで、外部フォント・CDN・外部画像には依存していません。全ページのフッターに運営者情報・プライバシーポリシー・お問い合わせへの導線があります。

## 記事の追加

`articles/` に HTML を追加し、`index.html` の記事カードからリンクします。各ページの canonical と `og:url` は `https://kikushima47.github.io/deskcare-log/` 配下のURLに合わせてください。記事には `BlogPosting` と `FAQPage` の JSON-LD、サイト内の関連記事3本（キーワード入りアンカーテキスト）、公開日と更新日を入れた、既存記事と同じ型を守ってください。

あわせて `sitemap.xml` に新しい記事の `<url>`（`<loc>`・`<lastmod>`）を追加します。トップページの `<lastmod>` も更新日へ書き換えます。
