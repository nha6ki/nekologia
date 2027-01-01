# Nekologia

猫の行動や健康にまつわる問いを、研究の方法・結果・限界から検討する日英対応のウェブサイトです。54記事、115問を収録しています。

[日本語](https://nha6ki.github.io/demos/nekologia/?lang=ja) · [English](https://nha6ki.github.io/demos/nekologia/?lang=en)

## 調べ方

たとえば、[飼い主のにおい](https://nha6ki.github.io/demos/nekologia/?lang=ja#humanscent)の記事では、猫が試料を嗅いだ時間と、飼い主がいない状況での行動を別々に検討します。記事の検算欄から数字の由来をたどり、参考文献を開くと資料の確認範囲や研究ごとの評価を読めます。

日本語版を正本とし、英訳には機械翻訳を併用しています。独立した専門家の査読と、英訳全文の独立校閲は未実施です。

## Running the site

Open `index.html` directly or serve this directory with `python3 -m http.server 8000`. The site is self-contained and requires no build step. The live copy runs on GitHub Pages under the [personal site](https://nha6ki.github.io/projects/nekologia/). Keep the deployed HTML in sync with this file.

The Japanese edition is the editorial original. The English translation is machine-assisted. Independent expert review and a full bilingual check are pending.

## Verification

Run `node test.cjs` with Node.js 22 or later to exercise article rendering, calculations, comparison controls and reference panels for both languages in a simulated DOM. This checks structural consistency, not the quality of the translation or the scientific conclusions.

## Credits

Original studies remain the work of their respective authors. Bibliographic links and critical reviews are included. The embedded Inter digit subsets carry the SIL Open Font License 1.1, reproduced in `index.html`.
