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
