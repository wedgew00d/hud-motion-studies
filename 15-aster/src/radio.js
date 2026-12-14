// A second, self-contained script. Same illustration slots, clock and 3 x 2 route contract.
const Episode=(()=>{
 const title='夜明けの周波数',start='cup',id='radio-01',nodes={};
 const cast=[
  {id:'reika',name:'雨宮 紅緒',en:'BENIO AMAMIYA',role:'番組ディレクター',color:'#ff9eb1',eye:[.606,.236]},
  {id:'mio',name:'汐見 凪',en:'NAGI SHIOMI',role:'音響担当',color:'#86edff',eye:[.56,.256]},
  {id:'sera',name:'リタ・ベル',en:'RITA BELL',role:'中継リポーター',color:'#ffc382',eye:[.4,.214]},
  {id:'me',name:'僕',en:'RADIO HOST',role:'深夜放送の司会',color:'#b5d4ff'},
  {id:'tape',name:'リクエスト',en:'ON AIR',role:'録音',color:'#ffba85'},
  {id:'narrator',name:'',en:'',role:'',color:'#f8dfb7'}
 ];
 const phases=[[title,'RADIO AT DAWN','局内ラウンジ','04:52','lounge'],['届かなかった一曲','REQUEST','放送室','04:56','deck'],
  ['最後の生放送','ON AIR','','04:59','deck'],['放送のあとで','SIGN OFF','局内ラウンジ','05:00','coffee']];
 const routes=[
  {where:'選曲室',bg:'lounge',request:'紅緒のレコード',chapter:'針を落として',
   first:'開局の日の盤よ。最後の一周だけ、溝がずっと繋がってるの。',
   scene:'同じ二小節が、何度も、何度も繰り返される。',ask:'紅緒の指が、回る盤の上でためらっていた。',
   replies:[['もう一周だけ','終わらない二小節','いいわよ。今度は一緒に、歌ってくれる？','音程、外してたわね。私もだけど。'],
            ['僕に針を上げさせて','余韻の長さ','……じゃ、この手を取って。二人で終わりにしましょ。','まだ、耳の奥で鳴ってるみたい。']]},
  {where:'副調整室',bg:'deck',request:'凪の秘蔵テープ',chapter:'テイクゼロ',
   first:'これ、初めての音声テストです。消さずにとっておきました。',
   scene:'ヘッドホンから、十二歳の僕の声がした。',ask:'「いつか、星の向こうまで届きますか？」',
   replies:[['昔の僕に答える','光の速さで','届きましたよ。……隣の席の、私に。','あの日の私も、ここで同じ返事をしたんです。'],
            ['続きを聴いてみる','小さな拍手','この拍手、私です。マイクを切り忘れちゃって。','今日はちゃんと、聞こえるように叩きました。']]},
  {where:'中継デッキ',bg:'hangar',request:'リタの生中継',chapter:'風切り音',
   first:'ね、ここでマイクを外に向けてみようよ！',
   scene:'格納庫に朝の風が吹き込む。遠くから、汽笛。',ask:'リタが大きく息を吸った。',
   replies:[['声を重ねる','二人の汽笛','ぷわあああーっ！　……あはは、音、そっくり！','来年もさ、ここで一緒に船を見送ろうよ。'],
            ['マイクをリタに渡す','遠ざかる船へ','いってらっしゃーい！　……ねえ、聞こえた？','あの船、ちゃんと一回、鳴らし返してくれたよ。']]}
 ];
 const put=(key,phase,who,text,view,focus,next,extra={})=>nodes[key]={id:key,phase,who,text,view,focus,next,...extra};
 put('cup',0,0,'閉局まで八分。最後のリクエストが来てるわ。','solo',0,'silence');
 put('silence',1,4,'『この番組で、あなたがいちばん好きだった音を。』','scope',1,'call',{cue:'bell'});
 put('call',1,3,'手を挙げた三人が、こっちを見ている。\n今夜の最後の一曲は……。','pick',0,null,{choice:routes.map((r,i)=>[r.request,'r'+i+'.0'])});
 routes.forEach((r,i)=>{
   const root='r'+i+'.',base={route:i};
   put(root+'0',2,i,r.first,'solo',i,root+'1',base);
   put(root+'1',2,5,r.scene,'cg',i,root+'ask',base);
   put(root+'ask',2,5,r.ask,'cg',i,null,{...base,choice:r.replies.map(([str],j)=>[str,root+j+'.reply'])});
   r.replies.forEach(([,title,text,after],j)=>{
    const k=root+j+'.',tag={route:i,ending:j};
    put(k+'reply',2,i,text,'cg',i,k+'dawn',tag);
    put(k+'dawn',3,i,after,'coffee',i,k+'final',{...tag,cue:'bell'});
    put(k+'final',3,5,'午前五時。赤いランプが消えたあとも、\n誰もヘッドホンを外さなかった。','coffee',i,null,{...tag,end:title})
   })
 });
 const afterword={title:'一通目のお便り',subtitle:'最後の放送を終えて',lines:[
   [5,'午前五時一分。電源を落とした卓に、封筒が一つ。',0,'coffee'],
   [0,'あの日、番組に一番最初に届いたリクエストよ。',0],
   [3,'差出人は……あ、これ、僕の字だ。',1],
   [4,'『いつか僕にも、このラジオで喋らせてください。』',1,'coffee']
 ]};
 return {title,id,start,nodes,cast,phases,routes,afterword,lead:'今夜で最後の深夜放送。\nリスナーからのリクエストが届いた。'}
})();
if(typeof module!=='undefined')module.exports=Episode;
