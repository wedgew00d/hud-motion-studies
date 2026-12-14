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
