/* The gate is a decision, not a timeout. The same clock can be sampled without writing a save. */
const Voyage=(()=>{
 const {crew,target,K,defaults,wrap}=Orbital;
 const locks=[5.5,9.5,15,43,63.5],end=locks[4];
 const routes=['西埠頭の船灯を追う','東の非常回線を開く'];
 const cast=[
  {signal:'入港記録',tech:'MANIFEST',value:'48',unit:'PAX',pin:0,
   call:['出港した船が、一隻だけ戻っていないの。','最後の乗船名簿を、あなたにも送るわ。'],
   options:['一緒に、ひとりずつ確かめよう','終わったら、二人でコーヒーを'],
   response:[['……ええ。最初の名前から、お願い。','読めなくなったら、私が代わるから。'],['では、砂糖は一つね。覚えているわ。','その前に、全員を朝食に招待しなくちゃ。']],
   map:[['乗船名簿の最後に、手書きの追記がある。','「今朝生まれた女の子」。これで四十八人よ。'],['名簿を照合したわ。乗客は四十八人。','西の船灯も、東の非常回線も、まだ生きてる。']],
   advice:'西の定員記録と乗船名簿が一致',
   ending:['四十八人目の名前、空欄だったでしょう。……今、決まったそうよ。','砂糖は一つ。……そんなに驚く？　ずっと前から見ていたもの。']},
  {signal:'反響解析',tech:'ECHO DELAY',value:'0.72',unit:'SEC',pin:1,
   call:['灯台の鈴が二回。……そのあとに、小さく一回。','三つ目の音、私にしか聞こえてないみたいで。'],
   options:['聞こえるよ。片耳ずつ、一緒に聴こう','三つ目の音に、二人で返事をしよう'],
   response:[['あっ、近い……。あの、ケーブルが短くて。','このまま、もう一度だけ聞いてください。'],['私が一回。あなたが一回。','……返ってきました！　やっぱり、誰かいます。']],
   map:[['三つ目は、東の中継局が拾った船の鈴です。','二つの音の間に、ちゃんと人がいます。'],['私たちの合図が東の中継局から返ってきました。','届くまで、〇・七二秒。船と街を結ぶ回線です。']],
   advice:'東の中継局で船の音声を受信',
   ending:['もうコードは届きますけど……肩、このままでもいいですか？','一回、二回。……これからは、二人だけの合図にしませんか。']},
  {signal:'光学観測',tech:'OPTICAL',value:'03',unit:'PULSES',pin:0,
   call:['消えたはずの西埠頭で、光が三回。','ねえ、あたしの見間違いじゃないよね？'],
   options:['信じるよ。君の目を貸してほしい','帰ったら、一番に「おかえり」を言うよ'],
   response:[['……うん。あたし、目はいいんだ。','瞬きする間だけ、そっちで見ててね。'],['約束だよ。誰よりも先に、だからね。','よし。あの光の正体、確かめに行こう！']],
   map:[['また三回。ね、今度はそっちでも見えた？','あの船、こっちの光を真似してるんだ。'],['船の近くで、誰かが手を振ってる！','あの人たちにも「おかえり」って言わなきゃ。']],
   advice:'西の光と船灯の点滅周期が一致',
   ending:['瞬きのあいだ、見ててくれたでしょ。……あんたのことも、ちゃんと見えてたよ。','「おかえり」、ちゃんと一番に聞こえたよ。……ただいま！']}
 ];
 function briefing(i,a,r,t){
  const list=[
    [0,'夜明けまで、あと七分。','アステル湾からの定時連絡が途絶えた。'],
    [4.65,'最後に届いたのは、灯台Ａ０７の信号。','この光をたどって、海峡の南岸へ。'],
    [9.32,'赤い帯は磁気嵐。もうすぐ湾を横切る。','飛ばせる中継機は、あと一機だけ。'],
    [14.52,...cast[i].map[a]],
    [19.59,'西の船に直接つなぐか、東から街の声を拾うか。','最初の中継先、どちらにする？'],
    [24,...(r?['東中継局に接続。ひとつ、ふたつ……。','聞こえる？　あれ、避難所の子供たちの声。']:['こちらからも三回、光を送った。','……返ってきた！　西の船から応答あり。'])],
    [28.06,...(r?['全十二か所、通信が戻った。','港の人たちが、船の位置を教えてくれてる。']:['乗船者四十八人、全員の無事を確認。','船から街の非常回線にも、声が届いた。'])],
    [32.13,...(r?['船の居場所も分かった。もう迷わない。','今、街の灯りが一斉に海を照らした。']:['埠頭の誘導灯が、ひとつずつ点いていく。','あとはあの光をたどれば、帰れる。'])]
  ];
  const n=list.findLastIndex(v=>v[0]<=t),[start,...lines]=list[n];
  return {start,until:list[n+1]?.[0]||36,lines}
 }
 const order=['title','select','call','chart','coffee'];
 const scene=t=>t<=5.5?'title':t<=9.5?'select':t<=19?'call':t<55?'chart':'coffee';
 const initial=()=>({t:0,gate:0,i:1,a:0,r:0});
 function valid(s){
   return !!s&&Number.isInteger(s.gate)&&s.gate>=0&&s.gate<5&&Number.isFinite(s.t)&&s.t>=(locks[s.gate-1]||0)&&s.t<=locks[s.gate]&&crew[s.i]&&Number.isInteger(s.i)&&[0,1].includes(s.a)&&[0,1].includes(s.r)
 }
 function load(v){
   const s=valid(v?.run)?v.run:initial();
   const run={t:s.t,gate:s.gate,i:s.i,a:s.a,r:s.r};
   const ends=[...new Set((Array.isArray(v?.ends)?v.ends:[]).filter(n=>Number.isInteger(n)&&n>=0&&n<12))];
   return {run,ends}
 }
 const key=s=>s.i*4+s.a*2+s.r;
 function tick(s,dt){s.t=Math.min(locks[s.gate],s.t+Math.max(0,dt))}
 function pick(s,n){
   if(s.gate===4||s.t!==locks[s.gate]||!Number.isInteger(n)||n<0||n>=(s.gate===1?3:2))return false;
   if(s.gate===1)s.i=n;
   if(s.gate===2)s.a=n;
   if(s.gate===3)s.r=n;
   s.gate++;s.t+=.001;return true
 }
 function revisit(s,n){
  if(!Number.isInteger(n)||n<0||n>3||n>s.gate)return false;
  s.gate=n;s.t=locks[n];return true
 }
 function reel(t,i=2,a=0,r=0){
   t=K(t,0,end);
   return {t,i:t<7.18?1:i,a,r,gate:locks.filter(x=>t>x).length}
 }
 function content(s){
  const {i,a,r,t}=s,h=crew[i],d=cast[i],stage=scene(t);
  if(stage==='title')return ['薄明の航路','夜明けまで七分。最後の中継機を、どこへ送る？'];
  if(stage==='select')return [h.jp,h.role+'　／　'+d.signal,'最初に通信する相手を選択'];
  if(stage==='call')return [h.jp,...(t<=15?d.call:d.response[a])];
  if(stage==='chart'&&t>=39.5&&t<=43)return [h.jp,'中継機は一機。どちらを先につなぐ？',d.advice];
  if(stage==='chart')return [h.jp,...briefing(i,a,r,t-19).lines];
  return [h.jp,t<58.7?['おはよう。あなたの席、空けておいたわ。','おはようございます。今朝は、にぎやかですね。','おはよ！　ねえ、ちゃんと寝た？'][i]:d.ending[a]]
 }
 return {initial,load,key,locks,end,tick,revisit,pick,scene,reel,briefing,cast,routes,content}
})();
