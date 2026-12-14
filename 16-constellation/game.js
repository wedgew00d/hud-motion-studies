(()=>{
const media={"art": {"coffee": "./art/coffee.webp", "guests": "./art/guests.webp", "mio": "./art/mio.webp", "orb": "./art/orb.webp", "reika": "./art/reika.webp", "sera": "./art/sera.webp", "space": "./art/space.webp"}, "audio": {"echo": "./audio/echo.mp3", "home": "./audio/home.mp3", "table": "./audio/table.mp3"}};
// Script IDs, not array indices, are the persistent keys for saves and backlog.
const Episode=(()=>{
 const cast=[
  {id:'reika',name:'星宮 礼華',en:'REIKA HOSHIMIYA',role:'艦隊指揮官',color:'#ff9eb1',eye:[.606,.236]},
  {id:'mio',name:'水瀬 澪',en:'MIO MINASE',role:'通信技師',color:'#86edff',eye:[.56,.256]},
  {id:'sera',name:'セラ・ヴァレン',en:'SERA VALEN',role:'テストパイロット',color:'#ffc382',eye:[.4,.214]},
  {id:'me',name:'俺',en:'WATCH OFFICER',role:'当直士官',color:'#b5d4ff'},
  {id:'tape',name:'帰還記録',en:'VOICE ARCHIVE',role:'自動再生',color:'#ffba85'},
  {id:'narrator',name:'',en:'',role:'',color:'#f8dfb7'}
 ];
 const phases=[
  ['午前五時の忘れ物','THE MISSING VOICE','艦橋ラウンジ','04:52','lounge'],
  ['四人目の声','OPEN CHANNEL','第七観測窓','04:56','deck'],
  ['ただいま','HOMEWARD','','04:59','lounge'],
  ['朝食の時間','FIRST LIGHT','艦橋ラウンジ','05:00','coffee']
 ];
 const routes=[
 {where:'艦長私室',bg:'lounge',request:'礼華に、報告の続きを',chapter:'敬礼をほどいて',
  start:[
   [0,'……はい、当直士官。報告を聞きます。'],
   [5,'礼華がグラスを置いた。\n俺が背筋を伸ばすと、彼女は小さく吹き出した。','cg'],
   [0,'あら、本当に敬礼する人がある？\nその手、こっちに貸して。','cg'],
   [3,'礼華。ただいま。','cg']],
  ask:'彼女の手に触れたまま、もう少しだけ。',
  replies:[
   ['「今だけ、甘えていいか」','片方ずつの重み',[
    [0,'許可します。……私も、半分だけ甘えていいなら。','cg'],
    [5,'預けるつもりだった肩に、先に彼女の額が触れた。','cg'],
    [0,'おかえりなさい。\nもう少しだけ、こうしていてね。','cg']],'さっきの続き、今度は私があなたに肩を貸す番よ。'],
   ['「今度は俺が、迎えに行く」','桟橋の約束',[
    [0,'だったら、桟橋の端で待っていて。\n艦橋からでも見つけられるように。','cg'],
    [3,'帽子でも振ろうか？','cg'],
    [0,'ううん。私が一番に手を振るの。\n……おかえりなさい、私の当直さん。','cg']],'約束、覚えていてね。桟橋のいちばん端よ。']
  ]},
 {where:'第七観測窓',bg:'deck',request:'澪に、回線の向こうから',chapter:'片耳だけの回線',
  start:[
   [1,'今、こちらの音、聞こえますか？'],
   [5,'同じベンチに座って、片方ずつイヤホンをつける。\nすぐ隣の吐息が、ほんの少し遅れて聞こえた。','cg'],
   [1,'この距離なら、途中で途切れたりしません。\n……どうぞ。','cg'],
   [3,'澪、ただいま。','cg']],
  ask:'耳もとで、小さく息を吸う音がした。',
  replies:[
   ['「録音、残しておこうか」','ふたりの波形',[
    [1,'はい。じゃあ私の声も、一緒に。','cg'],
    [1,'おかえりなさい。……あっ。','cg'],
    [5,'画面の端で、二人分の笑い声が\nひとつの大きな波になった。','cg']],'今の笑い声も、ちゃんと入ってました。ほら、ここ。'],
   ['「返事は、耳もとで聞きたい」','遅延ゼロ',[
    [5,'澪の指が、俺の耳からイヤホンをそっと外した。','cg'],
    [1,'……おかえりなさい。','cg'],
    [1,'これなら、遅れませんね。\n聞き逃したら、何度でも言いますから。','cg']],'おかえりなさい。……今のは、私がもう一度言いたくて。']
  ]},
 {where:'第十二格納庫',bg:'hangar',request:'セラに、いつもの場所で',chapter:'白線を越えたら',
  start:[
   [2,'あ、待った！　その白線から、もう一歩向こう。'],
   [5,'床の境界線をまたいで振り返る。\nセラは機体の横で、両手を大きく広げた。','cg'],
   [2,'よし。そこが玄関。\nあたし、迎える側は初めてなんだ。','cg'],
   [3,'……ただいま、セラ。','cg']],
  ask:'駆け寄ってきたセラが、白線の手前で止まった。',
  replies:[
   ['一歩踏み込んで抱きとめる','着地成功',[
    [2,'うわっ。……へへっ、着地成功！','cg'],
    [5,'飛び込んできた勢いのまま、二人で半回転した。','cg'],
    [2,'おかえり。……なあ、あと一周だけ、いい？','cg']],'次はあたしが受け止めるから。手、広げて待ってる。'],
   ['「いつもみたいに、敬礼で」','二度目は内緒',[
    [2,'了解！　当直士官殿の、無事の帰還を……','cg'],
    [2,'……だめだ、顔見たら笑っちゃう。\nおかえり！','cg'],
    [5,'敬礼を解いたその手が、白線を越えて\n俺の手を握った。','cg']],'机の下なら見えないだろ？　……もう一回、手、貸して。']
  ]}
 ];
 const nodes={};
 function put(id,phase,who,text,view,focus,next,extras={}){
   if(nodes[id])throw Error(id);
   nodes[id]={id,phase,who,text,view,focus,next,...extras}
 }
 // Focus is independent of the narrator. An ensemble shot lists its cast left to right.
 put('cup',0,0,'コーヒーは四人分。ちゃんと揃ってるわね。\n……じゃあ、この一人分の空白は、誰のかしら？','solo',0,'tease');
 put('tease',0,2,'あ、あたしの砂糖なら二人分だよ。\n夜通し飛んだんだから、大目に見てよ。','duo',2,'laugh',{pair:[0,2]});
 put('laugh',0,0,'ふふ。お砂糖の取り調べは、朝食のあとにするわ。','duo',0,'show',{pair:[0,2],smile:true});
 put('show',0,1,'こっちです。昨夜の、私たちの帰還記録。\nほら、声が三人分しか入ってなくて。','solo',1,'ring',{signal:true});
 put('ring',1,5,'観測窓の前で、澪が再生キーを押した。\n受話器の奥で、鈴が二度鳴った。','scope',1,'first',{cue:'bell'});
 put('first',1,4,'『星宮、帰艦しました』\n『水瀬です、ただいま』『たっだいまー！』','scope',1,'last');
 put('last',1,4,'『こちら当直。三名の帰還を確認。これで、全員……』','scope',1,'silence');
 put('silence',1,5,'ぷつり。\n四つ目の波形が、途中で途切れている。','scope',1,'count',{cue:'cut',accent:'途切れている'});
 put('count',1,3,'これ、俺の声だ。\n……俺は、ずっとこの艦にいたぞ。','duo',1,'answer',{pair:[2,1]});
 put('answer',1,2,'うん。あたしたちが帰るまで、\n一晩中、あの席を離れなかったんだろ？','duo',2,'empty',{pair:[2,1]});
 put('empty',1,1,'だから、あなたの当直が終わったら、\n今度は私たちが言おうって、三人で決めたんです。','duo',1,'off',{pair:[2,1]});
 put('off',1,0,'交代の署名、済ませてきたわ。\nあなたも、もう帰ってきていいのよ。','solo',0,'call',{accent:'帰ってきていいのよ'});
 put('call',1,5,'あと一言だけ、忘れていた。\n最初に、誰に届けよう。','pick',0,null,{choice:routes.map((r,i)=>[r.request,'r'+i+'.0'])});
 routes.forEach((r,i)=>{
   const base='r'+i+'.';
   r.start.forEach(([who,str,view='solo'],j)=>put(base+j,2,who,str,view,i,j===3?base+'ask':base+(j+1),{route:i,accent:j===3?'ただいま':''}));
   put(base+'ask',2,5,r.ask,'cg',i,null,{route:i,choice:r.replies.map((x,b)=>[x[0],base+b+'.0'])});
   r.replies.forEach(([label,title,script,after],b)=>{
    const key=base+b+'.';
    script.forEach(([who,str,view],j)=>put(key+j,2,who,str,view,i,j===2?key+'dawn':key+(j+1),{route:i,ending:b,accent:str.includes('おかえり')?'おかえり':''}));
    put(key+'dawn',3,5,'五時の鐘が鳴る。席に戻ると、四つのカップから\nまだ、細い湯気が立っていた。','coffee',i,key+'promise',{route:i,ending:b,cue:'bell'});
    put(key+'promise',3,i,after,'coffee',i,key+'final',{route:i,ending:b});
    put(key+'final',3,3,'それじゃあ、今度こそ。\n……四名、全員の帰還を確認。','coffee',i,null,{route:i,ending:b,end:title,accent:'四名'});
   })
 });
 const afterword={title:'五時一分の留守電',lines:[
  [5,'席についた途端、空っぽの当直席で、鈴が二度鳴った。',1,'coffee'],
  [3,'誰だよ、こんな時間に。……発信元、俺？',1,'coffee'],
  [1,'あ、切らないでください。昨日のあなたからです。',1],
  [4,'『交代した俺へ。どうせまた、すぐ席に戻るだろ。』',0],
  [4,'『今日はやめとけ。コーヒーが冷めるぞ』',0],
  [2,'……っふ、あはは！　なあ、なんで立ってんの？',2],
  [5,'いつの間にか、俺は椅子を引いていた。',2,'coffee'],
  [0,'ふふっ。では、昨日のあなたに返信しましょうか。',0],
  [3,'『こちら、五時一分。ちゃんと座った。\\nあと……』',1,'coffee'],
  [5,'澪が受話器をテーブルの真ん中に置いた。\\n誰かが「せーの」と囁いた。',1,'coffee'],
  [4,'『いただきます』',0,'coffee'],
  [5,'四人分の声は、今度は少しもずれなかった。',1,'coffee']
 ]};
 return {afterword,id:'dawn-11',start:'cup',title:'午前五時の忘れ物',nodes,cast,routes,phases}
})();
if(typeof module!=='undefined')module.exports=Episode;

// Six independent nights. Speaker prefixes: + narrator, > watch officer, otherwise the heroine.
const Nights=[
{
 id:'reika',name:'星宮 礼華',en:'REIKA HOSHIMIYA',role:'艦隊指揮官',color:'#ff89ac',eye:[.606,.236],sign:'REGULUS',place:'艦長私室',chapter:'肩章を外すまで',
 start:'星を返す夜くらい、私に消灯の号令をかけさせて。……あら。まだ灯りがひとつ残っているわ。',
 ask:'肩章の金糸が光ってるのね。外すの、手伝ってくれる？',
 token:'肩章',first:[['肩章を預かる','はい、もうひとつも。……軽い。こんなに軽かったかしら。'],['上着を椅子に掛ける','ありがとう。これで今夜、少なくともこの椅子は艦長の代理が務まるわね。']],
 meet:'+照明がひとつずつ消える。窓ガラスから、制服を着た二人の姿が薄れていった。',
 ask2:'今、何が見えてる？　報告はできるだけ正確に。',
 second:[['君の笑った顔','……満点。まったく、暗くなるのを待って損をしたわ。'],['一つだけ残った灯り','それ、私のイヤリングよ。気づいたの、あなたが初めて。'],['艦長代理の椅子','ふふっ、困った人。明日の朝礼も、あの子に任せましょうか。']],
 quiet:'+消灯完了の報せが来た。礼華は返答の代わりに、俺の隣へ椅子を寄せた。',
 trust:['昔ね、消灯のあとも姿勢を崩せなかったの。今はあなたが、こうして笑わせてくれる。','もう少しここにいて。静かなときに何を話せばいいのか、まだ慣れなくて。'],
 ask3:'夜明けに、一緒に艦橋へ戻らない？',
 third:[['迎えに来ると約束する','では、私の部屋の扉を三度叩いて。最後の一度は小さくね。'],['朝食はこの部屋で','いいわ。料理長に伝えましょう。……二人分、って。']],
 wake:'+水平線に、一筋の金色が差した。窓に映ったのは、目を細めてこちらを見ている一人の女性だった。',
 last:'当直さん。最後にひとつ、私に命令してみて。',
 ends:[['おやすみ、艦長','当直交代','命令、了解しました。明日はあなたが眠るまで、私がここにいる番ね。'],['名前で呼んでほしい','名札の裏側','いいわ。でも一度だけ。よく聞こえるように、こちらへ耳を貸して。'],['扉の合図を忘れないで','三度目は小さく','二度目で開けてしまったら、ごめんなさい。きっと待ちきれないから。'],['肩章は明日まで俺に','星を預かる人','……その代わり、今夜の私は、ただの礼華よ。あなたもその敬語、預けていって。']]
},
{
 id:'mio',name:'水瀬 澪',en:'MIO MINASE',role:'通信技師',color:'#77edff',eye:[.56,.256],sign:'VEGA',place:'第七観測窓',chapter:'片耳の星空',
 start:'今夜、艦の明かりを全部消すんです。地上の人たちに、星空を八分だけ返すために。',
 ask:'真っ暗になる前に、これを。……片方ずつでも、聞こえますか？',
 token:'イヤホン',first:[['片耳を借りる','あっ、そっちは私の……。いえ、そのままで。もう、あたたかくなってる。'],['隣の席に座る','そんなに近くだと、マイクが私の心臓の音まで拾っちゃいますよ。']],
 meet:'+照明が落ちた。澪の手元には、地上から届く六つの波形だけが淡く浮いている。',
 ask2:'最後の一本、何の音に聞こえますか？',
 second:[['二人の笑い声','正解です。……昨日、試験中にマイクを切り忘れて。消すの、惜しくて。'],['波の音','ふふ、海に聞こえます？　じゃあこのまま、二人で海にいることにしましょう。'],['もう一度聴かせて','はい。実は、そう言ってくれるのを待ってました。']],
 quiet:'+微かな笑い声が一周するたび、澪は再生位置をほんの少し巻き戻した。',
 trust:['地上には送ってません。二人だけの音まで、返さなくていいでしょう？','音を消してみますね。……ほら。息をするだけでも、こんなに響く。'],
 ask3:'来年の星返しには、私、地上にいるかもしれません。',
 third:[['地上から俺を呼んで','はい。合図は鈴を二回。どんなに遠くても、聞き分けてくださいね。'],['この席を空けておくよ','じゃあ、窓側を。……本当は、あなたがいる側がいいです。']],
 wake:'+地平線から青い光がにじむ。いつの間にか、澪の指と俺の指が同じ再生キーに触れていた。',
 last:'最後の一秒に、何を残しましょうか。',
 ends:[['おはようを録ろう','朝の試験放送','おはようございます。今日もよく聞こえますか？　……はい、私もです。'],['二人でもう一度笑おう','波形の続き','録音するって思うと緊張して……ふふっ。あ、今のところ、絶対に消さないで。'],['鈴を二回、鳴らす','八分後の受信','こちら、水瀬。受信しました。……来年もこの声を、いちばんに探してください。'],['借りた片耳に囁く','遅延、ゼロ','……好き、って。今、両方から聞こえました。私も同じこと、言おうとしてました。']]
},
{
 id:'sera',name:'セラ・ヴァレン',en:'SERA VALEN',role:'テストパイロット',color:'#ffb26a',eye:[.4,.214],sign:'ALTAIR',place:'第十二格納庫',chapter:'飛ばない夜',
 start:'今夜は八分間、どの船も飛んじゃいけないんだってさ。……よし、あたしと競争しよう！',
 ask:'ほら、紙飛行機。片翼に願い事をひとつ書くんだ。',
 token:'紙飛行機',first:[['飛行機を受け取る','ちょっと、まだ裏返さない！　反対の翼には、もうあたしが書いたから。'],['二人で一機折ろう','じゃあ鼻先はあたしに任せて。ここだけは、譲れないんだよね。']],
 meet:'+格納庫の誘導灯が端から消えた。最後の一本が、走り出すセラの背中を照らした。',
 ask2:'位置について……あれ。ゴール、決めてなかったな？',
 second:[['俺のところに戻ってきて','ふーん。帰ってくる場所まで用意してくれるんだ。じゃ、行ってきます！'],['白線のところまで','了解っ！　……あっ、白線まで消えた！'],['星に届くところまで','いいね、そういう無茶。あたし、得意だよ。']],
 quiet:'+紙の翼が空気をとらえ、弧を描いた。二人の足元に、そっと滑り込んでくる。',
 trust:['知ってた？　これ、戻ってくるように折ってあるんだ。あんたがここにいるからさ。','やっぱり軽すぎたかな。ね、今度は願い事、もう少し欲張って書こうよ。'],
 ask3:'明日の初飛行、地上から見えるらしいよ。',
 third:[['無線で見送るよ','じゃあ、離陸のときは名前で呼んで。番号なんかじゃなくてさ。'],['窓に大きく手を振る','それなら絶対見つける。あたし、目はいいんだ。']],
 wake:'+朝の光に透かすと、紙の翼に丸い文字が浮いた。セラが慌てて俺の手をつかむ。',
 last:'……答え合わせ、する？',
 ends:[['次の飛行までお預け','格納庫の秘密','へへっ、じゃあ帰ってくる理由、ひとつ増えたな！'],['翼に二人の名前を書く','複座式','あ、ずるい。それ書いたら、どこ行くにも一緒になっちゃうじゃん。'],['セラ、いってらっしゃい','名前で呼んで','……うん。なんか今、すっごく、ただいまって言いたくなった。'],['預かった翼を開く','同じ願い','うそ、二人とも「無事に帰る」って書いたの？　……じゃ、約束。絶対に守るよ。']]
},
{
 id:'ayano',name:'椎名 綾乃',en:'AYANO SHIINA',role:'船医・植物学者',color:'#72efc1',eye:[.54,.245],sign:'SPICA',place:'軌道温室',chapter:'暗闇に咲く花',
 start:'星返しの消灯を、あなたよりずっと楽しみにしていた子がいるの。ほら、この鉢の中。',
 ask:'一晩しか咲かない花よ。あなたが名札を持っていてくれる？',
 token:'白い名札',first:[['名札を受け取る','お行儀のいい手ね。でも、何も書いてないでしょう？　まだ名前がないの。'],['鉢を窓辺へ運ぶ','ふふ、力持ち。私まで一緒に運ばれそうな勢いだったわ。']],
 meet:'+育成灯が静かに落ちる。綾乃の眼鏡に映っていた俺の顔が、小さな星に変わった。',
 ask2:'目を閉じて。どんな匂いがする？',
 second:[['君の髪の香り','……それは、私が近すぎたせいね。もう少し、このままでいい？'],['雨上がりの土','ええ。ここで生まれた子なのに、地球のことを知ってるみたい。'],['少し焦げたコーヒー','あら、ばれちゃった。あなたが来ると思って、淹れるのを練習してたの。']],
 quiet:'+かすかな音がした。まるで紙をほどくように、白い花びらが一枚ずつ開いていく。',
 trust:['見届けてくれる人がいるって、こんなに嬉しいことなのね。私も、花も。','この花の脈を測れたら面白いのに。……あなたのは、測ってもいい？'],
 ask3:'朝にはしぼんでしまうわ。何か、残しておきましょうか。',
 third:[['次の種を一緒に育てよう','約束よ。水やりは朝六時。起こしに行くから、覚悟してね。'],['このまま覚えておく','いい記憶力ね。忘れたら、何度でも私が話してあげる。']],
 wake:'+光が戻る。花が閉じる寸前、綾乃の指に小さな種がひと粒、転がった。',
 last:'さあ、この子に名前をつけるなら？',
 ends:[['一番星','温室の一等星','今夜から温室の地図にも、星がひとつ増えるわね。'],['綾乃の花','照れ屋の学名','まあ。毎朝、自分の名前で呼びかけなきゃいけないの？　手伝ってよね。'],['朝六時','二人分の朝','寝坊したら罰として、特別に苦いコーヒーを二人で飲みましょう。'],['白い名札に今日の日付を','記念日','名前をつけないのね。……ええ、いいわ。来年もここで、同じ日をお祝いしましょう。']]
},
{
 id:'noa',name:'ノア・リード',en:'NOA REED',role:'機関主任',color:'#ffe371',eye:[.48,.24],sign:'CAPELLA',place:'機関区画',chapter:'八分間の休暇',
 start:'聞こえる？　この低い音。今夜は八分だけ、こいつも私も休みをもらえる。',
 ask:'当直の印に、私の時計を持っててよ。針が止まったら教えて。',
 token:'腕時計',first:[['腕時計をはめる','あれ、ぴったりだ。返してもらう口実、ちゃんと用意しとかなきゃね。'],['壁の時計を一緒に見る','真面目だなあ。あっちの時計、消灯したら見えないのに。']],
 meet:'+規則正しい振動が足の裏から消えた。ノアは工具箱を閉め、その上に腰を下ろした。',
 ask2:'さて、八分の休み。主任の私に何をさせる？',
 second:[['俺の肩で寝ていいよ','本気？　私、寝起きに抱きつく癖あるけど。……もう遅いからね。'],['工具の名前を教えて','そいつはリリー。こっちはベス。え、そういう名前じゃないって？'],['何もしない練習','難しい注文だな。ちょっと手、押さえてて。すぐ何か触っちゃうから。']],
 quiet:'+艦の奥で金属が冷えて鳴る。そのたびに、彼女の指が反射的に動いた。',
 trust:['機械ってさ、止まっても誰かが待っててくれるだろ。私にも、そういう人がいるといいな。','まだ半分しか経ってないのか。休むのって、意外と長いんだね。'],
 ask3:'次の休みも、君が当直？',
 third:[['君の休みに合わせる','いいねえ。じゃあ来月、丸一日止めちゃおうか。私だけね。'],['交代表を調べておく','はいはい、返事は書面で。……手書きがいいな。']],
 wake:'+機関がまた低く歌い始めた。それでも彼女は、しばらく立ち上がらなかった。',
 last:'八分ぴったり。で、私の休みはどうだった？',
 ends:[['合格、次も頼む','休暇証明書','よし、主任権限で君にも同じ休暇をあげる。ちゃんと取れよ。'],['もう少し休んでほしい','九分目の静けさ','そっか。あと一分だけ……もう一度、隣に座ってくれる？'],['次の休みは地上へ','休日の予定','了解。じゃ、朝一番の便ね。工具を置いて出かけるの、何年ぶりかな。'],['この時計、止まってたよ','ずるい時計','ばれた？　君といるときだけ、一分が長くなればいいと思ったんだ。']]
},
{
 id:'tamaki',name:'御影 環',en:'TAMAKI MIKAGE',role:'星図記録官',color:'#c0a1ff',eye:[.53,.255],sign:'DENEB',place:'天測ドーム',chapter:'名もなき星座',
 start:'今夜だけ、この艦は地上の夜空から消えます。私たちの代わりに、どの星が見えるでしょう。',
 ask:'古い星図の切れ端です。半分、持っていただけますか。',
 token:'星図の半片',first:[['半分を受け取る','ありがとうございます。その紙、実は私の子供のころの落書きなんですよ。'],['二人で広げてみる','あら、すぐに答えを見つけてしまいそう。それは、少し惜しいですね。']],
 meet:'+ドームを縁取る灯りが消えた。最後の反射が抜けた瞬間、星は一斉に近づいた。',
 ask2:'この六つの点、あなたならどう結びますか？',
 second:[['君の指をなぞる','……くすぐったい。そんなふうに線を引く人は、初めてです。'],['空を渡る船の形に','私と同じです。ほら、ここが窓。あなたの立っている場所です。'],['一つだけ、残しておく','なるほど。最後の星が、どこへ行くかは自由なんですね。']],
 quiet:'+環が天球儀をゆっくり回す。どこにも属さない小さな点が、窓の端から流れてきた。',
 trust:['あの点は、この艦です。昔の私は、ここから誰かが手を振ってくれると信じていました。','星図に残せることは、ほんの少しです。たとえば今、あなたが笑ったことも。'],
 ask3:'向こうの誰かが、今も見上げていたら。',
 third:[['一緒に手を振ろう','はい。……どうか見つけてください。昔の私にも、届くくらい大きく。'],['星に名前をつけよう','二人の名前から一文字ずつ。……冗談です。半分だけ。']],
 wake:'+窓に朝の色が戻った。環は星図を畳みかけ、ふと、俺の手元を見た。',
 last:'記録の最後に、一行だけ空きがあります。',
 ends:[['観測終了と書く','観測日誌','終了時刻は、あなたがここを出るときに。もう少し、空けておきますね。'],['隣に君がいたこと','余白の二人','それでは私の記録にも、あなたがいたことを書かなくては。'],['返事が見えた、と書く','地上からの光','……ええ。あの小さな瞬きは、きっと私たちへの返事でした。'],['二枚の星図を重ねる','七つ目の星','ほら、重ねるとここに穴が開くんです。今、私たちがいる場所。……二人でひとつの星です。']]
}
];
if(typeof module!=='undefined')module.exports=Nights;

// Choice IDs are scoped to the question. A save never relies on display order.
const Flight=(()=>{
 function compile(book){
  const {nodes,start,id,rev}=book;
  const order=[],active=new Set(),seen=new Set(),prev=new Map();
  const valid=x=>typeof x==='string'&&/^[a-z0-9_.-]+$/i.test(x);
  if(!valid(id)||!Number.isInteger(rev)||rev<1)throw Error('Invalid book');
  function visit(key){
   if(!valid(key)||!Object.hasOwn(nodes,key))throw Error('Missing scene '+key);
   if(active.has(key))throw Error('Cycle at '+key);
   if(seen.has(key))return;
   const n=nodes[key];active.add(key);seen.add(key);
   if(key!==n.id||!n.text||!n.title||!Array.isArray(n.out)||(!n.end===!n.out.length))throw Error('Invalid scene '+key);
   if(n.out.length&&!n.out.some(e=>!e.if))throw Error('Missing fallback '+key);
   const labels=new Set();
   for(let i=0;i<n.out.length;i++){
    const edge=n.out[i];
    if(n.pick){
     if(!valid(edge.id)||labels.has(edge.id)||!edge.label)throw Error('Choice key at '+key);
     labels.add(edge.id)
    }else if(!edge.if&&i!==n.out.length-1)throw Error('Unreachable exit '+key);
    if(!prev.has(edge.to))prev.set(edge.to,[]);
    prev.get(edge.to).push(key);
    visit(edge.to)
   }
   active.delete(key);order.push(key)
  }
  visit(start);order.reverse();
  for(const k of Object.keys(nodes))if(!seen.has(k))throw Error('Unreachable '+k);
  return {...book,order,prev,ends:order.filter(k=>nodes[k].end)}
 }
 const allows=(edge,st)=>!edge.if||((edge.if.min||0)<=st.bond&&(!edge.if.has||st.flags.has(edge.if.has)));
 const init=g=>({g,n:g.nodes[g.start],trail:[],answers:[],flags:new Set(),bond:0});
 function advance(st,id){
   const n=st.n,e=n.pick?n.out.find(v=>v.id===id):n.out.find(v=>allows(v,st));
   if(!e||!allows(e,st))return false;
   st.trail.push({n,e});
   if(n.pick)st.answers.push([n.id,e.id]);
   if(e.flag)st.flags.add(e.flag);
   st.bond+=e.add||0;
   st.n=st.g.nodes[e.to];return true
 }
 const save=st=>({version:2,book:st.g.id,rev:st.g.rev,at:st.n.id,answers:st.answers.map(pair=>[...pair])});
 function restore(g,record){
  if(!record||record.book!==g.id||record.version!==2||!Number.isInteger(record.rev)||record.rev<1||record.rev>g.rev||!Array.isArray(record.answers)||record.answers.length>g.order.length)return null;
  let at=record.at;
  if(record.rev!==g.rev&&Object.hasOwn(g.alias||{},at))at=g.alias[at];
  if(typeof at!=='string'||!Object.hasOwn(g.nodes,at))return null;
  const st=init(g);let cursor=0;
  while(st.n.id!==at){
   let id;
   if(st.n.pick){
    const answer=record.answers[cursor++];
    if(!Array.isArray(answer)||answer.length!==2||answer[0]!==st.n.id||typeof answer[1]!=='string')return null;
    id=answer[1]
   }
   if(!advance(st,id))return null
  }
  return cursor===record.answers.length?st:null
 }
 function prefix(st,target){
  if(st.n.id===target)return save(st);
  const q=init(st.g);
  for(const {n,e} of st.trail){
   if(n.id===target)return save(q);
   if(!advance(q,e.id))break
  }
  return null
 }
 // Re-rank a selected chapter or an arbitrary subgraph. Merged nodes occupy just one slot.
 function layout(g,keys){
  const chosen=new Set(keys),rank=new Map(),columns=[];
  for(const k of g.order)if(chosen.has(k)){
   const r=Math.max(-1,...(g.prev.get(k)||[]).map(p=>rank.get(p)??-1))+1;
   rank.set(k,r);(columns[r]??=[]).push(k)
  }
  const pos=new Map();
  columns.forEach((col,x)=>{
   col.sort((a,b)=>g.nodes[a].sort-g.nodes[b].sort||keys.indexOf(a)-keys.indexOf(b));
   col.forEach((k,i)=>pos.set(k,{x,y:i-(col.length-1)/2}))
  });
  return {columns,pos}
 }
 // ASTER v1 stored the entire traversal. Validate it against the unmodified old graph
 // before extracting decisions. Refuse impossible paths rather than guessing their answers.
 function migrate(old,g,r){
  if(!r||r.episode!==old.id||r.v!==1||!Array.isArray(r.path)||r.path[0]!==old.start||r.path.length>Object.keys(old.nodes).length)return null;
  const answers=[];
  for(let i=1;i<r.path.length;i++){
   const n=old.nodes[r.path[i-1]],to=r.path[i];
   if(typeof to!=='string'||!Object.hasOwn(old.nodes,to))return null;
   if(n.choice){
    if(!n.choice.some(([,k])=>k===to))return null;
    answers.push([n.id,to])
   }else if(n.next!==to)return null
  }
  const st=restore(g,{version:2,book:g.id,rev:1,at:r.path.at(-1),answers});
  return st?save(st):null
 }
 // Reached points retain more than one valid history after a merge.
 function mark(log,st){
  const key=st.n.id,list=log[key]??=[],record=save(st);
  const keyOf=r=>JSON.stringify(r.answers);
  const i=list.findIndex(r=>keyOf(r)===keyOf(record));
  if(i>=0)list.splice(i,1);
  list.unshift(record)
 }
 function journeys(g){
  // Authoring test only. The player resolves just the active history.
  const results=[],stack=[init(g)];
  while(stack.length){
   const st=stack.pop();
   while(!st.n.end&&!st.n.pick)if(!advance(st))throw Error('No valid exit');
   if(st.n.end){results.push(st);continue}
   for(const e of st.n.out)if(allows(e,st)){
    const fresh=restore(g,save(st));advance(fresh,e.id);stack.push(fresh)
   }
  }
  return results
 }
 return {compile,init,advance,save,restore,prefix,migrate,layout,allows,mark,journeys}
})();
if(typeof module!=='undefined')module.exports=Flight;

const Books=(()=>{
 const F=typeof Flight!=='undefined'?Flight:require('./graph');
 const cast=typeof Nights!=='undefined'?Nights:require('./stories');
 const old=typeof Episode!=='undefined'?Episode:require('./legacy');
 const chapters=['夜の招待','預かりもの','消灯','暗闇の問い','静けさ','心の距離','次の約束','薄明','最後の一言','星を返す朝'];
 const clock=['04:52','04:53','04:54','04:55','04:56','04:57','04:58','04:59','04:59','05:00'];
 function write(people){
  const nodes={},start='night';
  nodes[start]={id:start,title:'星を返す夜',text:'消灯まであと一分。誰と過ごそう。',pick:true,out:people.map(r=>({id:r.id,label:r.name,to:r.id+'.start'}))};
  for(const r of people){
   const key=id=>r.id+'.'+id;
   function scene(id,ch,title,line,to,more={}){
    let speaker=r.name;if(line.startsWith('+'))speaker='航海日誌';if(line.startsWith('>'))speaker='俺';
    const text=line.replace(/^[+>]/,'');
    const out=typeof to==='string'?[{to:key(to)}]:to.map(e=>({...e,to:key(e.to)}));
    nodes[key(id)]={id:key(id),route:r.id,ch,title,text,speaker,out,...more}
   }
   function question(id,ch,ask,branch,actions,target){
    const out=actions.map(([name,flag,add],i)=>{
     const [label,line]=branch[i],to=id+'.'+name;
     scene(to,ch,label,line,target,{sort:i});return {id:name,label,flag,add,to}
    });
    scene(id,ch,chapters[ch],ask,out,{pick:true})
   }
   scene('start',0,r.chapter,r.start,'gift');
   question('gift',1,r.ask,r.first,[['keep','token',1],['stay','stay',0]],'dark');
   scene('dark',2,chapters[2],r.meet,'ask');
   question('ask',3,r.ask2,r.second,[['close','close',1],['look','look',0],['listen','listen',0]],'quiet');
   scene('quiet',4,chapters[4],r.quiet,[{if:{min:2},to:'confide'},{to:'wait'}]);
   scene('confide',5,'打ち明け話',r.trust[0],'promise',{sort:0});
   scene('wait',5,'短い沈黙',r.trust[1],'promise',{sort:1});
   question('promise',6,r.ask3,r.third,[['yes','pledge',1],['later','later',0]],'sun');
   scene('sun',7,chapters[7],r.wake,'last');
   const finals=[['light',null,''],['near',{min:1},'親密度 1 以上'],['vow',{has:'pledge'},'第7章で約束する'],['secret',{min:2,has:'token'},r.token+' ＋ 親密度 2']];
   const options=finals.map(([id,cond,hint],i)=>{
    const [label,title,line]=r.ends[i],to='ending.'+id;
    scene(to,9,title,line,[],{end:true,sort:i});
    return {id,label,to,if:cond,hint}
   });
   scene('last',8,chapters[8],r.last,options,{pick:true})
  }
  return F.compile({id:'stars',rev:1,start,nodes})
 }
 // The ASTER reader supports the published v1 saves. Both answers now share
 // a single dawn node per heroine. Only the previously chosen promise follows.
 function bridge(old){
  const nodes={},alias={};
  for(const orig of Object.values(old.nodes)){
    const {id,who,phase,choice,route,focus}=orig,i=route??focus;
    const stem='r'+i+'.';
    let k=id,out=orig.next?[{to:orig.next}]:[];
    if(choice)out=choice.map(([label,to],j)=>({id:to,label,to,flag:route!=null&&j===1?'second':''}));
    if(id==='cup')out=[{to:'cup.add'}];
    if(orig.next?.endsWith('.dawn'))out=[{to:stem+'join'}];
    if(id.endsWith('.dawn')){
      k=stem+'join';alias[id]=k;
      out=[{if:{has:'second'},to:stem+'1.promise'},{to:stem+'0.promise'}]
    }
    const title=orig.end||(phase===2?old.routes[i].chapter:old.phases[phase][0]);
    const name=old.cast[who].name||'航海日誌';
    nodes[k]={id:k,title,route:cast[i].id,ch:[0,2,6,9][phase],text:orig.text,speaker:name,pick:!!choice,out,end:!!orig.end,art:phase===3?'coffee':cast[i].id}
  }
  nodes['cup.add']={...nodes.cup,id:'cup.add',text:'冷めてしまう前に、四つ目の椅子を引いておきましょう。',out:[{to:'tease'}]};
  return F.compile({id:'dawn',rev:2,start:old.start,nodes,alias})
 }
 const main=write(cast),dawn=bridge(old),all={stars:main,dawn};
 main.ends=Object.keys(main.nodes).filter(k=>main.nodes[k].end);
 cast.forEach((r,i)=>r.i=i);
 const byId=Object.fromEntries(cast.map((r,i)=>[r.id,{...r,i}]));
 const routes=cast.map(r=>chapters.map((_,ch)=>Object.keys(main.nodes).filter(k=>main.nodes[k].route===r.id&&main.nodes[k].ch===ch).sort((a,b)=>Number(!!main.nodes[b].pick)-Number(!!main.nodes[a].pick))));
 function proof(j){
  const path=[old.start];let n=old.nodes[old.start];
  while(!n.id.endsWith('dawn')){
    const to=n.next||n.choice[n.id==='call'?1:j][1];path.push(to);n=old.nodes[to]
  }
  return {v:1,episode:old.id,path}
 }
 function legacy(storage){
  const list=[],add=(label,r)=>{
   const record=F.migrate(old,dawn,r);
   if(record)list.push({label,record})
  };
  add('検証 A　澪・録音を残す',proof(0));add('検証 B　澪・耳もとで聞く',proof(1));
  function read(key){try{return JSON.parse(storage?.getItem('aster.15.'+key+'.v1'))}catch{return null}}
  const previous=read('progress');
  if(previous?.episode===old.id)add('Study 15　つづきから',{v:1,episode:old.id,path:previous.path});
  const slots=read('slots');
  for(const [name,tag,n] of [['manual','手動',30],['auto','AUTO',6],['quick','QUICK',6]]){
   for(let i=0;i<n;i++)add('Study 15　'+tag+' '+(i+1),slots?.[name]?.[i])
  }
  return list
 }
 return {old,main,dawn,write,bridge,cast,byId,routes,chapters,clock,all,proof,legacy}
})();
if(typeof module!=='undefined')module.exports=Books;

const Voyage=(()=>{
 const F=typeof Flight!=='undefined'?Flight:require('./graph'),B=typeof Books!=='undefined'?Books:require('./books');
 const g=B.main,cap=(n,l,h)=>Math.min(h,Math.max(l,n)),wrap=(i,n)=>(i%n+n)%n;
 const read=r=>r&&Object.hasOwn(B.all,r.book)&&!(r.book===g.id&&r.at===g.start)?F.restore(B.all[r.book],r):null;
 const keys=(s,ch=s.ch)=>B.routes[s.r][ch],cast=s=>B.cast[s.r],hero=id=>B.byId[id].i;
 const visited=(s,k)=>!!s.log[k]?.length,amount=(s,arr)=>arr.filter(k=>visited(s,k)).length;
 const reached=(s,ch)=>keys(s,ch).some(k=>visited(s,k));
 const arcs=(r,c)=>g.nodes[B.routes[r][c][0]];
 function boot(raw,store,reduced=false){
   const valid=raw?.format===1?raw:{};
   const log=Object.create(null);
   for(const [k,items] of Object.entries(valid.log||{})){
    if(!Object.hasOwn(g.nodes,k)||!Array.isArray(items))continue;
    for(const item of [...items].reverse()){
      const st=read(item);if(st?.g===g&&st.n.id===k)F.mark(log,st)
    }
   }
   const keep=r=>read(r)?r:null,cur=keep(valid.current);
   const s={mode:'map',level:0,r:Math.min(B.cast.length-1,1),ch:0,k:B.routes[Math.min(B.cast.length-1,1)][0][0],variant:0,age:1,t:1,pulse:1,opAge:1,hot:'',motion:valid.motion??!reduced,
    live:null,current:cur,backup:keep(valid.backup),slots:Array.from({length:6},(_,j)=>keep(valid.slots?.[j])),
    legacy:B.legacy(store),log,readOld:new Set((Array.isArray(valid.readOld)?valid.readOld:[]).filter(k=>Object.hasOwn(B.dawn.nodes,k))),
    revision:0,muted:true,auto:false,unread:!!valid.unread,skip:false,hide:false,instant:!!valid.instant,toast:'',ttl:0,
    zoom:1,x:0,y:0,dx:0,dy:0,panX:0,panY:0,mag:1,tour:false,filter:false,panel:'',page:0,confirm:null,
    previous:null,skipWait:0,wait:0,seen:0,cursor:0,seq:0,fx:'',compare:-1,replay:null};
   if(cur?.book===g.id)locate(s,cur.at);
   return s
 }
 function pack(s){return JSON.stringify({format:1,slots:s.slots,current:s.current,backup:s.backup,log:s.log,readOld:[...s.readOld],motion:s.motion,instant:s.instant,unread:s.unread})}
 function notice(s,str){s.toast=str;s.ttl=2}
 function locate(s,id){
   const n=g.nodes[id];if(!n?.route)return;
   s.r=hero(n.route);s.ch=n.ch;s.k=id;s.variant=0
 }
 function first(s,ch){
   const arr=keys(s,ch);
   return arr.find(k=>k===s.current?.at)||arr.find(k=>visited(s,k))||arr[0]
 }
 function resetCam(s){s.mag=1;s.panX=s.panY=0;s.zoom=1;s.x=s.y=0}
 function depth(s,n){
   n=cap(n,0,2);
   if(n!==s.level){
    s.previous={level:s.level,k:s.k,r:s.r,ch:s.ch,x:s.x,y:s.y,zoom:s.zoom};
    s.level=n;s.age=0;s.pulse=0;s.variant=0;s.tour=false;s.filter=false;resetCam(s)
   }
 }
 function pick(s,r,ch,id){
   const change=r!==s.r||s.ch!==ch;
   s.r=r;s.ch=ch;s.k=id||first(s,ch);s.variant=0;s.pulse=0;s.hot='';
   if(change&&s.level===2)resetCam(s)
 }
 function current(s){
  const k=s.current?.at;
  if(s.current?.book===g.id&&g.nodes[k]?.route){locate(s,k);resetCam(s);s.pulse=0}
  else if(s.current?.book===B.dawn.id)confirm(s,s.current,'旧記録の続きに戻りますか？');
  else notice(s,'人物を選んで物語を始めてください')
 }
 function chapterKeys(s){
   const list=keys(s);return s.filter&&list.some(k=>!visited(s,k))?list.filter(k=>!visited(s,k)):list
 }
 function step(s,d){
  if(!s.level){
   let r=s.r;
   for(let j=0;j<B.cast.length;j++){
    r=wrap(r+d,B.cast.length);
    if(!s.filter||B.routes[r].flat().some(k=>!visited(s,k)))break
   }
   const cur=g.nodes[s.current?.at];pick(s,r,cur?.route===B.cast[r].id?cur.ch:0)
  }else if(s.level===1){
   let ch=s.ch;
   for(let j=0;j<B.chapters.length;j++){
     ch=wrap(ch+d,B.chapters.length);if(!s.filter||keys(s,ch).some(k=>!visited(s,k)))break
   }
   pick(s,s.r,ch)
  }else{
    const full=B.routes[s.r].flat(),arr=full.filter(k=>!s.filter||!visited(s,k));
    if(!arr.length)return notice(s,'全場面を読みました');
    let i=full.indexOf(s.k);do{i=wrap(i+d,full.length)}while(!arr.includes(full[i]));
    const k=full[i];pick(s,s.r,g.nodes[k].ch,k)
  }
 }
 function target(s){
   const r=cast(s),node=g.nodes[s.k],cur=s.current?.book===g.id&&g.nodes[s.current.at];
   const progress=cur?.route===r.id;
   const saved=s.log[s.k]?.[s.variant]||null;
   if(progress&&(!s.variant||s.level<2)&&(s.level===0||cur.id===s.k||s.level===1&&s.ch===cur.ch))return {record:s.current,label:cur.end&&visited(s,cur.id)?'結末を開く':'続きを読む'};
   if(!s.level||s.k===r.id+'.start'){
    const st=F.init(g);F.advance(st,r.id);return {record:F.save(st),label:visited(s,st.n.id)?'最初から読む':'物語を始める'}
   }
   if(saved)return {record:saved,label:node.pick?'選び直す':'ここから読む'};
   // Trace only upstream nodes; a sibling is never a valid shortcut.
   let level=[s.k];const touched=new Set(level);
   while(level.length){
    const next=[];
    for(let k of level)for(let p of g.prev.get(k)||[]){
     if(touched.has(p))continue;touched.add(p);
     if(s.log[p]&&g.nodes[p].pick){
       const candidate=s.log[p].find(r=>F.allows(g.nodes[p].out.find(e=>e.to===k),read(r)));
       if(candidate)return {record:candidate,label:'手前の選択へ'}
     }
     next.push(p)
    }
    level=next
   }
   if(progress)return {record:s.current,label:'現在地から読む'};
   const st=F.init(g);F.advance(st,r.id);return {record:F.save(st),label:'最初から読む'}
 }
 function length(s){return s.live.n.text.replaceAll('\n','').length}
 function beginLine(s){
   s.hide=false;s.age=0;s.seen=s.wait=s.cursor=s.skipWait=0;s.hot='';s.seq++;
   const st=s.live,n=st.n;
   s.wasRead=st.g===g?visited(s,n.id):s.readOld.has(n.id);
   if(!s.replay){s.current=F.save(st);s.revision++}
   if(st.g===g)locate(s,n.id);
   if(n.pick||n.end||!s.unread&&!s.wasRead)s.skip=false;
   if(n.end||n.pick)s.auto=false;
   if(s.instant||!s.motion)reveal(s)
 }
 function reveal(s){
   if(s.seen>=length(s))return;
   s.seen=length(s);
   if(s.replay)return;
   const st=s.live;
   if(st.g===g){F.mark(s.log,st);if(st.n.end&&!s.wasRead){notice(s,'新しい結末を星図に記録しました');s.fx='bell'}}
   else s.readOld.add(st.n.id);
   s.revision++
 }
 function resume(s,record,save=true){
   const st=read(record);if(!st)return notice(s,'記録を復元できません');
   if(save&&s.current&&JSON.stringify(s.current)!==JSON.stringify(record))s.backup=s.current;
   s.replay=null;s.panel='';s.tour=false;s.auto=s.skip=false;s.mode='story';s.live=st;s.previous=null;s.compare=-1;
   beginLine(s)
 }
 function map(s,toCurrent=true){
   if(toCurrent&&s.live?.g===g)locate(s,s.live.n.id);
   s.auto=s.skip=s.hide=false;s.mode='map';s.live=null;s.replay=null;s.panel='';s.confirm=null;s.previous=null;s.tour=false;
   s.age=s.pulse=0;s.hot='';s.compare=-1;resetCam(s)
 }
 function play(s){
   const record=s.log[s.k]?.[s.variant];if(!record)return;
   const final=read(record);
   const lines=final.trail.slice(1).map(({n,e})=>({n,e})).concat({n:final.n});
   s.replay={lines,index:0};s.mode='story';s.auto=s.skip=s.hide=false;s.previous=null;s.panel='';
   replayLine(s,0)
 }
 function replayLine(s,i){
   const rep=s.replay;
   if(i>=rep.lines.length)return map(s,false);
   rep.index=Math.max(0,i);const {n}=rep.lines[rep.index];
   s.live={g,n,bond:0,flags:new Set()};s.age=s.wait=0;s.seen=length(s);s.seq++
 }
 function go(s,choice){
   if(s.hide){s.hide=false;return}
   if(s.replay)return replayLine(s,s.replay.index+1);
   const n=s.live.n;
   if(s.seen<length(s)){reveal(s);return}
   if(n.end){depth(s,s.live.g===g?1:0);return map(s)}
   if(n.pick&&!choice)return;
   if(F.advance(s.live,choice))beginLine(s)
 }
 function entries(s){
  if(s.panel==='carry')return s.legacy;
  if(s.panel==='log')return s.live.trail.slice(s.live.g===g?1:0).map(({n,e})=>({label:n.pick?'返事　'+e.label:n.text.replaceAll('\n',''),record:F.prefix(s.live,n.id)})).reverse();
  if(s.panel==='ends')return g.ends.map((k)=>({label:B.byId[g.nodes[k].route].name,record:s.log[k]?.[0],k}));
  return [{label:'現在の記録',record:s.current},{label:'退避した記録',record:s.backup},...s.slots.map((record,i)=>({label:'保存 '+(i+1),record}))]
 }
 function open(s,panel){s.tour=s.auto=s.skip=false;s.panel=panel;s.page=0;s.confirm=null;s.hide=false;s.hot='';s.opAge=0}
 function confirm(s,record,label,kind='load',i=-1){s.confirm={record,label,kind,i}}
 function doConfirm(s){
  const q=s.confirm;s.confirm=null;
  if(q.kind==='save'){s.slots[q.i]=q.record;s.revision++;notice(s,'記録 '+(q.i+1)+' に保存しました')}
  else if(q.kind==='replay'){open(s,'');s.level=2;locate(s,q.record.at);play(s)}
  else {resume(s,q.record);if(q.kind==='carry'){s.compare=q.i<2?q.i:-1;notice(s,q.i<2?'旧記録を移行　／　同じ朝食の場面へ':'Study 15 の記録を読み込みました')}}
 }
 function act(s,op){
  const touring=s.tour;s.fx='tick';s.tour=false;
  if(s.confirm){
    if(op==='yes')doConfirm(s);else if(op==='no'||op==='back')s.confirm=null;
    return
  }
  if(op==='mute'){s.muted=!s.muted;return}
  if(op==='prefs'||op==='book'||op==='carry'||op==='ends')return open(s,op);
  if(s.panel){
   if(op==='back')return open(s,'');
   if(['motion','instant','unread'].includes(op)){s[op]=!s[op];s.revision++;return}
   const arr=entries(s);
   if(op==='next'||op==='prev'){s.page=wrap(s.page+(op==='next'?1:-1),Math.ceil(arr.length/6)||1);return}
   if(op.startsWith('save:')&&s.live&&!s.replay){
    const i=+op.slice(5);if(i<0||i>=6)return;
    confirm(s,F.save(s.live),s.slots[i]?'記録 '+(i+1)+' を上書きしますか？':'記録 '+(i+1)+' に保存しますか？','save',i);return
   }
   if(op.startsWith('row:')){
    const i=+op.slice(4),e=arr[i];if(!e?.record)return;
    if(s.panel==='ends')confirm(s,e.record,'この結末の航跡を再生しますか？','replay');
    else if(s.panel==='carry')confirm(s,e.record,'旧版の記録から再開しますか？','carry',i);
    else confirm(s,e.record,s.panel==='log'?'ここから読み直しますか？':'この記録を読み込みますか？')
   }
   return
  }
  if(s.mode==='story'){
   if(op==='back'&&s.hide){s.hide=false;return}
   if(op==='back'||op==='map'){if(!s.replay)depth(s,s.live.g===g?1:0);map(s,!s.replay);return}
   if(op==='hide'){s.hide=!s.hide;s.skip=s.auto=false;return}
   if(op==='go'){if(s.skip){s.skip=false;return}go(s);return}
   if(!s.hide&&op==='auto'&&(s.replay||!s.live.n.pick&&!s.live.n.end)){s.auto=!s.auto;s.skip=false;return}
   if(s.replay){if(op==='prev')replayLine(s,s.replay.index-1);return}
   if(op==='log')return open(s,'log');
   if(op==='swap'&&[0,1].includes(s.compare)){
    const i=1-s.compare;resume(s,s.legacy[i].record,false);s.compare=i;return
   }
   if(op==='retry'){
    const q=s.live.trail.findLast(e=>e.n.pick&&e.n.id!==g.start);
    if(q)resume(s,F.prefix(s.live,q.n.id));return
   }
   if(op==='skip'){
     if(!s.unread&&!s.wasRead&&!s.skip)return notice(s,'未読で停止　設定で未読スキップを変更できます');
     if(!s.live.n.pick&&!s.live.n.end){s.auto=false;s.skip=!s.skip}
     return
   }
   if(op.startsWith('answer:')){
    const e=s.live.n.out.find(e=>e.id===op.slice(7));if(s.live.n.pick&&e&&F.allows(e,s.live)){s.fx='select';go(s,e.id)}
   }
   return
  }
  if(op.startsWith('person:')){
    const r=+op.slice(7),cur=g.nodes[s.current?.at];
    if(s.r===r)depth(s,1);
    else pick(s,r,cur?.route===B.cast[r].id?cur.ch:0);
    s.fx='select'
  }else if(op.startsWith('chapter:')){
    const i=+op.slice(8);if(i===s.ch)depth(s,2);else pick(s,s.r,i)
  }else if(op.startsWith('point:')){
    const k=op.slice(6);pick(s,s.r,g.nodes[k].ch,k)
  }else if(op==='start'){
    const dest=target(s);
    if(s.current&&JSON.stringify(s.current)!==JSON.stringify(dest.record))confirm(s,dest.record,'今の位置を退避して読みますか？');
    else resume(s,dest.record)
  }else if(op==='replay')play(s);
  else if(op==='variant'){const n=s.log[s.k]?.length;if(n)s.variant=(s.variant+1)%n}
  else if(op==='next'||op==='prev'){resetCam(s);step(s,op==='next'?1:-1)}
  else if(op==='in'||op==='out'||op==='back')depth(s,s.level+(op==='in'?1:-1));
  else if(op==='world')depth(s,0);
  else if(op==='chapters')depth(s,1);
  else if(op==='events')depth(s,2);
  else if(op==='locate')current(s);
  else if(op==='center')resetCam(s);
  else if(op==='filter'){s.filter=!s.filter;if(s.filter){resetCam(s);step(s,1)}}
  else if(op==='tour'){resetCam(s);s.tour=!touring;s.tourTime=0;s.steps=0}
 }
 function tick(s,dt){
  const d=s.motion?dt:1;
  s.t+=s.motion?dt:0;s.age+=d;s.opAge+=d;s.pulse+=d;s.ttl=Math.max(0,s.ttl-dt);
  const q=1-Math.exp(-d*14);
  s.x+=(s.panX-s.x)*q;s.y+=(s.panY-s.y)*q;s.zoom+=(s.mag-s.zoom)*q;
  if(s.panel||s.confirm||s.hide)return;
  if(s.tour){
   s.tourTime+=dt;
   if(s.tourTime>=2.45){s.tourTime=0;step(s,1);s.fx='select';if(++s.steps>=[B.cast.length,B.chapters.length,B.routes[s.r].flat().length][s.level])s.tour=false}
  }
  if(s.mode!=='story')return;
  if(s.skip){
   s.skipWait+=dt;if(s.skipWait>=.14){reveal(s);go(s)}return
  }
  if(s.seen<length(s)){
   if(s.seen+dt*27>=length(s))reveal(s);else s.seen+=dt*27
  }else if(s.auto){
   s.wait+=dt;if(s.wait>1.4+.039*length(s))go(s)
  }
 }
 return {B,F,g,boot,pack,read,amount,locate,current,keys,cast,hero,visited,reached,pick,step,depth,open,entries,resetCam,act,tick,target,length,cap,wrap,notice}
})();
if(typeof module!=='undefined')module.exports=Voyage;

function makePainter(canvas,art,surface){
 const V=Voyage,{B,F,g,cast,visited,amount,cap:clamp}=V,TAU=2*Math.PI;const K=(n,a=0,b=1)=>clamp(n,a,b),S=(v,l=0,h=1)=>{const n=K((v-l)/(h-l),0,1);return n*n*(3-2*n)},M=(x,y,u)=>x+(y-x)*u;
 const {sin,cos,max,min,abs,round,floor,PI,pow,exp}=Math;
 const ink='#030914',ice='#9eeeff',fog='#b6cddd',white='#f6fbff';
 const mono='"DM Mono",monospace',bar='Barlow,sans-serif',eng='Inter,sans-serif',jp='"Yu Gothic","Hiragino Sans","Noto Sans CJK JP",sans-serif',serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';
 let c=canvas.getContext('2d',{alpha:false});
 let W,H,X,Y,m,s,fx,t,n,hue,hits,hot,age;
 const save=fn=>{c.save();try{fn()}finally{c.restore()}};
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
  a(op*fx.bloom/54,()=>c.drawImage(q,x-w,y-h,2*w,2*h),'lighter')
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
 function icon(id,x,y,k,col){
  at(x,y,()=>{
   c.lineCap='round';c.lineJoin='round';
   const l=(...v)=>path(v,col,2.1),L=(...v)=>line(...v,col,2);
   if(id==='auto'||id==='skip'){
    for(let d of id==='skip'?[-6,4]:[0])path([[-5+d,-9],[7+d,0],[-5+d,9]],col,id==='skip'?1.5:0,true);
    if(id==='auto')dot(0,0,14,col,1.45,-1,3.75)
   }
   if(id==='log'){for(let j=-1;j<=1;j++){L(-6,j*7,12,j*7);rect(-13,j*7-1.4,2.8,2.8,col)}}
   if(id==='hide'){l([-14,0],[-7,-6],[0,-8],[7,-6],[14,0],[7,6],[0,8],[-7,6],[-14,0]);dot(0,0,4,col);L(-10,11,10,-11)}
   if(id==='cfg')for(let i=-1;i<2;i++){let u=i===0?6:-5+i*2;L(-12,8*i,u-4,8*i);L(u+4,i*8,12,i*8);dot(u,i*8,3,col,1.7)}
   if(id==='fs')for(const dx of [-1,1])for(const dy of [-1,1])l([dx*4,dy*11],[dx*11,dy*11],[dx*11,dy*4]);
   if(id==='mute'){
     path([[-13,-4],[-8,-4],[-1,-10],[-1,10],[-8,4],[-13,4]],col,1.9,true);
     if(s.muted){L(4,-4,12,4);L(4,4,12,-4)}else{dot(0,0,7,col,2,-.72,.72);dot(0,0,12,col,2,-.76,.76)}
   }
   if(id==='close'){L(-9,-9,9,9);L(9,-9,-9,9)}
  },k)
 }
 function emblem(x,y,k){
   at(x,y,()=>{
     dot(0,0,24,white+'ac',1.4,.12,5.72);
     dot(0,0,30,gold,2.15,-1.32,.38);
     at(0,0,()=>{star(0,0,18,white);dot(0,0,2.8,ink)},1.06,1.12,.23);
     at(0,0,()=>dot(0,0,39,gold,2,-.17,3.07),1,.26,-.46);
     diamond(9,-29,3,gold)
   },k)
 }
 const gold='#ffe0a3',blue='#70c8fc',dark='#020719',num=i=>String(i).padStart(2,'0');
 let field;
 const center=(str,x,y,sz,cl=white,font=jp,sp=1,wt)=>txt(str,x,y,sz,cl,font,sp,'center',wt);
 function fit(str,x,y,w,size,col=white,font=jp,sp=1,al='left',wt=700){
  c.font=wt+' '+size+'px '+font;
  const width=c.measureText(str).width+str.length*sp;
  txt(str,x,y,min(size,size*w/max(1,width)),col,font,sp,al,wt)
 }
 function wrap(text,limit){
   const lines=[];
   for(let v of text.split('\n')){
    while(v.length>limit){
     let k=limit;
     if('。、？！…」』'.includes(v[k]))k--;
     if('「『'.includes(v[k-1]))k--;
     lines.push(v.slice(0,k));v=v.slice(k)
    }
    lines.push(v)
   }
   return lines
 }
 function type(str,x,y,sz,col,font=jp,sp=1,phase=s.pulse){
   if(!s.motion||phase>.72)return txt(str,x,y,sz,col,font,sp);
   let px=x;c.font='700 '+sz+'px '+font;
   for(const [i,ch] of [...str].entries()){
    const f=S(phase+.08,i*.018,.27+i*.018);
    a(f,()=>txt(ch,px+18*(1-f),y,sz,col,font));px+=c.measureText(ch).width+sp
   }
 }
 function button(id,str,x,y,w,h,lit=false,col=ice,sz=m?29:22){
   const hover=id===hot,shape=bevel(x,y,w,h,11);
   path(shape,lit?grad(x,y,x+w,y,[0,col],[.63,'#f5fdff'],[1,col]):hover?'#23465cfa':'#040e21df');
   path(shape,lit||hover?white:col+'86',hover?2:1.2,true);
   if(lit){line(x+10,y+h-4,x+w*.51,y+h-4,ink+'5f',2);flare(x+w*.32,y,95,col,.55)}
   fit(str,x+w/2,y+h/2,w-23,sz,lit?ink:hover?col:white,jp,1.6,'center');
   hit(id,str,x,y,w,h)
 }
 function stamp(id,x,y,k=1){
  dot(x,y,28*k,'#031022b9');dot(x,y,28*k,id===hot?white:ice+'77',1.3);
  icon(id,x,y,k*1.2,id===hot?gold:white);
  hit(id,id==='mute'?(s.muted?'音をオンにする':'消音する'):'全画面切替',x-34*k,y-34*k,k*68,k*68)
 }
 // Art slots are independent of route count. A single sheet provides the three guest portraits.
 function imagePart(r){
  const pic=art[r.id]||art.guests;
  if(pic!==art.guests)return [pic,0,0,pic.width,pic.height];
  const width=pic.width/3;return [pic,width*(r.i-3)+2,0,width-4,pic.height]
 }
 function frame(r,x,y,w,h,k=1,ex=.52,ey=.32,shot=''){
  let [pic,u,v,pw,ph]=shot?[art[shot],0,0,art[shot].width,art[shot].height]:imagePart(r);
  const z=max(w/pw,h/ph)*k,sw=w/z,sh=h/z,[xx,yy]=shot?[.5,.3]:r.eye;
  c.drawImage(pic,u+K(xx*pw-ex*sw,0,pw-sw),v+K(yy*ph-ey*sh,0,ph-sh),sw,sh,x,y,w,h)
 }
 function medallion(r,x,y,rad){
  save(()=>{
    c.beginPath();c.arc(x,y,rad,0,TAU);c.clip();
    frame(r,x-rad,y-rad,rad*2,rad*2,r.i<3?2.27:1.06,.5,.445);
    rect(x-rad,y,2*rad,rad,grad(0,y,0,y+rad,[0,ink+'00'],[1,ink+'a3']))
  });
  dot(x,y,rad,r.color,2)
 }
 function orbit(x,y,rx,ry,rot,col,width=1,from=0,to=TAU){
  c.beginPath();c.ellipse(x,y,rx,ry,rot,from,to);c.strokeStyle=col;c.lineWidth=width;c.stroke()
 }
 function lock(x,y,col,k=1){
   at(x,y,()=>{
    dot(0,-3,6,col,2.4,PI,TAU);line(-6,-3,-6,2,col,2.4);line(6,-3,6,2,col,2.4);
    rect(-9,0,18,12,col);dot(0,5,2,ink)
   },k)
 }
 let seed=16001;
 const rnd=()=> (seed=(Math.imul(seed,1664525)+1013904223)>>>0)/4294967296;
 const dust=Array.from({length:192},()=>[rnd(),rnd(),rnd(),rnd()]);
 function background(){
   const w=W+48,h=H+48,drift=s.motion?s.dx:0;
   frame(null,-24+drift*18,-24+sin(t*.18)*7,w,h,1,.5,.5,'space');
   rect(0,0,W,H,'#00051a3b');
   for(const [u,v,z,q] of dust){
    const x=u*W+(drift*29+sin(t*.2+v*14)*6)*q,y=v*H+7*q*cos(t*.38+u*11);
    const tone=q>.88?gold:ice;
    a(.5+.39*sin(t*1.38+z*69),()=>{star(x,y,1+q*q*2.4,tone);if(q>.9)light(x,y,22,22,tone,.47)})
   }
 }
 function ticks(x,y,r,col,offset,density=96){
   at(x,y,()=>{
    for(let i=0;i<density;i++){
     const j=TAU*i/density,l=i%8===0?13:i%4===0?8:3;
     line(r*cos(j),r*sin(j),(r-l)*cos(j),(r-l)*sin(j),col+(i%4?'4c':'bb'),i%4?1:1.8)
    }
   },1,1,offset)
 }
 function planet(cx,cy,k=1){
  at(cx,cy,()=>{
   light(0,0,318,308,'#2687fd',.57);
   for(let r of [105,114,122,156,174,209,250,310,405,518])dot(0,0,r,ice+(r<175?'3a':'20'),r===156?1.6:1);
   ticks(0,0,155,ice,.08*t,120);ticks(0,0,305,blue,-.025*t,160);
   for(let j=0;j<3;j++)orbit(0,0,536+j*8,238+8*j,-.27,ice+'37');
   for(let i=0;i<3;i++)orbit(0,0,627+27*i,324+i*5,.51,blue+'33');
   for(let i=0;i<48;i++){
    let rot=TAU*i/48,p=cos(rot),q=sin(rot);
    if(i%4===0){line(120*p,120*q,690*p,690*q,ice+'24');diamond(174*p,174*q,3.3,ice+'89')}
    dot(250*p,250*q,1.6,ice+'73')
   }
   for(let j=0;j<5;j++){
    const z=t*(j%2?.11:-.13)+j*TAU/5;
    dot(0,0,115,ice+'8e',2,z,z+.72);dot(0,0,160,gold+'b4',2,z+.6,z+.87);
    dot(114*cos(z),114*sin(z),3.5,white)
   }
   orbit(0,0,190,35,-.42,ice+'99',1.35,PI,TAU);
   c.drawImage(art.orb,-99,-99,198,198);
   dot(0,0,99,ice+'c0',1.45);
   orbit(0,0,190,35,-.42,ice+'dc',1.55,0,PI);
   const a1=1.85+.22*sin(t*.48);at(0,0,()=>flare(190*cos(a1),35*sin(a1),74,gold,.9),1,1,-.42);
   flare(-55,-81,143,ice,1.04);light(-65,-72,85,85,ice,.45);
  },k)
 }

 // Constellation projection, in a 1060 × 680 tangent plane.
 const stars=[[467,94],[831,179],[878,450],[567,515],[211,481],[161,187]];
 const steps=[[112,412],[203,191],[330,328],[389,540],[529,393],[539,124],[696,218],[719,463],[882,541],[936,288]];
 // A page uses at most six portrait anchors. The last page preserves their spatial slots.
 const pageSize=stars.length;
 function chapterRange(route,index){
   // At a merge, favor the branches that led to this point.
   const merge=route[index].some(k=>(g.prev.get(k)||[]).length>1);
   let anchor=index;
   if(merge&&index>0&&route[index].length===1)anchor--;
   else if(!index&&route.length>1)anchor++;
   else if(index===route.length-1&&index>1)anchor--;
   return [max(0,anchor-1),min(route.length-1,anchor+1)]
 }
 function ribbon(x,y,u,v,col,active=false){
   line(x,y,u,v,col+(active?'cc':'60'),active?2:1.4);
   if(active){
    const p=(t*.53)%1;
    const xx=M(x,u,p),yy=M(y,v,p);
    light(xx,yy,36,36,col,.65);star(xx,yy,5,white)
   }
 }
 function label(str,x,y,w,col,active=false,sz=22){
   const h=sz+12;
   rect(x-w*.63,y-h/2,w*1.26,h,grad(x-w*.63,0,x+w*.63,0,[0,ink+'00'],[.17,ink+'e0'],[.83,ink+'e0'],[1,ink+'00']));
   fit(str,x,y,w,sz,active?col:white,jp,.85,'center')
 }
 function finder(x,y,rad,col){
   ticks(x,y,rad+15,col,-t*.18,64);
   for(let j=0;j<4;j++){
    const ang=j*PI/2+.19*sin(t*1.4);
    dot(x,y,rad+8,white,2.8,ang-.19,ang+.18);
    diamond(x+(rad+15)*cos(ang),y+(rad+15)*sin(ang),4.5,col)
   }
   dot(x,y,rad+15,col+'7c',1.25);flare(x+.35*rad,y-rad,rad*1.4,col,.77)
 }
 function world(q,add){
   planet(530,319,.84);
   const start=floor(q.r/pageSize)*pageSize,team=B.cast.slice(start,start+pageSize);
   for(const [slot,r] of team.entries()){
    const i=start+slot;
    const col=r.color,active=q.r===i;
    const [x,y]=stars[slot];
    let prev=[530,319],alpha=Math.atan2(y-319,x-530),d=Math.hypot(x-530,y-319);
    for(let j=0;j<11;j++){
     const theta=alpha+.31*sin(j*.69+1.15)+.09*sin(j*2.9+i);
     const f=j<5?104+(d-104)*j/5:d+(j-5)*51;
     const u=j===5?x:530+cos(theta)*f,v=j===5?y:319+sin(theta)*f;
     const on=V.reached({...s,r:i},Math.min(j,9));
     if(j)ribbon(...prev,u,v,col,active||on);
     prev=[u,v];
     if(j===5)continue;
     dot(u,v,j%3?2.7:4,col);star(u,v,on?9:j%3?4:7,white);
     light(u,v,39,39,col,on?.95:.53)
    }
   }
   for(const [slot,r] of team.entries()){
    const i=start+slot;
    const [x,y]=stars[slot],col=r.color,id='person:'+i;
    const active=q.r===i,sel=active||hot===id;
    const rad=(m?60:52)+(active?13:0)+(!active&&sel?5:0);
    const count=amount(s,B.routes[i].flat());
    a(s.filter&&count===B.routes[i].flat().length&&!sel?.46:1,()=>{
     light(x,y,rad*2.45,rad*2.45,col,sel?.84:.45);dot(x,y,rad+6,ink);
     medallion(r,x,y,rad);
     dot(x,y,rad+6,col+'a5',1.5);
     if(sel)finder(x,y,rad,col);
     if(count)dot(x,y,rad+5,gold,4,-PI/2,TAU*count/21-PI/2);
     if(s.current?.at.startsWith(r.id+'.'))star(x+rad*.8,y-rad*.8,11,gold);
     label(r.name,x,y+rad+32,m?213:189,col,sel,m?32:24);
     rect(x-97,y+rad+(m?56:45),194,24,grad(x-97,0,x+97,0,[0,ink+'00'],[.17,ink+'d0'],[.83,ink+'d0'],[1,ink+'00']));center(num(i+1)+'   /   '+r.sign,x,y+rad+(m?68:57),m?19:15.5,col,mono,2.2);
     if(active)flare(x,y+rad+13,88,col,.64)
    });
    add(id,r.name+'の航路',x-93,y-rad-15,186,2*rad+65)
   }
 }
 const titleOf=k=>{
   const n=g.nodes[k];
   if(visited(s,k)||n.pick||n.ch===0)return n.title;
   return n.end?'結末 '+num(n.sort+1):n.sort!=null?'未観測 '+String.fromCharCode(65+n.sort):B.chapters[n.ch]
 };
 function pin(id,x,y,name,tag,col,on,active,now,kind,width,add){
   const sel=active||id===hot,rad=sel?29:22;
   a(!sel&&s.filter&&on?.48:1,()=>{
    light(x,y,94,94,col,sel?.92:on?.62:.28);
    dot(x,y,rad+3,dark);
    if(kind===1)diamond(x,y,rad+4,col,2.2);else dot(x,y,rad,on||sel?col:ice+'87',2);
    if(sel)finder(x,y,rad,col);
    if(now)diamond(x-63,y-53,7,gold);
    if(kind===2&&!on)lock(x,y,col);
    else if(on||sel){star(x,y,sel?18:12,on?gold:white);light(x,y,27,27,col,.73)}
    else{diamond(x,y,6,col);dot(x,y,14,col+'94',1)}
    center(tag,x,y-(sel?63:50),m?23:18,sel?gold:col,mono,1.5);
    label(name,x,y+61,width,col,sel,m?30:22)
   });
   add(id,tag+' '+name,x-width*.49,y-40,width*.98,119)
 }
 function cluster(q){
   const chapters=B.routes[q.r],[l,h]=chapterRange(chapters,q.ch),keys=chapters.slice(l,h+1).flat(),{columns,pos}=F.layout(g,keys);
   const coord=k=>{const {x,y}=pos.get(k);return [125+793*x/max(1,columns.length-1),326+y*min(198,473/max(1,columns[x].length-1))]};
   return {keys,columns,pos,coord,points:keys.map(coord)}
 }
 function route(q,add){
   const col=B.cast[q.r].color,chapters=B.routes[q.r];
   let points=[],edges=[];
   a(.33,()=>planet(525,331,1.18));rect(0,0,1060,680,'#00051b44');
   if(q.level===1){
    const start=floor(q.ch/steps.length)*steps.length;
    steps.slice(0,chapters.length-start).forEach(([x,y],j)=>{
     const i=j+start;
     const on=amount(s,chapters[i])>0,sel=i===q.ch;
     points.push(['chapter:'+i,x,y,B.chapters[i],'CH '+num(i+1),col,on,sel,chapters[i].includes(s.current?.at),chapters[i].length>1?1:0,175]);
     if(j)edges.push([...steps[j-1],x,y,col,on||sel])
    })
   }else{
    const {keys,columns,pos,coord}=cluster(q);
    const path=new Set(),r=s.log[q.k]?.[s.variant]||(q.k===s.current?.at?s.current:null);
    if(r)for(const {n,e} of V.read(r).trail)path.add(n.id+'>'+e.to);
    for(let k of keys){
     const n=g.nodes[k],on=visited(s,k),sel=q.k===k;
     for(const e of n.out)if(pos.has(e.to)){
      const used=path.has(k+'>'+e.to);
      edges.push([...coord(k),...coord(e.to),used?gold:col,used||sel])
     }
     points.push(['point:'+k,...coord(k),titleOf(k),'CH '+num(n.ch+1),col,on,sel,s.current?.at===k,n.end?2:n.pick?1:0,min(240,775/(columns.length-1))])
    }
   }
   for(const edge of edges)ribbon(...edge);
   for(const p of points)pin(...p,add)
 }
 function drawField(q,active,k=1,ax=0,ay=0){
   const {x,y,w,h}=field,L=min(w/1060,h/680)*q.zoom*k;
   const xx=x+w/2+q.x-(530+ax)*L,yy=y+h/2+q.y-(340+ay)*L;
   function add(id,name,u,v,b,d){
    if(!active)return;
    const left=max(xx+u*L,x),top=max(yy+v*L,y),right=min(x+w,xx+(u+b)*L),bottom=min(y+h,yy+(v+d)*L);
    if(right-left>30&&bottom-top>30)hit(id,name,left,top,right-left,bottom-top)
   }
   clip(bevel(x,y,w,h,0),()=>at(xx,yy,()=>q.level?route(q,add):world(q,add),L))
 }
 function space(){
  const p=s.motion&&s.previous?S(age,0,.46):1,dir=s.previous?.level<s.level?1:-1;
  // Dolly through the marker that opened the next layer. Pointer targets use the same projection.
  const parent=dir>0?s.previous:s;
  const [cx,cy]=!parent||p===1?[530,340]:parent.level===0?stars[parent.r%pageSize]:steps[parent.ch%steps.length];
  const ux=(cx-530)*.59,uy=(cy-340)*.59;
  if(p<1)a(1-p,()=>drawField(s.previous,false,1+dir*p*(dir>0?.62:.38),ux*p,uy*p));
  a(p,()=>drawField(s,true,1-dir*.31*(1-p),-ux*(1-p),-uy*(1-p)));
  const {x,y,w,h}=field;
  for(const u of [x+17,x+w-17])for(const v of [y+15,y+h-15])cross(u,v,6,ice+'b4');
  if(!m){
   for(let i=0;i<100;i++)line(17,y+30+i*6,17+(i%10?3:11),y+30+i*6,ice+'56');
   txt(['CELESTIAL ATLAS     /     '+num(B.cast.length),'CHAPTERS     /     '+num(B.chapters.length),'EVENTS     /     '+num(B.routes[s.r].flat().length)][s.level],42,y+26,16,ice,mono,2.4);
  }
  if(s.zoom>1.05){
   const l=w-162,u=y+22;
   rect(l,u,123,78,dark+'e2');
   const positions=s.level===0?stars:s.level===1?steps:cluster(s).points;
   positions.forEach(([a,b])=>dot(l+a*.116,u+b*.115,2.7,ice));
   path(bevel(l+61-(61+s.x*123/w)/s.zoom,u+39-(39+s.y*78/h)/s.zoom,122/s.zoom,78/s.zoom,0),gold,1.7,true)
  }
 }
 function header(){
   const h=m?200:105;
   rect(0,0,W,h,grad(0,0,0,h,[0,'#04091af7'],[1,'#050d21bd']));
   line(32,h-1,W-32,h-1,ice+'75');line(34,h-1,143,h-1,gold,2.6);
   emblem(69,51,.96);
   txt('CONSTELLATION',125,41,42,white,bar,4.4);
   txt('ASTER    /    星を返す夜',127,78,17,gold,jp,3);
   for(const [i,op] of ['world','chapters','events'].entries()){
    const left=(m?32:533)+i*(m?279:172),w=m?279:172,y=m?151:52,active=i===s.level;
    if(active||hot===op)rect(left,y-42,w,84,grad(0,y-42,0,y+42,[0,ice+'00'],[1,ice+(active?'29':'17')]));
    const str=['全体','章','分岐'][i];
    center('0'+(i+1),left+w*.24,y+1,m?23:18,active?gold:ice,mono,1);
    center(str,left+w*.592,y,m?32:24,active?white:fog,jp,5);
    if(i)line(left,y-14,left,y+14,ice+'60');
    if(active){line(left+8,h-2,left+w-8,h-2,ice,3);flare(left+w*.5,h-2,97,ice,.72)}
    hit(op,str+'を表示',left,y-41,w,82)
   }
   button('book','記録',m?491:1163,21,m?103:119,63,false,ice,m?28:22);
   button('prefs','設定',m?604:1296,21,m?103:119,63,false,ice,m?28:22);
   stamp('mute',m?754:1469,52,m?1.16:1);stamp('fs',m?842:1547,52,m?1.16:1)
 }
 function profile(){
   const r=cast(s),col=r.color,h=m?H-(field.y+field.h+94):H,y=H-h,x=m?40:1092,w=m?824:459;
   const pulse=s.motion?1-S(s.pulse,0,.55):0;
   const py=m?y:0,px=m?422:1010;
   const shape=m?[[px+75,y],[W,y],[W,H],[px,H]]:[[px+100,0],[W,0],[W,H],[px,H]];
   if(m)rect(0,y,W,h,grad(0,y,0,H,[0,'#081329fa'],[1,'#040b1d']));
   clip(shape,()=>{
    frame(r,px,py,W-px,h,(m?1.08:1.04)+pulse*.076+.008*sin(t*.75),m?.6:.58,m?.33:.315);
    rect(px,y,W-px,h,grad(px,0,W,0,[0,dark+'ff'],[m?.38:.3,dark+(m?'68':'00')],[1,dark+'00']));
    rect(px,y,W-px,h,grad(0,y,0,H,[0,dark+'67'],[.21,dark+'00'],[m?.49:.43,dark+'00'],[.69,dark+'c8'],[.91,dark+'fa'],[1,dark]));
    if(pulse>0)a(pulse,()=>{rect(px,y,W-px,h,col+'33');flare(px+271,y+h*(1-pulse),422,col)})
   });
   line(...shape[0],...shape[3],col+'a6',1.5);
   const dd=m?H-177:724,cy=m?y+45:459;
   if(m)line(0,y,W,y,col+'8a',1.6);
   flare(m?506:1061,m?y:451,135,col,.74);
   txt('0'+(s.r+1)+'    /    '+r.sign,x,cy,m?24:20,col,mono,3);
   if(!m)txt(r.role,x+w,cy,19,white,jp,2,'right');
   const nm=m?min(54,377/r.name.length):min(58,423/r.name.length);
   type(r.name,x,cy+(m?64:55),nm,white,serif,3);
   txt(r.en,x+2,cy+(m?122:104),m?24:19,col,eng,4);
   if(m)txt(r.role+'　/　'+r.place,x,cy+151,25,fog);
   const node=g.nodes[s.k],ks=B.routes[s.r].flat(),count=amount(s,ks);
   const rank=s.level===0?'EP. '+num(s.r+1):'CH. '+num(s.ch+1);
   const title=[r.chapter,B.chapters[s.ch],titleOf(s.k)][s.level];
   let yy=dd-(m?151:101);
   line(x,yy-(m?30:21),x+w,yy-(m?30:21),col+'69');
   txt(rank,x,yy+(m?11:8),m?23:18,col,mono,1.5);
   fit(title,x+98,yy+(m?11:8),m?548:352,m?34:25,white);
   const sy=yy+(m?70:54),nv=s.log[s.k]?.length||0;
   if(s.level===2){
    if(nv){
     const hist=V.read(s.log[s.k][s.variant]).trail.filter(e=>e.n.pick&&e.n.id!==g.start);
     const text=hist.length?hist.map(e=>e.e.label).join(' · '):'ここまでの航跡';
     fit(text,x,sy,w,m?26:18,gold,jp,.6)
    }else txt(node.end?'未読　／　親密度や約束が影響します':'未読　／　手前の選択からたどれます',x,sy,m?25:20,fog)
   }else{
    const text=s.level?B.clock[s.ch]+'   '+(V.reached(s,s.ch)?'既読あり':'未読'):(m?'進行度':r.place);
    txt(text,x,sy,m?24:18,fog,jp,.6);
    const dx=(m?260:130)/B.chapters.length;
    for(let j=0;j<B.chapters.length;j++)diamond(x+w-(m?396:217)+dx*j,sy,m?9:4.8,V.reached(s,j)?gold:j===s.ch?col:fog+'69',V.reached(s,j)?0:1.6);
    txt(num(count)+' / '+num(ks.length),x+w,sy,m?24:17,white,mono,1,'right')
   }
   let bc=m?86:67;
   button('start',V.target(s).label,x,dd,w*.564,bc,true,col,m?32:23);
   const op=s.level<2?'in':nv?'replay':'out';
   button(op,s.level===0?'章を開く':s.level===1?'分岐を開く':nv?'航跡を再生':'章に戻る',x+w*.59,dd,w*.41,bc,false,col,m?30:21);
   if(s.level===2&&nv>1)button('variant','返事を切替　'+(s.variant+1)+' / '+nv,x,dd+bc+10,w,m?70:54,false,gold);
   else center(['人物をもう一度選ぶと章へ','章をもう一度選ぶと分岐へ',nv?'この場面までの選択を再生':'金の星は読んだ場面'][s.level],x+w/2,dd+bc+(m?46:52),m?24:18,fog,jp,1)
 }
 function footer(){
   const y=m?field.y+field.h+5:799,hh=m?75:60;
   if(!m)line(27,777,1015,777,ice+'63');
   const opts=[['carry',m?'旧記録':'旧記録  15'],['ends',m?'結末':'結末 '+num(amount(s,g.ends))+'/'+num(g.ends.length)],['locate','現在地'],['filter','未読'],['tour',s.tour?'停止':'巡回'],['center',m?'全景':'全景'],['prev','前'],['next','次']];
   const widths=m?[135,103,131,94,95,98,75,75]:[154,174,125,100,105,101,68,68];
   let x=m?17:40;
   for(const [i,[id,str]] of opts.entries()){
    button(id,str,x,y,widths[i],hh,!!s[id],i<2?gold:ice,m?28:20);x+=widths[i]+(m?8:13)
   }
   if(!m)txt('←  →   選択      /      ホイール   拡大      /      ドラッグ   移動      /      ESC   戻る',43,881,15,fog,jp,1)
 }
 function atlas(){
   space();profile();header();footer()
 }

 function story(){
   const st=s.live,n=st.n,old=st.g!==g,r=B.byId[n.route],col=r.color,rep=s.replay,full=s.seen>=V.length(s);
   const base=m?H-409:628,fade=s.motion?1-S(age,0,.58):0,wide=art[n.art||r.id]&&r.i<3;
   const left=m||wide?0:770;
   if(!wide&&!m){a(.54,()=>planet(380,422,1.44));line(left-2,0,left-2,H,col+"5f");flare(left,502,288,col,.86)}
   if(wide&&!m&&n.art!=='coffee'){
    const pic=art[r.id],w=W*1.23,xx=K(1020-r.eye[0]*w,W-w,0);
    frame(r,xx,0,w,H,1+.015*sin(.35*t)+.02*fade,.53,.33)
   }else frame(r,left,0,W-left,H,1.03+sin(.39*t)*.009+fade*.025,.52,m?.294:.33,n.art==='coffee'?'coffee':'');
   if(!m)rect(left,0,W-left,H,grad(left,0,W,0,[0,wide?'#02071aca':'#03091b'],[wide?.5:.31,ink+'29'],[1,ink+'00']));
   rect(0,0,W,H,grad(0,0,0,H,[0,ink+'e9'],[.2,ink+'00'],[.49,ink+'00'],[.8,ink+'92'],[1,ink+'fc']));
   if(s.hide){hit('go','表示を戻す',0,0,W,H);return}
   if(!n.pick||!full||rep)hit('go',rep?'航跡を進める':full?'次へ':'全文を表示',0,114,W,H-215);
   const x=m?36:58;
   button('map',rep?'再生終了':'星図へ',x,28,m?180:132,m?77:57,false,col);
   if(!rep)button('book','記録',m?233:207,28,m?140:111,m?77:57);
   button('prefs','設定',m?389:333,28,m?140:111,m?77:57);
   stamp('mute',W-156,m?65:56,m?1.21:1);stamp('fs',W-61,m?65:56,m?1.21:1);
   if(!m)txt(old?'ASTER   /   SAVE  01 → 02':'CONSTELLATION     /     '+r.sign+'     /     '+B.clock[n.ch],W-236,58,19,col,mono,2,'right');
   const h=m?162:144;
   const meta=rep?'REPLAY   /   '+num(rep.index+1)+'   OF   '+num(rep.lines.length):old?'ASTER   /   15':'CHAPTER  '+num(n.ch+1)+'    /    '+r.sign;
   txt(meta,x,h,m?25:21,col,mono,2.8);
   type(old?'もう一つの朝':n.end?'星を返す朝':B.chapters[n.ch],x,h+(m?62:52),m?44:40,white,serif,4,age);
   if(!rep&&!old){
    const yy=h+(m?127:113),w=m?424:471;
    rect(x-13,yy-27,w,55,grad(x,0,x+w,0,[0,dark+'cd'],[1,dark+'00']));
    for(let i=0;i<3;i++){diamond(x+14+i*33,yy,10,col,1.6);if(st.bond>i){diamond(x+14+i*33,yy,7,gold);light(x+14+i*33,yy,25,25,col,.9)}}
    txt([st.flags.has('token')?r.token:'',st.flags.has('pledge')?'約束':''].filter(Boolean).join('　／　')||'親密度',x+112,yy,m?24:21,white)
   }
   if(old){
     const picked=st.trail.filter(({n})=>n.pick).at(-1);
     if(picked)fit('返事　'+picked.e.label,x,h+118,m?627:555,m?28:24,gold);
     if([0,1].includes(s.compare))button('swap',(s.compare?'記録 A':'記録 B')+'　朝食を比較',x,m?(n.end?base-358:base-144):h+163,m?425:290,m?80:59,false,gold)
   }
   const bx=m?29:66,bw=W-2*bx;
   path(bevel(bx,base,bw,H-base-13,21),grad(0,base,0,H,[0,'#05132bea'],[.6,'#030a1bf4'],[1,'#050b19ee']));
   line(bx+21,base,W-bx,base,col+'99');line(bx+21,base,bx+297,base,col,3);
   flare(bx+82+fade*228,base,185,col,.96);
   const lx=bx+(m?34:61);
   txt(n.speaker,lx,base+(m?58:43),m?36:30,col,jp,2);
   const code=old?'ARCHIVE   15':n.end?'END   '+num(n.sort+1):r.place;
   txt(code,W-lx,base+(m?58:43),m?24:19,fog,jp,1.4,'right');
   const lines=wrap(n.text,m?20:41);let seen=floor(s.seen);
   for(const [i,l] of lines.entries()){
    if(seen>0)txt(l.slice(0,seen),lx,base+(m?(lines.length>3?109:129):102)+i*(m?(lines.length>3?40:48):43),m?(lines.length>3?31:34):30,white,jp,1.2,'left',500);
    seen-=l.length
   }
   if(full&&(!n.pick||rep))star(W-lx-6,H-(m?127:99)+sin(t*4)*3,9,col);
   if(full&&n.pick&&!rep){
    const gap=m?103:79,width=m?W-86:588;
    for(const [i,e] of n.out.entries()){
     const y=base-22-(n.out.length-i)*gap,off=!F.allows(e,st);
     if(off){path(bevel(x,y,width,gap-11,9),'#060d20dd');lock(x+41,y+(gap-11)/2,gold,1.13);fit(e.hint,x+86,y+(gap-11)/2,width-117,m?30:22,fog)}
     else button('answer:'+e.id,num(i+1)+'　'+e.label,x,y,width,gap-11,false,col,m?34:24)
    }
   }else if(rep){
    const ans=rep.lines[rep.index].e;
    if(n.pick&&ans)button('go','選んだ返事　／　'+ans.label,x,base-128,m?W-2*x:613,m?90:77,true,col)
   }
   if(n.end&&full){
    const yy=base-(m?238:182);
    rect(0,yy-29,m?W:795,base-yy+29,grad(0,0,m?W:795,0,[0,dark+'de'],[1,dark+'00']));
    type(n.title,x,yy+29,m?55:49,gold,serif,3,age);
    if(!rep){button('retry','返事を選び直す',x,base-(m?121:89),m?462:335,m?93:65,false,gold);
     button('go','星図に戻る',m?530:412,base-(m?121:89),m?320:229,m?93:65,true,col)}
   }
   const opts=rep?[['prev','一つ前'],['auto',s.auto?'停止':'自動'],['hide','非表示']]:[['log','履歴'],['auto',s.auto?'停止':'自動'],['skip',s.skip?'停止':'スキップ'],['hide','非表示']];
   const bw2=m?194:159;
   for(let [i,[id,str]] of opts.entries()){
    if(!rep&&(n.pick||n.end)&&['auto','skip'].includes(id))continue;
    const u=W-bx-23-(opts.length-i)*bw2,z=H-(m?65:52);
    if(s[id]||hot===id)rect(u,z-29,bw2-6,58,col+'2e');
    if(id!=='prev')icon(id,u+28,z,m?1.18:1.01,col);
    center(str,u+bw2*.6,z,m?27:20,white);
    hit(id,str,u,z-(m?41:30),bw2,m?82:60)
   }
   if(!m)txt('ASTER   /   '+(rep?'FLIGHT RECORDER':s.wasRead?'READ':'NEW')+'      '+(s.auto?'AUTO':s.skip?'SKIP':''),lx,H-52,16,fog,mono,2.6)
 }
 function panel(){
   hits=[];rect(0,0,W,H,'#010719dd');
   const w=m?852:1096,h=m?1322:807,x=X-w/2,y=(H-h)/2,f=x+46,z=w-92;
   path(bevel(x,y,w,h,27),'#071328fa');path(bevel(x,y,w,h,27),ice+'80',1.5,true);
   const labels={book:['航行記録','SAVE  /  LOAD'],prefs:['設定','PREFERENCES'],log:['会話履歴','BACKLOG'],ends:['結末一覧','ENDINGS'],carry:['旧記録を読む','ASTER   /   V1 → V2']};
   const key=s.panel,[title,en]=labels[key];
   const l=y+(m?90:65);
   type(title,f,l,m?49:41,white,jp,3,s.opAge);
   txt(en,f,l+(m?64:47),m?23:17,ice,mono,3);
   button('back','戻る',x+w-(m?216:185),l-33,m?172:143,m?84:63);
   line(f,y+(m?202:142),x+w-46,y+(m?202:142),ice+'63');
   if(key==='prefs'){
     for(let [i,[id,label,note]] of [['motion','モーション','星図の動きと文字の演出'],['instant','台詞の即時表示','タップを待たずに全文表示'],['unread','未読スキップ','選択肢と結末では必ず停止']].entries()){
       const u=y+(m?309:219)+i*(m?187:109);
       txt(label,f,u,m?36:29);txt(note,f,u+(m?55:39),m?24:19,fog);
       button(id,label+'　'+(s[id]?'ON':'OFF'),f+.595*z,u-22,z*.405,m?85:67,s[id],ice)
     }
     const notes=['星図で人物をもう一度選ぶと章へ進みます。','拡大はピンチかホイール。ドラッグで移動。','航跡の再生中は本編の記録を保ちます。','手動保存は本編の「記録」から。','旧記録は元のデータを変更しません。'];
     notes.forEach((str,i)=>txt(str,f,y+(m?921:573)+i*(m?61:38),m?27:21,i===0?gold:fog));
     return
   }
   const list=V.entries(s),pages=max(1,Math.ceil(list.length/6)),offset=s.page*6;
   for(const [idx,e] of list.slice(offset,offset+6).entries()){
     const i=idx+offset,u=y+(m?227:158)+idx*(m?146:86),bh=m?133:78,can=key==='book'&&i>=2&&!!s.live&&!s.replay;
     const k='row:'+i,st=e.record?V.read(e.record):null;
     const wd=can?z-(m?158:161):z;
     rect(f,u,wd,bh,st?hot===k?'#214760':'#10263f':'#0a1c32');
     const r=st?.n.route?B.byId[st.n.route]:null;
     const tone=r?.color||fog;
     if(st){
      if(r)medallion(r,f+(m?61:46),u+bh/2,m?44:30);
      hit(k,e.label+'　'+st.n.title,f,u,wd,bh)
     }else if(key==='ends')lock(f+(m?61:46),u+bh/2,fog);
     else diamond(f+(m?61:46),u+bh/2,11,fog,1.5);
     const xx=f+(m?126:96),tx=wd-(xx-f)-12;
     let sub=st?(st.g===g?'CH '+num(st.n.ch+1):'ASTER')+'　'+(r?.name||'')+'　'+st.n.title:key==='ends'?'未開放':'空きスロット';
     if(key==='ends'&&st)sub=st.n.title+'　／　航跡を再生';
     fit(e.label.length>24?e.label.slice(0,23)+'…':e.label,xx,u+bh*.32,tx,m?31:23,st?white:fog);
     fit(sub,xx,u+bh*.7,tx,m?23:17,tone);
     if(can){button('save:'+(i-2),'保存',f+z-143,u,143,bh,false,gold);hits.at(-1).name='記録 '+(i-1)+' に保存'}
   }
   if(pages>1){
    button('prev','前へ',f,y+h-(m?143:105),m?193:178,m?87:65);
    button('next','次へ',f+z-(m?193:178),y+h-(m?143:105),m?193:178,m?87:65);
    center(num(s.page+1)+'   /   '+num(pages),X,y+h-(m?99:73),m?30:23,white,mono,2)
   }else if(key==='carry'){
     const notes=['A・B は澪の二つの返事を残したサンプルです。','朝食の場面で「朝食を比較」を押すと切り替わります。','同じサイトに保存された旧版の記録もここに表示します。'];
     if(list.length<=3)notes.forEach((v,i)=>fit(v,f,y+h-(m?358:187)+i*(m?63:43),z,m?27:21,i?fog:gold))
   }else if(!list.length)center('まだ履歴はありません',X,Y,30,fog)
 }
 function modal(){
   hits=[];rect(0,0,W,H,'#020611d3');
   const w=790,x=X-w/2;
   path(bevel(x,Y-154,w,308,29),'#091931');path(bevel(x,Y-154,w,308,29),gold,1.7,true);
   center('C O N F I R M',X,Y-103,21,gold,mono,3);
   fit(s.confirm.label,X,Y-36,w-82,m?35:31,white,jp,1,'center');
   button('no','キャンセル',x+50,Y+34,320,83);
   button('yes','決定',X+25,Y+34,320,83,true,gold)
 }
 return function draw(state,width,height){
   s=state;W=width;H=height;X=W/2;Y=H/2;m=W<H;age=s.age;t=s.t;hot=s.hot;hits=[];fx={glow:true,bloom:54};
   c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
   field=s.field={x:0,y:m?201:105,w:m?W:1051,h:m?min(H*.51-145,778):662};
   background();
   if(s.mode==='story')story();else atlas();
   if(s.panel)panel();
   if(s.confirm)modal();
   if(s.ttl>0&&!s.confirm)a(min(1,s.ttl*3),()=>{
    const y=m?H*.39:110,w=m?809:728;
    path(bevel(X-w/2,y,w,74,19),dark+'f8');line(X-w/2+20,y,X+w/2,y,gold,2);
    fit(s.toast,X,y+37,w-47,m?26:21,gold,jp,1,'center')
   });
   return hits
 }
}

(async function game(){
 const $=id=>document.getElementById(id),stage=$('stage'),cv=$('sky'),act=$('actions'),speak=$('speak'),loader=$('loading');
 const V=Voyage,key='aster.16.sky.v2',art={};let store,raw;
 try{store=localStorage;raw=JSON.parse(store.getItem(key))}catch{}
 const s=V.boot(raw,store,matchMedia('(prefers-reduced-motion: reduce)').matches);
 const surface=(w,h)=>{const p=document.createElement('canvas');p.width=w;p.height=h;return p};
 let count=0;
 try{
  await Promise.all(Object.entries(media.art).map(async([k,url])=>{
   const pic=new Image();pic.src=url;await pic.decode();art[k]=pic;
   $('meter').style.width=(++count/Object.keys(media.art).length*100)+'%'
  }));
  await Promise.allSettled(['700 42px Barlow','400 21px "DM Mono"','700 20px Inter'].map(k=>document.fonts.load(k)))
 }catch{ $('status').textContent='画像を取得できませんでした。もう一度開いてください。';return }
 let w,h,scale,raf=0,prev=0,hits=[],revision=s.revision,err=false,music='',ctx,fallback=false;
 const draw=makePainter(cv,art,surface),elms=new Map(),track=new Audio();
 track.loop=true;track.volume=.41;
 function audio(){
   if(s.muted||document.hidden){track.pause();s.fx='';return}
   const name=s.mode==='map'?'echo':s.live.n.end?'home':'table';
   if(name!==music){track.src=media.audio[name];music=name}
   if(track.paused&&!fallback){fallback=true;track.play().catch(()=>{}).finally(()=>fallback=false)}
   if(s.fx&&ctx&&ctx.state==='running'){
    const o=ctx.createOscillator(),amp=ctx.createGain(),t=ctx.currentTime;
    o.frequency.value={tick:836,select:659,bell:1318}[s.fx]||835;
    o.connect(amp).connect(ctx.destination);amp.gain.setValueAtTime(.038,t);
    amp.gain.exponentialRampToValueAtTime(.0001,t+(s.fx==='bell'?1.09:.21));o.start();o.stop(t+1.12)
   }
   s.fx=''
 }
 function flush(){
  if(revision===s.revision)return;
  revision=s.revision;
  try{store.setItem(key,V.pack(s))}catch{if(!err){V.notice(s,'保存できない環境です。このタブでのみ記録します');err=true}}
 }
 function size(){
   const tall=innerHeight>innerWidth;
   w=tall?900:1600;h=tall?V.cap(900*innerHeight/innerWidth,1500,2080):900;
   scale=Math.min(innerWidth/w,innerHeight/h);
   const k=Math.min(1.46,devicePixelRatio*scale);
   cv.width=Math.round(w*k);cv.height=Math.round(h*k);
   stage.style.width=w*scale+'px';stage.style.height=h*scale+'px';paint()
 }
 function dom(){
   const used=new Set();
   for(const {id,name,x,y,w:b,h:d} of hits){
    if(used.has(id))continue;
    used.add(id);
    let el=elms.get(id);
    if(!el){
     el=document.createElement('button');act.append(el);elms.set(id,el);
     el.addEventListener('click',e=>{if(e.detail===0){e.preventDefault();perform(id)}});
     el.addEventListener('focus',()=>s.hot=id)
    }
    if(el.getAttribute('aria-label')!==name)el.setAttribute('aria-label',name);
    const pos=[x,y,b,d].map(Math.round).join('|');
    if(el.dataset.pos!==pos){
      el.dataset.pos=pos;el.style.cssText='left:'+x*100/w+'%;top:'+y*100/h+'%;width:'+b*100/w+'%;height:'+d*100/h+'%;z-index:'+(id==='go'?1:2)
    }
   }
   for(const [k,el] of elms)if(!used.has(k)){el.remove();elms.delete(k)}
   const n=s.live?.n;
   const desc=s.confirm?s.confirm.label:s.panel?({prefs:'設定',carry:'旧記録',book:'航行記録',ends:'結末',log:'会話履歴'})[s.panel]:
    n?n.speaker+'　'+n.text+(s.replay?.lines[s.replay.index].e?.label||''):V.cast(s).name+'　'+(s.level?V.B.chapters[s.ch]:V.cast(s).chapter);
   if(speak.textContent!==desc)speak.textContent=desc
 }
 function paint(){
  hits=draw(s,w,h);dom();flush();audio()
 }
 function animate(now){
   const dt=(now-prev)*.001;
   if(dt>=(s.age<.58||s.pulse<.64||Math.abs(s.zoom-s.mag)>.003||pointers.size?.013:.031)){
    prev=now;V.tick(s,Math.min(.125,dt));paint()
   }
   raf=requestAnimationFrame(animate)
 }
 function perform(id){
   if(!id)return;
   if(id==='fs'){
    if(document.fullscreenElement)document.exitFullscreen().catch(()=>{});
    else if(document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>V.notice(s,'全画面表示を利用できません'));
    else V.notice(s,'全画面表示を利用できません');return
   }
   if(id==='mute'&&s.muted){
    try{ctx??=new AudioContext();ctx.resume().catch(()=>{})}catch{}
   }
   V.act(s,id);paint()
 }
 const pointers=new Map();
 const onMap=()=>s.mode==='map'&&!s.panel&&!s.confirm;
 const inField=p=>onMap()&&p.x<s.field.w&&p.y>=s.field.y&&p.y<=s.field.y+s.field.h;
 const pos=e=>{const r=stage.getBoundingClientRect();return {x:(e.clientX-r.left)*w/r.width,y:(e.clientY-r.top)*h/r.height}};
 const hit=p=>hits.findLast(a=>p.x>=a.x&&p.x<a.x+a.w&&p.y>=a.y&&p.y<a.y+a.h)?.id;
 function clampCam(){
  const k=(s.mag-1)*.5;
  s.panX=V.cap(s.panX,-s.field.w*k,s.field.w*k);s.panY=V.cap(s.panY,-s.field.h*k,s.field.h*k)
 }
 function zoom(p,f){
  const prev=s.mag;s.mag=V.cap(s.mag*f,1,3);
  s.panX+=(1-s.mag/prev)*(p.x-s.field.w/2-s.panX);
  s.panY+=(1-s.mag/prev)*(p.y-s.field.y-s.field.h/2-s.panY);
  clampCam();s.tour=false
 }
 let pin=0;
 stage.addEventListener('pointerdown',e=>{
   if(e.button!==0)return;
   const p=pos(e);stage.setPointerCapture(e.pointerId);
   pointers.set(e.pointerId,{p,start:p,id:hit(p),drag:false,field:inField(p)});
   if(pointers.size>1)for(let o of pointers.values())o.drag=true;
   if(document.activeElement instanceof HTMLButtonElement)document.activeElement.blur()
 });
 stage.addEventListener('pointermove',e=>{
  const p=pos(e),o=pointers.get(e.pointerId);s.dx=p.x*2/w-1;
  if(!o){s.hot=hit(p)||'';stage.style.cursor=s.hot?'pointer':inField(p)&&s.mag>1?'grab':'default';return}
  const dx=p.x-o.p.x,dy=p.y-o.p.y;
  o.p=p;
  if(Math.hypot(p.x-o.start.x,p.y-o.start.y)>13)o.drag=true;
  if(!o.field||!o.drag)return;
  if(pointers.size===2){
    const [a,b]=[...pointers.values()].map(q=>q.p);
    const next=Math.max(10,Math.hypot(a.x-b.x,a.y-b.y));
    if(pin)zoom({x:(a.x+b.x)/2,y:(a.y+b.y)/2},next/pin);
    pin=next
  }else{
   s.panX+=dx;s.panY+=dy;clampCam();s.tour=false
  }
 });
 function end(e){
   const o=pointers.get(e.pointerId);pin=0;pointers.delete(e.pointerId);
   if(!o||o.drag||e.type!=='pointerup')return;
   if(o.id===hit(pos(e)))perform(o.id)
 }
 for(const k of ['pointerup','pointercancel','lostpointercapture'])stage.addEventListener(k,end);
 stage.addEventListener('wheel',e=>{
  e.preventDefault();const p=pos(e);
  if(inField(p))zoom(p,Math.exp(V.cap(-e.deltaY*.002,-.5,.5)))
 },{passive:false});
 stage.addEventListener('contextmenu',e=>{e.preventDefault();perform('back')});
 window.addEventListener('keydown',e=>{
   if(e.metaKey||e.altKey||e.ctrlKey||e.repeat)return;
   const k=e.key;
   if((k==='Enter'||k===' ')&&document.activeElement instanceof HTMLButtonElement)return;
   let id=k==='Escape'?'back':k==='ArrowLeft'?'prev':k==='ArrowRight'?'next':'';
   if(k==='Enter'||k===' ')id=s.confirm?'yes':s.panel?'':s.mode==='story'?'go':'start';
   if(onMap())id=({ArrowDown:'in',ArrowUp:'out',Home:'locate',0:'center'})[k]||id;
   if(!s.panel&&!s.confirm&&s.mode==='story'&&!s.replay){
    if(/^[1-4]$/.test(k)&&s.live.n.pick&&s.seen>=V.length(s))id='answer:'+s.live.n.out[Number(k)-1]?.id;
    if(!s.hide)id=({a:'auto',s:'skip',l:'log',d:'book'})[k.toLowerCase()]||id;
    if(k.toLowerCase()==='h')id='hide'
   }
   if(!s.panel&&!s.confirm)id=({m:'mute',f:'fs',c:'prefs'})[k.toLowerCase()]||id;
   if(id){e.preventDefault();perform(id)}
 });
 addEventListener('resize',size);addEventListener('pagehide',flush);
 document.addEventListener('visibilitychange',()=>{
  cancelAnimationFrame(raf);audio();flush();
  if(!document.hidden){prev=performance.now();raf=requestAnimationFrame(animate)}
 });
 size();loader.hidden=true;prev=performance.now();raf=requestAnimationFrame(animate)
})();

})();