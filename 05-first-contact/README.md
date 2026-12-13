# FIRST CONTACT　／　HUD Motion Studies 05

**v0.1.0　2026-12-14　ASTER　薄明の航路**

前作のアステル湾が舞台の架空のゲーム。夜明け前、港で最後に灯っているのは A07 の光。タイトルを進めると、テストパイロットのセラ・ヴァレンから個人回線に着信する。

## 見比べる

単体版 First-Contact-v010.html をダウンロードしてブラウザで開く。初期状態は消音。M で音を出し、P で連続再生すると、9 秒のタイトル演出を順に再生する。単独再生時は 9 秒を過ぎてもタイトルに留まり、灯りや星の動きが続く。動きを減らす OS 設定では静謐型の完成画で停止する。

| キー | 案 | 重点 | 比較しやすい時刻 |
| --- | --- | --- | --- |
| 1 | SILENCE　静謐 | 灯台の光と文字の間隔で視線を運ぶ | 1.5～3.5 秒 |
| 2 | CINEMA　映画 | 灯台から瞳、横顔、タイトルへつなぐ | 1.43 秒と 2.80 秒のカット |
| 3 | TYPE　タイポグラフィ | CAN / YOU / HEAR / ME? の4拍から白、墨、朱の版面に切り替える | 2.25～4.5 秒 |
| 4 | BOOT　システム起動 | 惑星の走査、回線の同期、ロゴの塗りを連動させる | 1.68～3.84 秒 |

全案とも 5.75 秒でスタート可能。演出の途中で画面か Enter を押すと完成画へ進む。完成後にもう一度押すと 6.5 秒の通信が始まる。試作の範囲はこの着信とタイトル復帰まで。台詞は字幕で表示し、音は BGM と効果音のみ。スマホ縦画面では字幕を画面下にも表示する。

| 操作 | 結果 |
| --- | --- |
| Q または「4案比較」 | 同じ時刻に4案を並べる。音は選択していた案だけを流す |
| 比較中に画面の一区画をクリック・タップ | 時刻と一時停止の状態を保って拡大 |
| Space、R、P | 再生・停止、先頭に戻る、4案を連続再生 |
| ← → ／ Shift 併用 | 毎秒24コマで1コマ移動 ／ 1秒移動 |
| 倍速表示 | 1、0.5、0.25 倍を順に選択 |
| M、F、U | 音、対応環境で全画面、操作欄を隠す。隠した後はタップでも復帰 |
| C | 演出設定を開いて時間を止める |
| G、V、H、T、B | 発光、粒子と水面の反射、装飾、ロゴ組み立て、スタート表示の切り替え |

MP4 は4案を連続再生した後、セラの通信まで収録した 42.5 秒版。フル HD、24 fps、ステレオ。

## ビルドと検証

展開先の 05-first-contact で実行する。HTML は Python 3 の標準ライブラリだけでビルドできる。ソース ZIP には画像、生成済みの音源と地形点群、書体を収録している。単体 HTML と MP4 は別配布。

```sh
python3 build.py
python3 build.py --linked
node --test test/logic.test.cjs
```

引数なしで単体版、--linked で分割版の index.html ができる。分割版を配布するときは隣に art と audio を置く。どちらも通信不要。以下のテストでは Playwright と Chromium を使用する。コマンド例は bash 用。

```sh
npm install --no-save playwright
npx playwright install chromium
node test/browser.cjs First-Contact-v010.html
PHONE=1 node test/browser.cjs index.html
```

映像と BGM の再生成、別のゲームへの移植箇所は [NOTES.md](NOTES.md) を参照。

## 素材

セラのデザインは [Study 03 PRIVATE LINE](https://github.com/wedgew00d/hud-motion-studies/tree/66cb48d/03-private-line) を踏襲。セラの横顔と港の背景画は本作のために画像生成で新規制作した。ロゴの字形、発光、軌道、文字演出と BGM はコードで作成。システム起動型の海岸線と陸地は [Study 04 STRATEGIC THEATER](https://github.com/wedgew00d/hud-motion-studies/tree/d3808b0/04-strategic-theater) の架空の惑星から抽出した。

Barlow Condensed、DM Mono、Bebas Neue は SIL Open Font License 1.1。ライセンスは fonts と HTML 内に収録。和文はシステムフォントを使用する。
