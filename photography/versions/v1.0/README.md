# Photography Style Atlas 50 v1.0

AIで生成した50枚の代表写真から好みの写真スタイルを選び、自分の主題・場面で日英の画像生成プロンプトを作る図鑑です。プロンプトはブラウザ内で作成されます。ビルド、APIキー、外部生成サービスへの接続は不要です。

[Art Style Atlas 絵画版 v1.0](https://aokikenichi.github.io/art-style-atlas/versions/v1.0/)

## 図鑑の使い方

1. ギャラリーの検索やカテゴリで写真を探します。カードを選ぶと、選んだスタイルで入力欄へ移動します。「詳細・拡大」では、元の構図のまま代表写真を拡大し、定義や画面の特徴を読めます。
2. 撮りたい主題・場面を入力します。必要に応じて用途、画面比率、構図、画像内に入れたい文字、追加の指定を設定できます。「このスタイルの使用例を入力」で主題欄だけに例を入れられます。
3. 日本語またはEnglishを選び、プレビューをコピーします。言語を切り替えたときはStyleと固定ラベルが切り替わり、自由入力は原文のまま使われます。「入力をリセット」は入力欄と任意設定を初期化します。
4. 作例に使用したプロンプトは、詳細の「代表写真の生成プロンプト」または入力画面の「代表写真の生成プロンプトを見る」で実行時の原文を読めます。生成プレビューは汎用Styleプロンプト、主題の入力、任意設定から組み立てます。

## GitHub Pagesで公開する

1. 公開用ZIPを展開し、`index.html` と `.nojekyll` が同じ階層になるよう、展開した中身をGitHubリポジトリの公開用ブランチへ配置します。フォルダ構成とファイル名は維持してください。
2. リポジトリの **Settings → Pages** を開き、**Build and deployment** の **Source** を **Deploy from a branch** に設定します。
3. ファイルを配置したブランチと **/(root)** を選び、**Save** をクリックします。`docs/` に配置した場合は **/docs** を選びます。
4. デプロイが完了したら、Pages設定の公開URLを開きます。写真一覧が表示され、主題を入力してプロンプトをコピーできることを確認します。

[GitHub Docsの公開元設定手順](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## ローカルで確認する

展開したフォルダ内で次を実行し、ブラウザで `http://127.0.0.1:8000/` を開きます。図鑑はHTTP経由で `styles.json` を読み込みます。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## ファイル構成

| ファイル | 内容 |
| --- | --- |
| `index.html` | 図鑑の画面と操作要素 |
| `styles.css` / `app.js` | レイアウト、絞り込み、詳細表示、プロンプト作成 |
| `images/` | Step 3採用の代表写真50枚（PNG 6枚、WebP 44枚） |
| `styles.json` / `styles.csv` | Step 3のStyle定義、画像情報、代表写真生成プロンプト、日英の汎用Styleプロンプト |
| `generation_log.json` | Step 3の生成履歴 |
| `.nojekyll` | GitHub Pagesで静的ファイルをそのまま配信する設定 |
| `QUALITY_CHECK.md` | v1.0の最終品質確認結果 |

画像、CSV、JSON、生成ログはStep 3の原本を収録しています。生成ログには制作時の候補や試験画像の記録も含まれます。
