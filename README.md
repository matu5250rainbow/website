# キャリア・ポートフォリオサイト

HTML / CSS / JavaScript だけで作った1ページのキャリア紹介サイトです。GitHub Pages でそのまま公開できます。

## 編集する場所
- `index.html` … 名前・経歴・スキル・実績・連絡先などの文章（サンプル文を自分の内容に置き換え）
- `images/profile.svg` … プロフィール写真（`profile.jpg` などに差し替え、`index.html` の `src` も変更）
- `style.css` 冒頭の `--main` / `--accent` … テーマカラー

## GitHub Pages で公開する手順
1. GitHub で新しいリポジトリを作成（例: `website`。`<ユーザー名>.github.io` にするとURLが `https://<ユーザー名>.github.io/` になります）
2. このフォルダの中身をアップロード（またはpush）
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/<ユーザー名>/website.git
   git push -u origin main
   ```
3. リポジトリの **Settings → Pages** を開き、Source を「Deploy from a branch」、Branch を `main` / `/ (root)` にして Save
4. 1〜2分後に `https://<ユーザー名>.github.io/website/` で公開されます

## 妻のサイト（`chanman/`）
- `chanman/index.html` … 妻のプロフィールページ（○○ や「山田 花子」などのサンプル文を書き換え）
- デザインは共通の `style.css` を使い、`data-theme="blossom"`（ダスティローズ）を適用
- 写真は `chanman/images/` に置いて `img` の `src` を変更
- 公開URL: `https://<ユーザー名>.github.io/website/chanman/`
