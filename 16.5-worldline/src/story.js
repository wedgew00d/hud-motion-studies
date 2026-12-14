// Each scene can belong to several people. A chapter is an address in time and space.
const Strait=(()=>{
 const F=typeof Flight!=='undefined'?Flight:require('./graph');
 const cast=[
  ['reika','星宮 礼華','REIKA','艦隊指揮官','#ff89ac',.606,.236],
  ['mio','水瀬 澪','MIO','通信技師','#77edff',.56,.256],
  ['sera','セラ・ヴァレン','SERA','テストパイロット','#ffb26a',.40,.214],
  ['ayano','椎名 綾乃','AYANO','船医・植物学者','#72efc1',.54,.245],
  ['noa','ノア・リード','NOA','機関主任','#ffe371',.48,.24],
  ['tamaki','御影 環','TAMAKI','星図記録官','#c0a1ff',.53,.255]
 ].map(([id,name,en,role,color,x,y],i)=>({id,name,en,role,color,eye:[x,y],i}));
 const chapters=[
 // time, chapter, landmark, radio code, x, y, keyframe, logline
 ['04:38','最後の灯台','七番岬','CAPE 07',-486,245,'light','消灯式の直前、無人のはずの島から返事が届く。'],
 ['04:43','七秒の遅れ','西水道','WEST PASS',-318,72,'mio','一度だけ、誰かと同じものを見る時間がある。'],
 ['04:47','地図にない家','旧市街','OLD TOWN',-212,-159,'bay','沈んだ街の住所が、古い海図に浮かび上がる。'],
 ['04:52','海の上の窓','南桟橋','PIER 12',-36,67,'hangar','船に残された二つの品。運べるのはひとつ。'],
 ['04:56','二人の当直','観測デッキ','DECK 03',129,237,'deck','次の点灯まで、誰かと二人で海を見ていた。'],
 ['05:02','白帆の帰港','潮見湾','SHIOMI BAY',291,63,'sun','夜明けに間に合うよう、白い船が湾を渡る。'],
 ['05:08','こちら、故郷','東中継所','RELAY 09',435,-148,'lounge','灯台の回線に、最後の一言を残す。'],
 ['05:12','明け方の航路','新港','NEW HARBOR',557,-37,'aster','朝日が昇り、最後の便が岸を離れる。']
 ].map(([time,title,place,code,x,y,pic,summary],i)=>({time,title,place,code,x,y,pic,summary,i}));
 const nodes={};
 const option=(id,label,to,flag,cond,hint)=>({id,label,to,flag,if:cond,hint});
 // A script line has its own speaker. The first listed character sets the initial point of view.
 function scene(id,ch,title,pic,people,lines,out,flags={}){
   const text=lines.map(pair=>pair[1]).join('\n');
   const edges=typeof out==='string'?[{to:out}]:out||[];
   nodes[id]={id,title,pic,people,lines,text,ch,out:edges,pick:edges.some(e=>e.label),end:!edges.length,...flags}
 }
 scene('lamp',0,'七番岬の消灯式','light',[0,1,2],[
  [0,'午前五時十二分。最後の連絡船が出たら、あの灯台を消すわ。'],
  [1,'あの、艦長。灯台が光るたびに、沖でもう一つ光ります。七秒遅れて。'],
  [2,'沖って……あそこ、去年、海に沈んだ街だよ？']
 ],'watch');
 scene('watch',0,'当直日誌','deck',[1,0],[
  [-1,'二十年つけてきた当直日誌の、最後の一行だけが空いていた。'],
  [1,'「異常なし」って書くの、少しだけ待ってくれませんか。'],
  [-2,'わかった。最後の一行は、二人で書こう。']
 ],'choose');
 scene('choose',1,'どこで光を待つ？','bay',[0,1,2],[
  [0,'次に灯台が回るまで、一分。私たちのうち、誰と確かめる？']
 ],[option('sound','澪と音を拾う','sound','voice'),option('wing','セラと上空へ出る','wing','sky'),option('log','礼華と日誌を開く','log','paper')]);
 scene('sound',1,'息継ぎの音','mio',[1],[
  [1,'私のイヤホン、左だけどうぞ。波が引いたところで……ほら。'],
  [-1,'小さく、息を吸う音。誰かが灯台の光を数えている。'],
  [1,'機械じゃない。人が、あの七秒を待ってるんです。']
 ],'address');
 scene('wing',1,'真上から見た海','sera',[2],[
  [2,'手、貸して。旋回するよ。……あの光、家の形に並んでる！'],
  [-1,'上空から見た波の間に、長い通りと、小さな四角が四十七個。'],
  [2,'灯台に向いてるのは、どの家も窓があったほうだ。']
 ],'address');
 scene('log',1,'日誌の余白','reika',[0],[
  [0,'灯台守の最後のページ。読んでくれる？　私、この字に弱いの。'],
  [-2,'「七秒待てば、うちの窓から女房が合図を返す」'],
  [0,'……私の父の字よ。報告に書き残すようなことじゃないのにね。']
 ],'address');
 scene('address',2,'四十七の住所','bay',[5,1,2],[
  [5,'消した地番を古い海図から戻しました。光の位置は、旧市街の四十七軒。'],
  [1,'今度は近くの船から、声が入ります。連絡船「白帆」です。'],
  [2,'船の後ろに細い綱が見える。あの人たち、何を曳いてるの？']
 ],'keeper');
 scene('keeper',2,'海に浮かぶ窓','light',[5,3],[
  [3,'瓶ですよ。引っ越しの前に、それぞれの家の窓ガラスで吹いたんです。'],
  [5,'年に一度、故郷の真上で灯りを入れる。今夜が最後だそうです。']
 ],'freight');
 scene('freight',3,'一箱分の余白','hangar',[4,3],[
  [4,'船から預かった荷物だ。朝の展示に持っていくには、一箱しか間に合わない。'],
  [3,'片方は窓辺で育てていた花の種。もう片方には、あの街の音が入ってます。']
 ],[option('seed','綾乃の種箱を運ぶ','seed','seed'),option('tape','ノアの録音箱を運ぶ','tape','tape')]);
 scene('seed',3,'潮に強い花','ayano',[3],[
  [3,'どの封筒にも住所が書いてあるでしょう。新しい港に同じ並びで植えるの。'],
  [-2,'春になったら、海の上からでも道がわかるな。'],
  [3,'ええ。そのときは、あなたが最初のお客様。']
 ],'interval');
 scene('tape',3,'古いマイク','noa',[4],[
  [4,'録音の最後、七秒だけ空いてるんだ。消し忘れじゃないよ。'],
  [-2,'灯台が光ってから、家が答えるまでの七秒か。'],
  [4,'そう。誰かの「ただいま」を待つための、ちゃんとした空白だ。']
 ],'interval');
 scene('interval',4,'灯りを待つ間','deck',[5,4],[
  [5,'船を新港に誘導します。その間、観測デッキへ戻ってください。'],
  [4,'さっき一緒にいた人が、そこで待ってる。熱いのを二つ、渡しておいたよ。']
 ],[{if:{has:'voice'},to:'ear'},{if:{has:'sky'},to:'hand'},{to:'margin'}]);
 scene('ear',4,'左耳の秘密','mio',[1],[
  [1,'左の音、小さくなかったですか？　私、あれだけ少し絞ってるんです。'],
  [-2,'どうして左だけ？'],
  [1,'いつもあなたが立つ側だから。通信が入っても、声、聞き逃したくなくて。']
 ],'return',{private:true});
 scene('hand',4,'降りてからも','sera',[2],[
  [2,'もう旋回しないよ。……なのにまだ、手、握ってくれてるんだね。'],
  [-2,'離してほしい？'],
  [2,'ううん。次の光が見えるまで。……見えなかったら、もう一周。']
 ],'return',{private:true});
 scene('margin',4,'父の万年筆','reika',[0],[
  [0,'父の日誌を笑えないわ。今朝の欄にもう、あなたのことを二行も書いたもの。'],
  [-2,'任務の報告に？'],
  [0,'私の日誌に。こっちは……あなたにだけ、読んでほしいの。']
 ],'return',{private:true});
 scene('return',5,'最後の乗客','sun',[2,3,0],[
  [2,'白帆が入った！　船の窓から、おばあちゃんが一人、こっちを見てる。'],
  [3,'以前、灯台守の奥様だった方です。ずっと船に乗って、合図を返していたのよ。'],
  [0,'……母さん。あの家がなくなったあとも、ずっと？']
 ],'greeting');
 scene('greeting',5,'余白の使い道','light',[1,0,4],[
  [1,'船から伝言です。「今日は、灯台のほうから返事がほしい」'],
  [4,'昔の灯台のマイク、まだ生きてるよ。あんたが送れる。'],
  [0,'お願い。あの人が待っていた七秒に、何か、返してあげて。']
 ],'final');
 scene('final',6,'誰の声を届ける？','lounge',[0,1,2,3,4,5],[
  [-1,'一周、また一周。最後の光が海を撫でる。俺はマイクの前で息を吸った。']
 ],[
  option('me','当直として「おかえり」を','end.home'),
  option('flower','春の招待状を読む','end.seed',null,{has:'seed'},'第4章で種箱を選ぶ'),
  option('street','街の朝をもう一度流す','end.tape',null,{has:'tape'},'第4章で録音箱を選ぶ'),
  option('family','礼華に父の日誌を手渡す','end.letter',null,{has:'paper'},'第2章で日誌を選ぶ')
 ]);
 scene('end.home',7,'七秒目のただいま','coffee',[0,1,2],[
  [-2,'こちら七番岬。当直より、白帆の皆さんへ。……おかえりなさい。'],
  [1,'返事、きました。四十七人ぶんの「ただいま」です。'],
  [-1,'日誌の最後に、澪と二人で「全戸、帰宅」と書いた。']
 ]);
 scene('end.seed',7,'春の地図','light',[3,5],[
  [-2,'来年の春、新港の花壇でお会いしましょう。あなたの家の前で。'],
  [5,'地図の表記を訂正しました。空き地から、旧市街へ。'],
  [3,'一緒に植えてくれる？　一軒ずつ、思い出を聞きながら。']
 ]);
 scene('end.tape',7,'朝の音','bay',[4,1],[
  [-1,'戸を引く音。自転車のベル。パン屋のシャッター。七秒の沈黙のあと、船から笑い声が届いた。'],
  [4,'これでちょうど一本、埋まった。あの街の次の朝だ。'],
  [1,'今日の日付で、保存します。']
 ]);
 scene('end.letter',7,'うちの窓から','aster',[0,1,2],[
  [0,'こちら、七番岬。……母さん、今日からは私が窓で待ってる。帰ってきて。'],
  [-1,'七秒も待てずに、白帆の窓が光った。'],
  [0,'日誌の最後の一行、貸してね。「今朝、私たちの家に、一つ窓が増えました」']
 ]);
 const g=F.compile({id:'worldline',start:'lamp',rev:1,nodes});
 const groups=chapters.map(c=>Object.keys(nodes).filter(k=>nodes[k].ch===c.i));
 const ends=groups.at(-1);
 function plan(ch,who=-1){
  const block=groups[ch].filter(k=>who<0||nodes[k].people.includes(who));
  return block
 }
 return {cast,chapters,nodes,g,ends,groups,plan}
})();
if(typeof module!=='undefined')module.exports=Strait;
