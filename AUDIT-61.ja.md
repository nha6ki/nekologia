# Nekologia 第61段階　5記事・10問の横断監査

日本語版を正本として、[第60段階の公開版](https://github.com/nha6ki/nekologia/commit/118dafdb470f2885807371552a57d30f3ed8e4f2)と比較した。記事数、問いのID、判定を維持。検証対象は記事一覧の見出しと図、問い、冒頭要約、比較図、本文、検算、出典と研究評価、英語版の対応箇所。判定は各問いの範囲に限る。今回の作業は既存研究を中心とした編集監査であり、網羅的な文献検索、独立した専門査読、正式なGRADE評価は行っていない。

## 問いごとの記録

| 問い | 判定 | 再照合した内容と見直しの条件 |
|---|---|---|
| [NKR-o01-01](https://nha6ki.github.io/nekologia/?lang=ja#dimvision/NKR-o01-01) | 条件付き支持 | [Kangらの図4](https://doi.org/10.1152/jn.90641.2008)の光の斑点と幅の広い縞で人÷猫は5.75、5.34。対象は猫2頭・人3人。約5.5倍は検出に必要な画面輝度の比で、別標本での再現は未確認。 |
| [NKR-o01-02](https://nha6ki.github.io/nekologia/?lang=ja#dimvision/NKR-o01-02) | 条件付き支持 | 同じ研究の固定輝度での濃淡差の検出。視角1度あたり約1/2周期は傾向の境目。刺激は上に移動する横縞。暗い条件の4周期では検出自体が困難。 |
| [NKR-o02-01](https://nha6ki.github.io/nekologia/?lang=ja#outdoorrange/NKR-o02-01) | 条件付き支持 | [ノルウェーの92頭](https://doi.org/10.1038/s41598-022-09694-9)の個体別屋外時間割合の平均79％。範囲32〜100％。地域や記録漏れによる影響は残る。 |
| [NKR-o02-02](https://nha6ki.github.io/nekologia/?lang=ja#outdoorrange/NKR-o02-02) | 判断保留 | [英国の72頭](https://doi.org/10.1111/csp2.597)の道のり884 mと最遠距離89 mは別々の中央値。同一猫・同一日の二つの距離が必要。ノルウェーの再集計は座標単位を仮定した記録間隔の感度分析で、自宅位置は推定していない。 |
| [NKR-o03-01](https://nha6ki.github.io/nekologia/?lang=ja#sweettaste/NKR-o03-01) | 条件付き支持 | [Liら](https://doi.org/10.1371/journal.pgen.0010003)の配列と発現、[山田の図5](https://doi.org/10.2170/jjphysiol.17.94)の神経記録例を区別。T1R2とT1R3の組み合わせに限定。全ての糖の知覚に一般化できない。 |
| [NKR-o03-02](https://nha6ki.github.io/nekologia/?lang=ja#sweettaste/NKR-o03-02) | 判断保留 | [1971年の図2・注16](https://doi.org/10.1126/science.171.3972.699)と[1977年の抄録](https://doi.org/10.1037/h0077380)を比較。飲んだ量、糖の識別、甘さへの選好を区別。98 mLと18 mLは体調不良を挟んだ同一液の試験。 |
| [NKR-o04-01](https://nha6ki.github.io/nekologia/?lang=ja#quanhucun/NKR-o04-01) | 条件付き支持 | [左右の下あご](https://doi.org/10.1371/journal.pone.0147295)と[右上腕骨](https://doi.org/10.1016/j.jgg.2022.07.005)は同じ土坑H172、異なる部位。FS15との対応は不明。種の判別から飼育は推定しない。 |
| [NKR-o04-02](https://nha6ki.github.io/nekologia/?lang=ja#quanhucun/NKR-o04-02) | 判断保留 | [Hanら](https://doi.org/10.1016/j.xgen.2025.101099)のData S1・表S1A・表S2を照合。直接測定した6点中イエネコはFS12・16・17。FS12の両区間がFS18の出土状況による推定幅に含まれる。唐代の存在は確認できるが、初到来日や全標本の順序は不明。 |
| [NKR-o05-01](https://nha6ki.github.io/nekologia/?lang=ja#preyrichness/NKR-o05-01) | 条件付き支持 | [世界の食性記録](https://doi.org/10.1038/s41467-023-42766-6)の上位3分類は鳥類981種、爬虫類463種、哺乳類431種。図4の1,766種は体重分析の部分集合。同じ研究の検算であり、個別の食性記録全件は入手していない。 |
| [NKR-o05-02](https://nha6ki.github.io/nekologia/?lang=ja#preyrichness/NKR-o05-02) | 条件付き支持 | [553頭の表5](https://doi.org/10.1002/ece3.71063)の件数差は4,711件。1件の合計のずれは個票で未解決。[1997年調査](https://doi.org/10.1046/j.1365-2907.2003.00017.x)の件数の順位も一致。種を同定できた獲物がある猫に限った平均2.4種は別指標で、対象の重なりがある。 |

## 再現方法

- Node.js 22以降で `node test.cjs` を実行する。両言語の件数、10問の判定、17の比較図と検算・資料の対応、表示用ラベルを検査する。研究結果そのものの真偽を自動判定するものではない。
- [check_sources_60.py](check_sources_60.py) の冒頭にある2ファイルを入手し、openpyxlのある環境で記載のコマンドを実行する。表S1Aと図別の公開データを再集計する。直接年代は[表S2](https://pmc-oa-opendata.s3.amazonaws.com/PMC12926185.1/mmc1.pdf#page=18)、FS18の出土状況は[Data S1](https://pmc-oa-opendata.s3.amazonaws.com/PMC12926185.1/mmc2.pdf)で別途確認する。
- [roaming_check.py](roaming_check.py) の冒頭に記した版の公開ZIPを指定する。対象1,952猫日で、道のりが2 km以上となる日数は全点1,003、5分枠638、15分枠196。自宅から2 km以上離れた日数には読み替えない。
- 記事一覧、問い一覧、各比較図から該当の問いと検算への移動、参考文献の詳細、日英切替を確認する。原著本文、原図、調査の個別データは収録していない。
