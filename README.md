# HUD Motion Studies

ブラウザゲーム向けの HUD とブリーフィング演出を試すシリーズ。2作品とも20秒で、再生位置を止めて描画の違いを比較できます。

リポジトリをダウンロードして展開し、直下の [index.html](index.html) をブラウザで開くと作品を選べます。PELAGIC は単体の HTML、MERIDIAN は HTML と同じ階層にある `runtime/` を一緒に使います。初期状態はミュートです。音声をオンにしてから先頭に戻すと、音と動きの対応を確認できます。

| 01　PELAGIC ／ ECHO 07 | 02　MERIDIAN ／ FRAME SYNC |
| --- | --- |
| [![海底の信号とクジラの形状を照合する](docs/pelagic.jpg)](01-pelagic/) | [![AT-12の外装を12群に分けて展開する](docs/meridian.jpg)](02-meridian/) |
| **v0.1.0**　海底図から水中映像へ切り替わる間も、同じ音源を追い続ける。 | **v0.1.0**　AT-12 の形状を走査し、外装を分離して再結合する。 |
| [作品と操作方法](01-pelagic/) ・ [映像](01-pelagic/Pelagic-v010.mp4) ・ [制作メモ](docs/01-pelagic.md) | [作品と操作方法](02-meridian/) ・ [映像](02-meridian/Meridian-FrameSync-v010.mp4) ・ [制作メモ](docs/02-meridian.md) |

## 試してみる

- **PELAGIC**　5.8 秒で止め、速度を 0.25 倍にして再生。海底の目印がどこへ移るかを追い、L で注釈の有無を比べます。
- **MERIDIAN**　3 キー、または「比較 → 分解図を操作」を選択。映像上を左右にドラッグすると回転し、上下で外装が開閉します。W でワイヤー表示を切り替えられます。
- **共通操作**　Space で再生・停止、M で音声、R で先頭に戻る、左右キーで 1/24 秒ずつ移動。C で比較パネル、H で HUD 全体、I で HUD 単体、G で光のにじみを切り替えます。

## ほかのゲームで使う

[shared/motion.js](shared/motion.js) に補間、折れ線の長さに沿った描画、3D 座標の投影をまとめました。[shared/contact.js](shared/contact.js) は対象の画面座標と進捗を受け取り、Canvas 2D に引き出し線とラベルを描きます。読み込む順番は motion.js、contact.js です。

[駅名表示への移植例](01-pelagic/examples/transfer.html) では、路線図の駅をクリックして選択対象を切り替えられます。必要なコードと座標の渡し方は [PELAGIC の解説](01-pelagic/README.md) にあります。

## ビルドと検証

再生には WebGL 2 対応ブラウザを使用します。MERIDIAN は DecompressionStream も使用します。収録済み HTML の再生にビルド作業やサーバーは不要です。

ソースを編集した場合は、ルートで以下を実行します。Python 3、MERIDIAN のモデル変換には NumPy、自動テストには Node.js を使用します。

```sh
python3 01-pelagic/build.py
python3 02-meridian/build.py
node --test 01-pelagic/test/motion.test.cjs 02-meridian/test/sequence.cjs
```

MERIDIAN を単体で持ち出す場合は次のコマンドで配布用 HTML と元の GLB を生成できます。モデルは [AT12.gltf](02-meridian/assets/AT12.gltf) と同じフォルダーのバイナリおよび PNG から直接読み込むこともできます。

```sh
python3 02-meridian/build.py Meridian-FrameSync-v010.html
python3 02-meridian/tools/export_glb.py Meridian-AT12-v030.glb
```

収録した MP4 は映像のみを再圧縮したプレビュー版です。元の解像度と 24 fps、音声を維持しています。各作品の `sound.cjs` は Node.js と FFmpeg で音源を再生成します。フォントと各ライセンスは [shared/fonts](shared/fonts/) にあります。
