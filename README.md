# HUD Motion Studies

ブラウザゲーム向けの HUD とブリーフィング演出を試すシリーズ。23件のStudyを収録。映像演出の比較、回想モード、コンフィグ、六人の物語を星図でたどる短編ADVを試せます。

[全Studyの一覧](https://wedgew00d.github.io/hud-motion-studies/) ・ [演出を見比べる](https://wedgew00d.github.io/hud-motion-studies/16.8-motion-archive/) ・ [ASTER COREで遊ぶ](https://wedgew00d.github.io/hud-motion-studies/20-core/)

リポジトリをダウンロードして展開し、直下の [index.html](index.html) をブラウザで開くと作品を選べます。PELAGIC は単体の HTML で動きます。MERIDIAN は隣の `runtime/`、PRIVATE LINE は隣の `assets/` を一緒に使います。STRATEGIC THEATER は隣の `runtime/`、`cast/`、`audio/`、`stills/` を使います。FIRST CONTACT と ORBITAL SYSTEM はそれぞれ隣の `art/` と `audio/` を使います。INTEGRATION をローカルで遊ぶときは、作品一覧の「軽量版で遊ぶ」から単体 HTML を開けます。初期状態はミュートです。音声をオンにしてから先頭に戻すと、音と動きの対応を確認できます。

| 01　PELAGIC ／ ECHO 07 | 02　MERIDIAN ／ FRAME SYNC |
| --- | --- |
| [![海底の信号とクジラの形状を照合する](docs/pelagic.jpg)](01-pelagic/) | [![AT-12の外装を12群に分けて展開する](docs/meridian.jpg)](02-meridian/) |
| **v0.1.0**　海底図から水中映像へ切り替わる間も、同じ音源を追い続ける。 | **v0.1.0**　AT-12 の形状を走査し、外装を分離して再結合する。 |
| [作品と操作方法](01-pelagic/) ・ [映像](01-pelagic/Pelagic-v010.mp4) ・ [制作メモ](docs/01-pelagic.md) | [作品と操作方法](02-meridian/) ・ [映像](02-meridian/Meridian-FrameSync-v010.mp4) ・ [制作メモ](docs/02-meridian.md) |

| 03　PRIVATE LINE ／ ORBITAL RELAY | 04　STRATEGIC THEATER ／ BLUE HOUR |
| --- | --- |
| [![礼華、澪、セラの通信相手選択画面](docs/private-line.jpg)](03-private-line/) | [![アステル海峡と通信ウィンドウ](docs/strategic-theater.jpg)](04-strategic-theater/) |
| **v0.1.0**　夜明け前の軌道ステーションで一人に電話をかける。約束を交わすと次の通話が変わる。 | **v0.1.0**　全球から港へ降下し、西埠頭の船灯と東の非常回線のどちらを追うか選ぶ。 |
| [作品と操作方法](03-private-line/) ・ [映像](03-private-line/Private-Line-v010.mp4) ・ [制作メモ](03-private-line/NOTES.md) | [作品と操作方法](04-strategic-theater/) ・ [映像](04-strategic-theater/Strategic-Theater-v010.mp4) ・ [制作メモ](04-strategic-theater/NOTES.md) |

### 05　FIRST CONTACT ／ ASTER

[![静謐・映画・タイポグラフィ・システム起動を同じ時刻で比較](docs/first-contact.jpg)](05-first-contact/)

**v0.1.0**　アステル湾を舞台に、同じロゴの見せ方を4種類のタイトル演出で比較します。スタートを押すとセラから着信します。

[作品と操作方法](05-first-contact/) ・ [映像](05-first-contact/First-Contact-v010.mp4) ・ [制作メモ](05-first-contact/NOTES.md)

### 06　ORBITAL SYSTEM ／ RENDEZVOUS

[![展望室に並ぶ礼華、澪、セラのガラスパネル](docs/orbital-system.jpg)](06-orbital-system/)

**v0.1.0**　艦内時刻 04:53。回転する通信パネルから一人を選び、約束の場所へ。次に誘われるとき、彼女は前の返事を覚えている。

[作品と操作方法](06-orbital-system/) ・ [映像](06-orbital-system/Orbital-System-v010.mp4) ・ [制作メモ](06-orbital-system/NOTES.md)

### 07　INTEGRATION ／ ASTER 薄明の航路「二つの灯」

[![通信相手の選択から、朝のラウンジでの再会まで](docs/integration.jpg)](07-integration/)

**v0.1.1**　夜明けまで七分。3人から一人を選び、呼びかけに答え、残った一機の中継先を決める。最初の返事と最後の判断が、12通りの航海記録になる。

[作品と操作方法](07-integration/) ・ [軽量版 HTML](07-integration/lite.html) ・ [映像](07-integration/Aster-Integration-v010.mp4) ・ [制作メモ](07-integration/NOTES.md)

### 08　AFTERIMAGE ／ ASTER CG ARCHIVE

[![5列5行の一覧と選択中の澪のプレビュー](docs/afterimage.jpg)](08-afterimage/)

**v0.2.0**　3つのイベントCGと97件の参考カットを収録。5×5 の一覧と大きなフォーカス表示を、同じ絵を追って行き来できます。ヒロイン3人にはそれぞれ表情差分があります。

[作品と操作方法](08-afterimage/) ・ [切り替えの映像](08-afterimage/Afterimage-v020.mp4) ・ [制作メモ](08-afterimage/NOTES.md)

### 09　RETRACE ／ ASTER MEMORY THEATER

[![澪の「雨音の標本」と回想一覧の2ページ目](docs/retrace.jpg)](09-retrace/)

**v0.3.0**　礼華、澪、セラとの36話・72通りの結末を収録。絞り込みやページ送りをしても、選んだ回想を起点に個別と一覧を行き来できます。

[作品と操作方法](09-retrace/) ・ [単体版 HTML](09-retrace/Retrace-v030.html) ・ [映像](09-retrace/Retrace-v030.mp4) ・ [制作メモ](09-retrace/NOTES.md)

### 10　HARMONICS ／ ASTER SYSTEM CONFIG

[![水瀬澪との会話とテキスト設定](docs/harmonics.jpg)](10-harmonics/)

**v0.1.0**　礼華、澪、セラとの会話で、文字・音・映像・モーションの4タブ、全20項目を調整。比較中は自動送りを止め、同じ台詞で保存値と調整値を見比べられます。

[ブラウザ版](https://wedgew00d.github.io/hud-motion-studies/10-harmonics/) ・ [作品と操作方法](10-harmonics/) ・ [単体版 HTML](10-harmonics/Harmonics-v010.html) ・ [映像](10-harmonics/Harmonics-v010.mp4) ・ [制作メモ](10-harmonics/NOTES.md)

### 11　DIALOGUE ／ ASTER 午前五時の忘れ物

[![艦橋ラウンジの礼華と帰還記録](docs/dialogue.jpg)](11-dialogue/)

**v0.1.0**　カップは四つ、帰還の声は三人分。最後のひと言を誰に届けるかで6通りの結末に分岐します。話し手に合わせて照明とピントが移り、履歴から前の選択へ戻れます。

[ブラウザ版](https://wedgew00d.github.io/hud-motion-studies/11-dialogue/) ・ [作品と操作方法](11-dialogue/) ・ [単体版 HTML](11-dialogue/Dialogue-v010.html) ・ [映像](11-dialogue/Dialogue-v010.mp4) ・ [制作メモ](11-dialogue/NOTES.md) ・ [統合計画](11-dialogue/ROADMAP.md)

### 12　CHECKPOINT ／ ASTER セーブ・ロード

[![澪の分岐と6枚の記録](docs/checkpoint.jpg)](12-checkpoint/)

**v0.1.0**　澪に返事をする直前の場面をセーブし、別の結末を読んでから戻れます。手動30枠、オートとクイック各6件。読み直しても既読、到達済みの結末、設定を維持します。

[ブラウザ版](https://wedgew00d.github.io/hud-motion-studies/12-checkpoint/) ・ [作品と操作方法](12-checkpoint/) ・ [単体版 HTML](12-checkpoint/Checkpoint-v010.html) ・ [映像](12-checkpoint/Checkpoint-v010.mp4) ・ [制作メモ](12-checkpoint/NOTES.md) ・ [統合計画](12-checkpoint/ROADMAP.md)

### 13　NEXUS ／ ASTER 午前五時の忘れ物

[![集合絵と3人の個別カットを選べるタイトル](docs/nexus.jpg)](13-nexus/)

**v0.1.0**　タイトルから本編、セーブ・ロード、CG、回想、設定をつないだ短編ADV。設定で未読スキップを許可すると、S キーで次の選択まで進めます。Esc でポーズし、タイトルに戻ってから「つづきから」で同じ二択へ。

[ブラウザ版](https://wedgew00d.github.io/hud-motion-studies/13-nexus/) ・ [作品と操作方法](13-nexus/) ・ [単体版 HTML](13-nexus/Nexus-v010.html) ・ [映像](13-nexus/Nexus-v010.mp4) ・ [制作メモ](13-nexus/NOTES.md) ・ [統合計画](13-nexus/ROADMAP.md)

### 14　CHRONICLE ／ ASTER 航跡記録

[![午前4時52分から5時までの分岐と礼華のカット](docs/chronicle.jpg)](14-chronicle/)

**v0.1.0**　選んだ返事を光でたどるルートマップ。T キーで本編から地図へ、P キーで航跡を再生。読み直しの前には現在地を自動保存します。

[ブラウザ版](https://wedgew00d.github.io/hud-motion-studies/14-chronicle/) ・ [作品と操作方法](14-chronicle/) ・ [単体版 HTML](14-chronicle/Chronicle-v010.html) ・ [映像](14-chronicle/Chronicle-v010.mp4) ・ [制作メモ](14-chronicle/NOTES.md) ・ [統合計画](14-chronicle/ROADMAP.md)

### 15　ASTER ／ FIRST DAWN

[![朝日を背にした三人と『午前五時の忘れ物』のタイトル画面](docs/aster.jpg)](15-aster/)

**v0.1.0**　本編で見たCGと、最後まで読んだ返事がギャラリー・回想・航跡に残る短編ADV。別の台本と配役でも同じ操作系を試せます。

[午前五時の忘れ物](https://wedgew00d.github.io/hud-motion-studies/15-aster/) ・ [夜明けの周波数](https://wedgew00d.github.io/hud-motion-studies/15-aster/radio.html) ・ [操作方法](15-aster/) ・ [単体版 HTML](15-aster/Aster-v010.html) ・ [映像](15-aster/Aster-v010.mp4) ・ [制作メモ](15-aster/NOTES.md) ・ [統合計画](15-aster/ROADMAP.md)

### 16　CONSTELLATION ／ ASTER 星を返す夜

[![惑星を取り囲む六人の航路と水瀬澪のポートレート](docs/constellation.jpg)](16-constellation/)

**v0.1.0**　艦の灯りが消える八分間。6人、10章、126場面、24の結末を、全体・章・分岐の星図からたどります。合流した後も、自分の選んだ返事を切り替えて再生できます。

[星を返す夜](https://wedgew00d.github.io/hud-motion-studies/16-constellation/) ・ [操作方法](16-constellation/) ・ [単体版 HTML](16-constellation/Constellation-v010.html) ・ [映像](16-constellation/Constellation-v010.mp4) ・ [制作メモ](16-constellation/NOTES.md) ・ [統合計画](16-constellation/ROADMAP.md)

### 16.5　WORLDLINE ／ ASTER 最後の灯台

[![夜明けの海峡を結ぶ八つの章と七番岬の灯台](docs/worldline.jpg)](16.5-worldline/)

**v0.1.1**　無人の島から七秒遅れで届いた返事。六人と過ごす34分間を、時系列と人物別の海図からたどります。全8章、22場面、4つの結末。

[最後の灯台](https://wedgew00d.github.io/hud-motion-studies/16.5-worldline/) ・ [操作方法](16.5-worldline/) ・ [単体版 HTML](16.5-worldline/Worldline-v011.html) ・ [映像](16.5-worldline/Worldline-v010.mp4) ・ [制作メモ](16.5-worldline/NOTES.md)

### 16.8　MOTION ARCHIVE

[![全球から港湾都市への降下と、タイポグラフィ・通信などの演出一覧](docs/motion-archive.jpg)](16.8-motion-archive/)

**v0.2.0**　Study 20 までの22作品から36本を収録。新着は分岐と校正、3人の演じ分け、全8カットの LENS、ASTER CORE のタイトル・人物選択・回想。原作の FIRST CONTACT の四拍と STRATEGIC THEATER の降下を含め、再生位置をそろえてレイヤーと発光量を比較できます。単体HTML・静止画・調整値の書き出しに対応。

[新着10本を連続再生](https://wedgew00d.github.io/hud-motion-studies/16.8-motion-archive/?set=20&play=1) ・ [演出を探す](https://wedgew00d.github.io/hud-motion-studies/16.8-motion-archive/) ・ [操作方法](16.8-motion-archive/) ・ [単体版 HTML](https://wedgew00d.github.io/hud-motion-studies/16.8-motion-archive/?offline=1) ・ [収録一覧](16.8-motion-archive/INDEX.md) ・ [制作メモ](16.8-motion-archive/NOTES.md)

### 17　DIRECTOR ／ ASTER シナリオエディタ

[![澪とイヤホンを分け合う「預かりもの」](17-director/art/mio.webp)](17-director/)

**v0.1.0**　『星を返す夜』と『最後の灯台』を編集し、合流点から二つの履歴を再生。選択条件を変えたときの未到達場面を調べ、単独で遊べる HTML も作れます。

[編集する](https://wedgew00d.github.io/hud-motion-studies/17-director/) ・ [操作方法](17-director/) ・ [単体版 HTML](17-director/Director-v010.html)

### 17.5　REVIEW ／ ASTER シナリオレビュー

[![星を返す夜のヒロインたち](17.5-review/art/aster.webp)](17.5-review/)

**v0.1.0**　試遊中の台詞と選択順を記録。原稿を直したときに読めなくなった返事を調べ、修正依頼書と現在稿を持ち出せます。

[レビューする](https://wedgew00d.github.io/hud-motion-studies/17.5-review/) ・ [操作方法](17.5-review/) ・ [単体版 HTML](17.5-review/Review-v010.html) ・ [依頼書の見本](17.5-review/Review-v010-example.md)

### 18　PERFORMANCE ／ ASTER 人物演技

[![澪が同じ台詞を演じ分けるA/B比較](docs/performance.jpg)](18-performance/)

**v0.1.0**　澪、礼華、セラの6テイクを比較。台詞と読みを編集し、視線、間、微笑み、話す速さをテイクごとに調整できます。

[演技を試す](https://wedgew00d.github.io/hud-motion-studies/18-performance/) ・ [操作方法](18-performance/) ・ [単体版 HTML](18-performance/Performance-v010.html) ・ [映像](18-performance/Performance-v010.mp4) ・ [制作メモ](18-performance/NOTES.md)

### 19　LENS ／ ASTER 撮影・演出

[![海峡を覆う磁気嵐とアステル灯台](docs/lens.jpg)](19-lens/)

**v0.1.0**　短編『灯台の返事』。3人の会話、全球から港への降下、実景とイベントCGをつなぐ36秒。素材と演出を比較し、8カットの撮影台本を調整できます。

[試遊する](https://wedgew00d.github.io/hud-motion-studies/19-lens/) ・ [操作方法](19-lens/) ・ [単体版 HTML](19-lens/Lens-v010.html) ・ [映像](19-lens/Lens-v010.mp4) ・ [制作メモ](19-lens/NOTES.md)

### 20　ASTER CORE ／ ADV共通基盤

[![『星を返す夜』で消灯まで一緒に過ごす相手を選ぶ](docs/core.jpg)](20-core/)

**v0.1.0**　6人の個別ルートを持つ『星を返す夜』と、ひとつの物語を追う『最後の灯台』を収録。設定は共通、セーブ・既読・CG・回想は作品別です。DIRECTORとREVIEWから書き出した現在稿も、本編の記録を変更せずに試遊できます。

[試遊する](https://wedgew00d.github.io/hud-motion-studies/20-core/) ・ [操作方法](20-core/) ・ [単体版 HTML](20-core/Core-v010.html) ・ [映像](20-core/Core-v010.mp4) ・ [制作メモ](20-core/NOTES.md)

## 試してみる

- **ASTER CORE**　『星を返す夜』で澪を選び、セーブしたら「設定」からタイトルに戻ります。『最後の灯台』を読んだ後、元の作品の「つづきから」で澪の場面に戻れます。

- **LENS**　「04 港湾都市」を選び、金色の光点が実景の灯台に変わる瞬間を「比較」で確かめられます。

- **PERFORMANCE**　澪の「A/B 比較」で3.1秒付近を止め、Bの「返事の間」を動かすと、目を戻す瞬間と口の動きが台詞に合わせて移ります。

- **REVIEW**　[澪の分岐が変わる見本](https://wedgew00d.github.io/hud-motion-studies/17.5-review/?demo=1&impact=1) で「静けさ」を開き、親密度の条件を3から2に戻すと、読めなかった「打ち明け話」が復活します。

- **DIRECTOR**　[澪の二つの返事](https://wedgew00d.github.io/hud-motion-studies/17-director/?book=stars&compare=1) を比較。澪の「預かりもの」で選択肢の順序を変え、同じ履歴が復元されるかを試せます。

- **PELAGIC**　5.8 秒で止め、速度を 0.25 倍にして再生。海底の目印がどこへ移るかを追い、L で注釈の有無を比べます。
- **MERIDIAN**　3 キー、または「比較 → 分解図を操作」を選択。映像上を左右にドラッグすると回転し、上下で外装が開閉します。W でワイヤー表示を切り替えられます。
- **PRIVATE LINE**　澪に発信し、「今朝の引き継ぎを聞かせて」から「ここからは、二人で話そう」へ。P で[立ち絵](docs/private-line-cast.jpg)の比較、選択画面の R で42秒の自動上映を開始します。
- **STRATEGIC THEATER**　2 キーで海峡に寄り、W で磁気嵐を比較。3 キーで港を見下ろし、ドラッグで旋回します。24 秒で選択待ちになります。A と B の両方を「分岐に戻る」で試せます。
- **FIRST CONTACT**　M → P で音付きの連続再生。Q で4案を同時表示し、クリックで再生位置を保ったまま単独表示に切り替えます。
- **ORBITAL SYSTEM**　M → P で3人を訪ねる自動上映。7.66 秒から格納庫が広がります。D で俯瞰図を重ね、Z でパネルの奥行き、R で床の反射を比較できます。
- **INTEGRATION**　M → P で63.5秒の自動上映。60.5秒付近で止めて、1〜3 で相手、Q で最初の返事を切り替えると、帰還後の台詞を比較できます。
- **AFTERIMAGE**　I で一覧に切り替え、ホイールか横スワイプでページを送ります。サムネイルを選ぶと、その絵が中央に戻ります。P で3つのイベントを36秒で上映します。
- **RETRACE**　I で一覧を開き、ページ番号や Page Up・Page Down で移動。Enter で個別、Space で直接再生。再生中に R で返答を選び直せます。
- **HARMONICS**　文字サイズとウィンドウ濃度を調整して V で保存値と比較。1〜3 で人物を切り替え、H で会話を広く表示できます。S で Study 10 に設定を保存します。
- **DIALOGUE**　M で音をオンにして A でオート。最初の選択で相手を決め、次の選択で返事を決めます。L で会話履歴、S で既読スキップ。
- **01〜08 の共通操作**　M で音声、C で演出設定、H で HUD、G で発光を切り替えます。上映中は Space で再生・停止、左右キーで1コマ移動します。01～05 は R で先頭に戻ります。01・02・04〜08 は毎秒24コマ、03 は毎秒30コマです。01・02 は I で HUD 単体も表示できます。
- **CHECKPOINT**　体験用 S–05 で澪の二択へ。D で保存、R で読込。F5 と F9 でクイックセーブ・ロード。
- **ASTER**　結末から回想を再生し、同じ相手に別の返事をしてみてください。G で一覧と個別表示を切り替えられます。
- **CONSTELLATION**　第2章で手動保存し、二通りの返事で第3章に進むと、分岐図の「返事を切替」で両方の航跡を再生できます。
- **WORLDLINE**　「航路ツアー」で全景を巡り、本編の選択後に「航跡再生」で通った場面をたどれます。「記録・設定」で左右・上下のドラッグ方向を個別に反転できます。
- **MOTION ARCHIVE**　[赤い警戒域の比較](https://wedgew00d.github.io/hud-motion-studies/16.8-motion-archive/?clip=theater&compare=storm) から磁気嵐の強さを変えてみてください。[TYPE](https://wedgew00d.github.io/hud-motion-studies/16.8-motion-archive/?clip=type) は単語ごとに止められます。

## ほかのゲームで使う

[shared/motion.js](shared/motion.js) に補間、折れ線の長さに沿った描画、3D 座標の投影をまとめました。[shared/contact.js](shared/contact.js) は対象の画面座標と進捗を受け取り、Canvas 2D に引き出し線とラベルを描きます。読み込む順番は motion.js、contact.js です。

[駅名表示への移植例](01-pelagic/examples/transfer.html) では、路線図の駅をクリックして選択対象を切り替えられます。必要なコードと座標の渡し方は [PELAGIC の解説](01-pelagic/README.md) にあります。

## ビルドと検証

PELAGIC、MERIDIAN、STRATEGIC THEATER は WebGL 2、PRIVATE LINE、FIRST CONTACT、ORBITAL SYSTEM は Canvas 2D を使います。MERIDIAN は DecompressionStream も使用します。INTEGRATION は Canvas 2D と WebGL 2 を併用し、3D が使えない環境では簡易地図に切り替わります。ローカルでは 01〜06 の index.html と 07 の lite.html をビルドなしで開けます。07 の通常版は HTTP(S) で配信してください。08 は index.html、09 は Retrace-v030.html、10 は Harmonics-v010.html、11 は Dialogue-v010.html、12 は Checkpoint-v010.html を直接開けます。

ソースを編集した場合は、ルートで以下を実行します。Python 3、MERIDIAN のモデル変換には NumPy、自動テストには Node.js を使用します。Study 10〜12 の描画テストには [@napi-rs/canvas の導入手順](10-harmonics/README.md)も参照してください。

```sh
python3 01-pelagic/build.py
python3 02-meridian/build.py
python3 03-private-line/build.py
python3 04-strategic-theater/build.py --linked
python3 05-first-contact/build.py --linked
python3 06-orbital-system/build.py --linked
python3 07-integration/build.py --site 07-integration
python3 08-afterimage/build.py --site 08-afterimage
python3 09-retrace/build.py --site 09-retrace
python3 10-harmonics/build.py --site 10-harmonics
python3 11-dialogue/build.py --site 11-dialogue
python3 12-checkpoint/build.py --site 12-checkpoint
python3 16.8-motion-archive/build.py --site 16.8-motion-archive --file 16.8-motion-archive/Motion-Archive-v020.html --link https://wedgew00d.github.io/hud-motion-studies/16.8-motion-archive/
node --test 16.8-motion-archive/test/studio.cjs
python3 17-director/build.py --site 17-director --file 17-director/Director-v010.html
node --test 17-director/test/*.cjs
python3 17.5-review/build.py --site 17.5-review --file 17.5-review/Review-v010.html
node --test 17.5-review/test/*.cjs
python3 18-performance/build.py --site 18-performance --file 18-performance/Performance-v010.html
node --test 18-performance/test/*.cjs
python3 19-lens/build.py --site 19-lens --file 19-lens/Lens-v010.html
node --test 19-lens/test/*.cjs
python3 20-core/build.py --site 20-core --file 20-core/Core-v010.html
node --test 20-core/test/*.cjs
node --test 12-checkpoint/test/*.test.cjs 11-dialogue/test/*.test.cjs 10-harmonics/test/*.test.cjs 09-retrace/test/*.test.cjs 08-afterimage/test/*.test.cjs 07-integration/test/*.test.cjs 06-orbital-system/test/logic.test.cjs 05-first-contact/test/logic.test.cjs 04-strategic-theater/test/logic.test.cjs 01-pelagic/test/motion.test.cjs 02-meridian/test/sequence.cjs 03-private-line/tests/line.test.cjs
```

PRIVATE LINE を単体で持ち出す場合は、次のコマンドですべての画像を埋め込んだ HTML を生成します。

```sh
python3 03-private-line/build.py Private-Line-v010.html
```

MERIDIAN を単体で持ち出す場合は次のコマンドで配布用 HTML と元の GLB を生成できます。モデルは [AT12.gltf](02-meridian/assets/AT12.gltf) と同じフォルダーのバイナリおよび PNG から直接読み込むこともできます。

```sh
python3 02-meridian/build.py Meridian-FrameSync-v010.html
python3 02-meridian/tools/export_glb.py Meridian-AT12-v030.glb
```

PELAGIC と MERIDIAN の MP4 は、映像のみを再圧縮した24 fps のプレビュー版です。各作品の `sound.cjs` は Node.js と FFmpeg で音源を再生成します。PRIVATE LINE の MP4 も映像のみを再圧縮し、1920×1080、30 fps と元の音声を維持しています。[映像と音の再収録手順](03-private-line/NOTES.md)を同梱しています。フォントと各ライセンスは [shared/fonts](shared/fonts/) にあります。

STRATEGIC THEATER の単体版は `python3 04-strategic-theater/build.py` で生成します。MP4 は A ルートの映像を配信用に再圧縮し、音声は維持しています。[両分岐の収録と地形生成](04-strategic-theater/NOTES.md) と [ビルド・テストの手順](04-strategic-theater/README.md) も参照してください。

FIRST CONTACT の単体版は `python3 05-first-contact/build.py` で生成します。公開用の MP4 は同じ 1,020 枚の原画から書き出し、音声を維持しました。[音と映像の再生成](05-first-contact/NOTES.md)に手順を記載しています。

ORBITAL SYSTEM の単体版は `python3 06-orbital-system/build.py` で生成します。配信用 MP4 は映像を再圧縮し、1920×1080、24 fps、元の音声を維持しました。[操作と書き出し手順](06-orbital-system/README.md)に詳細をまとめています。

INTEGRATION は [通常版](07-integration/index.html) と [軽量版](07-integration/lite.html) を収録しています。通常版はタイトル表示後に地形を読み込みます。MP4 は v0.1.0 の原画から配信用に再圧縮し、1920×1080、24 fps、元の音声を維持しました。v0.1.1 の変更は[起動と読み込みの改善](07-integration/README.md)です。
