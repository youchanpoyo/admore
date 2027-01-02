# まなびちょうの教材と出典

## 学年とことば

- 文部科学省 [小学校学習指導要領（平成29年告示）](https://www.mext.go.jp/a_menu/shotou/new-cs/1387014.htm) の国語・算数・理科・社会・外国語等と学年別漢字配当表を参照。教材の表示学年、家庭練習向けの範囲や出題法は本アプリの設定です。文部科学省監修の教材ではありません。
- 漢字の学年区分の整理に [Kyōiku kanji の表](https://en.wikipedia.org/wiki/Ky%C5%8Diku_kanji)（Wikipedia contributors、[履歴](https://en.wikipedia.org/w/index.php?title=Ky%C5%8Diku_kanji&action=history)）を使用。用例候補の抽出・編集には [UniDic 2.1.2](https://pypi.org/project/unidic-lite/)（The UniDic Consortium、[BSD](UNIDIC-BSD.txt)）と [wordfreq 3.1.1](https://github.com/rspeer/wordfreq)（Robyn Speer, 2022, [Zenodo](https://doi.org/10.5281/zenodo.7199437)）を参照しました。語例と読みを選び直し、一部を短い句に編集した [学年別の漢字データ](shared/kanji-data.js) は [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) で提供します。
- wordfreq のデータ出典には [Google Books Ngram Viewer](https://books.google.com/ngrams)、Leeds Internet Corpus、Wikipedia、ParaCrawl、[OpenSubtitles](https://www.opensubtitles.org/)（OPUS OpenSubtitles 2018）、Marc Brysbaert ほかによる無料公開の [SUBTLEX](http://crr.ugent.be/programs-data/subtitle-frequencies) が含まれます。辞書や頻度データ自体は同梱していません。

## 測定の授業

[文部科学省の学習指導要領本文](https://www.mext.go.jp/content/20230120-mxt_kyoiku02-100002604_01.pdf) の第2章第3節算数、各学年の「C 測定」に基づきました。第2学年で長さ（mm、cm、m）、かさ（mL、dL、L）、日・時・分の関係を扱います。第3学年で km、秒、必要な時刻や時間を求める活動を加えます。図、説明、操作例は本アプリ用に作成しました。図は縮尺を変えており、画面上の1 cmを実物の測定には使えません。

## 出題範囲と順序の判断

[文部科学省「小学校学習指導要領解説 算数編」](https://www.mext.go.jp/content/20211102-mxt_kyoiku02-100002607_04.pdf) の第3章、各学年の目標及び内容を参照しました。特に第2学年 C（1）長さ・かさの測定と C（2）時間の単位を基に、日常の量の見当や単位の選択、同じ単位での読み取り、単位同士の関係の順に分けました。第3学年の A（4）除法は十の位、一の位をそれぞれ割れる簡単な例までとし、第5学年の円周と第6学年の円の面積を分けています。

教科別の参照先は[指導要領本文](https://www.mext.go.jp/content/20230120-mxt_kyoiku02-100002604_01.pdf)の第2章第1〜5節（国語・社会・算数・理科・生活）、第8節（家庭）、第10節（外国語）と第4章（外国語活動）です。未就学児の内容は家庭向けの補助教材です。数値の上限、選択肢の数、ステップの順序、8割の目安は家庭学習用の設計であり、文科省が指定した数値ではありません。

## 素材

素材別の作者、元ファイル、ライセンスとリンクは [写真](assets/photos/sources.json)、[鳴き声](assets/calls/sources.json)、[イラスト](assets/icons/sources.json)、[地図記号](assets/signs/sources.json) の各台帳 に記録しています。起動画面の「教材・素材の出典」から各項目を確認できます。個別の素材を取り出す場合もそれぞれの利用条件に従ってください。

- Wikimedia Commons の写真は縮小して WebP、動物の声はモノラル MP3 に変換しました。各加工物は原作品と同じ表示条件・ライセンスです。パブリックドメイン、CC0 の表示も原典に従います。
- [Twemoji](https://github.com/jdecked/twemoji) graphics © Twitter, Inc. and other contributors、[CC BY 4.0](CC-BY-4.0.txt)。Samuel Kopp による最適化版 [@twemoji/svg 15.0.0](https://www.npmjs.com/package/@twemoji/svg/v/15.0.0)（[MIT](TWEMOJI-MIT.txt)）を画像として同梱しました。
- 地図記号は国土地理院 [地図記号一覧](https://www.gsi.go.jp/kohokocho/map-sign-tizukigou-2022-itiran.html) の記号部分を切り出し、白黒化して作成。[国土地理院のコンテンツ利用条件](https://www.gsi.go.jp/kikakuchousei/kikakuchousei40182.html) に従ってください。
- 日本地図は [Natural Earth](https://www.naturalearthdata.com/about/terms-of-use/)（Public domain、Admin 1, 1:10m）の行政界を簡略化した学習用の略図です。沖縄は別枠に配置し、小さな島の一部を省略しています。
- 時計・硬貨の模式図、色、形はアプリ内で描画します。効果音は Web Audio、読み上げは端末の Web Speech API を使用します。

### 小倉百人一首（国語の発展教材）

古典本文は著作権保護期間満了。日本語版ウィキソースの投稿者による[小倉百人一首 第240235版](https://ja.wikisource.org/wiki/小倉百人一首?oldid=240235)の仮名本文・作者名を整え、読み・情景の要旨・決まり字を追加したデータ `subjects/japanese/ogura/verses.js` を [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) で提供します。子ども向けの要旨は逐語訳ではありません。決まり字は全札がある場合。第44番は「逢ふ」の読み「あう」と競技での「おお」を区別します。全首暗唱は家庭や学校の課題用の任意の発展学習です。
