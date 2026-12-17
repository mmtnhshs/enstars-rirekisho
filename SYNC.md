# Notion からの反映手順

収録データは Notion「ES履歴書メーカー 収録データ一覧」で管理しています。
決まったタイミングで Notion を更新し、その約1時間後に、この手順で `data.js` に反映します。

## 対象と Notion のビュー

| 種類 | `--kind` | Notion のビュー（`notion-query-data-sources` の view モードに渡す） |
| --- | --- | --- |
| 衣装 | `cos` | https://app.notion.com/p/42e982854c7b8121b859efcf4d812e11?v=42e982854c7b81198b93000c524dd5f2 |
| MV | `mv` | https://app.notion.com/p/42e982854c7b8188b787e53545e5d207?v=42e982854c7b81ff9dff000cbe55431e |
| 曲 | `song` | https://app.notion.com/p/42e982854c7b816a99b4e34149e56fb6?v=42e982854c7b81169718000c75252726 |

rows モードと SQL モードは Notion 側の回数上限に当たりやすいので、**view モード**で読みます（`page_size: 100`、`has_more` が true の間は `next_cursor` を `start_cursor` に渡して最後まで）。

## 手順

1. 対象のビューの行をすべて読み、各行のプロパティ（衣装: 衣装名・キャラ・区分／MV・曲: 曲名・歌唱・区分）だけを JSON の配列で `rows.json` に保存する。
2. `python3 tools/sync_notion.py --kind <種類> --rows rows.json` を実行する。結果の JSON の `changed` が false なら、ここで終わり。
3. `node --check data.js` で壊れていないことを確かめる。
4. コミットしてプッシュする（コミットメッセージに追加・更新した項目を書く）。
5. Claude 上のページ（アーティファクト `7196e7af-c53b-49c4-9f85-54f835be7973`）も同じ内容にする：`python3 tools/build_single.py /tmp/rirekisho.html` で1ファイルにまとめ、`get_artifact` で今の版を確かめてから `publish_files`（`mode: patch`、`as: index.html`）で公開する。
6. 何を追加・更新したか、警告（`warnings`）、Notion にないのに data.js にある項目（`only_in_data`）を報告する。

## 反映のルール（tools/sync_notion.py）

- Notion にあって data.js にない行は追加する。
- 既存の行は、MV・曲は「歌唱」と「区分」、衣装は「キャラ」（「ほか」で省略されていないとき）だけ更新する。
- 同じ曲が曲とMVの両方にあって歌唱の表記が違うとき（例：「Knights」と「Knights（レオ・泉）with 凛月・嵐」）は、**長い方の表記に合わせ、区分はユニット名**にする。スクリプトが自動でそろえ、Notion と違う値にしたものを `adjusted` に出すので、`changed` が true のときは報告に含める。「A × B」「A VS B」や外部コラボは対象外で、Notion の区分のまま。
- data.js にあって Notion にない行は消さない（報告だけ）。
- 曲は、ソロ曲（歌唱がアイドル1人）を data.js に入れない。Notion の曲DBにはソロ曲もあってよい（楽曲アキネーター用）。`skipped` に出るだけなので、報告では触れなくてよい。
- 区分が自動の判定と違うときは、`data.js` の `CATFIX` に入れる。
- 衣装の「キャラ」は下の名前を「・」区切り。全員なら「全員」。笑主→エス、冬芽→ユメ、神無→カンナ、萊香→ライカ に読み替える。
