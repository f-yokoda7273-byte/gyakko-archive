# GitHub Pages で公開する手順（10分くらい）

## 1. GitHubアカウントを作る（持っていれば飛ばす）
1. https://github.com/signup を開く
2. メールアドレス・パスワード・ユーザー名を入れて登録
   - ユーザー名はURLになります（例：`fuku-photo` → `https://fuku-photo.github.io/...`）

## 2. 置き場所（リポジトリ）を作る
1. ログインして右上の「＋」→「New repository」
2. Repository name に `gyakko-archive` と入力
3. 「Public」を選ぶ（Privateだと無料では公開できません）
4. 下の「Create repository」を押す

## 3. ファイルをアップロードする
1. `gyakko-archive.zip` をダウンロードしてダブルクリックで解凍
2. 作ったリポジトリの画面で「uploading an existing file」という青い文字をクリック
3. 解凍したフォルダの **中身全部**（index.html, style.css, script.js, data.js, images フォルダ, README.md）をまとめてドラッグ＆ドロップ
   - フォルダごとではなく「中身」を選んで入れるのがポイント（Chrome推奨）
4. 下の緑の「Commit changes」を押す

## 4. 公開をオンにする
1. リポジトリ上部の「Settings」→ 左メニューの「Pages」
2. 「Branch」を `main`、フォルダを `/ (root)` にして「Save」
3. 1〜2分待ってページを再読み込みすると、上に公開URLが出ます
   - `https://ユーザー名.github.io/gyakko-archive/`

## ダサい写真を追加したあと
- 新しい画像を `images/full` と `images/thumb` にアップロード（各フォルダを開いて「Add file」→「Upload files」）
- `data.js` を開いて鉛筆マークで編集 → 「Commit changes」
- 1〜2分で公開ページに反映されます
（写真を送ってもらえれば、data.js の書き換えはこちらでやります）
