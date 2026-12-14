'use strict';
const FILES={"bay": "./art/bay.webp", "coffee": "./art/coffee.webp", "deck": "./art/deck.webp", "hall": "./art/hall.webp", "hangar": "./art/hangar.webp", "lounge": "./art/lounge.webp", "mio-b": "./art/mio-b.webp", "mio-portrait": "./art/mio-portrait.webp", "mio-smile": "./art/mio-smile.webp", "mio": "./art/mio.webp", "reika-b": "./art/reika-b.webp", "reika-portrait": "./art/reika-portrait.webp", "reika-smile": "./art/reika-smile.webp", "reika": "./art/reika.webp", "sera-b": "./art/sera-b.webp", "sera-portrait": "./art/sera-portrait.webp", "sera-smile": "./art/sera-smile.webp", "sera": "./art/sera.webp", "sun": "./art/sun.webp", "music": "./reply.mp3"};
// ASTER 09 • RETRACE. Independent, seekable local replays.
const Memory=(()=>{
 const TAU=Math.PI*2,{abs,round,min,max,exp}=Math;
 const K=(x,a=0,b=1)=>min(b,max(x,a)),M=(a,b,t)=>a+(b-a)*t;
 const S=(x,a=0,b=1)=>{const t=K((x-a)/(b-a));return t*t*(3-2*t)};
 const E=(x,a=0,b=1)=>{const t=K((x-a)/(b-a));return t*t*t*(10+t*(6*t-15))};
 const band=(x,a,b,c,d)=>S(x,a,b)*(1-S(x,c,d)),wrap=(i,n=cast.length)=>(i%n+n)%n;
 const cast=[
  {id:'reika',short:'REIKA',en:'REIKA HOSHIMIYA',jp:'星宮 礼華',color:'#ff88b5',light:[255,113,163],
   name:'最後の乾杯',room:'艦長私室',place:"CAPTAIN’S CABIN",time:'23:48:09',eye:[.606,.236],spark:[.343,.165],
   caption:['今夜はもう、階級で呼ぶのはおしまい。','……ええ。その呼び方、好きよ。']},
  {id:'mio',short:'MIO',en:'MIO MINASE',jp:'水瀬 澪',color:'#7cefff',light:[91,223,255],
   name:'片耳ずつの夜',room:'第七通信室',place:'SIGNALS 07',time:'02:17:36',eye:[.56,.256],spark:[.255,.417],
   caption:['あの、片方、使いますか？','曲が終わっても、もう少しだけ。']},
  {id:'sera',short:'SERA',en:'SERA VALEN',jp:'セラ・ヴァレン',color:'#ffc17a',light:[255,168,77],
   name:'夕映えの特等席',room:'第十二格納庫',place:'HANGAR 12',time:'17:52:41',eye:[.4,.214],spark:[.477,.239],
   caption:['迎えに来てくれたんだ。','一番に見せたかったんだ、この空。']}
 ];
 const duration=36,gate=18,chapters=[0,6,12,18,27];
 const stories=[
  {bg:'lounge',tag:'THE LAST TOAST',tease:'「今夜はもう、階級で呼ぶのはおしまい。」',
   names:['消灯後','角砂糖','最後の乾杯','二人の呼び名','明日の朝'],
   common:['消灯を過ぎた艦長室に、まだ灯りがついている。','ノックの返事より先に、鍵の開く音がした。',
   'コーヒーを淹れようと思ったの。','砂糖は一つ。……ほら、覚えてるでしょう？',
   'でも、四十八人全員が帰ってきた夜だもの。','一杯だけ。今夜はもう、階級で呼ぶのはおしまい。'],
   ask:'「ねえ。今の私は、誰？」',answers:['礼華、と呼んでみる','自分の名前も呼んでほしい'],
   branches:[
    ['……もう一度。','礼華。','声に出すと、やっと目が合った。','私、その呼び方、好きよ。','明日の朝、コーヒーを飲みにいらっしゃい。','ドアの向こうから、今みたいに呼んでね。'],
    ['ずるい人。私だって、練習が要るのに。','グラス越しに、彼女の唇が俺の名前をなぞる。','……笑わないで。これでも精一杯よ。','明日は私が、起こしに行くわ。','放送なんか使わない。','あなたにしか聞こえない声で、ね。']],
   speakers:['021000','010000'],ends:['朝の約束','目覚ましの声']},
  {bg:'bay',tag:'ONE SIDE EACH',tease:'「曲が終わっても、もう少しだけ。」',
   names:['午前二時','三つ目の音','片方のイヤホン','短いコード','曲のあと'],
   common:['午前二時。誰もいないはずの通信室。','ドアの向こうで、鈴が二度鳴った。','あ、起こしちゃいました？','三つ目の音、やっと綺麗に録れたんです。','あの、片方、使いますか？','……すみません。コード、短くて。'],
   ask:'「もう少し、こっちに来られますか？」',answers:['隣に座って、肩を寄せる','机をそっと、二回叩く'],
   branches:[
    ['……あったかい。','鈴の音に、静かなピアノが重なった。','ここからは、私がつけたんです。','少しでも長く、聴いてもらいたくて。','最後の一音が消えても、澪は動かなかった。','……曲が終わっても、もう少しだけ。'],
    ['こつん。小さな返事が、指先に響いた。','覚えててくれたんですね。','二回で「会いたい」。一回で「私も」。','……今度は、私から。','澪の指が、俺の手の甲を二度叩く。','返事は一回。今度は、手を握って。']],
   speakers:['010010','100011'],ends:['残響','二人の符号']},
  {bg:'hangar',tag:'GOLDEN HOUR',tease:'「一番に見せたかったんだ、この空。」',
   names:['着艦灯','帰還報告','特等席','最初のひと言','陽が沈むまで'],
   common:['格納庫の奥で、着艦灯が三度またたく。','夕陽の中から、ひときわ大きく手を振る影。','迎えに来てくれたんだ。','待って。まだ「ただいま」って言わないから。','ほら、ここ。あたしの特等席。','二人きりになってから、言いたかったんだ。'],
   ask:'「……ただいま！」',answers:['約束どおり「おかえり」','両手を広げて迎える'],
   branches:[
    ['やった。あたしが一番！','まだ誰にも帰還報告してないのか？','報告はしたよ。「着艦しました」って。','「ただいま」は、あんたの分。','ね、明日の朝も、ここにいてよ。','今度は「いってらっしゃい」が聞きたいな。'],
    ['えっ、そこまでしてくれるの？','次の瞬間、ジャケットごと抱きしめられた。','……飛んでるときは平気だったんだけど。','着いたら急に、手が震えちゃってさ。','もう、平気。……あ、でも。','日が沈むまでは、そのままでいて。']],
   speakers:['020000','010000'],ends:['あしたの一番','夕陽の温度']}
 ];
 // Original slots 0..2 stay at their v0.1 addresses. Save identity is independent of order.
 const events=stories.map((story,who)=>({...story,who,id:['toast','earpiece','sunset'][who],kind:'cg',
   name:cast[who].name,time:cast[who].time,room:cast[who].room}));
 function add(who,id,kind,bg,name,tag,time,room,tease,names,common,ask,answers,a0,a1,ends){
   const lines=[a0,a1].map(row=>row.split('|'));
   const speakers=lines.map(row=>row.map(x=>x.startsWith('~')?'1':x.startsWith('>')?'2':'0').join(''));
   const branches=lines.map(row=>row.map(x=>x.replace(/^[~>]/,'')));
   events.push({who,id,kind,bg,name,tag,time,room,tease:'「'+tease+'」',names:names.split('|'),common:common.split('|'),
      ask:'「'+ask+'」',answers:answers.split('|'),branches,speakers,ends:ends.split('|')})
 }
 add(0,'margin','call','deck','余白の名前','IN THE MARGIN','05:06:14','作戦室','一人分、行が足りないの。',
  '空欄|名簿の端|四十八人目|最初の記録|青いインク',
  '薄明かりの作戦室。礼華からの個人回線が開く。|手元の名簿は、四十七人で終わっていた。|一人分、行が足りないの。|船の上でね、今朝、女の子が生まれたそうよ。|名前は港に着いてから決めるって。|私たちのほうが先に、この子を迎えられるわ。',
  '最初の一行、何て書こうかしら？','「ようこそ」と書こう|名前の欄を空けておこう',
  'いいわね。まずは挨拶から。|~青いインクで、五文字が並ぶ。|あ、私ったら。|>どうした？|あなたの字で残してほしかったの。|……最後の丸だけ、お願いできる？',
  'そうね。そこは、あの人たちの場所。|~ペン先が、隣の余白で止まった。|ここなら、借りてもいいかしら。|~小さな文字で、俺たちの名前が並んだ。|立ち会った二人の署名。|これで私たちも、忘れられないわね。','二人の句点|立会人');
 add(1,'delay','call','bay','声の届く距離','ROUND TRIP','05:12:08','東中継局','〇・七二秒、待ってください。',
  '個人回線|遅れてきた声|反響|試験通話|受信記録',
  '通信試験の依頼が届いた。送信者は澪だ。|返事をしようとすると、彼女が指を一本立てた。|〇・七二秒、待ってください。|ここの回線、自分の声が遅れて戻ってきます。|試しに何か言ってみてくれますか？|……業務連絡じゃないほうが、聞き分けやすいです。',
  '何か、短い言葉で。','澪、と名前を呼ぶ|「おはよう」とささやく',
  '~澪、と二度聞こえた。|一度しか呼んでないんですよね？|>もう一度呼ぼうか。|待って、記録止めますから。|~回線の向こうで、小さく息を吸う。|……はい。今度は私だけに、どうぞ。',
  'おはようございます。……あっ。|~二人分の挨拶が、少しずれて重なる。|これ、朝のアラームにしてもいいですか？|>毎朝、直接言うよ。|……それなら。|私、明日は五時に起きますね。','一度だけの声|明朝五時');
 add(2,'thirdlight','call','hangar','三度目の光','THIRD LIGHT','05:17:52','西埠頭上空','瞬きする間だけ、お願い。',
  '朝霧|窓の光|交代の合図|見張り番|答え合わせ',
  'セラのカメラが、霧に包まれた埠頭を映した。|遠くの窓で、また小さな灯りが点く。|一回、二回。次がなかなか来ないんだ。|目を離すと、その隙に光りそうでさ。|ね、瞬きする間だけ、お願い。|そっちでも見ててくれる？',
  '交代の合図、どうする？','交互に数を言おう|俺がずっと見てるよ',
  'いーち。|>にい。|~それを四度繰り返したときだった。|さん！　……今、声そろった！|~映像の隅で、小さな白い旗が揺れる。|ねえ、帰ったらもう一回、二人で見よ。',
  'えー、あたしの出番なくなるじゃん。|~セラがやっと両目を閉じた。|>……三回目、来たよ。|ほんと？　じゃ、交代。|今度はあんたが目、閉じて。|うん。……ちゃんと見てるから。','二人の三拍子|見守る番');
 add(0,'cup','pair','lounge','砂糖は一つ','SUGAR FOR ONE','07:42:53','展望ラウンジ','覚えていたのは、私だけ？',
  '朝の列|白いカップ|取り違え|好きな味|予約席',
  '朝食の列で、澪がカップを二つ渡してくれた。|片方には、小さな角砂糖が添えてある。|あら。それ、私のぶん？|違うわね。砂糖が一つなら、あなたのだわ。|いつから覚えてたか、ですって？|最初の当直で、あなたが三つも入れてむせた日から。',
  '覚えていたのは、私だけ？','礼華はミルクを先に入れる|あの時の笑顔なら覚えてる',
  '……正解。|冷たいカップを温めるついでにね。|~澪が笑って、そっと席を外した。|じゃあ、明日はあなたが淹れて。|私は席を取っておくから。|窓際の、隣同士でいいわね？',
  'そんなところを、よく見ていたのね。|~向かいの澪が、堪えきれずに吹き出した。|ほら、澪にまで笑われてしまったわ。|……少し、こっちへ。|今度の顔は、あなたしか見えないでしょう？|これも、覚えておいて。','隣同士の朝|秘密の表情');
 add(1,'negative','pair','hangar','シャッターの外','OUT OF FRAME','16:28:10','格納庫連絡橋','撮る人も、写しましょう。',
  '記念撮影|レンズの奥|三人分|十秒前|小さな額縁',
  '帰還記念に一枚。セラにカメラを渡された。|ファインダーの中で、澪がこちらを指差す。|ちょっと待ってください。|撮る人も、写しましょう。|タイマーなら十秒あります。走れますよね？|あっ、もう押しちゃいました！',
  'こっち、空いてますよ！','澪の隣に飛び込む|後ろから二人の肩を抱く',
  '~駆け込んだ拍子に、澪と額がぶつかった。|痛っ……。あ、撮れちゃった。|~写真の中で、二人が同じ顔をしている。|もう一枚、撮り直しますか？|>この一枚がいい。|……私も。机に飾っていいですか？',
  '~肩に置いた手に、澪の指先が重なる。|今の、見えました？|>カメラには、たぶん。|あの、セラさんに渡すのは二枚目にしましょう。|一枚目は私と、あなたで一枚ずつ。|……約束ですよ。','お揃いの顔|一枚目の秘密');
 add(2,'lesson','pair','deck','敬礼の練習','AFTER HOURS','19:03:26','展望デッキ','笑ったら、もう一回ね。',
  '窓の反射|艦長のお手本|本番前|予行演習|明日の式典',
  '夜の展望デッキで、セラが何度も敬礼していた。|隣には腕を組んで見守る礼華がいる。|あっ、見つかった。|明日の式典、あたしが代表なんだって。|艦長のお手本、かっこよすぎてさ。|ちょっと客席の役、やってくんない？',
  '笑ったら、もう一回ね。','まっすぐ敬礼を返す|一人で盛大に拍手する',
  '~セラの背筋が、すっと伸びた。|……あれ。今、緊張しなかった。|~礼華が一つ頷いて、席を外す。|明日、どの辺に座る？|>最前列。|助かった。そこだけ見てやるよ。',
  'ちょっ、まだ終わってないって！|~礼華まで楽しそうに手を叩きだした。|もう。二人とも、最初っからね。|……ねえ、今ので分かった。|あたし、本番よりもさ。|終わったあと、あんたに褒めてほしいんだ。','最前列|拍手のあと');
 add(0,'fourth','breakfast','lounge','四つ目の椅子','A PLACE FOR YOU','08:10:32','艦内食堂','あなたの席、ここよ。',
  '朝食の匂い|三人の席|空の椅子|朝の習慣|次の当直',
  '遅番を終えて、食堂を素通りしようとした。|窓際のテーブルから、三人分の手が上がる。|あなたの席、ここよ。|セラがパンを守って、澪がコーヒーを替えて。|私？　私はずっと、椅子を押さえていたわ。|何度もほかの人に取られかけたのよ。',
  'お礼は、何にしてもらおうかしら。','明日は俺が席を取る|今日はゆっくり付き合うよ',
  'では、四人分をお願い。|……いえ、最初は二人分でいいわ。|>残りの二人は？|あの子たち、明日は遅番ですもの。|先に二人で、朝食にしましょう。|椅子の番も、一緒にね。',
  'そう。それがいちばん嬉しいわ。|~三人分の話が、ほとんど同時に始まった。|ちょっと待って。順番にしましょう。|セラ、澪、その次に私。|~最後を選んだ理由を、彼女は小声で付け足した。|……時間を気にせず話せるでしょう？','二人分の早起き|最後の順番');
 add(1,'orbit','stars','deck','星に送る手紙','LETTER TO A STAR','22:36:20','天測ドーム','届くころ、何をしてますか？',
  '消灯|夜のドーム|手紙|一年先|受信予約',
  '天測ドームの照明が落ち、星だけが残った。|窓に重なって、小さな封筒が明滅している。|一年後の自分に、手紙を書いてるんです。|ここ、毎年同じ日に同じ星が見えるんですよ。|一行だけ、一緒に書きませんか？|届くころ、私たち、何をしてますかね。',
  '未来の私に、ひと言だけ。','「今も隣にいるよ」|「窓の右側を見て」',
  '……それ、私が書きたかった言葉です。|~澪が画面の下半分を見せてくれた。|~まったく同じ一行が、すでにそこにあった。|消さないで、そのまま送ってください。|来年、二人で読むときに。|ちゃんと、声を合わせたいので。',
  '右側ですか？|~澪が右を向く。そこには俺がいる。|……ふふ。今、見ちゃいました。|>来年も、ここで待ってる。|じゃあ私、毎年送りますね。|一行だけの、待ち合わせ。','同じ一行|星の待ち合わせ');
 add(2,'horizon','sunrise','bay','夜明けを半分','HALF THE DAWN','04:58:03','外周展望路','今度はあたしが迎える番。',
  'まだ夜の街|待ち伏せ|地平線|朝の挨拶|最初の光',
  '夜勤明けの外周路。空の端だけが明るい。|手すりにもたれたセラが、眠そうに振り返る。|おかえり。……へへ、言えた。|いつも迎えに来てもらってばっかだから。|一番きれいな朝を見つけといたんだ。|もうちょいで、あの星の向こうから日が出るよ。',
  '……眠い？','日の出まで肩を貸すよ|半分ずつ見張ろう',
  'それ、あたしが言うつもりだったのに。|~言い終わる前に、肩に重みがかかった。|起こしてよ、絶対。|~水平線に、金色の線が走る。|……起きてるってば。|もうちょっと、寝たふりさせて。',
  'じゃあ、あたし右半分。|>俺は左。|~日の出は、ちょうど二人の真ん中だった。|ずるいなあ。どっちのものでもないや。|……ね、明日も同じ時間ね。|決着つくまで、付き合ってよ。','眠ったふり|引き分けの朝');
 // Volume II • shore leave
 add(0,'rain','rain','bay','傘の定員','UNDER ONE SKY','16:35:00','連絡桟橋','傘は一本、借りてきたわ。',
  '寄港|雨宿り|一本の傘|肩先|帰り道',
  '港に着いた途端、雨に降られた。|軒下の礼華が傘を広げる。|迎えに来てくれたの？|ちょうどよかった。|傘は一本、借りてきたわ。|ちょっと小さいけれど。',
  'どっちが持つ？','俺が持つよ|二人で持とう',
  'ありがとう。|……ちょっと、止まって。|あなた、右肩が濡れてる。|~礼華が俺の腕に腕を絡めた。|これで真ん中ね。|雨の日の歩幅、覚えておいて。','手がぶつかるわよ。|>重ねればいい。|あら。|~柄を握る指に、細い指が重なる。|次の角、左よ。|ええ、遠回りの方。','雨の歩幅|港を一周');
 add(0,'dance','waltz','lounge','靴音のワルツ','THREE STEPS','20:20:03','迎賓室','私がリードしても？',
  '閉宴|レコード|一曲|足元|三拍子',
  '宴が終わった広間に古いレコードの音。|窓の鏡に、踊る礼華が映っていた。|見てたの？|一曲も踊れなかったから。|挨拶ばかり、上手になって。|ねえ、相手をお願い。',
  '私がリードしても？','喜んで、艦長|一曲目は任せて',
  '姿勢を正して。|そう。肩の力を抜いて。|~三歩目で靴を踏んだ。|痛っ。……ふふ。|今日は何度でも間違えていいわ。|そのたび、最初から踊れるもの。','じゃあ、お願いするわ。|~差し出された手を取った。|意外。上手なのね。|>この日のために習った。|……待って。|頬が冷めるまで、振り向かないで。','三歩目の先生|秘密の練習');
 add(0,'ticket','duet','deck','切符の裏側','RETURN TICKET','09:08:44','港湾駅','帰りの時刻は空欄よ。',
  '始発|改札|行き先|空白|途中下車',
  '港の小さな駅で澪が切符を二枚くれた。|礼華は裏面の地図を指でたどった。|この線の先に、私の故郷があるの。|澪ったら、気を利かせて。|日没までは自由行動。|帰りの時刻は空欄よ。',
  'どこで降りましょう？','君が育った町で|海の見える駅で',
  '坂ばかりよ。|一本目の坂に、通った本屋があるわ。|二本目に、実家。|>二本目も登っていい？|……駅で花を買いましょう。|母は白い花が好きなの。','そこ、昔よく降りたわ。|~一両きりの電車が滑り込む。|船を数えてね。|いつか一隻、私のものにって。|あの頃の私に教えたい。|今日は隣に誰がいるか。','白い花|小さな艦長');
 add(0,'lost','scope','hall','落とし物','LOST AND FOUND','21:50:10','帰艦ロビー','あなたにしか返せないの。',
  '帰艦|呼び出し|手袋|忘れ物|右手',
  '帰艦ロビーに俺の名を呼ぶ放送が流れた。|窓口の中から礼華が白い手袋を振る。|隊員さん、落とし物よ。|右手だけ。|どこで落としたか覚えてる？|あなたにしか返せないの。',
  '最後に外したのは？','君の写真を撮った時|君の手を取った時',
  '正解。ベンチの下にあったわ。|それで、写真は？|~液晶を見せると、しばらく黙った。|私、こんな顔で笑ってたのね。|一枚、焼いてくれる？|あなたの方を見てる、これ。','そう、階段で。|~礼華がカウンター越しに手を出す。|では、あの時の続きを。|>ここ、段差ないけど。|知ってるわ。|理由はさっき使ってしまったの。','レンズの向こう|段差のない場所');
 add(1,'weather','rain','deck','雨音の標本','FIELD RECORDING','15:11:08','ドーム屋上','地球の雨、初めてです。',
  '予報|天窓|録音|雨粒|標本箱',
  '天窓に雨粒が落ち始めた。|澪が慌てて小さなマイクを取り出す。|地球の雨、初めてです。|天井の場所で音が違うんですよ。|こっちはガラス。こっちは鉄。|あと一つ、何にしましょう。',
  '聴かせてください。','傘を開く|手のひらで受ける',
  'わあ、近い。|これ、テントの中みたいです。|~二人でマイクを挟んだ。|あの、少し喋ってみてください。|>雨だな。|……はい。今日の音、これにします。','あんまり音、しませんね。|~澪の手のひらが隣に並ぶ。|でも、冷たい。|音に残せないこともあるんですね。|忘れちゃったら、もう一度。|同じ場所でお願いします。','雨だな|掌の気温');
 add(1,'radio','signal','bay','金曜の電波','REQUEST LINE','22:00:00','臨時放送室','一通だけ、お便りが。',
  '生放送|赤いランプ|一通|リクエスト|番組のあと',
  '澪の艦内ラジオ、最終回。|ガラス越しに俺の葉書が見えた。|一通だけ、お便りが。|毎週、同じ方からです。|今夜はご本人がそこにいるので。|マイク、お渡ししますね。',
  '最後のリクエストは？','来週もこの番組を|パーソナリティの歌を',
  'それは、あの……。|来週にはもう下船ですよ？|>電話なら、続けられる。|~赤いランプが消えた。|では次回、夜十時に。|リスナーさんは一人です。','……一番だけですよ。|~震えていた声が、だんだん澄んだ。|~最後の音に拍手が重なる。|あれ、放送終わってました？|>二番も聴きたい。|じゃあ、帰りながら。','予約放送|二番の歌詞');
 add(1,'mint','duet','lounge','ミントの午後','TWO SPOONS','14:31:40','港の喫茶店','半分ずつにしませんか。',
  '注文|大きな器|二本|ひと口|最後の実',
  '大きなパフェが運ばれてきた。|注文したセラは迎えの船に飛び乗った。|これ、どうしましょう。|溶けちゃいますね。|スプーン、二本ありますし。|半分ずつにしませんか。',
  'どっちから食べます？','向かい側から|隣に座ってから',
  '真ん中の線、守ってくださいね。|~途中で、澪のスプーンが線を越えた。|あ。|>越境だ。|……交渉を希望します。|このさくらんぼで、どうですか。','はい、どうぞ。|~澪が椅子を少しだけ寄せた。|あ、窓に二人とも映ってます。|なんだか……。|>デートみたいだ。|……みたい、なんですか？','甘い交渉|窓の中の二人');
 add(1,'map','map','hall','迷子の地図','YOU ARE HERE','18:09:25','旅客ターミナル','現在地、見つけました。',
  '人混み|着信|現在地|目印|待ち合わせ',
  '旅客ターミナルで澪とはぐれた。|通話の向こうから、同じ放送が聞こえる。|あっ、現在地、見つけました。|地図に青い点、あります？|私、そのすぐ横です。|……同じ地図、六つありますね。',
  '何か目印、ありませんか？','手を高く上げる|二人の曲を口笛で吹く',
  '見えました！|そのまま、そのまま。|~上げていた手に、ぱちんと手が触れた。|到着、です。|今度は、はぐれないように。|その手、下ろす前に貸してください。','二小節目、ちょっと違います。|~背後で正しい音が鳴った。|見つけました。|>いつからそこに？|……最初の音から。|最後まで聴きたかったので。','到着の合図|一音目');
 add(2,'coaster','scope','hangar','遊覧飛行','WINDOW SEAT','10:04:32','遊覧艇乗り場','今日はあたしもお客さん。',
  '休日|搭乗口|窓側|離陸|写真',
  '遊覧艇の列にセラが並んでいた。|手には二人分の搭乗券。|今日はあたしもお客さん。|操縦しなくていいんだぜ。|両手が空くって、すっごいな。|で、どっちに座る？',
  '窓側、いる？','君に譲る|二人でのぞこう',
  'やった！|~窓に額をくっつけ、街の名を挙げていく。|あ、今の撮った？|>撮ったよ。|……なんであたしばっか写ってんの。|一枚ちょうだい。','狭いぞー。|~機体が浮く。肩が触れた。|ね、いつもならこの辺で右旋回。|ほら、当たり！|……どうしよ。|操縦してる時より、どきどきする。','窓辺の一枚|右旋回');
 add(2,'squall','rain','bay','通り雨競走','RAIN CHECK','16:38:01','海岸通り','負けた方がアイスね。',
  '通り雨|白線|用意|ゴール|景品',
  '雨宿りの軒先で、セラが屈伸を始めた。|向こうの売店まで百歩ほど。|よし、あの看板まで競争！|負けた方がアイスね。|あたしが合図するよ。|位置について……。',
  'よーい！','合図と同時に走る|一緒に走ろうと手を出す',
  'ちょっ、速っ！|~看板に触れたのは、ほぼ同時だった。|判定は？|>引き分け。|じゃ、一本を二人で。|……あ、これ、折れないやつだ。','……それじゃ勝負できないじゃん。|~言いながら、セラは俺の手を握った。|じゃあルール変更。|相手は、あの雲！|>追いつけるか？|二人なら余裕っ！','一本勝負|雨雲を追って');
 add(2,'ribbon','duet','deck','青いリボン','LUCKY BLUE','11:25:51','船用品店','どこにつけたらいい？',
  'お守り|贈り物|鏡の前|結び目|青',
  '店を出る礼華がこちらに目配せした。|セラが青いリボンを持って立っている。|艦長がくれたんだ。|空の色はお守りになるって。|結ぶの、苦手なんだけどさ。|ちょっと手伝ってよ。',
  'どこにつけたらいい？','髪に結ぶ|手首に巻く',
  'あ、そこ、くすぐったい。|~鏡の中で目が合った。|……どう？|>振り向いてみて。|~金色の髪に、青い線が踊る。|明日も結んで。自分でほどくから。','もうちょいきつく。|うん、いい感じ。|~端を少し切って、俺の手首にも巻いた。|おそろい。|これで遠くからでもわかるだろ。|迎えに来てよね。','ほどく理由|青い目印');
 add(2,'firefly','waltz','bay','光の数え方','HARBOR LIGHTS','20:59:52','防波堤','十秒だけ、目閉じて。',
  '消灯|秒読み|夏の港|最初の色|帰り道',
  '祭りの終わりに、港中の照明が落ちた。|セラが肘で俺をつつく。|十秒だけ、目閉じて。|いいから。|合図したら、いっぺんに開けるよ。|三、二、一……。',
  'ほら、見えた？','海に映った花火を指す|セラの横顔を見る',
  '海の方、気づいた？|上と下、いっぺんに咲くんだ。|~白い大輪が二つ、夜を割る。|あっちがあたし。|こっちがあんた。|……近いな、最後の二つ。','見る方、逆！|>こっちにも映ってるよ。|どこにさ。|>君の目。|……ばか。|次の赤いのが上がるまで、見んな。','二つの花|赤の理由');
 // Volume III • homebound
 add(0,'log','signal','deck','航海日誌の嘘','LOG ENTRY','23:59:42','艦橋','本日も異常なし。……嘘ね。',
  '日付変更|報告|追記|一行|署名',
  '礼華が最後の航海日誌を読み返す。|一行だけ、カーソルが点滅していた。|本日も異常なし。……嘘ね。|私には大事件があったもの。|明日から、あなたの上官じゃなくなる。|何て書けばいいかしら。',
  '記録に残しても？','私信として預かる|俺も署名する',
  '宛先、わかってる？|>俺だろ。|正解。|~彼女は用紙を一枚折って渡した。|開封は明朝。|返事は、直接お願いね。','連名？|~礼華は入力欄を一つ増やした。|じゃあ、明朝九時。|桟橋に二名集合。|目的は……。|あなたが書いて。私はもう署名したわ。','朝の封書|二人の予定');
 add(0,'key','waltz','hall','小さな鍵','THE SPARE KEY','06:49:11','居住区','返せない鍵が一つ。',
  '引越し|鍵の束|真鍮|引き出し|中身',
  '私物の消えた居室で、鍵の音がした。|礼華が一本だけ掌に残す。|返せない鍵が一つ。|私の机の、一番下。|開けてもらえる？|両手が塞がってしまって。',
  '何が入っていた？','二人分のマグカップ|昔の乗艦証',
  '赤い方、あなたのよ。|>俺のは青だった。|最後に取り替えたの。|私が青を持って帰る。|……次の朝食で、返しましょう。|あなたの家で、いい？','初日の写真、ひどいでしょう。|笑う余裕なんてなくて。|>隣の俺もひどいな。|~二人の証明写真が並んでいた。|今度は一枚で済ませましょう。|ずっと、並んでいれば。','青を預けて|一枚の写真');
 add(0,'north','map','bay','北を指す針','TRUE NORTH','04:03:06','測位室','私、道に迷いたいの。',
  '古い道具|北極星|羅針盤|遠回り|朝市',
  '引き出しの底から古い羅針盤が出てきた。|針の向こうで礼華が笑った。|どこにいても北がわかる。|便利でしょう？|でも、明日だけは置いていくわ。|私、道に迷いたいの。',
  '地図を持たずに行ける？','手だけは離さないよ|朝市の匂いを追おう',
  'ええ。そこは譲れないわ。|~片手で羅針盤の蓋を閉じた。|右へ行きたくなったら、一回。|左なら二回、握って。|>三回は？|……立ち止まって、私を見て。','パンと、焼き林檎。|あそこは朝六時に開くわ。|>詳しいな。|……下調べだけ、少し。|本当はね。|二人で迷う口実が欲しかったの。','三回の合図|用意周到');
 add(0,'toast2','after','lounge','乾杯の続き','TO THE MORNING','08:00:00','艦長私室','約束、覚えていたのね。',
  '朝八時|ノック|名前|一杯|朝の挨拶',
  '朝八時。扉の前で彼女の名を呼ぶ。|昨日と同じように、鍵が先に開いた。|約束、覚えていたのね。|砂糖は、一つ。|今日はちゃんと、座って飲みましょう。|……まだ慣れないわ。',
  'もう一度、いい？','おはよう、礼華|先に呼んでほしい',
  'おはよう。|~カップが小さく触れ合う。|昨夜は、帰ってきたことに。|今朝は、これからのことに。|……乾杯。|明日も同じ時間でいい？','~礼華がテーブルに身を乗り出した。|~耳元で、俺の名前が聞こえた。|これなら、聞こえたでしょう？|>毎朝、頼めるか。|ふふ。|目覚ましは、もう必要ないわね。','明日も八時|名前で起こして');
 add(1,'snow','snow','bay','白い雑音','FIRST SNOW','05:30:17','受信室','窓の外も、真っ白です。',
  '静かな朝|ノイズ|窓辺|白い息|初雪',
  '受信機の雑音で目を覚ました。|窓の前に澪が立っている。|ごめんなさい、音量、戻し忘れて。|あの、見てください。|窓の外も、真っ白です。|雪って、音がしないんですね。',
  '窓に何か書きませんか？','二人の名前を書く|音符を一つ書く',
  'ちょっと、廊下から見えます！|~慌てて手を伸ばし、途中で止めた。|……消えるまで、見ててもいいですか。|>写真に残そうか。|はい。|一枚だけ、私にも。','それ、何の音ですか？|>今、聞こえた音。|~澪が小さく同じ高さで歌う。|じゃあ、次は私。|~曇った窓に音符が増えていく。|春までに、一曲にしましょう。','消える前に|窓の五線譜');
 add(1,'echo','signal','hangar','六秒の留守電','SIX SECONDS','01:12:46','回線交換室','消す前に、聴きますか？',
  '不在着信|六秒|深呼吸|送信|返信',
  '澪からの留守電が、六秒だけ残っていた。|本人が回線越しに言い訳を始める。|間違えて、押しちゃったんです。|えっと、無言のはずです。|たぶん。|……消す前に、聴きますか？',
  '本当に、聴くんですか？','一緒に再生する|今の声が聞きたい',
  '~衣擦れがして、息を吸う音。|~最後の一秒に小さく「好き」。|……たぶん、って言いました。|>返事、録って送るよ。|六秒で？|じゃあ私、何度も聴きます。','はい。……少しお待ちください。|~深呼吸が聞こえた。|好きです。|~六秒。俺の返事を待つ静寂。|……あの。|そっちも深呼吸、聞こえてますよ。','六秒の宝物|同じ深呼吸');
 add(1,'tide','map','deck','波の栞','SOUND ATLAS','13:28:30','海図室','どの海も、声が違います。',
  '海図|航跡|音の点|栞|新しい海',
  '古い海図の上に光る点が並ぶ。|一つ押すと、波の音が流れた。|寄った港で、一分ずつ録ったんです。|どの海も、声が違います。|お気に入りには、栞を挟めますよ。|ほら、ここと、ここ。',
  'どこに栞を挟みますか？','最初の港|まだ何もない沖合',
  'そこ、風がすごかったですよね。|~波に交じって、くしゃみが二つ。|ふふっ、誰のかわかります？|>俺と、君だ。|同じところに栞、二枚ですね。|重ねておきます。','そこには、まだ音がありませんよ？|>次はここに行こう。|……そっか。|未来にも、栞を挟めますね。|~青い点が一つ増えた。|マイク、二本持っていきます。','二枚の栞|予約席');
 add(1,'letter','stars','deck','一年後の窓','ONE YEAR LATER','22:36:20','天測ドーム','届きました、あの手紙。',
  '同じ時刻|窓の右|一年前|返事|来年',
  '一年ぶりの天測ドームで着信音が鳴る。|右隣で、澪が端末を開いた。|届きました、あの手紙。|一年前の私、すごく心配してます。|隣に、まだいますか、って。|写真を一枚、返したいです。',
  'どんな顔にします？','去年と同じ顔|思いきり笑おう',
  'では、少しだけ緊張してください。|~澪の肩がぴたりと触れた。|……あれ、自然にできました。|>俺も。|一年経っても、同じですね。|来年も試してみます？','はい、チーズ。|~二人とも目をつぶっていた。|あははっ。もう一枚……。|……ううん。これがいいです。|一年前の私が見たら、きっと。|安心して、眠れます。','変わらない距離|最高の失敗');
 add(2,'chalk','map','hangar','白線の先','THE LAST LAP','18:04:19','第十二格納庫','ここから先は、徒歩で。',
  '白線|地図|落書き|行き止まり|帰路',
  '格納庫の床に、白墨の線が続いている。|終点に座ったセラが俺を呼んだ。|今まで飛んだコース、全部描いてみた。|これで世界一周半。|で、ここから先は、徒歩で。|続き、描いてよ。',
  '最初の目的地は？','いつもの食堂|俺の家',
  '近っ！|~白墨で丸をつける。|何食べよっか。|>あの日と同じ、カレー。|……覚えてたんだ。|じゃ、今度も隣、空けとく。','……それ、どこ？|~セラに白墨を握らされた。|曲がり角、全部描いてよ。|一人でも行けるようにさ。|>迎えに行くよ。|知ってる。たまには驚かせたいんだ。','隣の席|抜き打ち訪問');
 add(2,'breath','snow','deck','息が重なる','WINTER ORBIT','06:06:12','屋外デッキ','空に雲、作れるぞ。',
  '冷気|白い息|深呼吸|風向き|手袋',
  '寒波の朝、デッキでセラが跳ねていた。|吐いた息が朝日にきらめく。|見て、空に雲、作れるぞ。|こんなの、すぐ消えちゃうけど。|二人なら、倍だな。|せーのでいこう。',
  '準備できた？','息を合わせる|手袋を片方渡す',
  'せーのっ！|~小さな雲が一つに重なった。|あ、そっち行った。|~追いかけて、二人同時に立ち止まる。|……近っ。|もう一回、この距離でやろうよ。','あんたも寒いだろ。|>だから片方。|……なるほど。|~セラが俺のポケットに手を入れる。|余った方は、ここ。|これで二人分、解決。','雲の行方|右のポケット');
 add(2,'badge','scope','hall','名札を外して','OFF THE CLOCK','17:29:55','到着ゲート','初めまして、って言って。',
  'ゲート|私服の人波|名札|自己紹介|約束',
  '到着ゲートでセラが名札を外す。|それを鞄の奥に大切にしまった。|これで、あたしもただの人。|あのさ、ちょっと付き合って。|そこで会ったばかりってことにして。|初めまして、って言って。',
  'あたし、セラ。あんたは？','名前を言って握手する|一目惚れしました',
  'へえ、いい名前じゃん。|~握った手が離れない。|休みの日、何してんの？|>君と出かける予定だ。|やるなあ。|じゃ、今日から休みにしよ。','早っ！|~セラは鞄で顔を隠した。|……いつから？|>本当の初対面から。|そっか。|あたしの方が三秒は早いね。','最初の休日|三秒差');
 add(2,'welcome','after','hangar','ただいまの先','HOME AGAIN','17:52:41','第十二格納庫','この続き、知ってる？',
  '夕陽|特等席|ただいま|帰る場所|明日',
  '夕陽に染まった、いつもの特等席。|セラが両手を大きく振っている。|おーい！|今度はちゃんと言えるよ。|ただいま。|……この続き、知ってる？',
  'いつものやつ、お願い。','おかえり、セラ|一緒に帰ろう',
  '……うん。|~セラが目を細め、息を吐いた。|何度聞いても、いいなあ。|もう飛ばない日もさ。|買い物とか、散歩とか。|帰ってきたら、毎回言ってよ。','それ、新しいな。|~俺の隣に、軽い足音が並んだ。|じゃ、途中でパン買ってさ。|明日の朝は、あたしが焼くよ。|>焦がすなよ。|見張ってて。ずっと隣で！','何度でも|明日のパン');
 const groups=cast.map((_,i)=>events.map((e,j)=>e.who===i?j:-1).filter(j=>j>=0));
 // A volume keeps the original three rows together. Appending stories does
 // not move the v0.2 selection to a different page or change any save IDs.
 const rowSize=4,order=[];
 for(let start=0;start<Math.max(...groups.map(g=>g.length));start+=rowSize)
   for(const group of groups)order.push(...group.slice(start,start+rowSize));
 const eid=s=>Number.isInteger(s.ev)&&events[s.ev]?.who===s.i?s.ev:s.i;
 const current=s=>events[eid(s)];
 const record=s=>s.records[eid(s)];
 const number=j=>groups[events[j].who].indexOf(j)+1;
 const pad=n=>String(n).padStart(2,'0');
 const stamp=t=>pad(floorSafe(t/60))+':'+pad(floorSafe(t%60));
 const floorSafe=x=>Math.floor(x+1e-7);
 const beat=t=>K(floorSafe(t/3),0,11);
 const caption=s=>{
  const story=current(s),n=beat(s.time),b=s.route??0;
  const speaker=n<6?(n<2?1:0):Number(story.speakers[b][n-6]);
  return {speaker:[cast[s.i].jp,'','あなた'][speaker],line:n<6?story.common[n]:story.branches[b][n-6]}
 };
 const defaults=()=>({motion:true,glow:true,dust:true,face:true,sound:false,manual:false});
 function create(saved={}){
   const fx=defaults();
   for(const k of Object.keys(fx))if(typeof saved?.fx?.[k]==='boolean')fx[k]=saved.fx[k];
   const records=events.map((e,i)=>{
    // The three v0.1 records were indexed by heroine. All later records use event IDs.
    const r=Array.isArray(saved?.records)?(i<3?saved.records[i]:null):saved?.records?.[e.id];
    return {last:r?.last===1?1:0,read:(r?.read|0)&3,star:!!r?.star}
   });
   const i=cast[saved?.i]&&Number.isInteger(saved.i)?saved.i:1;
   const picks=groups.map((g,k)=>g.find(j=>events[j].id===saved?.picks?.[k])??g[0]);
   return {fx,records,i,ev:picks[i],picks,view:0,filter:'all',origin:'menu',gridAge:1,screen:'menu',time:0,route:null,
    paused:false,clean:false,age:0,t:0,px:0,py:0,hot:'',from:null,transition:'',delay:0,pick:0}
 }
 const persist=s=>JSON.stringify({i:s.i,picks:s.picks.map(j=>events[j].id),
   records:Object.fromEntries(events.map((e,j)=>[e.id,s.records[j]])),fx:s.fx});
 const filters=['all','hero0','hero1','hero2','star','unread'];
 function visible(s,f=s.filter){
  if(f==='star')return order.filter(j=>s.records[j].star);
  if(f==='unread')return order.filter(j=>s.records[j].read!==3);
  return f==='all'?order:groups[+f[4]]||order
 }
 function assign(s,j){
   if(!events[j])return;
   s.i=events[j].who;s.ev=j;s.picks=[...s.picks];s.picks[s.i]=j;s.time=0;s.hot='';s.slot=null
 }
 function focus(s,j){
   if(s.screen!=='grid'||!visible(s).includes(j))return;
   assign(s,j)
 }
 function filter(s,f){
   if(s.screen!=='grid'||!filters.includes(f)||s.filter===f)return;
   s.filter=f;s.hot='';s.gridAge=0;
   const rows=visible(s),pref=f.startsWith('hero')?s.picks[+f[4]]:eid(s);
   if(rows.length)assign(s,rows.includes(pref)?pref:rows[0])
 }
 function normalize(s){
   const rows=visible(s);
   if(!rows.includes(eid(s))&&rows.length)assign(s,rows[K(s.originCursor||0,0,rows.length-1)])
 }
 function bookmark(s,j=eid(s)){
   if(!events[j])return;
   const before=visible(s).indexOf(j);
   s.records[j].star=!s.records[j].star;
   if(s.screen==='grid'&&s.filter==='star'){
    const rows=visible(s);
    if(rows.length&&!rows.includes(eid(s)))assign(s,rows[K(before,0,rows.length-1)]);
    s.hot='';s.gridAge=0
   }
 }
 function browse(s,grid=s.screen!=='grid',j=eid(s)){
   if(!['menu','grid'].includes(s.screen)||!events[j])return;
   if(grid&&!visible(s).includes(j))s.filter=s.filter.startsWith('hero')?'hero'+events[j].who:'all';
   if(!grid&&s.screen==='grid'&&!visible(s).includes(j))s.filter='all';
   assign(s,j);s.from=null;s.transition='';s.delay=0;s.screen=grid?'grid':'menu';
   s.age=2;s.gridAge=1;
   if(!s.fx.motion)s.view=grid?1:0
 }
 function eventStep(s,dir){
   if(s.screen!=='menu')return;
   const g=groups[s.i],j=g[wrap(g.indexOf(eid(s))+dir,g.length)];
   change(s,'menu','swap');assign(s,j)
 }
 const pageLag=(dir,cols,col,row)=>(dir>0?col:cols-1-col)*28+row*16;
 function positions(s,mobile){
   const rows=visible(s),size=s.filter.startsWith('hero')?rowSize:mobile?6:12;
   const n=Math.min(size,rows.length),cols=mobile?2:n<=4?2:n<=6?3:4;
   const cursor=Math.max(0,rows.indexOf(eid(s))),page=Math.floor(cursor/size);
   return {rows,page,cursor,cols,pages:Math.ceil(rows.length/size),size,items:rows.slice(page*size,(page+1)*size)}
 }
 // Keep a preferred slot on a short last page, so going straight back
 // returns to the same row and column. Ordinary focus changes reset it.
 function pageTo(s,index,mobile=false){
   if(s.screen!=='grid'||!Number.isInteger(index))return false;
   const g=positions(s,mobile);
   if(index<0||index>=g.pages||index===g.page)return false;
   const pos=s.slot?.size===g.size?s.slot.pos:g.cursor%g.size;
   assign(s,g.rows[Math.min(g.rows.length-1,index*g.size+pos)]);
   s.slot={size:g.size,pos};s.gridAge=1;
   return true
 }
 function navigate(s,d,mobile=false){
   if(s.screen!=='grid')return;
   const {rows,page,cursor,cols,pages}=positions(s,mobile);
   if(!rows.length)return;
   const offset={left:-1,right:1,up:-cols,down:cols}[d];
   let j=cursor;
   if(offset)j=wrap(cursor+offset,rows.length);
   else if(pages>1&&['prev','next'].includes(d))return pageTo(s,wrap(page+(d==='next'?1:-1),pages),mobile);
   if(j!==cursor)focus(s,rows[j])
 }
 function change(s,screen,transition=''){
  s.from={...s,from:null};s.transition=s.fx.motion?transition:'';
  s.age=0;s.screen=screen;s.clean=false;s.hot='';
  s.delay=({swap:.37,play:.48,reply:.26,rewind:.65,close:.35,end:.3})[s.transition]||0;
 }
 function select(s,i){
   if(s.screen==='grid')return filter(s,'hero'+wrap(i));
   if(i===s.i||s.screen!=='menu')return;
   change(s,'menu','swap');assign(s,s.picks[wrap(i)])
 }
 function menu(s){
   change(s,s.origin==='grid'?'grid':'menu','close');
   s.route=null;s.paused=false;s.time=0;s.jump=null;s.view=s.screen==='grid'?1:0;
   if(s.screen==='grid')normalize(s)
 }
 function choose(s,b){
  if(s.screen!=='choice'||![0,1].includes(b))return;
  change(s,'play','reply');record(s).last=s.route=b;s.time=s.jump||gate;s.jump=null;s.paused=false
 }
 function routeStart(s,b){
   if(s.screen!=='menu'||![0,1].includes(b))return;
   s.origin='menu';
   change(s,'play','play');record(s).last=s.route=b;s.time=gate;
   s.jump=null;s.paused=false
 }
 function rewind(s,jump=null,back=true){
   const alt=s.route!=null;
   change(s,'choice',back?'rewind':'reply');s.time=gate;s.route=null;
   s.jump=jump;s.pick=alt?1-record(s).last:record(s).last;s.paused=true
 }
 function start(s,n=0){
   s.origin=s.screen==='grid'?'grid':'menu';
   if(s.origin==='grid')s.originCursor=visible(s).indexOf(eid(s));
   if(n>=gate){s.route=null;rewind(s,K(n,gate,duration-.01),false);return}
   change(s,'play','play');s.route=null;s.jump=null;s.time=K(n,0,gate);s.paused=false
 }
 // Scrubbing across an unanswered choice is blocked. Never mark read on seeking.
 function seek(s,t){
  if(s.screen!=='play')return;
  s.time=K(t,0,duration-.01);
  if(s.time<gate)s.route=null;
  else if(s.route===null)rewind(s,s.time,false)
 }
 function finish(s){
   if(s.route===null)return rewind(s);
   s.time=duration;record(s).read|=1<<s.route;
   change(s,'end','end');s.paused=true;s.pick=0
 }
 function skip(s,dir){
  if(s.screen!=='play')return;
  const t=(beat(s.time)+dir)*3;
  if(t>=duration)return finish(s);
  if(s.time>=gate&&t<gate)return rewind(s);
  seek(s,t);if(s.fx.manual&&s.screen==='play')s.paused=false
 }
 const switchSeconds=.68;
 const moving=s=>(s.screen==='menu'&&s.view>0)||(s.screen==='grid'&&s.view<1);
 // Only view switches bypass the existing idle and playback cadence.
 const needsFrame=(s,elapsed,dirty)=>dirty||moving(s)||elapsed>=(s.transition?12:28);
 function tick(s,dt){
   const prev=Math.max(0,s.age-s.delay);
   s.age+=dt;s.t+=dt;s.gridAge+=dt;
   if(s.screen==='menu'||s.screen==='grid'){
     const g=s.screen==='grid'?1:0;
     s.view=s.fx.motion?K(s.view+(g?1:-1)*dt/switchSeconds):g
   }
   if(s.age>=s.delay){s.transition='';s.from=null}
   if(s.screen!=='play'||s.paused||s.transition)return;
   const next=s.time+(s.age-s.delay-prev);
   const edge=(Math.floor(s.time/3)+1)*3;
   if(s.fx.manual&&next+1e-7>=edge){s.time=edge-.001;s.paused=true;return}
   if(s.time<gate&&next>=gate)return rewind(s,null,false);
   if(next>=duration)return finish(s);
   s.time=next
 }
 return {K,S,M,E,band,TAU,wrap,cast,stories,duration,gate,chapters,stamp,beat,caption,
  events,groups,order,eid,current,record,number,filters,visible,focus,filter,browse,eventStep,positions,pageLag,pageTo,navigate,bookmark,
  create,persist,defaults,select,start,menu,routeStart,rewind,choose,seek,finish,skip,moving,needsFrame,tick,switchSeconds}
})();
if(typeof module!=='undefined')module.exports=Memory;

function makePainter(canvas,art,surface){
 const {K,S,M,E,band,TAU,wrap,cast,stories,duration,chapters,gate,stamp,beat,caption}=Memory;
 const {sin,cos,max,min,abs,round,floor,PI,pow,exp}=Math;
 const ink='#030914',ice='#9eeeff',fog='#b6cddd',white='#f6fbff';
 const mono='"DM Mono",monospace',bar='Barlow,sans-serif',eng='Inter,sans-serif',jp='"Yu Gothic","Hiragino Sans","Noto Sans CJK JP",sans-serif',serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';
 let c=canvas.getContext('2d',{alpha:false});
 let W,H,X,Y,mobile,s,fx,t,hero,hue,idx,hits,hot;
 const save=fn=>{c.save();fn();c.restore()};
 const a=(op,fn,blend)=>{if(op<.001)return;c.save();c.globalAlpha*=K(op);if(blend)c.globalCompositeOperation=blend;fn();c.restore()};
 const at=(x,y,fn,sx=1,sy=sx,r=0)=>save(()=>{c.translate(x,y);if(r)c.rotate(r);c.scale(sx,sy);fn()});
 const rect=(x,y,w,h,fill)=>{c.fillStyle=fill;c.fillRect(x,y,w,h)};
 const path=(points,fill,width=0,closed=false)=>{c.beginPath();for(const p of points)c.lineTo(p[0],p[1]);if(closed)c.closePath();if(width){c.strokeStyle=fill;c.lineWidth=width;c.stroke()}else{c.fillStyle=fill;c.fill()}};
 const line=(x,y,xx,yy,col,w=1)=>path([[x,y],[xx,yy]],col,w);
 const grad=(x,y,x1,y1,...stops)=>{let g=c.createLinearGradient(x,y,x1,y1);for(const [k,col] of stops)g.addColorStop(k,col);return g};
 const bevel=(x,y,b,h,d)=>[[x+d,y],[x+b,y],[x+b,y+h-d],[x+b-d,y+h],[x,y+h],[x,y+d]];
 const clip=(pts,fn)=>save(()=>{c.beginPath();for(let p of pts)c.lineTo(...p);c.closePath();c.clip();fn()});
 const dot=(x,y,r,col,width=0,left=0,right=TAU)=>{c.beginPath();c.arc(x,y,r,left,right);if(width){c.lineWidth=width;c.strokeStyle=col;c.stroke()}else{c.fillStyle=col;c.fill()}};
 const txt=(str,x,y,size,col=white,font=jp,sp=0,align="left",wt=font===mono?400:700)=>{
    c.font=wt+' '+size+'px '+font;c.textBaseline="middle";c.fillStyle=col;c.textAlign=align;
    if(sp)c.letterSpacing=sp+'px';c.fillText(str,x+(align==='center'?sp/2:align==='right'?sp:0),y);if(sp)c.letterSpacing='0px'
 };
 const cross=(x,y,r,col,w=1)=>{line(x-r,y,x+r,y,col,w);line(x,y-r,x,y+r,col,w)};
 const diamond=(x,y,b,col,w=0)=>path([[x-b,y],[x,y-b],[x+b,y],[x,y+b]],col,w,true);
 const star=(x,y,r,col)=>path([[x-r,y],[x-r*.16,y-r*.16],[x,y-r*1.45],[x+r*.16,y-r*.16],[x+r,y],[x+r*.16,y+r*.16],[x,y+r*1.45],[x-r*.16,y+r*.16]],col);
 const glows=new Map();
 function light(x,y,w,h,col,op){
  if(!fx.glow||op<=0)return;
  let q=glows.get(col);
  if(!q){q=surface(256,256);let ctx=q.getContext('2d'),g=ctx.createRadialGradient(128,128,0,128,128,128);
   for(const [p,k] of [[0,'ff'],[.12,'ac'],[.35,'45'],[.66,'11'],[1,'00']])g.addColorStop(p,col+k);
   ctx.fillStyle=g;ctx.fillRect(0,0,256,256);glows.set(col,q)}
  a(op,()=>c.drawImage(q,x-w,y-h,2*w,2*h),'lighter')
 }
 function flare(x,y,width,col,str=1){
  if(!fx.glow)return;
  a(str,()=>{light(x,y,width,width*.052,col,.76);light(x,y,width*.19,width*.2,col,.6);
   line(x-width,y,x+width,y,grad(x-width,y,x+width,y,[0,col+'00'],[.5,white],[1,col+'00']),1.6);
   star(x,y,min(7,width*.045),white)},'lighter')
 }
 function hit(id,name,x,y,w,h,op=1){
   const x0=max(0,x),y0=max(0,y),w0=min(W,x+w)-x0,h0=min(H,y+h)-y0;
   if(w0>2&&h0>2)hits.push({id,name,x:x0,y:y0,w:w0,h:h0})
 }
 function four(x,y,w,h,d,col,th=2){
  for(let k of [-1,1])for(let z of [-1,1]){
   const b=x+k*w/2,l=y+z*h/2;path([[b-k*d,l],[b,l],[b,l-z*d]],col,th)
  }
 }
 // Sprite deltas are feathered once in original source coordinates.
 const regions=[[824,110],[724,148],[524,100]];
 const patch=[null,null,null];
 function alternate(i){
  if(patch[i])return patch[i];
  const pic=art[cast[i].id+'-b'];if(!pic)return null;
  let w=pic.width,h=pic.height,q=surface(w,h),m=q.getContext('2d');m.drawImage(pic,0,0);m.globalCompositeOperation='destination-in';
  for(const vertical of [false,true]){
   let g=m.createLinearGradient(0,0,vertical?0:w,vertical?h:0);
   for(const [z,col] of [[0,'transparent'],[.093,'black'],[.91,'black'],[1,'transparent']])g.addColorStop(z,col);
   m.fillStyle=g;m.fillRect(0,0,w,h)
  }
  patch[i]=q;return q
 }
 const faces=[
  {x:537,eye:[373,264,312,132],mouth:[478,421,154,79]},
  {x:508,eye:[323,298,362,142],mouth:[463,447,140,99]},
  {x:463,eye:[312,276,300,147],mouth:[416,412,152,111]}];
 for(const [i,v] of faces.entries()){
  for(const key of ['eye','mouth']){
   const [x,y,w,h]=v[key],can=surface(w,h),m=can.getContext('2d');
   m.drawImage(art[cast[i].id+'-smile'],x,y,w,h,0,0,w,h);
   m.globalCompositeOperation='destination-in';
   for(let j=0;j<2;j++){
    const g=m.createLinearGradient(0,0,j?0:w,j?h:0);
    for(const [u,color] of [[0,'transparent'],[.14,'black'],[.86,'black'],[1,'transparent']])g.addColorStop(u,color);
    m.fillStyle=g;m.fillRect(0,0,w,h)
   }
   v[key+'Patch']=can
  }
 }
 function actor(i,x,y,k,smile=0,blink=0){
  const f=faces[i];
  at(x-k*f.x,y,()=>{
   c.drawImage(art[cast[i].id+'-portrait'],0,0);
   a(max(blink,smile),()=>c.drawImage(f.eyePatch,...f.eye.slice(0,2)));
   a(smile,()=>c.drawImage(f.mouthPatch,...f.mouth.slice(0,2)))
  },k)
 }
 const sceneOf=()=>current(s).bg;
 // Keep both versions registered even while the camera tracks the subject.
 function still(i,x,y,w,h,zoom=1,ax=.5,ay=.3,mix=0){
  const info=cast[i],pic=art[info.id],k=max(w/pic.width,h/pic.height)*zoom;
  const dx=K(w*ax-pic.width*info.eye[0]*k,w-pic.width*k,0)+x;
  const dy=K(h*ay-pic.height*info.eye[1]*k,h-pic.height*k,0)+y;
  at(dx,dy,()=>{
    c.drawImage(pic,0,0);
    if(mix>.001)a(mix,()=>c.drawImage(alternate(i),...regions[i]))
  },k);
  return [dx+pic.width*info.eye[0]*k,dy+pic.height*info.eye[1]*k,k]
 }
 function bg(name,w,h,zoom=1,ax=.5){
   const p=art[name],k=max(w/p.width,h/p.height)*zoom;
   c.drawImage(p,(w-p.width*k)*ax,(h-p.height*k)*.5,p.width*k,p.height*k)
 }
 let seed=9031;function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 const stars=Array.from({length:149},()=>[rand(),rand(),rand(),rand()]);
 function dust(){
  if(!fx.dust)return;
  for(const [u,v,w,q] of stars){
   const b=(u*W+50*sin(t*.12+q*54)+W)%W,d=(v*H-t*(4+w*10)%H+H)%H;
   const op=.18+.16*cos(q*14+t*1.6);
   if(b>W*.49&&b<W*.84&&d<H*.55)continue;
   if(w>.90)light(b,d,q*24+7,q*24+7,hue,op*.55);
   a(op,()=>dot(b,d,.7+2*w*w,white))
  }
 }
 function icon(which,x,y,k,col){
  at(x,y,()=>{
   const l=(...p)=>path(p,col,1.9);
   if(which==='play')path([[-7,-10],[9,0],[-7,10]],col);
   if(which==='pause')for(let n of [-6,1])rect(n,-9,5,18,col);
   if(which==='skip'||which==='prev'||which==='rewind'){
    at(0,0,()=>{
     path([[-9,-9],[3,0],[-9,9]],col);
     if(which==='rewind')path([[1,-9],[12,0],[1,9]],col);
     else rect(5,-9,2.6,18,col)
    },which==='skip'?1:-1,1)
   }
   if(which==='sound'||which==='mute'){
    for(let n=-2;n<=2;n++){let h=which==='sound'?5+3.8*cos(t*5+n*1.68):[2,4,7,4,2][n+2];rect(n*4-1,-h,2,h*2,col)}
    if(which==='mute')l([-10,10],[10,-10])
   }
   if(which==='full')four(0,0,19,17,6,col,2);
   if(which==='settings'){
    for(let n=-1;n<=1;n++){let y=n*7,x=n?4:-4;line(-10,y,x-3,y,col,1.6);line(x+3,y,10,y,col,1.6);dot(x,y,2.5,col,1.6)}
   }
   if(which==='back')l([-8,0],[11,0]),l([-1,-8],[-9,0],[-1,8]);
   if(which==='hide'){path([[-11,0],[-6,-5],[0,-7],[6,-5],[11,0],[6,5],[0,7],[-6,5]],col,1.7,true);dot(0,0,3,col)}
   if(which==='mark'||which==='saved')path([[-7,-10],[7,-10],[7,10],[0,5],[-7,10]],col,which==='mark'?1.6:0,true)
  },k)
 }
 const on=id=>s.hot===id;
 function control(id,name,which,x,y,r=28,color=white){
  if(on(id)){light(x,y,58,44,hue,.33);four(x,y,2*r-8,2*r-8,6,hue,1.4)}
  icon(which,x,y,r/24,on(id)?hue:color);hit(id,name,x-r,y-r,r*2,r*2)
 }
 function tools(){
  let p=mobile?86:64,b=mobile?W-72:W-82,y=mobile?68:51;
  control('sound',fx.sound?'消音':'音をオン',fx.sound?'sound':'mute',b-p*2,y,p/2);
  control('settings','回想設定','settings',b-p,y,p/2);
  control('full','全画面','full',b,y,p/2)
 }
 function spectrum(x,y,w,fill=0,scale=1,marks=false){
  const n=floor(w/4.4);
  line(x,y,x+w,y,hue+'60');
  for(let i=0;i<n;i++){
    let u=i/n,z=u*117;
    let h=(1.3+pow(abs(sin(z*.37+1)*.42+.52*cos(2.4*z)+.14*sin(33*z)),2)*18+
      6*abs(sin(z*7))**8)*scale;
    let f=1-S(abs(fill-u),0,.026);h*=1+.37*f;
    rect(x+w*u,y-h,2.15,2*h,u<fill?hue:f>.2?white:'#9ec3db7f')
  }
  if(marks)for(let j of chapters){
    let p=x+w*j/duration;
    diamond(p,y,6,ink);diamond(p,y,5,j===gate?'#ffbc86':white,1.5)
  }
  const pos=x+w*fill;rect(pos-1.2,y-22*scale,2.4,44*scale,white);flare(pos,y,52,hue,.65)
 }
 const portrait=(im,px,py,w,h,i)=>clip([[px,py],[px+w,py],[px+w,py+h],[px,py+h]],()=>{
   const v=faces[i],k=w/560;at(px+w*.5-v.x*k,py+h*.45-(v.eye[1]+v.eye[3]*.5)*k,()=>c.drawImage(im,0,0),k)
 });
 function moveLabel(str,x,y,h,color,font,tracking,op){
   for(let j=0;j<str.length;j++){
    const z=E(op*1.42-j*.048);
    a(z,()=>txt(str[j],x+j*(h+tracking),y+19*(1-z),h,color,font,0,'left',500))
   }
 }

 // A shared camera for the episode, its card and the selected artwork in flight.
 const {events,eid,current,number,positions}=Memory;
 const num=j=>String(j).padStart(2,'0');
 // Motifs for the new episodes. Draw in shot coordinates so the page,
 // portrait view and replay keep the same visual cues at every aspect.
 function ambience(kind,w,h,unit,col,j){
   const flow=fx.motion?t:0;
   if(kind==='rain'||kind==='snow'){
     const rain=kind==='rain';
     rect(0,0,w,h,grad(0,0,0,h,[0,rain?'#08396869':'#7ac8ee44'],[.54,'#0525510d'],[1,'#0c275b3a']));
     light(.15*w,.35*h,.54*w,.48*h,'#78d8ff',.32);
     for(const [u,v,k,p] of stars){
       const x=((u+j*.117+1-flow*(rain?.012:.006)%1)%1)*w;
       const y=((v+flow*(rain?.22:.033)*(1+p))%1)*h;
       if(x>.31*w&&x<.76*w&&y<h*.6)continue;
       if(rain){
         const len=(k*30+12)*unit;
         line(x,y,x-len*.3,y+len,'#b8e8ff6d',unit*(1.1+p*1.1))
       }else{
         dot(x,y,(1.1+k*k*4)*unit,'#eefaffc4');
         if(k>.92)light(x,y,unit*26,unit*26,white,.42)
       }
     }
   }else if(kind==='waltz'){
     const warm='#ffb16c';
     rect(0,0,w,h,grad(0,0,w,h,[0,'#ff97594a'],[.43,'#f78b6609'],[1,'#4b13344b']));
     light(w*.08,h*.35,w*.66,h*.69,warm,.46);
     for(let n=0;n<53;n++){
       const [u,v,k,p]=stars[n],x=u*w,y=((v+1-flow*.013%1)%1)*h,r=unit*(3+25*k*k);
       if(x>w*.32&&x<w*.74)continue;
       dot(x,y,r,'#ffca7c40');dot(x,y,r,warm+'71',unit*1.4);
       if(p>.63)light(x,y,r*3,r*3,warm,.38)
     }
   }else if(kind==='map'){
     const xx=w*.19,yy=h*.41,r=min(w,h)*.26;
     light(xx,yy,r*2,r*2,col,.21);
     for(let i=1;i<=4;i++)dot(xx,yy,r*i/3,col+'93',unit*1.2);
     for(let i=0;i<24;i++){
       const a=i*TAU/24+flow*.08;
       line(xx+cos(a)*r,yy+sin(a)*r,xx+cos(a)*r*1.06,yy+sin(a)*r*1.06,white+'ad',1.6*unit)
     }
     path([[-10,yy+.49*r],[xx-.38*r,yy+.49*r],[xx,yy],[xx+.68*r,yy-.43*r],[xx+.68*r,0]],col,3*unit);
     for(const [x,y] of [[xx,yy],[xx+.68*r,yy-.43*r]]){
       light(x,y,r*.29,r*.28,col,.65);diamond(x,y,r*.044,white)
     }
   }else if(kind==='scope'){
     const d=min(w,h);
     four(w*.5,h*.48,w-d*.18,h*.79,d*.055,white+'cb',3*unit);
     dot(w*.15,h*.215,10*unit,'#ff676e');
     if(w>h*1.4)txt('REC',w*.15+23*unit,h*.215,25*unit,white,mono,2*unit);
     for(let i=0;i<23;i++)rect(w*.15+unit*i*8,h*.72,2*unit,(i%5?9:18)*unit,'#f1f5ffa6')
   }else if(kind==='signal'){
     const y=h*.51;
     line(0,y,w*.39,y,col+'70',unit);
     for(let i=0;i<54;i++){
       const x=w*(.039+i*.0053),b=h*(.007+.13*abs(sin(i*.545+flow*2))*sin(i*.12)**2);
       rect(x,y-b,w*.0028,2*b,col+'d1')
     }
     light(.2*w,y,w*.24,h*.12,col,.2)
   }
 }
 function shot(j,x,y,w,h,z=1,ax=.56,ay=.3,mix=0,cover=false){
   const e=events[j],i=e.who,col=cast[i].color;
   if(e.kind==='after')return still(i,x,y,w,h,z*1.18,ax+.03,ay,fx.face?1-mix*.66:0);
   if(e.kind==='cg')return still(i,x,y,w,h,z,ax,ay,mix);
   let eye;
   at(x,y,()=>{
    const unit=max(w/1600,h/900),narrow=w<h*1.16;
    const duo=e.kind==='pair'||e.kind==='duet',call=e.kind==='call';
    if(e.kind==='breakfast'||e.kind==='sunrise'){
     const sunrise=e.kind==='sunrise',im=art[sunrise?'sun':'coffee'];
     const k=max(w/im.width,h/im.height)*(sunrise?z:min(z,1.33));
     const fw=im.width*k,fh=im.height*k;
     const tx=sunrise?.741:.226,ty=sunrise?.261:.24;
     let dx=K(ax*w-tx*fw,w-fw,0);
     if(!sunrise&&!narrow&&(cover||ax>.69)){
       bg('lounge',w,h,1.23);
       dx=w*(ax>.69?.448:.255);
       rect(0,0,dx,h,grad(0,0,dx,0,[0,'#02091522'],[1,ink]))
     }
     const dy=K(ay*h-ty*fh,h-fh,0);
     c.drawImage(im,dx,dy,fw,fh);
     if(dx>1)rect(dx,0,w*.175,h,grad(dx,0,dx+w*.175,0,[0,ink],[1,'#03091400']));
     eye=[x+dx+fw*tx,y+dy+fh*ty,k];return
    }
    bg(e.bg,w,h,1+max(z-1,0)*.35,ax);
    if(duo||call)rect(0,0,w,h,'#08112a25');
    if(e.kind==='stars'){
     const x0=w*(narrow?.26:.3),y0=h*.27;
     if(e.id==='letter')light(w*.16,h*.24,w*.54,h*.56,'#e1abff',.44);
     for(let a0=0;a0<3;a0++)dot(x0,y0,w*(.072+.027*a0),col+'7f',unit*1.6,-.52,4.96-a0*.53);
     star(x0,y0,19*unit,white);light(x0,y0,120*unit,120*unit,col,.54);
     for(let n=0;n<52;n++){
       const [u,v,l]=stars[n];if(v>.41)continue;
       star(w*u,v*h,(1.5+l*2.7)*unit,white)
     }
    }
    const full=duo&&z<1.22;
    const ax2=full?(narrow?.678:cover?.736:.684):call?ax:ax+.065;
    let hx=w*ax2,hy=h*(full?.265:call?ay+.035:ay+.04);
    if(narrow)hy=max(h*.264,hy);
    if(e.kind==='scope'||e.kind==='signal')hx+=w*.046;
    const size=(e.kind==='rain'?1.22:e.kind==='scope'?1.15:e.kind==='waltz'?.86:e.kind==='map'?1.06:1)*(full?(narrow?.49:cover?.81:.92):call?(narrow?.89:1.21):.94)*z*unit;
    if(duo){
      const partner=(i+1)%3,p=faces[partner];
      const bs=size*(full?.91:.76),xx=hx-(narrow?w*.39:unit*(cover?441:535)*z);
      actor(partner,xx,hy+.058*h-(p.eye[1]+p.eye[3]*.5)*bs,bs,full?.06:0,0)
    }
    const f=faces[i];
    actor(i,hx,hy-(f.eye[1]+f.eye[3]*.5)*size,size,fx.face?mix:0,0);
    ambience(e.kind,w,h,unit,col,j);
    eye=[x+hx,y+hy,size];
    if(call){
      const m=min(w/1600,h/900);
      four(hx,hy+unit*48,min(w*.62,670*size),min(h*.61,476*size),42*m,col+'b5',4*m);
      if(!narrow&&!cover&&ax<.69){
        const xx=w*.117,yy=h*.434;
        rect(xx,yy-12*m,11*m,28*m,col);
        txt('PRIVATE LINE',xx+26*m,yy,42*m,white,bar,4*m);
        txt('CH  0'+(i+1),xx,yy+47*m,27*m,col,mono,4*m);
        for(let l=0;l<28;l++){
          const a0=(4+19*abs(sin(l*.34)*cos(l*1.32)))*m;
          rect(xx+l*8*m,yy+114*m-a0,4*m,2*a0,col)
        }
      }
      rect(0,0,w,h,grad(0,0,w,0,[0,col+'2b'],[.47,col+'00'],[1,col+'20']));
    }
   });
   return eye
 }
 function menuArea(j){
   const e=events[j],bot=mobile?H-620:716;
   let x=mobile?0:(e.kind==='breakfast'?.28:e.kind==='cg'?[.18,.2,.31][e.who]:.19)*W;
   return {x,y:0,w:W-x,h:bot}
 }
 function menuImage(j,box,ratio=0){
   const {x,y,w,h}=box;
   const top=mobile?M(165,0,S(H,1500,1950))*(1-ratio):0;
   const dy=top-30*(1-ratio),hh=h+(mobile?52:49)*(1-ratio)-top*.73;
   const z=(1+(fx.motion?.013*sin(t*.66)+.006:0))*(mobile?1.05:1.08);
   let point;
   clip(bevel(x,y,w,h,ratio*10),()=>{
    rect(x,y,w,h,ink);
    point=shot(j,x,y+dy,w,hh,M(z,1,ratio),M(mobile?.53+s.px*.018:.625+s.px*.014,.52,ratio),
      M(mobile?.345:.372+s.py*.01,.343,ratio),0,ratio<.5)
   });
   return point
 }

 function signature(x,y,k){
  at(x,y,()=>{
    at(20,-2,()=>{
      for(let j=0;j<2;j++)dot(0,0,22,hue,2.4,j*PI+.3,j*PI+2.74);
      for(let n of [-1,1])path([[n*5-6,0],[n*5+4,-8],[n*5+4,8]],white);
      star(20,-10,4,hue)
    });
    save(()=>{c.transform(1,0,-.14,1,0,0);txt('RETRACE',57,-10,32,white,eng,4)});
    txt('ASTER  /  MEMORY THEATER',56,16,12.5,hue,mono,1.45)
  },k)
 }
 function tabs(){
   const y=mobile?177:51,b=mobile?264:223,hh=mobile?84:64;
   cast.forEach((p,i)=>{
    let x=X+(i-1)*b-b/2+(mobile?0:-120),id='hero'+i,z=i===idx,focus=z||on(id),h=p.color;
    let f=bevel(x+4,y-hh*.5,b-9,hh,10);
    if(focus)path(f,grad(x,y-hh*.5,x,y+hh*.5,[0,h+'05'],[1,h+'32']));
    let x0=x+10,w=mobile?78:68;
    a(focus?1:.74,()=>clip([[x0+12,y-hh*.42],[x0+w+12,y-hh*.42],[x0+w,y+hh*.42],[x0,y+hh*.42]],()=>{
      rect(x0,y-hh*.5,w+15,hh,p.color+'3b');
      portrait(art[p.id+'-portrait'],x0,y-hh*.42,w+14,hh*.84,i)
    }));
    txt(p.short,x0+w+23,y-(mobile?16:12),mobile?20:15.5,focus?h:fog,bar,2.4);
    txt(p.jp,x0+w+22,y+(mobile?13:11),mobile?19:16,focus?white:'#c4d3e3',jp,.5);
    if(s.records[s.picks[i]].star)icon('saved',x+b-22,y-16,.59,h);
    if(focus){
      let n=z?1:.5;
      line(x+6,y+hh*.5,x+(b-15)*n,y+hh*.5,h,2.2);
      if(z)flare(x+b*(.45+sin(t*1.3)*.21),y+hh*.5,83,h,.88)
    }
    hit(id,p.jp+'の回想',x,y-hh*.63,b,hh*1.26)
   })
 }
 function ring(x,y,r){
  // Two open arcs trace the clock without covering the expression.
  at(x,y,()=>{
    for(let side of [0,1]){
     const p=side===0?-.97:PI-.84,len=side===0?1.84:1.16;
     dot(0,0,r,hue+'54',1,p,p+len);dot(0,0,r+18,white+'50',1,p+.1,p+len*.74);
     for(let j=0;j<=48;j++){
      const q=p+len*j/48,b=r+(j%6?4:10);
      line(cos(q)*r,sin(q)*r,cos(q)*b,sin(q)*b,white+(j%6?'54':'ab'),j%6?.8:1.7)
     }
     const q=p+len*(.5+.22*sin(.57*t+side));
     dot(0,0,r,hue,2.3,q-.12,q);diamond(r*cos(q),r*sin(q),5,white);light(r*cos(q),r*sin(q),30,30,hue,.76)
    }
  })
 }
 function theaterArt(){
   bg('hall',W,H,1.08);
   rect(0,0,W,H,'#030a17a5');
   const area=menuArea(eid(s)),bot=area.h,x=area.x;
   const anchor=menuImage(eid(s),area);
   rect(0,0,W,bot,grad(0,0,0,bot,[0,'#010815e8'],[mobile?.22:.16,'#0208152c'],[.49,'#02081900'],[.76,mobile?'#030915c0':'#03091526'],[1,ink]));
   if(!mobile){
    rect(0,0,W,bot,grad(0,0,W,0,[0,'#030914ec'],[x/W,ink],[x/W+.105,'#030914b2'],[.54,'#04091313'],[.77,'#03091400'],[1,'#06142464']));
    rect(0,0,W,H,grad(0,0,0,H,[0,'#010514b8'],[.14,'#03091400'],[.63,'#03091400'],[.79,ink],[1,ink]));
    ring(anchor[0],anchor[1]+113,337);
    txt(num(number(eid(s))),W-72,176,36,white,bar,2,'center');line(W-73,205,W-73,268,white+'a0');
    txt(num(Memory.groups[idx].length),W-72,291,18,fog,mono,1,'center');
    for(let j=0;j<23;j++)rect(W-74,328+j*8,j%5?4:13,1.3,hue+(j%5?'88':'cd'));
    for(let j=0;j<4;j++)cross(39,165+118*j,4,hue+'a0');
    light(230,333,640,505,hue,.065)
   }else{
    rect(0,bot,W,H-bot,ink);
    rect(0,0,W,bot,grad(0,0,0,bot,[0,'#010611'],[.15,'#010714aa'],[.28,'#01071400'],[.56,'#03091400'],[.82,'#030914a8'],[1,ink]));
    if(bot>=1090)ring(anchor[0],anchor[1]+72,355)
   }
   dust()
 }
 function heroTitle(){
   const p=current(s),r=Memory.record(s),x=mobile?57:93,y=mobile?H-976:181;
   const appear=!fx.motion||s.age>.8?1:E(s.age,0,.63);
   at(x,y,()=>{
    const gap=mobile?231:172,sz=mobile?42:29;
    for(let d=0;d<2;d++){
     const id=d?'epNext':'epPrev',px=d*gap+sz*.55;
     const side=d?1:-1;
     path(bevel(px-sz*.82,-sz*.69,sz*1.64,sz*1.38,6),on(id)?hue+'52':'#06142599');
     path(bevel(px-sz*.82,-sz*.69,sz*1.64,sz*1.38,6),hue+'88',1.3,true);
     path([[px-side*sz*.12,-sz*.24],[px+side*sz*.13,0],[px-side*sz*.12,sz*.24]],white,2.4);
     hit(id,d?'次の回想':'前の回想',x+px-sz,y-sz,sz*2,sz*2)
    }
    txt(num(number(eid(s)))+' / '+num(Memory.groups[idx].length),sz*.55+gap*.5,0,mobile?26:20,hue,mono,1.8,'center');
    txt(p.tag,gap+sz*2.15,0,mobile?20:16,white,mono,2);
    const sep=mobile?91:89;
    moveLabel(p.name,-4,sep,mobile?80:min(78,485/p.name.length),white,serif,4,appear);
    const u=mobile?176:162;
    icon('rewind',12,u,.84,hue);
    txt(p.time,39,u,mobile?25:19,white,mono,1.4);
    let by=mobile?215:174;
    rect(by,u-9,1,18,hue+'88');txt(p.room,by+25,u,mobile?24:18,white,jp,2.2,undefined,500);
    txt(p.tease,-10,mobile?250:224,mobile?29:25,'#f1f7ff',serif,1.6,'left',500);
    let h=mobile?97:68,w=mobile?389:292,yy=mobile?311:284;
    let lit=on('start');
    light(.45*w,yy+.5*h,w*.96,90,hue,lit?.4:.2);
    const k=bevel(0,yy,w,h,13);
    path(k,grad(0,yy,w,yy,[0,white],[1,lit?white:hue]));
    icon('play',h*.61,yy+h*.5,mobile?1.53:1.14,ink);
    txt('回想を再生',w*.56,yy+h*.5,mobile?31:23.5,ink,jp,5,'center');
    path([[w-22,yy+h-5],[w-5,yy+h-22]],ink,1.6);
    hit('start','回想を再生',x,y+yy,w,h);
    const mx=w+14,b=bevel(mx,yy,h,h,11);
    path(b,on('mark')?hue+'44':'#041628bb');path(b,hue+'a8',1.2,true);
    icon(r.star?'saved':'mark',mx+h/2,yy+h/2,mobile?1.59:1.14,r.star?hue:white);
    hit('mark',r.star?'お気に入りを解除':'お気に入りに登録',x+mx,y+yy,h,h);
    const start=mx+h+(mobile?57:52),cy=yy+h*.5;
    for(let j=0;j<2;j++){
     let xx=start+j*(mobile?87:67),done=r.read&(1<<j);
     let id='route'+j,rad=mobile?43:31;
     if(on(id))light(xx,cy,rad*2,rad*2,hue,.45);
     hit(id,'返答'+('AB'[j])+'から再生　'+p.answers[j],x+xx-rad,y+cy-rad,2*rad,2*rad);
     diamond(xx,cy,mobile?30:22,done?hue:on(id)?'#25516b':'#0b1a2acc');diamond(xx,cy,mobile?30:22,done?hue:'#83909e',1.3);
     txt('AB'[j],xx,cy,mobile?24:17,done?ink:white,mono,0,'center');
    }
   })
 }
 function thumb(j,x,y,w,h){
  const id='ch'+j,p=current(s),f=on(id),isGate=j===3;
  const tone=isGate?'#ffce8c':hue;
  const shape=bevel(x,y,w,h,10);
  clip(shape,()=>{
    at(x,y,()=>{
      const zoom=f?1.075:1;
      if(j<2){
       bg(sceneOf(idx),w,h,zoom+(j===1?.29:0));
       if(j===1)actor(idx,w*.5,-h*.12,w/1040*zoom,0,0)
      }else if(j===4){
       shot(eid(s),0,0,w,h,1.66*zoom,.5,.47,1)
      }else shot(eid(s),0,0,w,h,(j===2?1:1.26)*zoom,.5,j===3?.49:.24,0);
      rect(0,0,w,h,grad(0,0,0,h,[0,'#02091548'],[.43,'#02091505'],[1,'#020813ed']));
      if(!f)rect(0,0,w,h,'#06142425');
      if(isGate){
       const x=w-41,y=h*.39;
       light(x,y,53,53,'#ffb779',.6);
       path([[x-16,y],[x-6,y],[x+5,y-11],[x+14,y-11]],white,2);
       path([[x-6,y],[x+5,y+11],[x+14,y+11]],white,2);
       diamond(x+13,y-11,4,white);diamond(x+13,y+11,4,white)
      }
    })
  });
  path(shape,tone+(f?'ff':isGate?'a0':'52'),f?2.5:1,true);
  path([[x+10,y],[x+53,y],[x+43,y+28],[x,y+28],[x,y+10]],f?tone:'#020d1ddb');
  txt('0'+(j+1),x+21,y+14,17,f?ink:white,mono,1,'center');
  txt(p.names[j],x+14,y+h-21,min(mobile?21:18,(w-88)/p.names[j].length-1),white,jp,1);
  txt(stamp(chapters[j]),x+w-14,y+h-20,mobile?16:15,tone,mono,.8,'right');
  if(f){line(x+3,y+h+4,x+w-10,y+h+4,hue,2);flare(x+w*.42,y+h+4,69,hue)}
  hit(id,p.names[j]+'から再生',x,y,w,h)
 }
 function index(){
   theaterArt();
   signature(mobile?39:63,mobile?67:52,mobile?.88:1);
   tabs();tools();heroTitle();
   const x=mobile?57:93,w=W-2*x,y=mobile?H-500:606;
   line(x, mobile?242:104,W-x,mobile?242:104,white+'36');
   txt('CHAPTERS',x,y,mobile?26:21,white,bar,3.8);
   txt('チャプター選択',x+(mobile?169:151),y,mobile?22:16,fog,jp,2.1);
   const record=Memory.record(s),n=(record.read&1)+(record.read>>1);
   txt('ENDINGS   0'+n+' / 02',W-x,y,mobile?20:16,hue,mono,1.4,'right');
   const pos=hot.startsWith('ch')?chapters[+hot[2]]/duration:0;
   spectrum(x,y+49,w,pos,.89,true);
   const gap=mobile?15:17,tw=(w-4*gap)/5;
   for(let j=0;j<5;j++){
    if(mobile){
     const b=j<3?(w-2*gap)/3:(w-gap)/2;
     thumb(j,x+(j<3?j:j-3)*(b+gap),y+(j<3?87:259),b,j<3?157:174)
    }else thumb(j,x+j*(tw+gap),y+87,tw,143)
   }
   if(!mobile){
    txt('I    回想一覧      /      1 – 3    人物      /      Q   E    回想切替      /      ENTER    再生      /      M    音声',x,H-30,14.5,fog,jp,1.2,'left',500);
    txt('ASTER    /    09      +      00:36',W-x,H-30,14,hue,mono,1.8,'right')
   }
 }

 function displaySwitch(){
  const y=mobile?67:52,k=mobile?1.34:1,x=mobile?444:1163;
  at(x,y,()=>{
   const u=E(s.view);
   path(bevel(-116,-25,232,50,9),'#041020e6');
   path(bevel(-116,-25,232,50,9),'#c7dcf46b',1.3,true);
   const px=-113+113*u;
   path(bevel(px,-22,113,44,7),grad(px,-22,px,22,[0,hue+'17'],[1,hue+'55']));
   line(px+4,23,px+106,23,hue,2.45);light(px+55,19,88,15,hue,.42);
   for(let j=0;j<2;j++){
    const id=j?'allView':'oneView',label=j?'一覧':'個別',cx=j?56:-56;
    const active=(s.screen==='grid')===!!j,color=on(id)||active?white:fog,ic=active?hue:color;
    at(cx-28,0,()=>{
      if(j)for(let y of [-8,2])for(let x of [-8,2])rect(x,y,6.3,6.3,ic);
      else{four(0,0,20,17,5,ic,1.8);rect(-5,-4,10,8,ic)}
    });
    txt(label,cx+13,0,18,color,jp,2,'center');
    hit(id,j?'回想一覧を表示':'個別ビューを表示',x+(cx-56)*k,y-31*k,112*k,62*k)
   }
  },k)
 }
 function layout(){
   const g=positions(s,mobile),{cols,items}=g;
   const x=mobile?49:66,y=mobile?391:236,w=mobile?802:984;
   const dx=mobile?19:15,dy=mobile?18:18;
   const rows=mobile?(g.size===4?2:3):g.rows.length<=6?2:3;
   const tw=(w-(cols-1)*dx)/cols;
   const th=((mobile?H-693:569)-(rows-1)*dy)/rows;
   const box=n=>({x:x+(n%cols)*(tw+dx),y:y+floor(n/cols)*(th+dy),w:tw,h:th});
   return {...g,x,y,w,box,th,tw}
 }
 const cache=new Map();
 function cardArt(j,w,h){
   // One reusable cover surface per event and size class; full-resolution art stays in the player.
   const key=[j,round(w/h*100),fx.face,fx.glow].join('/');
   if(!cache.has(key)){
     const ratio=w/h;
     const img=surface(560,round(560/ratio));
     const prev=c;c=img.getContext('2d');
     try{
       rect(0,0,img.width,img.height,ink);
       shot(j,0,0,img.width,img.height,1,.52,.343,0)
     }finally{c=prev}
     if(cache.size>=14)cache.delete(cache.keys().next().value);
     cache.set(key,img)
   }
   return cache.get(key)
 }
 function tile(j,box,lit){
   const e=events[j],p=cast[e.who],{x,y,w,h}=box,color=p.color,r=s.records[j];
   const large=w>310,sz=mobile?26:large?24:18.7;
   const border=bevel(x,y,w,h,10);
   if(lit){
    light(x+w*.46,y+h,w*.81,55,color,.33);
    path(bevel(x-4,y-4,w+8,h+8,12),color+'a6',1.3,true)
   }
   clip(border,()=>{
    const img=cardArt(j,w,h);
    const magnify=lit&&fx.motion?1.02+.009*sin(t*2):1;
    c.drawImage(img,x+w*(1-magnify)*.5,y+h*(1-magnify)*.38,w*magnify,h*magnify);
    rect(x,y,w,h,grad(0,y,0,y+h,[0,'#03071577'],[.26,'#030b1600'],[.48,'#05132b06'],[.93,'#010a1af2'],[1,ink]));
    if(!lit)rect(x,y,w,h,'#06112724');
    const k=mobile?1.27:large?1.17:1;
    at(x,y,()=>{
      path([[0,0],[91,0],[79,27],[0,27]],lit?color:'#030a19db');
      txt(p.short+' '+num(number(j)),41,14,14,lit?ink:color,bar,1.25,'center');
    },k);
    if(r.star)icon('saved',x+w-23*k,y+21*k,k,color);
    const cy=y+h-.98*sz-5;
    const type=Math.min(sz,(w-24-54*k)/e.name.length-1);
    txt(e.name,x+14*k,cy,type,white,jp,1.05);
    for(let b=0;b<2;b++){
      const xx=x+w-(b?19:43)*k,bg=r.read&1<<b;
      diamond(xx,cy,10*k,bg?color:'#08101a99');diamond(xx,cy,10*k,bg?color:'#ffffff9a',1,true);
      txt('AB'[b],xx,cy,11*k,bg?ink:white,mono,0,'center')
    }
   });
   path(border,lit?color:'#9bc4df62',lit?2.3:1.1,true);
   if(lit){
    line(x+2,y+h,x+w-10,y+h,color,2.4);
    flare(x+w*(.51+.19*sin(t*1.6)),y+h,w*.42,color,.78)
   }
   hit('card'+j,p.jp+'「'+e.name+'」を個別表示',x,y,w,h)
 }
 function allHeader(g){
   signature(mobile?39:63,mobile?67:52,mobile?.88:1);tools();
   if(!mobile){
    let left=423;
    for(let i=0;i<3;i++){
     const h=cast[i].color,done=Memory.groups[i].reduce((n,j)=>n+(s.records[j].read&1)+(s.records[j].read>>1),0);
     const count=Memory.groups[i].length*2;
     txt(cast[i].short,left,40,15.5,h,bar,2.6);
     txt(num(done)+' / '+num(count),left+142,40,13.6,white,mono,1,'right');
     for(let n=0;n<count;n++){
       const dx=142/count;rect(left+n*dx,62,dx-1.8,4,n<done?h:h+'50')
     }
     left+=189
    }
   }
   line(g.x,mobile?127:104,W-g.x,mobile?127:104,white+'38');
   let y=mobile?190:162;
   txt('回想一覧',g.x,y,mobile?48:38,white,serif,4,'left',500);
   const q=mobile?297:261;
   line(q,y-14,q,y+14,hue+'8c');
   txt('EVENT INDEX',q+25,y-10,mobile?23:18,hue,bar,3.4);
   const first=g.page*g.size;
   const range=g.pages>1?num(first+1)+'–'+num(first+g.items.length):num(g.rows.length);
   txt(range+'  /  '+num(g.pages>1?g.rows.length:events.length),q+25,y+(mobile?21:15),mobile?20:16,white,mono,1.5);
   if(mobile)txt('ENDINGS   '+num(completed())+' / '+events.length*2,W-g.x,y,19,fog,mono,1,'right');
   const names=['全員','礼華','澪','セラ','お気に入り','未完了'];
   const sizes=mobile?[100,111,97,105,189,144]:[66,79,65,80,130,106];
   let xx=mobile?g.x:479,cy=mobile?300:y,dh=mobile?76:52;
   Memory.filters.forEach((f,i)=>{
    const w=sizes[i],active=s.filter===f,key='filter'+i,col=i>=1&&i<=3?cast[i-1].color:hue;
    path(bevel(xx,cy-dh/2,w,dh,8),active?col+'36':on(key)?col+'23':'#0a1c30bd');
    if(active)line(xx,cy+dh/2,xx+w-8,cy+dh/2,col,2.5);
    if(i>0&&i<=3)diamond(xx+(mobile?20:13),cy,mobile?5:3.5,col);
    txt(names[i],xx+w/2+(i>0&&i<=3?6:0),cy,mobile?24:17,active?white:on(key)?col:fog,jp,1.4,'center');
    hit(key,names[i]+'で絞り込み',xx,cy-dh*.62,w,dh*1.24);xx+=w+(mobile?11:8)
   })
 }
 const completed=()=>s.records.reduce((n,r)=>n+(r.read&1)+(r.read>>1),0);
 function aside(j,g){
   const e=events[j],p=cast[e.who],color=p.color,r=s.records[j],x=1103,w=431;
   const y=145;
   if(!mobile){
    line(x-26,y,x-26,809,'#abdfff35');
    for(const v of [y,805])cross(x-26,v,4,color);
    txt('NOW SELECTED',x,y+9,17,color,bar,3.5);txt('ENDINGS    '+num(completed())+' / '+events.length*2,x+w,y+9,15,fog,mono,1,'right');
    const box=bevel(x,190,w,291,13);
    clip(box,()=>{
      shot(j,x,190,w,291,1.04,.54,.32,0);
      rect(x,190,w,291,grad(0,190,0,481,[0,'#00061500'],[.64,'#00061500'],[1,'#020918db']));
      txt(p.jp,x+22,451,22,white,jp,2);txt('MEMORY  '+num(number(j)),x+w-20,451,16,color,mono,2,'right')
    });
    path(box,color+'9b',1.3,true);four(x+w/2,335.5,w-24,267,11,white+'99',1.6);
    spectrum(x+2,508,w-4,(t*.061)%1,.60);
    txt(e.name,x,566,43,white,serif,3.35,'left',500);
    txt(e.time+'   /',x,620,17.5,color,mono,1.3);txt(e.room,x+168,620,17,color,jp,1.5);
    txt(e.tease,x-8,674,min(20,(w+11)/e.tease.length-1),white,serif,1,'left',500)
   }else{
    const y=H-218;
    txt(p.jp+'     /     '+num(number(j)),g.x,y,23,color,jp,1.5);
    txt(e.name,g.x,y+59,37,white,serif,2,'left',500);
   }
   const xx=mobile?482:x,yy=mobile?H-228:737,bw=mobile?262:339,bh=mobile?92:68;
   const button=bevel(xx,yy,bw,bh,12);
   if(on('gridPlay'))light(xx+bw/2,yy+bh/2,bw*1.2,bh*1.48,color,.4);
   path(button,grad(xx,yy,xx+bw,yy,[0,white],[1,on('gridPlay')?white:color]));
   icon('play',xx+(mobile?44:61),yy+bh*.5,mobile?1.27:1.1,ink);
   txt('回想を再生',xx+bw*.57,yy+bh*.5,mobile?27:23,ink,jp,mobile?2:4,'center');
   hit('gridPlay',e.name+'を再生',xx,yy,bw,bh);
   const mx=mobile?760:1466;
   path(bevel(mx,yy,bh,bh,11),on('gridMark')?color+'51':color+'14');
   path(bevel(mx,yy,bh,bh,11),color+'be',1.4,true);
   icon(r.star?'saved':'mark',mx+bh/2,yy+bh/2,mobile?1.68:1.21,r.star?color:white);
   hit('gridMark',e.name+(r.star?'のお気に入りを解除':'をお気に入りに登録'),mx,yy,bh,bh)
 }
 function pager(g){
   const y=mobile?H-65:852;
   if(g.pages>1){
     const step=mobile?93:61,h=mobile?87:52;
     const amount=min(g.pages,mobile?6:5),start=K(g.page-floor(amount/2),0,g.pages-amount);
     const cx=mobile?X:g.x+104+step*(amount+1)/2;
     const gap=(amount+1)*step/2;
     if(!mobile)txt('PAGE',g.x,y,16.5,fog,bar,2.8);
     for(const d of [-1,1]){
       const x=cx+d*gap,key=d<0?'pageBack':'pageNext';
       const r=mobile?14:8,col=on(key)?white:hue;
       if(on(key))light(x,y,step,h,hue,.28);
       path([[x-r*d*.4,y-r],[x+r*d*.6,y],[x-r*d*.4,y+r]],col,mobile?3.6:2.4);
       line(x-r*d,y-r,x-r*d,y+r,col+'63',mobile?2:1.4);
       hit(key,d<0?'前のページ':'次のページ',x-step*.5,y-h/2,step,h)
     }
     for(let i=0;i<amount;i++){
       const j=start+i,x=cx+(i-(amount-1)*.5)*step;
       const key='page'+j,active=g.page===j,lit=active||on(key),w=step-(mobile?10:7);
       const b=bevel(x-w/2,y-h*.41,w,h*.82,mobile?12:7);
       path(b,active?hue+'2e':lit?hue+'17':'#09172ac7');
       path(b,active?hue+'af':lit?hue+'75':'#a3cce62e',mobile?1.8:1.1,true);
       if(active){
         line(x-w/2+2,y+h*.41,x+w/2-7,y+h*.41,hue,mobile?4:2.5);
         light(x,y+h*.41,w,19,hue,.36)
       }
       txt(num(j+1),x,y,mobile?32:21,active?white:lit?hue:fog,mono,1,'center');
       hit(key,(j+1)+'ページ目を表示',x-step*.5,y-h/2,step,h)
     }
     if(!mobile){
       txt('PGUP  /  PGDN',1103,y,16.5,hue,mono,1);
       txt('ページ切替',1274,y,16,fog,jp,2);
       txt(num(g.page+1)+' / '+num(g.pages),W-g.x,y,18,white,mono,1.5,'right')
     }
   }else if(!mobile)txt('ASTER    /    09      +      RETRACE',W-g.x,y,14,hue,mono,1.8,'right');
   else txt('タップで個別表示',X,y,22,fog,jp,2,'center',500);
   if(!mobile)txt('← ↑ ↓ →  選択    /    ENTER  個別    /    SPACE  再生    /    I  表示切替',g.x+g.w,y,15,fog,jp,.7,'right',500)
 }
 function ground(g){
   bg('hall',W,H,1.08);rect(0,0,W,H,'#020a17e8');
   light(W*.72,H*.38,W*.97,H*.95,hue,.092);dust();
   allHeader(g);
   if(!g.rows.length){
     const y=H*.54;
     icon(s.filter==='star'?'mark':'play',X,y-105,2.6,hue);
     txt(s.filter==='star'?'お気に入りはまだありません':'すべての結末を読みました',X,y,mobile?34:40,white,serif,3,'center',500);
     txt(s.filter==='star'?'回想のしおりを押すと、ここに並びます。':'別の返事をもう一度、選んでみましょう。',X,y+68,mobile?25:22,fog,jp,1,'center',500);
     path(bevel(X-150,y+135,300,72,10),hue);txt('全員の回想へ',X,y+171,24,ink,jp,2,'center');
     hit('resetFilter','全員の回想へ',X-150,y+135,300,72);return
   }
   aside(eid(s),g);pager(g)
 }
 function sheetCards(g,travel){
   const active=eid(s);
   const n0=g.items.indexOf(eid(s));
   for(let n=0;n<g.items.length;n++){
     const j=g.items[n],q=g.box(n);
     if(travel&&n===n0){
       if(s.screen==='grid')hit('card'+j,cast[events[j].who].jp+'「'+events[j].name+'」を個別表示',q.x,q.y,q.w,q.h);
       continue
     }
     const z=abs(floor(n/g.cols)-floor(n0/g.cols))+abs(n%g.cols-n0%g.cols);
     const a0=travel?E(s.view,.07+z*.054,.63+z*.06):1;
     const f=fx.motion&&s.gridAge<.3?(.36+.64*E(s.gridAge,0,.25)):1;
     const scale=.79+.21*a0;
     a(a0*f,()=>at((q.x+q.w/2)*(1-scale),(q.y+q.h/2)*(1-scale)+14*(1-f),()=>j===active?tile(j,q,true):stillCard(j,q),scale))
   }
 }
 // Freeze the two sets of static HUD elements for the duration of a switch.
 // Rasterise at the current display scale, with bounded storage for high-DPI screens.
 const layers=new Map(),cards=new Map();
 function bake(map,key,w,h,fn,limit){
   let layer=map.get(key);
   if(layer)return layer;
   const saved=c,prevHits=hits,d=min(canvas.width/W,canvas.height/H,1.17);
   const img=surface(Math.ceil(w*d),Math.ceil(h*d));
   const beforeHot=hot;
   c=img.getContext('2d');hits=[];hot='';
   try{
     c.setTransform(img.width/w,0,0,img.height/h,0,0);
     fn();layer={img,hits};
   }finally{c=saved;hits=prevHits;hot=beforeHot}
   if(map.size>=limit)map.delete(map.keys().next().value);
   map.set(key,layer);return layer
 }
 const visualKey=()=>[canvas.width,canvas.height,W,H,+fx.face,+fx.glow,+fx.dust,+fx.sound].join('.');
 function frameKey(g,detail){
   const state=s.records.map(r=>r.read+(r.star?4:0)).join('');
   return [detail?'d':'g',visualKey(),eid(s),state,detail?s.picks.join('.'):s.filter+'-'+g.page].join('/');
 }
 function plate(g,detail){
   return bake(layers,frameKey(g,detail),W,H,()=>{
     // A hover or a partial title entrance must never persist in the cached frame.
     const old=s;s={...s,hot:'',age:2,px:0,py:0};
     try{
       if(detail)index();else ground(g)
     }finally{s=old}
   },2)
 }
 const cardKey=(j,q)=>[visualKey(),j,q.w,q.h,s.records[j].read,+s.records[j].star].join('/');
 function cardLayer(j,q){
   return bake(cards,cardKey(j,q),q.w,q.h,()=>tile(j,{x:0,y:0,w:q.w,h:q.h},false),36)
 }
 function stillCard(j,q){
   c.drawImage(cardLayer(j,q).img,q.x,q.y,q.w,q.h);
   hit('card'+j,cast[events[j].who].jp+'「'+events[j].name+'」を個別表示',q.x,q.y,q.w,q.h)
 }
 // Only the selected hero and the lit destination need two additional textures.
 const masks=new Map(),badges=new Map(),selected=new Map();
 function heroLayer(j){
   const q=menuArea(j);
   return bake(masks,j+'@'+visualKey(),q.w,q.h,()=>{
     const old=s;s={...s,px:0,py:0};
     try{menuImage(j,{...q,x:0,y:0})}finally{s=old}
   },1)
 }
 function litLayer(j,q){
   return bake(selected,cardKey(j,q),q.w,q.h,()=>tile(j,{x:0,y:0,w:q.w,h:q.h},true),2)
 }
 function badgeBox(){
   const k=mobile?1.34:1;
   return {x:(mobile?444:1163)-126*k,y:(mobile?67:52)-35*k,w:252*k,h:70*k}
 }
 function badge(grid){
   const q=badgeBox();
   return bake(badges,visualKey()+hue+grid,q.w,q.h,()=>{
      const old=s;s={...s,view:grid?1:0,screen:grid?'grid':'menu'};
      try{at(-q.x,-q.y,displaySwitch)}finally{s=old}
   },2)
 }
 function flightParts(state){
   s=state;hero=cast[idx=s.i];hue=hero.color;fx=s.fx;hot='';t=s.t;
   const g=layout(),j=eid(s),n=g.items.indexOf(j);
   if(n<0)return null;
   const detail=plate(g,true),board=plate(g,false),slots=[...board.hits];
   const tiles=g.items.map((id,i)=>{
     const q=g.box(i),distance=abs(floor(i/g.cols)-floor(n/g.cols))+abs(i%g.cols-n%g.cols);
     slots.push({id:'card'+id,name:cast[events[id].who].jp+'「'+events[id].name+'」を個別表示',...q});
     return {box:q,distance,img:(n===i?litLayer(id,q):cardLayer(id,q)).img}
   });
   const off=badge(false),on=badge(true);
   return {detail:detail.img,board:board.img,tiles,from:menuArea(j),to:g.box(n),hero:heroLayer(j).img,hue,
     toggle:badgeBox(),off:off.img,on:on.img,buttons:[[...detail.hits,...off.hits],[...slots,...on.hits]]}
 }
 // Do at most one preparatory job per free frame. This is optional; a switch can
 // start immediately and every resource also has a synchronous, on-demand path.
 // Build a bounded set of thumbnails, never a second full scene per page.
 function pageParts(state,before,active){
   s=state;hero=cast[idx=s.i];hue=hero.color;fx=s.fx;hot='';t=s.t;
   const g=layout();
   const list=(ids,pick)=>ids.map((id,n)=>{
     const box=g.box(n);
     const layer=id===pick?litLayer(id,box):cardLayer(id,box);
     return {img:layer.img,box,col:n%g.cols,row:floor(n/g.cols)}
   });
   return {outgoing:list(before.items,active),incoming:list(g.items,eid(s)),cols:g.cols,color:hue}
 }
 function pageBase(){
   const g=layout();
   ground(g);displaySwitch();
   for(const [n,j] of g.items.entries()){
     const q=g.box(n);
     hit('card'+j,cast[events[j].who].jp+'「'+events[j].name+'」を個別表示',q.x,q.y,q.w,q.h)
   }
 }
 function warm(){
   if(!s||!fx.motion||s.transition||!['menu','grid'].includes(s.screen)||s.view>0&&s.view<1)return false;
   const g=layout();
   if(!layers.has(frameKey(g,true))){plate(g,true);return true}
   if(!layers.has(frameKey(g,false))){plate(g,false);return true}
   const pick=eid(s),n0=g.items.indexOf(pick);
   if(n0>=0){
     if(!masks.has(pick+'@'+visualKey())){heroLayer(pick);return true}
     const q=g.box(n0);
     if(!selected.has(cardKey(pick,q))){litLayer(pick,q);return true}
     for(const flag of [false,true])if(!badges.has(visualKey()+hue+flag)){badge(flag);return true}
   }
   for(let n=0;n<g.items.length;n++){
     const j=g.items[n],q=g.box(n);
     if(!cards.has(cardKey(j,q))){cardLayer(j,q);return true}
   }
   // Prime just the two neighbors, one card at a time. Use the same slot
   // geometry for short last pages and avoid warming unrelated filters.
   if(s.screen==='grid'&&g.pages>1){
     for(const d of [1,-1]){
       const start=wrap(g.page+d,g.pages)*g.size;
       for(const j of g.rows.slice(start,start+g.size)){
         const q=g.box(0);
         if(!cards.has(cardKey(j,q))){cardLayer(j,q);return true}
       }
     }
   }
   return false
 }
 function gallery(){
   const g=layout(),p=s.view;
   if(p<=0)index();
   else if(p>=1){ground(g);sheetCards(g,false)}
   else{
    // Both directions share the same normalized position, even on an immediate reversal.
    const n=g.items.indexOf(eid(s)),keep=hits;
    const opacity=S(p,0,.52),toGrid=s.screen==='grid';
    // No drawing a hidden background once the sheet is opaque.
    if(opacity<1||!toGrid){
      const detail=plate(g,true);
      if(opacity<1)c.drawImage(detail.img,0,0,W,H);
      if(!toGrid)keep.push(...detail.hits)
    }
    const board=plate(g,false);
    if(toGrid)keep.push(...board.hits);else hits=[];
    a(opacity,()=>{c.drawImage(board.img,0,0,W,H);sheetCards(g,true)});
    hits=keep;
    if(n>=0){
     const src=menuArea(eid(s)),dest=g.box(n),k=E(p,.018,.955);
     const box=Object.fromEntries(['x','y','w','h'].map(key=>[key,M(src[key],dest[key],k)]));
     box.y-=min(44,box.y*.45)*sin(k*PI);
     const {x,y,w,h}=box;
     a(band(p,.01,.22,.79,.996),()=>{
      if(p>.08&&p<.91){
       path(bevel(x-4,y-4,w+8,h+8,12),'#061121');
       for(let j=1;j<=3;j++)path(bevel(x+10*j,y-5*j,w,h,10),hue+'54',1.1,true)
      }
      menuImage(eid(s),box,k);
      path(bevel(x,y,w,h,10),hue,2,true);
      const cy=y+h*S(p,.12,.9);
      line(x,cy,x+w,cy,white,1.2);flare(x+w*(.28+k*.54),cy,w*.55,hue);
      four(x+w/2,y+h/2,w+14,h+14,16,white,2)
     });
     if(p>.79){
       hits=[];a(S(p,.79,.995),()=>tile(eid(s),dest,true));hits=keep
     }
    }
   }
   displaySwitch()
 }

 function reel(){
  const u=s.time,n=beat(u),k=(fx.motion?u:0),b=s.route||0;
  const photo=n>=4;
  if(!photo){
    bg(sceneOf(idx),W,H,1.02+k*.012,.36+k*.013);
    if(n>=2){
      const sc=(mobile?1.515:1.055)*(1+.022*sin(k));
      actor(idx,W*(mobile?.52:.57)+s.px*13,(mobile?H*.109:-83)+sin(k*1.6)*3,sc,0,fx.face?band(k,9.16,9.29,9.37,9.48):0);
    }
    light(X,H*.78,W*.7,H*.51,hue,.18);
    dust()
  }else{
    let z=1,ax=.56,ay=mobile?.347:.32;
    if(n<6){z=1+.1*S(k,12,18);ax=.59}
    else if(s.screen==='choice'){z=mobile?1.03:1.27;ax=mobile?.49:.714;ay=.36}
    else if(n<9){z=1.25+.17*S(k,18,27);ay=.4;ax=.51+.065*b}
    else if(n<11){z=1+.09*S(k,27,33);ax=.53}
    else{z=1.19-.15*S(k,33,36);ax=.57}
    const mix=fx.face?max(band(u,20.92,21.1,23.73,24.05),S(u,b?28.9:30, b?29.22:30.4)):0;
    shot(eid(s),0,0,W,H,z,ax+(fx.motion?s.px*.009:0),ay,mix)
  }
  if(fx.motion&&s.screen==='play'){
   for(let at of [6,12,27,33]){
    const v=band(u,at-.16,at,at,at+.55);
    a(.27*v,()=>rect(0,0,W,H,hue),'lighter');
    if(v>0)flare(W*S(u,at-.13,at+.51),H*.5,W*.48,hue,v)
   }
  }
 }
 function upper(){
   rect(0,0,W,199,grad(0,0,0,199,[0,'#020816ed'],[1,'#03091400']));
   control('exit','回想一覧へ','back',mobile?64:76,mobile?69:52,mobile?47:35);
   let x=mobile?145:140,y=mobile?67:53;
   txt(current(s).name,x,y-12,mobile?29:24,white,serif,2);
   txt('RETRACE  /  '+hero.short+(s.route==null?'':'   +   ROUTE '+'AB'[s.route]),x,y+(mobile?24:18),mobile?18:13,hue,mono,2);
   tools()
 }
 function choice(){
  const story=current(s),record=Memory.record(s),x=mobile?54:94,y=mobile?H-637:267,w=mobile?792:622,h=mobile?127:85;
  if(!mobile)rect(0,0,W,H,grad(0,0,W,0,[0,'#020a18fa'],[.22,'#030a16de'],[.48,'#02081571'],[.7,'#01102400']));
  rect(0,0,W,H,grad(0,0,0,H,[0,'#02091800'],[mobile?.45:.37,'#02091800'],[.9,mobile?'#020819ed':'#02081977'],[1,'#020812dd']));
  const ended=s.screen==='end';
  txt(ended?'MEMORY COMPLETE':'BRANCH POINT',x,y,mobile?29:23,hue,bar,5);
  const xx=x+(mobile?320:268);
  line(xx,y,x+w-103,y,hue+'88');diamond(xx,y,4,hue);
  txt(ended?'00:36':'00:18',x+w,y,mobile?24:21,white,mono,2,'right');
  if(ended){
    txt('AB'[s.route]+'  /  '+story.ends[s.route],x,y+90,mobile?62:52,white,serif,4,'left',500)
  }else{
    txt(story.ask,x-16,y+89,min(mobile?42:36,(w+10)/story.ask.length-1),white,serif,1,'left',500)
  }
  const list=ended?['分岐に戻る','回想一覧へ']:story.answers,ids=ended?['rewind','back']:['a','b'];
  for(let j=0;j<2;j++){
    const id=ids[j],focus=ids.includes(hot)?hot===id:s.pick===j;
    const yy=y+(mobile?177:159)+j*(h+18),cy=yy+h*.5;
    const b=bevel(x,yy,w,h,14),color=focus?ink:white;
    path(b,focus?grad(x,yy,x+w,yy,[0,hue],[1,white]):'#051322da');
    path(b,focus?white:hue+'aa',1.3,true);
    let ax=x+(mobile?65:52);
    if(ended)icon(j?'back':'rewind',ax,cy,mobile?1.53:1.26,color);
    else{
     diamond(ax,cy,mobile?33:24,color,1.4);
     txt('AB'[j],ax,cy,mobile?28:21,color,mono,0,'center')
    }
    txt(list[j],x+(mobile?128:104),cy,mobile?32:25,color,jp,1.6,'left',600);
    if(!ended&&record.read&(1<<j))txt('既読',x+w-32,cy,mobile?20:15,color,jp,1.5,'right');
    if(focus)flare(x+.85*w,yy+h,111,hue,.85);
    hit(id,list[j],x,yy,w,h)
  }
  txt(ended?(record.read===3?'この記憶の結末を両方見ました。':'別の返事で、もうひとつの結末へ。'):(s.jump>gate?'返答後、指定のチャプターから再生。':'ここで時間が止まります。')+(mobile?'':'　 A / B で選択'),x,y+(mobile?517:402),mobile?23:17,fog,jp,1.4,'left',500)
 }
 function playback(){
  const {speaker,line:voice}=caption(s),y=mobile?H-431:653;
  const x=mobile?59:155,w=W-2*x;
  rect(0,0,W,H,grad(0,0,0,H,[0,'#030a1400'],[mobile?.52:.47,'#030a1400'],[y/H,'#020817ca'],[1,'#020a18fd']));
  const opacity=fx.motion&&!s.paused?.3+.7*S(s.time%3,0,.18):1;
  a(opacity,()=>{
   if(speaker){
    txt(speaker,x,y,mobile?34:27,hue,jp,3);
    const left=x+speaker.length*(mobile?37:30)+32;
    line(left,y,left+94,y,hue+'a9');diamond(left+94,y,4,hue)
   }else txt('RECOLLECTION',x,y,mobile?25:19,hue,bar,3.6);
   const size=mobile?40:36;
   if(mobile&&voice.length>18){
     let l=18;
     for(let i=17;i>9;i--)if('、。！？'.includes(voice[i])){l=i+1;break}
     if('、。！？…'.includes(voice[l]))l++;
     txt(voice.slice(0,l),x,y+81,size,white,serif,1,'left',500);txt(voice.slice(l),x,y+144,size,white,serif,1,'left',500)
   }else txt(voice,x,y+(mobile?89:70),size,white,serif,1.4,'left',500)
  });
  const sy=mobile?H-195:807,by=mobile?H-93:860;
  const sx=mobile?x:94,bw=W-2*sx;
  spectrum(sx,sy,bw,s.time/duration,mobile?1.22:.89,true);
  hit('seek','回想の再生位置',sx,sy-(mobile?46:21),bw,mobile?92:42);
  const spacing=mobile?120:76,r=mobile?48:29;
  control('prev','前の台詞','prev',sx+r,by,r);
  control('pause',s.paused?'再生':'一時停止',s.paused?'play':'pause',sx+spacing+r,by,r,hue);
  control('next','次の台詞','skip',sx+spacing*2+r,by,r);
  if(!mobile){
    txt(stamp(s.time*1)+'  /  00:36',sx+260,by,18,fog,mono,1.5);
    txt(s.paused?'PAUSED':fx.manual?'MANUAL':'PLAYING',sx+506,by,17,hue,bar,2.3)
  }else txt(stamp(s.time)+'  /  00:36',W-x,y,22,fog,mono,1,'right');
  const end=W-sx;
  control('hide','表示を隠す','hide',end-r,by,r);
  const rx=end-(mobile?346:277);
  const f=on('rewind')?hue:white;
  icon('rewind',rx,by,mobile?1.55:1.1,f);
  txt('分岐へ',rx+(mobile?48:35),by,mobile?30:20,f,jp,1.8);
  if(!mobile)txt('[ R ]',rx+124,by,15,hue,mono);
  hit('rewind','分岐へ戻る',rx-32,by-r,mobile?231:212,2*r)
 }
 function player(){
  reel();
  if(s.clean){hit('restore','表示を戻す',0,0,W,H);return}
  if(s.screen==='play'){
   hit('advance','台詞を進める',0,120,W,H-(mobile?380:246));
   playback()
  }else choice();
  upper()
 }
 function draw(view,live=true){
  s=view;hero=cast[idx=s.i];hue=hero.color;fx=s.fx;hot=s.hot;t=fx.motion?s.t:0;
  const keep=hits;
  if(!live)hits=[];
  if(s.screen==='menu'||s.screen==='grid')gallery();else player();
  if(!live)hits=keep
 }
 function transition(state){
  const p=state.age/state.delay,f=E(p),sw=state.transition==='swap',rew=state.transition==='rewind';
  const back=rew||state.transition==='close';
  const x=W*(back?1-f:f),d=back?-1:1;
  const edge=x+d*111*(2*f-1);
  const prev=state.from;
  draw(state);
  clip([[edge-d*111,0],[back?0:W,0],[back?0:W,H],[edge+d*111,H]],()=>draw(prev,false));
  s=state;hero=cast[idx=s.i];hue=hero.color;
  const q=band(p,0,.28,.62,1);
  a(q,()=>{
    path([[edge-d*111,0],[edge+d*111,H]],white,2);
    for(let j of [1,3,6,10,15])line(edge-d*(111+j*7),0,edge+d*(111-j*7),H,hue+'99',1);
    light(edge,Y,W*.67,H,hue,.25);flare(x,Y,W*.38,hue,.86)
  });
  if(state.transition==='play'||rew){
   a(q,()=>{
    rect(0,0,W,H,'#030815bb');
    at(X,Y,()=>{
     c.transform(1,0,-.12,1,0,0);
     const size=mobile?117:160;
     for(let i=3;i>=0;i--)a(i?.045*(4-i):1,()=>{
       txt(rew?'REWIND':'REPLAY',d*(p-.5)*(105+i*160),-15,size,i?hue:white,bar,9+i*5,'center')
     });
    });
    spectrum(X-W*.31,Y+106,W*.62,back?1-p:p,.62);
    txt(stamp(M(prev.time,state.time,p))+'   +   '+hero.en,X,Y+161,19,hue,mono,3,'center')
   })
  }
 }
 function paint(state,w,h,turning=false){
  W=w;H=h;X=w*.5;Y=h*.5;mobile=H>W;hits=[];
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  rect(0,0,W,H,ink);
  if(turning)pageBase();
  else if(state.transition&&state.from)transition(state);else draw(state);
  return hits
 }
 paint.pageParts=pageParts;paint.warm=warm;paint.flightParts=flightParts;
 return paint
}

(()=>{
 const $=id=>document.getElementById(id),stage=$('stage'),canvas=$('screen'),actions=$('actions');
 const dialog=$('settings'),notice=$('notice'),key='aster.09.retrace.v1',M=Memory;
 const get=()=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
 const s=M.create(get()),buttons=new Map(),audio=new Audio(),art={};
 if(!get()&&matchMedia('(prefers-reduced-motion: reduce)').matches)s.fx.motion=false;
 let W,H,paint,swipe=null,seekHold=false,ctx=null,raf=0,prev=0,alertTimer,lastSave='',dirty=true;
 const save=()=>{const raw=M.persist(s);if(lastSave===raw)return;lastSave=raw;
  try{localStorage.setItem(key,raw)}catch{if(s.t>0)note('この環境では、閉じるまでの記録になります。')}
 };
 function note(str){clearTimeout(alertTimer);notice.textContent=str;notice.hidden=false;alertTimer=setTimeout(()=>notice.hidden=true,1800)}
 function fit(){
  const iw=innerWidth,ih=innerHeight,vertical=ih>iw*1.09;
  W=vertical?900:1600;H=vertical?M.K(900*ih/iw,1500,2050):900;
  const z=Math.min(iw/W,ih/H),d=Math.min(1.4,Math.max(.66,(devicePixelRatio||1)*z));
  stage.style.width=W*z+'px';stage.style.height=H*z+'px';
  canvas.width=Math.round(W*d);canvas.height=Math.round(H*d);dirty=true;
 }
 function sync(list){
  const current=new Set(),page=s.screen==='grid'?M.positions(s,H>W).page:-1;
  for(const {id,name,x,y,w,h} of list){
   let btn=buttons.get(id);current.add(id);
   if(!btn){
    btn=document.createElement(id==='seek'?'input':'button');
    btn.dataset.action=id;
    if(id==='seek'){
     btn.type='range';btn.min=0;btn.max=36;btn.step=.01;
     btn.addEventListener('input',()=>{M.seek(s,+btn.value);dirty=true;render()})
    }
    actions.append(btn);buttons.set(id,btn);
   }
   if(id==='seek'&&!seekHold)btn.value=s.time;
   if(btn.getAttribute('aria-label')!==name){btn.setAttribute('aria-label',name);if(!['restore','advance'].includes(id))btn.title=name}
   const pressed=value=>{if(btn.checkedState!==value){btn.checkedState=value;btn.setAttribute('aria-pressed',value)}};
   if(id==='mark'||id==='gridMark')pressed(M.record(s).star);
   if(id==='oneView'||id==='allView')pressed((s.screen==='grid')===(id==='allView'));
   if(/^page[0-9]+$/.test(id))pressed(Number(id.slice(4))===page);
   if(id.startsWith('card'))pressed(Number(id.slice(4))===M.eid(s));
   if(id.startsWith('filter'))pressed(s.filter===M.filters[+id[6]]);
   if(id.startsWith('hero'))pressed(s.i===+id[4]);
   const layout=[x,y,w,h,W,H].join(',');
   if(btn.layout!==layout){
     btn.layout=layout;
     Object.assign(btn.style,{left:100*x/W+'%',top:100*y/H+'%',width:100*w/W+'%',height:100*h/H+'%'});
     if(id==='advance'||id==='restore')btn.style.cursor='default'
   }
  }
  for(const [id,btn] of buttons)if(!current.has(id)){btn.remove();buttons.delete(id)}
 }
 // Let the compositor move prepared images without waiting for a fresh Canvas scene.
 // Browser-independent rendering remains available for exports and older engines.
 let flight=null,parked=null,composite=typeof stage.animate==='function';
 const duration=M.switchSeconds*1000;
 function discard(layer){
   if(!layer)return;
   for(const a of layer.animations)a.cancel();
   layer.root.remove()
 }
 function clearFlight(){
   discard(flight);flight=null
 }
 function land(){
   // Keep the final pose until the live canvas is ready. Fade out small differences
   // in camera parallax, dust and highlight positions. Keep only one reusable set.
   parked=flight;flight=null;
   Object.assign(parked.root.style,{transition:'opacity 105ms ease-out,visibility 0s 105ms',opacity:0,visibility:'hidden'})
 }
 function mountFlight(parts){
   const {detail,board,tiles,hero,from,to,hue,toggle,off,on,buttons}=parts;
   const forward=s.screen==='grid';
   if(parked){
     const old=parked;parked=null;
     if(old.detail===detail&&old.board===board){
       Object.assign(old.root.style,{transition:'none',opacity:1,visibility:'visible'});
       old.forward=forward;
       try{
         for(const anim of old.animations){
           anim.playbackRate=forward?1:-1;
           anim.currentTime=s.view*duration;
           anim.play()
         }
         return old
       }catch(e){discard(old);throw e}
     }
     discard(old)
   }
   const root=document.createElement('div'),animations=[];
   root.style.cssText='position:absolute;inset:0;pointer-events:none;overflow:hidden;contain:strict';
   root.setAttribute('aria-hidden','true');
   const make=()=>document.createElement('div');
   const put=(el,q={x:0,y:0,w:W,h:H})=>{
     Object.assign(el.style,{position:'absolute',left:100*q.x/W+'%',top:100*q.y/H+'%',width:100*q.w/W+'%',height:100*q.h/H+'%'});
     root.append(el);return el
   };
   const plans=[];
   const move=(el,fn,steps=18)=>plans.push([el,Array.from({length:steps+1},(_,i)=>fn(i/steps))]);
   put(detail);put(board);
   move(board,p=>({opacity:M.S(p,0,.52)}));
   for(const {img,box,distance:d} of tiles){
     put(img,box);
     move(img,p=>{
       const k=d?M.E(p,.07+d*.054,.63+d*.06):M.S(p,.76,.96);
       return {opacity:k,transform:'scale('+(d?.79+.21*k:1)+')'}
     })
   }
   const windowEl=put(make(),from);
   Object.assign(windowEl.style,{overflow:'hidden',transformOrigin:'0 0',boxShadow:'0 0 0 2px '+hue});
   Object.assign(hero.style,{display:'block',width:'100%',height:'100%',transformOrigin:'56% 36%'});
   windowEl.append(hero);
   const sweep=make();
   sweep.style.cssText='position:absolute;inset:0;pointer-events:none;background:linear-gradient(transparent 45%,'+hue+'44 49.45%,white 50%,'+hue+'55 50.55%,transparent 55%)';
   windowEl.append(sweep);
   const metrics=p=>{
     const k=M.E(p,.018,.955),x=M.M(from.x,to.x,k),y=M.M(from.y,to.y,k);
     const arc=Math.min(44,y*.45)*Math.sin(k*Math.PI);
     return {tx:100*(x-from.x)/from.w,ty:100*(y-from.y-arc)/from.h,sx:M.M(1,to.w/from.w,k),sy:M.M(1,to.h/from.h,k)}
   };
   move(windowEl,p=>{
     const {tx,ty,sx,sy}=metrics(p);
     return {opacity:M.band(p,0,.19,.74,.964),transform:'translate3d('+tx+'%,'+ty+'%,0) scale('+sx+','+sy+')'}
   },42);
   // Cancel the mask's nonuniform scaling, especially on tall phones.
   move(hero,p=>{
     const {sx,sy}=metrics(p),scale=Math.max(sx,sy);
     return {transform:'scale('+scale/sx+','+scale/sy+')'}
   },42);
   move(sweep,p=>({transform:'translateY('+(112*M.S(p,.09,.91)-56)+'%)',opacity:s.fx.glow?1:.38}));
   put(off,toggle);put(on,toggle);
   move(on,p=>({opacity:M.S(p,.18,.74)}));move(off,p=>({opacity:1-M.S(p,.18,.74)}));
   stage.insertBefore(root,actions);
   try{
     for(const [el,keyframes] of plans){
       const anim=el.animate(keyframes,{duration,fill:'both'});
       anim.playbackRate=forward?1:-1;
       anim.currentTime=s.view*duration;
       anim.play();animations.push(anim)
     }
   }catch(e){for(const anim of animations)anim.cancel();root.remove();throw e}
   return {root,animations,buttons,forward,detail,board}
 }
 function composited(){
   if(!composite||!M.moving(s)||s.transition)return false;
   try{
     const forward=s.screen==='grid';
     if(!flight||flight.forward!==forward){
       if(!flight){
         const parts=paint.flightParts(s);
         if(!parts)return false;
         flight=mountFlight(parts)
       }else{
         for(const a of flight.animations)a.reverse();
         flight.forward=forward
       }
       sync(flight.buttons[+forward]);
       $('speak').textContent=forward?indexLabel():M.current(s).name
     }
     dirty=false;return true
   }catch(e){
     clearFlight();composite=false;console.warn('RETRACE: falling back to canvas',e);return false
   }
 }
 // Keep the HUD and tap targets stationary while a wave crosses the cards.
 let turn=null;
 function stopTurn(){
   if(!turn)return;
   discard(turn);turn=null;dirty=true
 }
 function pageSweep(before,active,id){
   const after=M.positions(s,H>W);
   if(!composite||!s.fx.motion||s.transition||M.moving(s)||before.page===after.page)return;
   const dir=['pageNext','navright','navdown'].includes(id)?1:
             ['pageBack','navleft','navup'].includes(id)?-1:Math.sign(after.page-before.page);
   const root=document.createElement('div'),animations=[];
   root.style.cssText='position:absolute;inset:0;pointer-events:none;overflow:hidden;contain:strict';
   root.setAttribute('aria-hidden','true');
   const {outgoing,incoming,cols,color}=paint.pageParts(s,before,active);
   const timing=(col,row)=>M.pageLag(dir,cols,col,row);
   const place=(el,box)=>{
     Object.assign(el.style,{position:'absolute',left:100*box.x/W+'%',top:100*box.y/H+'%',width:100*box.w/W+'%',height:100*box.h/H+'%'});
     root.append(el)
   };
   const animate=(el,frames,delay,duration,easing)=>{
     animations.push(el.animate(frames,{delay,duration,easing,fill:'both'}))
   };
   try{
     stage.insertBefore(root,actions);
     for(const {img,box,col,row} of outgoing){
       place(img,box);
       animate(img,[{opacity:1,transform:'none'},{opacity:0,transform:'translateX('+(-dir*12)+'%) scale(.94)'}],
               timing(col,row),154,'cubic-bezier(.5,0,.75,.55)')
     }
     for(const {img,box,col,row} of incoming){
       const lag=timing(col,row)+74;
       place(img,box);
       animate(img,[{opacity:0,transform:'translateX('+(dir*16)+'%) scale(.955)'},{opacity:1,transform:'none'}],
               lag,244,'cubic-bezier(.18,.74,.22,1)');
       const edge=document.createElement('div');
       place(edge,{...box,y:box.y+box.h-2,h:2});
       edge.style.background='linear-gradient(90deg,transparent,'+color+',#fff,'+color+',transparent)';
       edge.style.transformOrigin=(dir>0?'left':'right')+' center';
       if(s.fx.glow)edge.style.boxShadow='0 0 9px '+color;
       animate(edge,[{opacity:0,transform:'scaleX(.04)'},{opacity:.87,offset:.38},{opacity:0,transform:'scaleX(1)'}],lag,238,'ease-out')
     }
     turn={root,animations}
   }catch(e){discard({root,animations});console.warn('RETRACE page animation unavailable',e)}
 }
 function indexLabel(){
   const g=M.positions(s,H>W);
   return '回想一覧 '+g.rows.length+'件 '+(g.pages>1?(g.page+1)+' / '+g.pages+'ページ ':'')+(g.rows.length?M.current(s).name:'')
 }
 function settle(){
   if(!flight)return;
   s.view=s.screen==='grid'?1:0;clearFlight();dirty=true
 }
 function render(){
  if(!paint)return;
  if(composited())return;
  clearFlight();
  const accent=M.cast[s.i].color;
  if(document.body.style.getPropertyValue('--accent')!==accent)document.body.style.setProperty('--accent',accent);
  sync(paint(s,W,H,!!turn));
  const speak=$('speak'),v=M.caption(s);
  const ev=M.current(s),str=s.screen==='play'?v.speaker+' '+v.line:s.screen==='choice'?ev.ask:s.screen==='end'?ev.ends[s.route]:s.screen==='grid'?indexLabel():ev.name;
  if(speak.textContent!==str)speak.textContent=str;
  dirty=false
 }
 audio.preload='none';audio.loop=true;audio.volume=.64;audio.src=FILES.music;
 function sound(){
   if(!s.fx.sound||document.hidden){audio.pause();return}
   if(audio.paused)audio.play().catch(()=>{});
   try{
    if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();
    if(ctx.state==='suspended')ctx.resume()
   }catch{}
 }
 function ping(k){
  if(!ctx||!s.fx.sound)return;
  const now=ctx.currentTime;
  const motif=k==='rewind'?[1174.66,880,587.33]:['a','b','start'].includes(k)?[440,659.25,880]:[783.99];
  motif.forEach((hz,j)=>{
   const osc=ctx.createOscillator(),g=ctx.createGain(),t=now+j*.067;
   osc.type='sine';osc.frequency.value=hz;
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.039,t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.38);
   osc.connect(g);g.connect(ctx.destination);osc.start(t);osc.stop(t+.4)
  })
 }
 const settings=[['manual','台詞ごとに停止','MANUAL'],['sound','音楽と操作音','AUDIO'],['motion','カメラと画面遷移','MOTION'],['face','表情の変化','FACE'],['glow','光のにじみ','GLOW'],['dust','光の粒子','DUST']];
 for(let [id,title,sub] of settings){
  const row=document.createElement('label');row.className='row';row.append(title);
  const name=document.createElement('span');name.textContent=sub;row.append(name);
  const field=document.createElement('input');field.type='checkbox';field.id='fx-'+id;
  field.onchange=()=>{s.fx[id]=field.checked;
   if(id==='motion'&&!s.fx.motion){s.transition='';s.delay=0;s.from=null;s.px=s.py=0}
   sound();save();render()
  };
  row.append(field);$('options').append(row)
 }
 function refresh(){for(let [id] of settings)$('fx-'+id).checked=s.fx[id]}
 $('resetFx').onclick=()=>{s.fx=M.defaults();refresh();sound();save();render()};
 $('done').onclick=$('close').onclick=()=>dialog.close();
 dialog.onclose=()=>{prev=performance.now();dirty=true};
 async function full(){
   try{
    if(document.fullscreenElement)await document.exitFullscreen();
    else if(document.webkitFullscreenElement)document.webkitExitFullscreen();
    else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
    else if(document.documentElement.webkitRequestFullscreen)document.documentElement.webkitRequestFullscreen();
    else throw new Error();
   }catch{note('このブラウザでは全画面にできません')}
 }
 function act(id){
  if(!paint||dialog.open||!id||id==='seek')return;
  clearTimeout(hoverTimer);
  stopTurn();
  if(parked&&id!=='oneView'&&id!=='allView'&&!id.startsWith('card')){discard(parked);parked=null}
  if(flight&&id!=='oneView'&&id!=='allView')settle();
  const rec=M.record(s);
  const wasMoving=M.moving(s);
  const paging=s.screen==='grid'&&/^(page|nav)/.test(id);
  const before=paging?M.positions(s,H>W):null,active=M.eid(s);
  if(id==='full')full();
  else if(id==='settings'){refresh();dialog.showModal()}
  else if(id==='sound'){s.fx.sound=!s.fx.sound;note(s.fx.sound?'音楽と操作音　ON':'音楽と操作音　OFF')}
  else if(id==='exit'||id==='back')M.menu(s);
  else if(id==='oneView'||id==='allView')M.browse(s,id==='allView');
  else if(s.screen==='grid'){
   const entries=M.visible(s);
   if(id.startsWith('filter'))M.filter(s,M.filters[+id[6]]);
   else if(id==='resetFilter')M.filter(s,'all');
   else if(id==='pageBack'||id==='pageNext')M.navigate(s,id==='pageNext'?'next':'prev',H>W);
   else if(/^page[0-9]+$/.test(id))M.pageTo(s,+id.slice(4),H>W);
   else if(id.startsWith('nav'))M.navigate(s,id.slice(3),H>W);
   else if(id==='gridMark'&&entries.length){M.bookmark(s);note(rec.star?'お気に入りに登録しました':'お気に入りを解除しました')}
   else if(id==='gridPlay'&&entries.length)M.start(s);
   else if(id.startsWith('card')&&M.positions(s,H>W).items.includes(+id.slice(4)))M.browse(s,false,+id.slice(4))
  }else if(s.screen==='menu'){
   if(id==='epPrev'||id==='epNext')M.eventStep(s,id==='epPrev'?-1:1);
   if(id.startsWith('hero'))M.select(s,+id.slice(4));
   if(id==='start')M.start(s);
   if(id.startsWith('route'))M.routeStart(s,+id.slice(5));
   if(id.startsWith('ch'))M.start(s,M.chapters[+id.slice(2)]);
   if(id==='mark'){M.bookmark(s);note(rec.star?'お気に入りに登録しました':'お気に入りを解除しました')}
  }else if(s.screen==='play'){
   if(id==='restore'||id==='hide'){s.clean=!s.clean}
   if(id==='pause'){
    if(s.fx.manual&&s.paused)M.skip(s,1);else s.paused=!s.paused
   }
   if(id==='advance'||id==='next')M.skip(s,1);
   if(id==='prev')M.skip(s,-1);
   if(id==='rewind')M.rewind(s)
  }else if(s.screen==='choice'&&(id==='a'||id==='b'))M.choose(s,id==='a'?0:1);
  else if(s.screen==='end'&&id==='rewind')M.rewind(s);
  if(before)pageSweep(before,active,id);
  sound();ping(id);save();dirty=true;
  if(M.moving(s)){
    // Align new switches to the input rather than to the last idle paint.
    if(!wasMoving)prev=performance.now();
    if(composite)render()
  }else render()
 }
 let ignoreClick=false,hoverTimer;
 const buttonId=e=>e.target.dataset?.action||'';
 actions.addEventListener('click',e=>{if(ignoreClick&&e.detail)return;act(buttonId(e))});
 stage.addEventListener('pointerdown',e=>{
   ignoreClick=false;
   clearTimeout(hoverTimer);
   if(buttonId(e)==='seek'){seekHold=true;return}
   if(e.isPrimary)swipe=[e.clientX,e.clientY,buttonId(e)];
   if(s.fx.sound&&audio.paused)sound()
 });
 function release(e){
  seekHold=false;
  if(!swipe||!e.isPrimary)return;
  const [x,y,id]=swipe;swipe=null;
  if(e.type==='pointercancel'||id==='seek')return;
  const dx=e.clientX-x,dy=e.clientY-y;
  if(Math.abs(dx)>Math.max(35,stage.clientWidth*.065)&&Math.abs(dx)>Math.abs(dy)*1.35){
    ignoreClick=true;
    if(s.screen==='menu')act('hero'+M.wrap(s.i-Math.sign(dx)));
    else if(s.screen==='grid')act(M.positions(s,H>W).pages>1?(dx>0?'pageBack':'pageNext'):(dx>0?'navleft':'navright'));
    else if(s.screen==='play'&&!s.clean)act(dx>0?'prev':'next')
  }
 }
 window.addEventListener('pointerup',release);window.addEventListener('pointercancel',release);
 stage.addEventListener('pointermove',e=>{
  if(e.pointerType==='touch'||(swipe&&s.screen==='grid'))return;
  const id=buttonId(e);
  if(id!==s.hot){
   clearTimeout(hoverTimer);
   if(id.startsWith('card')&&s.screen==='grid'&&s.view===1){
    // Crossing another tile en route to the play button should not change the episode.
    hoverTimer=setTimeout(()=>{
      if(!swipe&&!turn&&s.hot===id&&s.screen==='grid'&&s.view===1&&M.positions(s,H>W).items.includes(+id.slice(4))){
       M.focus(s,+id.slice(4));s.hot=id;dirty=true
      }
    },112)
   }
  }
  s.hot=id;dirty=true;
  if(s.fx.motion){const box=stage.getBoundingClientRect();s.px=(e.clientX-box.left)/box.width-.5;s.py=(e.clientY-box.top)/box.height-.5}
 });
 stage.addEventListener('pointerleave',()=>{s.hot='';s.px=s.py=0;dirty=true});
 actions.addEventListener('focusin',e=>{if(e.target.matches(':focus-visible')){
   const id=buttonId(e);if(id.startsWith('card')){stopTurn();M.focus(s,+id.slice(4))}s.hot=id;dirty=true
  }});
 window.addEventListener('keydown',e=>{
   if(!paint||e.isComposing||dialog.open||e.ctrlKey||e.metaKey||e.altKey)return;
   const k=e.key.toLowerCase();
   if(e.target.type==='range'&&['arrowleft','arrowright','home','end'].includes(k)&&e.target.matches(':focus-visible'))return;
   if(k==='enter'&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible'))return;
   const next=k==='arrowright'||k==='arrowdown',prev=k==='arrowleft'||k==='arrowup';
   const ok=k==='enter'||k===' ';
   let id=({m:'sound',f:'full',c:'settings'})[k];
   if(s.screen!=='menu'&&k==='escape')id=s.screen==='grid'?'oneView':s.clean?'restore':'exit';
   if(k==='i'&&['menu','grid'].includes(s.screen))id=s.screen==='grid'?'oneView':'allView';
   if(s.screen==='menu'){
    if(['1','2','3'].includes(k))id='hero'+(Number(k)-1);
    if(next||prev)id='hero'+M.wrap(s.i+(prev?-1:1));
    if(k==='q'||k==='pageup')id='epPrev';
    if(k==='e'||k==='pagedown')id='epNext';
    if(ok)id='start';
    if(k==='a'||k==='b')id=k==='a'?'route0':'route1'
   }else if(s.screen==='grid'){
    if(['0','1','2','3'].includes(k))id='filter'+k;
    if(next||prev)id='nav'+k.slice(5);
    if(k==='pageup'||k==='pagedown')id=k==='pageup'?'pageBack':'pageNext';
    if(ok)id=M.visible(s).length?(k===' '?'gridPlay':'oneView'):'resetFilter'
   }else if(s.screen==='play'){
    if(next||prev)id=next?'next':'prev';
    if(k==='h')id='hide';if(k==='r')id='rewind';if(ok)id=k===' '?'pause':'advance'
   }else{
    if(next||prev){s.pick=1-s.pick;s.hot='';dirty=true;e.preventDefault();return}
    if(s.screen==='choice'){
     if(k==='a'||k==='b')id=k;
     if(ok||['1','2'].includes(k))id='ab'[ok?s.pick:Number(k)-1]
    }else if(k==='r'||ok)id=k==='r'||!s.pick?'rewind':'back'
   }
   if(id){e.preventDefault();if(!e.repeat||next||prev)act(id)}
 });
 let queued=false,warmKey='';
 function prepare(){
  if(queued||turn||!s.fx.motion||M.moving(s)||s.transition||!['menu','grid'].includes(s.screen))return;
  const k=[canvas.width,canvas.height,s.screen,s.filter,s.ev,lastSave].join('/');
  if(k===warmKey)return;
  queued=true;
  const task=()=>{
    queued=false;
    if(turn||document.hidden||dialog.open||s.transition||M.moving(s)||!['menu','grid'].includes(s.screen))return;
    if(!paint.warm())warmKey=k
  };
  if(window.requestIdleCallback)requestIdleCallback(task,{timeout:120});
  else setTimeout(task,4)
 }
 function frame(now){
  raf=requestAnimationFrame(frame);
  if(dialog.open||document.hidden){prev=now;return}
  if(turn){
   if(turn.animations.some(a=>a.playState==='running'||a.pending)){prev=now;return}
   stopTurn()
  }
  if(prev&&!M.needsFrame(s,now-prev,dirty)){prepare();return}
  const dt=prev?M.K((now-prev)/1000,0,.12):0;prev=now;
  if(flight){
   const a=flight.animations[0];
   s.view=M.K((a.currentTime??0)/duration);
   if(a.playState==='finished')s.view=flight.forward?1:0;
   if(!M.moving(s)){s.age=2;s.gridAge=1;land()}
   render();return
  }
  if(!seekHold){
   const screen=s.screen;
   M.tick(s,dt);
   if(screen!==s.screen){save();ping(s.screen==='choice'?'start':'b');dirty=true}
  }
  if(dirty||s.fx.motion||s.transition||s.view>0&&s.view<1||s.screen==='play'&&!s.paused)render();
  prepare()
 }
 document.addEventListener('visibilitychange',()=>{prev=performance.now();sound()});
 addEventListener('resize',()=>{stopTurn();discard(parked);parked=null;settle();fit();render()});
 function surface(w,h){const el=document.createElement('canvas');el.width=w;el.height=h;return el}
 $('retry').onclick=()=>location.reload();
 async function init(){
   fit();
   const items=Object.entries(FILES).filter(([name])=>name!=='music');
   let done=0;
   await Promise.all(items.map(([name,url])=>new Promise((resolve,reject)=>{
     const img=new Image();
     img.onload=()=>{art[name]=img;$('loadnote').textContent='MEMORY   /   '+(++done)+' · '+items.length;resolve()};
     img.onerror=()=>reject(new Error(name));img.src=url
   })));
   if(document.fonts)await Promise.race([Promise.all(['700 20px Inter','700 20px Barlow','400 14px "DM Mono"'].map(f=>document.fonts.load(f))).catch(()=>{}),new Promise(r=>setTimeout(r,900))]);
   paint=makePainter(canvas,art,surface);render();$('loading').hidden=true;
   raf=requestAnimationFrame(frame)
 }
 init().catch(err=>{console.error(err);$('loadnote').textContent='読み込みに失敗しました。再読み込みをお試しください。';$('retry').hidden=false})
})();
