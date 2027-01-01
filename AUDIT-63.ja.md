# Nekologia 第63段階　歯と歯みがき

[基準版](https://github.com/nha6ki/nekologia/commit/a0baf15de162d529cc8e7fd65708fce042482c23)の59記事を維持し、日英に各5記事・10問を追加。日本語版を正本とした。以下の判定は問いごとに適用する。条件付き支持には「ある試験でその方向の結果が報告された」という記述に限ったものもある。診療の推奨度には換算しない。

| 問い | 判定 | 結論が及ぶ範囲と再検証の条件 |
|---|---|---|
| [NKR-p01-01](https://nha6ki.github.io/nekologia/?lang=ja#brushfrequency/NKR-p01-01) | 条件付き支持 | [Richardsonの抄録](https://pubmed.ncbi.nlm.nih.gov/14272400/)の歯石量の左右差。原著本文で頻度別の標本数、割付、測定分散を確認したい。 |
| [NKR-p01-02](https://nha6ki.github.io/nekologia/?lang=ja#brushfrequency/NKR-p01-02) | 判断保留 | [Buckleyら](https://doi.org/10.1017/S0007114511000821)の調査では週数回群がおやつ併用。歯肉炎の発症に対する同等性を検証するには、頻度以外をそろえ許容差を事前に決める必要がある。 |
| [NKR-p02-01](https://nha6ki.github.io/nekologia/?lang=ja#toothappetite/NKR-p02-01) | 条件付き支持 | [診断済み174頭](https://doi.org/10.3390/ani13152500)の記録。食欲低下の記録なし137頭。健康な対照を含まず、家庭で食欲がある猫の有病率や痛みの有無は不明。 |
| [NKR-p02-02](https://nha6ki.github.io/nekologia/?lang=ja#toothappetite/NKR-p02-02) | 条件付き支持 | [Watanabeら表6](https://doi.org/10.1186/s12917-020-02302-w)の治療前の群間差。動画の順番を無作為化。重症度は観察された群で、年齢等の交絡あり。分散の大きい反復行動の平均値から診断閾値を設定しない。 |
| [NKR-p03-01](https://nha6ki.github.io/nekologia/?lang=ja#dentalxray/NKR-p03-01) | 条件付き支持 | [原著図2](https://doi.org/10.2460/ajvr.1998.59.06.692)の35/84。全115頭中31頭は臨床所見から全顎撮影の適応あり。重要性の分類と治療後の便益は別。 |
| [NKR-p03-02](https://nha6ki.github.io/nekologia/?lang=ja#dentalxray/NKR-p03-02) | 条件付き支持 | [Erikssonら](https://doi.org/10.1111/jsap.13703)の推定値の順序。口腔診察はCBCT基準の信頼区間、歯科X線は潜在クラスモデルの信用区間。共通基準の対応差と扱わない。 |
| [NKR-p04-01](https://nha6ki.github.io/nekologia/?lang=ja#dentalwater/NKR-p04-01) | 条件付き支持 | [Clarkeの抄録](https://pubmed.ncbi.nlm.nih.gov/16878759/)で蓄積減少という報告を確認。[総説](https://doi.org/10.1177/1098612X14560099)と[犬の研究](https://pmc.ncbi.nlm.nih.gov/articles/PMC6909417/)による同一試験の引用は独立した猫の試験に数えない。数表、順序効果、盲検化、脱落は未確認。 |
| [NKR-p04-02](https://nha6ki.github.io/nekologia/?lang=ja#dentalwater/NKR-p04-02) | 判断保留 | 歯ブラシと直接比較した歯肉炎・歯周病の長期転帰が必要。製剤間への一般化、自己調合や安全性の推奨はしない。 |
| [NKR-p05-01](https://nha6ki.github.io/nekologia/?lang=ja#brushroutine/NKR-p05-01) | 条件付き支持 | [Oskarssonら](https://doi.org/10.3390/ani11092571)の6区分の合計113人に対する15人。完了407人と考察405人の差は未解決。 |
| [NKR-p05-02](https://nha6ki.github.io/nekologia/?lang=ja#brushroutine/NKR-p05-02) | 判断保留 | [日本の調査発表](https://prtimes.jp/main/html/rd/p/000000017.000139272.html)は困りごとの設問としてのみ使用。中断理由を追跡していない。[指針](https://doi.org/10.1177/1098612X251398793)は方法の紹介で継続効果の実測ではない。 |

## 確認範囲

- 第62段階の原稿から、原著名とDOI、猫の歯みがき頻度、食欲と口腔行動、吸収病変の検査精度、飲み水添加剤、家庭での実施頻度と中断理由を英語・日本語で追跡した。原著の抄録、公開された本文・表・図の該当部分、関連総説、指針、飼い主調査の発表資料を区別した。各資料の確認位置と研究ごとの評価は日英の参考文献欄に記載した。
- 追加12資料のうちDOI付き10件についてCrossrefの登録情報と更新関係を照合した。判定を変更する訂正・撤回は確認できなかった。未登録の通知は除外できない。文献の網羅性、全原著の全文精読、独立した外部査読、正式なGRADE評価は主張しない。
- 単位や集団の違いから統合効果量は計算しなかった。2つの症例割合のWilson区間は当サイトの再計算で、単純な独立標本を仮定。選択バイアスや記録漏れによる不確かさは反映しない。

## 動作の再確認

Node.js 22以降で `node test.cjs` を実行する。64記事、135問、329資料、284件の検算、255の比較表示を日英で点検する。新規記事は `brushfrequency`、`toothappetite`、`dentalxray`、`dentalwater`、`brushroutine`。各記事で2つの比較を切り替え、対応する問い、検算、資料詳細を開く。言語切替時に同じ記事と問いが表示されることを確認する。

