/* PRIVATE LINE 03 | all times in seconds. Only a resolved invitation persists. */
const Story=(()=>{
const crew=[
 {key:'reika',en:'REIKA',family:'HOSHIMIYA',jp:'星宮 礼華',short:'礼華',age:29,job:'艦隊指揮官',role:'COMMAND',zone:'BRIDGE',id:'C–01',color:'#ff6487',dark:'#790e38',tone:'#f3adbf',note:'報告書は届いたわ。……それで、あなたは？',saved:'二人分のカップ、もう温めてあるわ。',signal:0,
  greet:'こんな時間まで起きていたの？\n私に何か、報告でもあるのかしら。',
  again:'あら。もうコーヒーの香りが届いた？\nあなたの分まで淹れたところよ。',
  brief:'夜明けと同時に、艦は地球の影を抜けるわ。\nそれまでの十二分間、艦橋は私一人よ。',
  direct:'「礼華」って、もう一度呼んでくれる？\nここでは、あなたの上官はお休み。',
  second:'今のは命令じゃないわ。\n……だから、返事を待っているの。',
  choices:['夜明けまで、隣にいてもいい？','その声、もう少し聞かせて'],
  reply:['いいわ。コーヒーは二人分ね。\n……私の隣が空いてるの、気づいてた？','じゃあ切らずに、ここまで歩いてきて。\nあなたの足音が、二重に聞こえるまで。'],
  reunion:'約束、覚えていたのね。\n扉を開けておくわ。今度は直接、名前を呼んで。',
  promise:'艦橋で二人分のコーヒー',bye:'引き継ぎは私が受けるわ。\nあなたはもう、ゆっくり休みなさい。',
  invite:'報告より、礼華の声が聞きたかった',target:'艦橋',map:'BRIDGE',stamp:'04:48'},
 {key:'mio',en:'MIO',family:'MINASE',jp:'水瀬 澪',short:'澪',age:26,job:'通信技師',role:'SIGNALS',zone:'RELAY',id:'S–07',color:'#64e6ff',dark:'#0d4984',tone:'#a0f0ff',note:'音声テスト、あと一人だけお願いできますか。',saved:'例の音、まだ誰にも聴かせてません。',signal:1,
  greet:'……聞こえますか？　よかった。\nさっきから、何度もマイクを直してて。',
  again:'あの録音、一緒に聴く約束でしたよね。\nちゃんと、片耳ぶん空けてあります。',
  brief:'観測窓の中継器が、変な音を拾ったんです。\n夜明けの前だけ、鈴みたいな音が二回。',
  direct:'本当は、マイクなんて壊れてません。\nあなたにかける理由が、ほしかっただけ。',
  second:'ねえ。今、そっちの窓からも\n細い青い光が見えてますか？',
  choices:['同じ窓から見よう。今そっちへ行く','澪の隣で、あの音を聴きたい'],
  reply:['はい。じゃあ私、窓際の椅子を\nもうひとつ、持ってきますね。','……はい。ヘッドホン、片方ずつですよ。\n少し、近くなっちゃいますけど。'],
  reunion:'目を閉じて。……ほら、二回。\n次は録音じゃなくて、一緒に聴きましょう。',
  promise:'観測窓で夜明けの音を聴く',bye:'テストに付き合ってくれて、ありがとう。\nおやすみなさい。……よい夢を。',invite:'声を聞きたくて。テスト、延長していい？',target:'観測窓',map:'OBSERVATORY',stamp:'04:52'},
 {key:'sera',en:'SERA',family:'VALEN',jp:'セラ・ヴァレン',short:'セラ',age:25,job:'テストパイロット',role:'FLIGHT',zone:'HANGAR',id:'F–12',color:'#ffb259',dark:'#9a3916',tone:'#ffd296',note:'着いたよ、ただいま！　まだ起きてる？',saved:'一番いい席、あんたのために取っといた。',signal:2,
  greet:'ただいま！　……って、顔見たらさ、\n帰ってきたって、やっと実感した。',
  again:'遅いぞー。もうすぐ日の出だよ。\nほら、隣の席、まだ空いてるから。',
  brief:'格納庫の天井、今朝は開けたままだって。\nあと九分で、ここが一番眩しい場所になるよ。',
  direct:'平気な顔、うまくなったと思ったのに。\n……ほんとはね、すごく会いたかった。',
  second:'ね、日の出まであと少しだけ。\nあんたの時間、あたしにくれない？',
  choices:['今から迎えに行く。そこで待ってて','今日はセラの隣に座りたい'],
  reply:['うん！　……あ、走らなくていいって。\nあたしだって、もうちょっとドキドキしてたい。','ふふっ、予約済みだよ。\nあんたの分だけ、最初っからね。'],
  reunion:'見えた！　こっちこっち、手を振ってる！\n……もう、画面見てないで顔上げてよ。',
  promise:'格納庫の特等席で日の出を待つ',bye:'了解！　じゃ、あたしはひと足先に休むね。\n今度はあんたから、おかえりって言ってよ。',invite:'おかえり。二人だけで話そう',target:'格納庫',map:'HANGAR',stamp:'04:45'}
];
const speeds=[['CINEMATIC','シネマティック',2.16],['STANDARD','標準',1.12],['QUICK','クイック',.36]];
function line(i,node,known){
 const h=crew[i],a=(label,next)=>({label,next});
 switch(node){
  case 'hello':return {text:known?h.again:h.greet,choices:[a('今朝の引き継ぎを聞かせて','brief'),a(known?'約束のこと、覚えてるよ':h.invite,known?'again':'private')]};
  case 'brief':return {text:h.brief,choices:[a('ここからは、二人で話そう','private'),a('ありがとう。交信を終える','bye')]};
  case 'private':return {text:h.direct,choices:[a('続きを聞く','second')]};
  case 'second':return {text:h.second,choices:h.choices.map((x,j)=>a(x,'end'+j))};
  case 'end0':case 'end1':return {text:h.reply[+node.slice(-1)],choices:[a('約束して通話を終える','save')]};
  case 'again':return {text:h.reunion,choices:[a(h.target+'へ向かう','close')]};
  case 'bye':return {text:h.bye,choices:[a('通話を終える','close')]};
 }
}
function scene(){return {mode:'select',i:1,t:0,u:0,age:0,session:0,priv:0,focus:0,fx:[0,1,0],start:[0,1,0],hovered:-1,known:[false,false,false],speed:0,node:'hello',outcome:false,glow:true,hud:true,face:true,skipText:false,note:''}}
function select(s,i){if(s.mode!=='select'||s.i===i)return;s.i=i;s.start=[...s.fx];s.focus=0}
function dial(s){if(s.mode!=='select')return;s.mode='dial';s.u=s.age=s.priv=s.session=0;s.fx=s.start=s.fx.map((_,i)=>+(i===s.i));s.node='hello';s.outcome=false;s.skipText=false;s.hovered=-1}
function stop(s,save=false){if(s.mode==='select'||s.mode==='end')return;if(save)s.known[s.i]=true;
 s.outcome=save;s.mode='end';s.u=0;s.hovered=-1}
function choose(s,k){
 if(s.mode!=='call')return;
 const x=line(s.i,s.node,s.known[s.i]).choices[k];if(!x)return;
 if(x.next==='save'||x.next==='close'){stop(s,x.next==='save');return}
 s.node=x.next;s.age=0;s.skipText=false;s.hovered=-1;
 if(['private','again'].includes(s.node))s.mode='switch';
}
function step(s,dt){
 const {smooth:S}=Motion,d=speeds[s.speed][2];
 s.t+=dt;s.u+=dt;s.age+=dt;s.focus+=dt;
 if(s.mode==='select'){s.fx=s.start.map((v,i)=>Motion.mix(v,+(i===s.i),S(s.focus,0,.27)));return}
 if(s.mode==='dial'&&s.u>=d){s.mode='call';s.u=s.age=s.session=s.u-d;return 'connect'}
 if(s.mode==='end'&&s.u>=(s.outcome?1.5:.95)*(.48+.52*d/2.16)){s.mode='select';s.u=0;s.start=s.fx.slice();s.focus=1;return 'return'}
 if(s.mode==='call'||s.mode==='switch')s.session+=dt;
 if(s.mode==='switch'){const dur=d*.46;s.priv=S(s.age,0,dur);if(s.age>=dur){s.mode='call';s.priv=1;s.age-=dur;return 'intimate'}}
}
function typing(s){
 const txt=line(s.i,s.node,s.known[s.i]).text;
 return s.skipText?txt.length:Math.min(txt.length,Math.floor(Math.max(0,s.age-.095)*[23,34,90][s.speed]));
}
return {crew,speeds,line,scene,select,dial,stop,choose,step,typing};
})();
