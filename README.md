# 逆光アーカイブ

問い：「なぜ逆光はカッコよく感じるのか？」

## ファイルの中身
- index.html … ページ本体
- style.css … 見た目
- script.js … 検索・ビュー切り替えの動き（ふだん触らない）
- data.js … 写真と分類のデータ（写真を足すときはここだけ編集）
- images/full … 拡大用の画像（長辺1800px）
- images/thumb … 一覧用の小さい画像（長辺720px）

## ダサい写真を追加するとき
1. 画像をJPGにして、英数字の名前をつける（例：`parking-light.jpg`）
2. `images/full` と `images/thumb` の両方に入れる
3. `data.js` の PHOTOS の中にある `{ ... },` を1つコピーして、id を画像の名前（.jpgなし）にし、verdict を "dasai"、type を "fail" にする
4. 比較ビューに出したいときは COMPARE にペアを1つ足す
