const Archive=(()=>{
const sources=[
'01-pelagic','02-meridian','03-private-line','04-strategic-theater','05-first-contact','06-orbital-system','07-integration','08-afterimage','09-retrace','10-harmonics','11-dialogue','12-checkpoint','13-nexus','14-chronicle','15-aster','16-constellation','16.5-worldline'
];
const categories=['HUD・ゲージ','キネティックタイポ','戦略ブリーフィング','メカニカル','空間UI','画面遷移','キャラクター・通信','ADVシステム','光・ポスト処理','サウンド'];
const palette=['#59edff','#ffae60','#ff628d','#af95ff','#6effb3','#f4f6ff','#ed3d25'];
// Stable keys are used in exported presets and saved comparisons, independent of list order.
const rows=[
['link','SIGNAL LINK','通信リンク確立',3,6,0,'paint','mioP lounge','耳元の光点と受信波形を同期。名前は12本の帯に分け、少しずつ時間をずらして着地させる。','立ち絵の目とヘッドセットの位置を合わせ、接続完了で台詞を開始。','受信波形','コールサイン','同期パルス','enter'],
['stratum','WORLDLINE','海峡の航路投影',17,2,0,'lens','chart','透視投影した海面と、空中に持ち上げた航路を同じカメラで描く。','章の座標を差し替え、投影後に地点名を置く。長い地名は別の段へ。','立体航路','海域名','海上ビーコン','turn'],
['split','FRAME SYNC','装甲の分離・再結合',2,3,2,'renderer','', 'AT-12の7メッシュから長い稜線を抽出。左右の外装に別々のオフセットを加える。','機体ごとにパーツの中心と展開方向を登録。内部フレームは基準軸に残す。','外装展開','部位ラベル','輪郭光','choose'],
['shutter','TYPE SHIFT','分割タイポグラフィ',5,1,2,'type','seraP','7本のマスクで字面を切り、斜線の通過に合わせて水平位置を収束させる。','ロゴを置き換え、最長の字幅でクリップ領域を調整。着地後は読める時間を確保。','斜線マスク','分割文字','境界フレア','turn'],
['echo','ECHO 07','音響探査リング',1,0,0,'hud','','半径と透過率を逆方向に変え、探査線が反射点に届く瞬間だけ強く点灯。','センサーの値を半径で正規化。音と反射点は同じ時計で駆動する。','走査リング','計測表示','反射光','hover'],
['select','ORBITAL DECK','ヒロイン選択',6,4,1,'deck','reikaP mioP seraP deck','3枚のパネルを楕円上に配置。奥から手前に描き、焦点の人物を一番大きく見せる。','瞳の基準点をそろえ、奥行き順と選択順を分離する。','軌道パネル','人物名','選択光','choose'],
['stars','CONSTELLATION','星図の展開',16,4,3,'atlas','orb space','章の星を異なる傾きの軌道に投影。選択星から注釈までの折れ線が等速で伸びる。','星の角度と軌道半径をデータ化。文字はカメラ変換の外で描画。','公転','星名タグ','恒星光','home'],
['wipe','AFTERIMAGE','スチルの帯遷移',8,5,0,'projector','reika mio','画像を斜めの短冊で徐々に置換。閉じる順番を逆にして最初の画像に戻す。','同じ比率のCGを2枚指定。読込完了を待ってから遷移を開始。','斜めワイプ','カット番号','帯の光','turn'],
['orbit','BLUE HOUR','全球からの降下',4,2,2,'engine','orb space','惑星を拡大しながら周回線を投影。緯度の違う二地点を弧で結ぶ。','カメラ距離を補間し、注釈の文字サイズだけは画面に固定する。','周回線','地点情報','大気光','enter'],
['return','FIRST DAWN','夜明けのタイトル',15,1,1,'title','aster','字間を詰めながら一文字ずつ表示。最後に長い水平光を流す。','背景の顔を避けてタイトルの中心を決める。決定入力は文字が読める位置で解放。','軌道章','タイトル','光条','home'],
['listen','WHALE TRACE','海中の点群追跡',1,0,0,'geometry','','原作の鯨の曲面から頂点を得て、回転する点群に投影。帯の通過で密度を見せる。','投影と注釈のカメラを共有。小さな画面は点群のサンプリングを間引く。','曲面点群','識別表示','走査光','hover'],
['focus','FOCUS PULL','焦点と周辺減光',10,8,1,'scene','sera','背景を少しずつ寄せ、人物の右目を中心とした楕円の外側を落とす。','目の位置を画像に対する比率で指定。背景の明るさに応じて外周の濃さを決める。','焦点マスク','焦点ガイド','反射光','hover'],
['call','PRIVATE LINE','三面通信の切替',3,6,2,'paint','reikaP mioP seraP lounge','切替先の斜めの窓を広げ、他の二人の露出を落とす。','人物ごとの目線の高さを合わせる。選択中の窓だけを明るく保つ。','人物パネル','名前の展開','境界光','choose'],
['head','DIAGNOSTIC','機体スキャン',2,3,0,'hud','at12','機体のスチルにスキャンラインを重ね、横断位置と座標目盛りを連動させる。','部位の座標を画面に合わせ、スキャンの折り返しに音を置く。','検査帯','座標目盛り','走査光','enter'],
['path','ROUTE TRACE','分岐ラインの描画',14,4,1,'chart','space','選択した航路を累積距離でたどり、分岐と合流でノードを点灯。','頂点をシナリオの場面IDに結び付け、選択履歴から経路を復元する。','経路の伸長','章番号','通過点','choose'],
['sub','DIALOGUE','台詞と名前の出現',11,7,0,'scene','mio','名前と枠を先に着地させ、文字送りの最後に送り記号を点灯。','話者と台詞を交換。長文では先に全行を組んでから表示文字数だけを変える。','会話枠','文字送り','送り記号','hover'],
['save','CHECKPOINT','記録スロット',12,7,3,'shelf','mio reika sera lounge','記録カードを少しずつ遅らせて配置。焦点枠をカード間で移動する。','保存時のサムネイルと識別番号を差し込む。選択枠はスクロール位置と共有。','記録カード','記録情報','選択枠','choose'],
['pause','NEXUS','ポーズメニュー',13,7,0,'hub','deck reikaP','背景を暗くして項目を順に引き出す。選択された行だけにアクセント色を乗せる。','メニュー用の時計をゲームの時間停止から独立させる。','項目パネル','メニュー名','カーソル光','enter'],
['film','RETRACE','フィルム送り',9,5,1,'theater','mio reika sera','同じCG群をフィルムとして等間隔に並べ、中央で一度静止。','画像の順番と回想IDを共有。中央に来る前に隣のカットを読み込む。','フィルム','テイク番号','透過光','turn'],
['cut','IRIS GATE','円形ゲート遷移',7,5,0,'composite','lounge bay','拡大する円形マスクと外周のリングを同じ半径から描く。','中心を注目点に指定し、最遠の四隅を覆う半径まで広げる。','開口マスク','転送表示','エッジ光','turn'],
['flare','BEACON','灯台の光条',17,8,1,'paint','light','灯室の座標に放射光と横長の反射光を重ねる。回転の正面だけ白く光る。','光源を背景と同じ座標系に置き、発光量を調節する。','灯火の回転','時刻','レンズ光','home'],
['noise','DROPOUT','通信ノイズ',7,8,2,'overlay','reika','信号が欠ける時間帯だけ走査帯を水平にずらす。乱数はコマ番号から再現。','重要な文字の描画前にノイズを合成。字幕の領域を残す。','帯のずれ','回線状態','信号光','turn'],
['beat','RELAY TONE','接続音のレイヤー',6,9,0,'signal','','選択音と受信音の間に間隔を設け、対応する縦線を発音位置で点灯させる。','音の再生許可は操作時に取得。時間を飛ばしたときは過去の音を鳴らさない。','パルス列','音名','発音光','enter'],
['bell','ARRIVAL','帰還チャイム',7,9,1,'score','sun','帰還の合図に四つの音を順に重ね、残響に合わせて同心円を広げる。','決定音と完了音の高さを分ける。短い連打で音が重なるときは音量を下げる。','残響円','帰還表示','点灯','home'],
['type','FIRST CONTACT','TYPE  四拍のタイポ',5,1,6,'type','first','CAN / YOU / HEAR / ME? を80 BPMで1拍ずつ送る。7段に分けた字が交互に滑り込み、3秒で斜線のワイプへ。セラの横顔に続いてロゴを4段ずつ組み上げる。','1拍は18コマ。新しい曲では1拍の秒数を60÷BPMで求め、単語の着地から次の拍まで読める間を残す。横顔は最初にモノクロ化して再利用。','斜線と横顔','ロゴ','版面装飾','type'],
['theater','STRATEGIC THEATER','全球から港湾都市へ',4,2,0,'shaders','planet region local st-reika st-mio st-sera st-reika-smile st-mio-smile st-sera-smile','灯台 A07 に向けてカメラ距離を対数補間。球面の同じ座標で全球、海峡、港の地形を混ぜ、街区が立ち上がる。シアンの海岸線と金の灯台を残し、磁気嵐の前線に赤紫を重ねる。','地形とラベルの基準点をそろえ、地図が切り替わる前後も同じ灯台を追う。警戒色は地表と上空の両方に描く。磁気嵐のコマでレイヤーを切ると、赤の効果だけ確認できる。','磁気嵐','航路・計器','通信・字幕','west']
];
const items=rows.map(([id,en,name,i,cat,tone,src,files,idea,tip,fx,label,light,sound],idx)=>{
 const folder=sources[i-1],study=folder.split('-')[0],title=folder.slice(study.length+1).toUpperCase().replaceAll('-',' ');
 const map=id==='theater',original=map||id==='type';
 const cues=original?[0]:id==='beat'?[9,30,51,72,93,114,135]:id==='bell'?[12,36,60,108]:[7,19+idx%8,55+idx%13,107];
 const chapters=map?[[0,'全球',64],[97,'降下',150],[171,'磁気嵐',274],[348,'地表',399],[439,'港湾',530],[576,'中継',743]]:original?[[0,'CAN',11],[18,'YOU',29],[36,'HEAR',47],[54,'ME?',65],[72,'WIPE',76],[84,'ASTER',98],[138,'START',138]]:[];
 const tracks=map?['立体都市',fx,label,light]:original?['7段の文字',fx,label,light]:['ベース',fx,label,light];
 return {id,en,name,idx,cat,frames:map?864:original?216:144,score:original,chapters,study,title,folder,tone,src,files:files?files.split(' '):[],idea,tip,sound,cues,tracks,tags:[name,en,study,title,title.replaceAll(' ',''),folder,map?'デジタル地球 赤 警戒域 危険 デンジャー 海岸線 降下 ズーム A07 都市 地表 灯台 西埠頭 東中継局 blue hour ion storm 原作':original?'タイポグラフィ タイトル キネティック 朱 セラ 私の声が 届いてる? can you hear me? firstcontact 原作 80bpm':'',categories[cat],idea,tip,fx,label,light,id].join(' ').toLowerCase()}
});
// Promote the original next to its variation without altering historical cue indexes.
const longZoom=items.pop();
items.splice(2,0,items.pop());
items.splice(1,0,longZoom);
// Later entries are appended, so Study 01–16.5 IDs, cue offsets and order stay stable.
sources.push('17-director','17.5-review','18-performance','19-lens','20-core');
function register(id,en,name,source,cat,tone,src,images,tracks,chapters,still,idea,tip,extra={}){
 const folder=sources[source-1],study=folder.split('-')[0],title=folder==='20-core'?'ASTER CORE':folder.slice(study.length+1).toUpperCase().replaceAll('-',' ');
 const f={id,en,name,study,title,folder,src,cat,tone,files:images.split(' '),tracks,chapters,still,idea,tip,
  recent:true,frames:192,sound:'suite-home',cues:[0],score:true,...extra};
 f.tags=[name,en,study,title,title.replaceAll(' ',''),folder,categories[cat],idea,tip,id,...tracks,...chapters.map(k=>k[1]),'新着 追加',...f.takes||[]].join(' ').toLowerCase();
 items.push(f)
}
register('director','DIRECTOR','分岐をたどる',18,7,0,'app','mio deck',['背景','分岐線','場面カード','試遊窓'],
 [[0,'起点',26],[35,'選択',61],[73,'合流',99],[114,'試遊',150]],145,
 '澪の「預かりもの」を起点に、選んだ枝だけを発光させ、合流先の消灯までを追います。',
 'ノードの位置と辺の進捗を別々に持ち、合流時はひとつの到着点に揃えます。',{omit:1});
register('review','REVIEW','台詞の差分と間',19,7,2,'desk','mio',['スチル','比較境界','原稿・現在稿','修正メモ'],
 [[0,'原稿',29],[44,'変更',88],[98,'一拍',116],[126,'メモ',155]],153,
 '見本の台詞を左右に並べ、境界と差分の色で変更位置を示します。現在稿の「もう少し」の前で一拍置きます。',
 '変更のある語句とメモを同じ場面IDに結び、静止コマでも修正意図が読めるようにします。',{omit:3});
register('impact','IMPACT','条件変更の波及',19,7,2,'review','deck mio',['観測窓','経路','分岐条件','到達判定'],
 [[0,'履歴',24],[40,'条件 2',66],[85,'条件 3',105],[125,'迂回',160]],155,
 '「片耳を借りる」「二人の笑い声」で親密度は2。条件を2から3に変えると「打ち明け話」から「短い沈黙」に変わります。',
 '見本の回答履歴を固定したまま、元の経路を破線、現在の経路を実線で並べます。',{omit:1});
for(const [actor,key,name,tone,bg,takes,detail] of [
 [0,'mio','澪',0,'deck',['応答','照れ'],'目を伏せてから「ちゃんと」で目線を戻す'],
 [1,'reika','礼華',2,'lounge',['威厳','素顔'],'目を閉じ、肩の力を抜いて距離を詰める'],
 [2,'sera','セラ',1,'hangar',['自信','約束'],'笑いかけてためらった後、相手をまっすぐ見て言い切る']
])register('act-'+key,'PERFORMANCE',name+'の演じ分け',20,6,tone,'score',bg+' '+key+'P '+key+'-smile',
 ['背景','表情・視線','台詞','光・軌道'],[[0,'呼掛け',10],[20,'間',37],[54,'返事',73],[100,'余韻',126]],73,
 '同じ返事を2テイクで収録。'+detail+'演技を、返答までの時間と一緒に比較します。',
 '調整で「'+takes[0]+'」「'+takes[1]+'」を切り替えます。目・口・姿勢と文字送りに同じ時刻を渡します。',{actor,takes,take:1});
register('lens','LENS','灯台の返事・全8カット',21,8,0,'lens',
 'deck light hangar mio bay lens-planet lens-region lens-local mioP reikaP seraP mio-smile reika-smile sera-smile',
 ['画角・移動','ピント送り','HUD・文字','会話字幕'],
 [[0,'観測窓',50],[140,'全球',197],[226,'磁気嵐',270],[327,'港湾',389],[423,'信号灯',467],[524,'合図',573],[634,'片耳',706],[759,'返事',810]],60,
 '礼華から澪へ焦点を送り、全球から街区まで降下。港の光点を実景の灯台に重ね、最後にイヤホンを見せます。',
 'A/Bで冒頭の焦点移動を比較。原作の撮影台本を再生し、地形はSTRATEGIC THEATERの描画器を共用します。',
 {frames:864,sound:'lens',omit:1});
register('titles','TWIN TITLES','二つのタイトル',22,1,0,'lens','aster light space',
 ['表紙','軌道・粒子','題字','選択メニュー'],[[0,'星空',35],[48,'星を返す夜',67],[88,'切替',96],[106,'最後の灯台',155]],61,
 'ASTER CORE の二つの表紙を対にして、青白い星から灯台の暖色へ移ります。一文字ずつ文字の位置を揃えます。',
 '表紙の注視点と文字の出現時刻を別に持ち、長さの違う作品名にも同じメニューを使います。',{omit:1});
register('cast','CAST SELECT','六人の選択',22,4,0,'app','aster mio reika sera guests',
 ['背景','六人の短冊','人物名','選択光'],[[0,'展開',19],[33,'礼華',47],[70,'セラ',88],[109,'澪',144]],143,
 '縦長のカードを順に開き、礼華、セラ、澪へ光を渡します。視線の高さは元絵の瞳の座標で合わせます。',
 '横長CG用の縮小画像と縦長の人物用クロップを分けます。実装先はASTER COREの人物選択。',{omit:3});
register('memory','RECOLLECTION','返事を含む回想',22,5,1,'core','mio coffee deck',
 ['原画','記録の帯','返事・台詞','切替光'],[[0,'記録',28],[44,'片耳',67],[96,'選択',107],[132,'結末',161]],151,
 '澪との履歴をフィルムのように開き、「おはようを録ろう」から結末「朝の試験放送」に接続します。',
 '選択履歴から再生専用の台詞列を作ります。ここでは固定の見本を描画し、本編の記録には触れません。',{omit:1,sound:'suite-table'});
items.forEach((f,i)=>f.idx=i);
const sample=(f,i,route=0)=>f.id==='theater'&&route?'east':i===0?f.sound:['hover','choose','enter','home','turn','choose','hover'][i-1];
return {sample,items,categories,palette,sources,byId:Object.fromEntries(items.map(f=>[f.id,f])),frames:144,fps:24}
})();
