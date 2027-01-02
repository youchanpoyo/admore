# まなびちょうの教材を編集する

一つの単元の変更は、そのフォルダ内で行います。今回の授業を開くには次のリンクを使います。

| 単元 | 授業の文章・表示順 | 図とボタンの動き | 既存ドリル |
| --- | --- | --- | --- |
| 長さ・定規 | [guide.json](subjects/math/length/guide.json) | [figures.js](subjects/math/length/figures.js) | [drill.js](subjects/math/length/drill.js) |
| かさ | [guide.json](subjects/math/volume/guide.json) | [figures.js](subjects/math/volume/figures.js) | [drill.js](subjects/math/volume/drill.js) |
| 時刻と時間 | [guide.json](subjects/math/elapsed/guide.json) | [figures.js](subjects/math/elapsed/figures.js) | [drill.js](subjects/math/elapsed/drill.js) |

他の教材の場所は教科ごとの目次で確認できます。フォルダの名前と教材 ID は同じです。

[算数](subjects/math/index.json) ／ [国語](subjects/japanese/index.json) ／ [理科](subjects/science/index.json) ／ [社会](subjects/social/index.json) ／ [生活](subjects/life/index.json) ／ [英語](subjects/english/index.json)

## 定規の説明文を一つ直す場合

1. subjects/math/length/guide.json で該当ページの intro（説明）や note（まとめ）を直します。voice がある場合は読み上げ用の文章も確認します。
2. リポジトリ直下で次のコマンドを実行します。最初のコマンドは指定した教材と依存する部品だけを検査します。

```sh
node tests/unit.cjs length
python3 tools/prepare.py
python3 -m http.server 8080 --bind 127.0.0.1
```

3. 開発用の新しいブラウザセッションで http://127.0.0.1:8080/study.html を開き、2年生のテスト用プロフィールで確認します。開発中の同じ版を再検証するときはテスト用セッションを作り直すと古いキャッシュの影響を避けられます。家庭で使っている公開サイトの保存データを消す必要はありません。

## 単元の構造

- guide.json の配列の順が授業の順です。各ページの id は保存した続きと対応するため維持します。grade は表示を始める学年です。min、start、max は図の操作範囲と初期値です。less、more は一段階ずつ動かすボタンの文字です。
- 図は figures.js の defineFigures に登録します。同じ id の関数で現在の数を受け取り、SVG の中身と画面に示す説明の組を返します。図の座標は 340 × 164 です。共有の caption で文字を描けます。ドリルだけの教材では授業の2ファイルは省略できます。
- drill.js は defineDrill に問題一覧を作る関数を登録します。num、pick、arrange で数値、選択、並べ替えに対応します。問題 id は教材内で一意で、変更後も同じ問題を指す必要があります。以前の履歴と苦手判定に使います。
- 新規単元は教科の index.json に id、name、min、max と必要な設定を追加します。shared は shared/ 以下、local はその単元フォルダ内の追加スクリプト名です。拡張子を省いて記載します。drillMin は通常ドリルの開始学年、idRules は個別問題に適用する学年の条件です。
- 新しい教科を増やすときは subjects の下にフォルダと index.json を追加します。subject は未使用の教科キー、title はひらがな名、picture は素材キー、order はホームでの表示順です。対応する学習レベルと child が未就学児の分類に影響します。
- 画像や音は assets の種類別フォルダ内に置き、同じ場所の sources.json に既存の形式でキー、ファイル名、表示名、原題、作者、ライセンス、規約 URL、原典 URL を記載します。共有素材の名前を変えると複数の教材に影響します。

## 公開作業

公開する版が決まったときに一度だけ実行します。

```sh
python3 tools/prepare.py --release
python3 tools/prepare.py --check
node tests/content.cjs
node tests/unit.cjs
```

prepare.py は Python 標準ライブラリだけで動きます。教材の目次、依存ファイルと素材の一覧、内容ごとの識別子を release.js に自動生成し、study.html と sw.js の版を合わせます。生成物も変更した教材と一緒にコミットします。公開前に追加修正したときは --release を外して再生成します。公開済みの版を同じ番号で上書きすると Service Worker が変更を認識できません。

通常のアプリ画面は選んだ教材のコードと文章だけを読み込みます。オフライン用の Service Worker は初回に全教材をバックグラウンドで保存します。更新時は同じ内容のファイルを端末内で再利用します。教科をまたぐ改修やリリースの検証手順は [README](README.md) にあります。

## 未就学児の出題と写真

- 初期範囲の選別と出題の続きは `preschool.js`。通常の終了時のみ、プロフィール・教材・学習レベル・範囲ごとに一周分の既出IDと直近のセットを保存します。「おなじ もんだい」、間違い直し、中断は既出IDを進めません。
- 写真は `assets/photos/sources.json` に作者・タイトル・ライセンス・参照先を記載し、同じファイルは複数の教材で共有できます。教材中は日本語キー、同名のアイコンは `icon:` を付けて参照します。数える対象が写真内に複数ある場合は `quiz.js` の `counter` で単体素材を指定します。
- `node tests/preschool.cjs` で範囲の一巡と連続セットの重複を確認できます。ブラウザの通し確認には `python3 tests/stage.py 0 digits` と `python3 tests/stage.py -1 count` を使用します。

## 小学校の教材を追加するとき

- 教科の `index.json` で学年の範囲を設定します。説明・ドリルの選択は `screens.js` の一覧で共通管理します。教材別の開始モード指定は不要です。ドリルの対象学年が説明と異なる場合は `drillMin` を指定できます。
- `guide.json` の各ページには永続的な `id` と対象の `grade` を指定します。文章や写真のカードには `frames`、図を動かすときは同じフォルダの `figures.js` を使います。図の座標は340×164です。授業の表示時に必要な共通ファイルは `lessonScripts` に含めます。
- `drill.js` では後の学年で加える問題だけに `grade` を指定できます。図を読む問題は `draw` にSVGの中身を返す関数を渡し、履歴で問題を特定できるよう `record` を設定します。分数の四則演算には `shared/fraction.js` の `fractionProblem` を使えます。
- `node tests/school.cjs` で授業の収録範囲と計算を検査します。画面で授業から1問目の正解まで確認する例は `python3 tests/stage.py 6 circle` です。

## ステップの設定

- 問題の追加・変更は各単元の drill.js で行い、学年の下限は問題の grade に指定します。既出の問題 ID は変えず、履歴だけに残す場合は moon の archive を参照してください。
- 教科内の順序はその教科の steps.js にまとめます。bySkill は問題を判定して段階別に分け、concepts はテーマ別の選択から総合問題へ進めます。独自の分類には step(表示名, 問題の配列, 選択肢数) の配列を返します。pathways.js は教科共通部分です。導入時に問題を複製せず同じ ID で履歴を集計します。
- node tests/pathways.cjs で各学年の出題可能な問題がステップに含まれるかを確認します。python3 tests/steps.py は小2の段階移動・再起動・換算・小画面表示を検査します。
