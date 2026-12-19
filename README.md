# 条文沿革データベース

明治期の民法・商法の編纂に関わる資料（議事録・理由書・注釈書など）の本文を、原本画像と並べて読み、全文検索する静的サイト。
原本画像は国立国会図書館デジタルコレクションの IIIF から表示する（GitHub Pages でそのまま公開できる）。

## 構成

```
index.html             入口。「条文の沿革」（分野ごとの法律の沿革へのリンク）と「本文の検索」（議事録・文書類・理由書・書籍・参照立法例をまとめて検索し、対象で絞り込む。分野は議事録・文書類・理由書・書籍だけ）。資料の一覧と検索の対象では、議事録・文書類・理由書を見出し「立法資料」の下にまとめる
style.css              入口の見た目（各区画の style.css と同じもの）
search.js              本文の全文検索。索引と本文は各区画の search/ から読む（?q=語&g=分野&s=minutes,doc,motives,book,refs）
normalize.js           検索語と本文の正規化（旧字・新字、カタカナ・ひらがな、全角・半角を同一視。juridic と同じ）
minutes/               明治法典編纂議事録（法律取調委員会・法典調査会など）
  index.html             議事録一覧（分野 > 会議体 > 各回）。以前の検索の URL（?q=…）は入口の検索へ移す
  <議事録>.html          各回の本文。議題ごとの「原本 →」から原本画像を並べて表示する
motives/               理由書（立法資料。草案の理由書など。エクスポゼ、民法草案理由書、ロエスレル商法草案、民法修正案理由書、商法修正案参考書など）。
                       2026-11-30 に book/ から分けた（それまでの book/ の理由書の頁は、ここに移った）
  index.html             理由書一覧（分野 > 書物 > 巻 > 見出し）。以前の検索の URL（?q=…）は入口の検索へ移す
  <元データ>.html         本文。1 つの元データ（巻）を 1 頁にする。条ごとのカード、原本画像のあるものは「原本 →」。
                         数 MB になる巻もあるので、画面の外のカードは描くのを後回しにする（style.css の content-visibility）
  <元データ>_pair.html    対訳（エクスポゼ・ロエスレルの原文と和訳）。
                         2 つの巻を条ごとに揃えて左右に並べる（「交互に並べる」に切り替えられ、狭い画面では常に交互）。全文検索には入れない
  pair.js                左右・交互の切り替え
book/                  書籍（立法資料でない法律書。梅謙次郎『民法要義』などの注釈書・体系書、民事慣例類集・令義解など）。作りは motives/ と同じ
  index.html             書籍一覧（分野 > 書物 > 巻 > 見出し）
  <元データ>.html         本文。民法要義の物権編は、初版と 34 版を頁の版の選択で切り替える
  img/                   本文の画像（data/book/img/ の複製。Lönholm『Japanisches Handelsrecht』の附録の手形の書式など）
doc/                   文書類（法律取調委員会の意見書・別案、ボアソナード・ロエスレルの意見など）。作りは minutes/ と同じ
  index.html             文書類一覧（分野 > まとまり > 各文書）
  <文書>.html            各文書の本文
refs/                  参照立法例（旧民法などの既成法典と外国法。版＝原文・訳ごとに 1 頁）
  index.html             国ごとの一覧（`data/ref/` の TEI の法令だけ。本文が `data/ref_jp/`・`data/draft/` の法令標準 XML の日本の法令は頁だけ書き出し、一覧・全文検索には入れない。条文の沿革の「参照」が条文を読み込む）
  <版>.html              本文。条の id は a<条の n>。全文検索の単位は条で、検索用の本文（search/text/<版>_NN.json）は 15 万字ほどずつに分ける。
                         注釈書・理由書のある版は、上に巻へのリンク、条の下に「注釈:」（その条の注釈のカードへ）を出し、正誤の「正誤」から正誤表の項目へ辿れる
  book/                  参照立法例の注釈書・理由書（ボワソナード草案の Commentaire など）。作りは book/ と同じ（1 巻 1 頁。一覧の頁はなく、参照立法例の一覧と版の頁から辿る）
    <巻>.html              本文。カードの右上の「条文」から、そのカードが注釈する版の条へ
    search/                全文検索のデータ（入口の検索では「参照立法例」に含める）
各区画の共通の中身:
  style.css              見た目（明治法律辞書検索 juridic と共通の作り）
  minutes.js             原本画像ビューア（OpenSeadragon で IIIF 画像を表示し、スクロールに連動させる）と検索語の強調
  normalize.js           検索語の強調に使う正規化（入口のものと同じ）
  search/                全文検索のデータ（入口の search.js が読む）
    pages.json             ページの一覧（索引での番号の順）
    idx/NNN.json           索引（正規化した 1 文字・2 文字・欧文の 3 文字 → それを含むページ）。検索語に必要なファイルだけ読み込む
    text/<ページ>.json     カードごとの本文。候補のページだけ読み込み、該当箇所と前後の文脈を出す
                           （書籍と参照立法例は、1 頁の本文を text/<ページ>_NN.json に分け、それぞれを索引の 1 件にする）
    norm.json              旧字→新字の対応表（法律情報基盤の直下にある共通の対応表 kanji_normalize.tsv のうち 1 文字→1 文字のもの）
```

このリポジトリの中身はすべて、リポジトリの外にある変換プログラム（`arthis/program/`）が元データ（`arthis/data/`、TEI）から生成する。

- `minutes/` … `convert_minutes_to_html.ps1` が `data/minutes/*.xml` から。一覧の階層は `data/minutes/minutes_index.json` で定める。
  `data/minutes/adapted/*.xml`（原文を現代文にしたものなど）は各回のページだけを作り、一覧・前後の回・全文検索には入れない。原文の書誌情報の「関連」（TEI の `relatedItem`）からだけ辿れる。
- `motives/` … `convert_book_to_html.ps1 -Motives` が `data/motives/*.xml` から。一覧の階層（分野・書物・巻の表示名と順序）と、並べて読む組（`parallels`）は `data/motives/motives_index.json` で定める。`exclude` に並べたファイル（ロエスレル氏起稿商法草案の 11 冊本 `123a0032_18840101_commentar(ja-old).xml` など）は公開しない。どの書物にも入れず `exclude` にもないファイルは、一覧の「その他の資料」に出る。
- `book/` … `convert_book_to_html.ps1` が `data/book/*.xml` から（作りは motives/ と同じ）。一覧の階層は `data/book/book_index.json` で定める。
  理由書・書籍の書物の `law`（法令 ID）は、参照（cRef）を参照立法例のどの法令に引くか（`data/ref/index.json` の `cref_in`）に使う。ファイル名からは決めない。
  `cref_in` はその法律の編纂資料での呼び方（明治民法の資料の `jp:商法` は旧商法）なので、法律の公布・施行の後の書籍（民法要義・民法講義・民法原理）には `law` を書かない
  （これらの `jp:商法`・`jp:法例`・`jp:非訟事件手続法` は明治 31・32 年の法を指し、前の法は `jp:旧商法` などと書き分けている。2026-12-19）。
  並べる組は、条などのまとまりの `corresp` が同じものを手がかりに行を揃える。
  組の言語（`left_lang`・`right_lang`）を書くと、条文の沿革の資料では、組の原文と和訳の同じまとまりを 1 枚にまとめ、言語の選択で切り替える（日本語を先に出す）。
- `doc/` … `convert_doc_to_html.ps1` が `data/doc/*.xml` から（議事録と同じ `convert_minutes_to_html.ps1` に区画の名前などを渡す）。一覧の階層は `data/doc/doc_index.json` で定める。
  見出しの区画（`div type="chapter"` など）で階層にした文書は、区画を見出し（h2〜h6）にし、その中の `div` をカードにする（書き方は `arthis/README.md` の「文書類の区画と条の引用」）。
- `refs/` … `convert_refs_to_html.ps1` が `data/ref/`（外国法）・`data/ref_jp/`（日本の法令）から。一覧と版は `data/ref/index.json` で定める。
  `refs/book/` は、最初に `convert_book_to_html.ps1 -Refs`（別の powershell）が `data/ref/book/` から作る（巻は index.json の版の `books`）。
- `index.html`・`search.js`・`normalize.js` … `write_site_index.ps1`（上の 5 つが最後に呼ぶ）。区画のフォルダがあるものだけを並べ、`search/pages.json` のある区画を全文検索の対象にする。

各頁の中身は XSLT（XSLT 1.0。変換プログラムが .NET の XslCompiledTransform で動かす）が TEI から作る:
議事録・文書類は `minutes.xsl`、理由書・書籍（対訳の頁も）は `book.xsl`、参照立法例は `refs.xsl`。
頁の外や前後のつながりで決まる情報（前後の頁、引用を元の行に戻したもの、参照立法例へのリンク、書籍のカードの番号・原本のコマなど）は、
変換プログラムが決めて XSLT に渡す（渡し方は各 .xsl の冒頭）。参照立法例の頁へのリンク（`ref-link`・条文の沿革の「全文を読む →」）は、
名前付きのタブ（`target="arthis-ref"`。`ref_links.ps1` の `$RefTab`）で開く。元の頁を残したまま見比べられ、続けて開いても同じタブの中身が入れ替わる（2026-12-19）。
条文の沿革の頁は、議事録・書籍などの書き出した頁から集めて組み立てるので、PowerShell のまま作る。
一覧・入口のヘッダー・フッターは `site_common.ps1`（各 .xsl にも同じものがある）、見た目とスクリプトは `site_assets/` を各区画で共有する。

## データの更新

`arthis/data/` の TEI や一覧の定義を変えたら、`arthis/` 直下で:

```
powershell -File program\convert_minutes_to_html.ps1
powershell -File program\convert_book_to_html.ps1 -Motives
powershell -File program\convert_book_to_html.ps1
powershell -File program\convert_doc_to_html.ps1
powershell -File program\convert_refs_to_html.ps1
```

議事録・理由書・書籍を変換し直したら、条文の沿革も法律ごとに変換し直す（`powershell -File program\convert_lineage_to_html.ps1 -Law 129a0089` など。資料のカードを書き出した頁から読むため）。
理由書・書籍は、ファイル名ではなく `corresp` で沿革の資料にする（全件の変換で書く `arthis/build/motives_corresp.tsv`・`book_corresp.tsv` の、その法律の段階を指す頁だけを読む）。

1 件だけ確かめるときは `-Only` を付ける（議事録は出力ファイル名、例: `-Only 129a0089_1_g18960701_180.html`。理由書・書籍は元データのファイル名、例: `-Only "ume_minpo-yogi-2_01ed.xml"`）。
全文検索の索引は全件を変換したときだけ作り直すので、`-Only` で本文を変えたときは最後に全件を変換し直す。
変換は、上のように別々の `powershell -File` で動かす（同じ PowerShell の中で続けて動かすと、索引を作るクラスの中身が残り、後の区画の索引に前の区画のページが混ざる）。

変換は、中身が変わったファイルだけを書き出す（中身の同じファイルは書き直さないので、更新日時も変わらず、Dropbox で同期されない）。
書き出す中身は、まずこのリポジトリの git の版（最後にコミット・git add した版。ファイルがそのときのままのとき）と、次に前回書き出した版（大きさとハッシュの記録 `arthis/build/written/<区画>.tsv`）と比べる（このリポジトリのファイルは読まない）。
どちらとも比べられないファイルは、手元にあれば読んで比べ、手元になければ（オンラインのみなら）書き直す。
今回出さなかった古いファイル（元データから消えた頁など）は消す。

どの区画も、変わったものだけ作り直す（記録は `arthis/build/cache/`）。大きさと更新日時が前回と同じ元データは読まず（書籍はすべて読む）、
入力（議事録はその XML とページに渡す題名・前後の回など、書籍は元データ・前後の巻・版の選択・対訳の頁からのリンク、参照立法例は版の文書と一覧で決まる題名・タブ、
沿革の条のページは段階の条文の材料と資料のカードの中身・前後の条など）が前回と同じページは作り直さない。
全文検索の索引は、記録した索引のもとから変わったページの分だけ入れ替える。変換プログラムが変わったときは、すべて作り直す。
