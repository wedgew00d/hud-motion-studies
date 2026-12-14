'use strict';
const bank=["./art/aster.webp", "./art/coffee.webp", "./art/deck.webp", "./art/hall.webp", "./art/hangar.webp", "./art/lounge.webp", "./art/mio-portrait.webp", "./art/mio-smile.webp", "./art/mio.webp", "./art/reika-portrait.webp", "./art/reika-smile.webp", "./art/reika.webp", "./art/sera-portrait.webp", "./art/sera-smile.webp", "./art/sera.webp", "./art/sun.webp", "./audio/echo.mp3", "./audio/home.mp3", "./audio/table.mp3", "./modules/cg/art/mio-b.webp", "./modules/cg/art/reika-b.webp", "./modules/cg/art/sera-b.webp", "./modules/cg/thumbs/sheet0.webp", "./modules/cg/thumbs/sheet1.webp", "./modules/cg/thumbs/sheet2.webp", "./modules/cg/thumbs/sheet3.webp", "./modules/cg/cuts/cut006.webp", "./modules/cg/cuts/cut009.webp", "./modules/cg/cuts/cut010.webp", "./modules/cg/cuts/cut012.webp", "./modules/cg/cuts/cut013.webp", "./modules/cg/cuts/cut014.webp", "./modules/cg/cuts/cut015.webp", "./modules/cg/cuts/cut016.webp", "./modules/cg/cuts/cut017.webp", "./modules/cg/cuts/cut018.webp", "./modules/cg/cuts/cut019.webp", "./modules/cg/cuts/cut020.webp", "./modules/cg/cuts/cut021.webp", "./modules/cg/cuts/cut022.webp", "./modules/cg/cuts/cut023.webp", "./modules/cg/cuts/cut024.webp", "./modules/cg/cuts/cut025.webp", "./modules/cg/cuts/cut026.webp", "./modules/cg/cuts/cut027.webp", "./modules/cg/cuts/cut028.webp", "./modules/cg/cuts/cut029.webp", "./modules/cg/cuts/cut030.webp", "./modules/cg/cuts/cut031.webp", "./modules/cg/cuts/cut032.webp", "./modules/cg/cuts/cut033.webp", "./modules/cg/cuts/cut034.webp", "./modules/cg/cuts/cut035.webp", "./modules/cg/cuts/cut036.webp", "./modules/cg/cuts/cut037.webp", "./modules/cg/cuts/cut038.webp", "./modules/cg/cuts/cut039.webp", "./modules/cg/cuts/cut040.webp", "./modules/cg/cuts/cut041.webp", "./modules/cg/cuts/cut042.webp", "./modules/cg/cuts/cut043.webp", "./modules/cg/cuts/cut044.webp", "./modules/cg/cuts/cut045.webp", "./modules/cg/cuts/cut046.webp", "./modules/cg/cuts/cut047.webp", "./modules/cg/cuts/cut048.webp", "./modules/cg/cuts/cut049.webp", "./modules/cg/cuts/cut050.webp", "./modules/cg/cuts/cut051.webp", "./modules/cg/cuts/cut052.webp", "./modules/cg/cuts/cut053.webp", "./modules/cg/cuts/cut054.webp", "./modules/cg/cuts/cut055.webp", "./modules/cg/cuts/cut056.webp", "./modules/cg/cuts/cut057.webp", "./modules/cg/cuts/cut058.webp", "./modules/cg/cuts/cut059.webp", "./modules/cg/cuts/cut060.webp", "./modules/cg/cuts/cut061.webp", "./modules/cg/cuts/cut062.webp", "./modules/cg/cuts/cut063.webp", "./modules/cg/cuts/cut064.webp", "./modules/cg/cuts/cut065.webp", "./modules/cg/cuts/cut066.webp", "./modules/cg/cuts/cut067.webp", "./modules/cg/cuts/cut068.webp", "./modules/cg/cuts/cut069.webp", "./modules/cg/cuts/cut070.webp", "./modules/cg/cuts/cut071.webp", "./modules/cg/cuts/cut072.webp", "./modules/cg/cuts/cut073.webp", "./modules/cg/cuts/cut074.webp", "./modules/cg/cuts/cut075.webp", "./modules/cg/cuts/cut076.webp", "./modules/cg/cuts/cut077.webp", "./modules/cg/cuts/cut078.webp", "./modules/cg/cuts/cut079.webp", "./modules/cg/cuts/cut080.webp", "./modules/cg/cuts/cut081.webp", "./modules/cg/cuts/cut082.webp", "./modules/cg/cuts/cut083.webp", "./modules/cg/cuts/cut084.webp", "./modules/cg/cuts/cut085.webp", "./modules/cg/cuts/cut086.webp", "./modules/cg/cuts/cut087.webp", "./modules/cg/cuts/cut088.webp", "./modules/cg/cuts/cut089.webp", "./modules/cg/cuts/cut090.webp", "./modules/cg/cuts/cut091.webp", "./modules/cg/cuts/cut092.webp", "./modules/cg/cuts/cut093.webp", "./modules/cg/cuts/cut094.webp", "./modules/cg/cuts/cut095.webp", "./modules/cg/cuts/cut096.webp", "./modules/cg/cuts/cut097.webp", "./modules/cg/cuts/cut098.webp", "./modules/cg/cuts/cut099.webp", "./modules/cg/cuts/cut100.webp", "./modules/cg/night.mp3", "./modules/memory/reply.mp3", "./modules/config/audio/night.mp3"];
const resources=o=>Object.fromEntries(Object.entries(o).map(([k,v])=>[k,bank[v]]));
const FILES=resources({"aster": 0, "coffee": 1, "deck": 2, "hall": 3, "hangar": 4, "lounge": 5, "mio-portrait": 6, "mio-smile": 7, "mio": 8, "reika-portrait": 9, "reika-smile": 10, "reika": 11, "sera-portrait": 12, "sera-smile": 13, "sera": 14, "sun": 15, "echo": 16, "home": 17, "table": 18}),chapters={};
chapters.cg=function(root,host,port){
root.innerHTML="<style>\n/*FONTS*/\n:host{color-scheme:dark;--accent:#7cefff;--ink:#030813;font:16px Inter,\"Yu Gothic\",\"Hiragino Sans\",sans-serif;background:#01040b;color:#f2fbff}\n*{box-sizing:border-box}\n:host{height:100%;width:100%;margin:0;overflow:hidden;overscroll-behavior:none}\n:host{display:grid;place-items:center;background:radial-gradient(ellipse at center,#102338,#01040b 76%);user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}\nbutton,input,select{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}\nbutton,select{background:transparent;border:0;padding:.5em .75em}\nbutton:hover,a,button:focus-visible{color:var(--accent)}\nbutton:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}\n[hidden]{display:none!important}\n#stage{position:relative;isolation:isolate;touch-action:none;overflow:hidden}\ncanvas,#actions,#loading,#film{position:absolute;inset:0;display:block;width:100%;height:100%}\n#actions button{position:absolute;display:block;padding:0;touch-action:none}\n#actions .panning{cursor:grab}\n#actions .panning:active{cursor:grabbing}\n#loading{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:18px;background:var(--ink);text-align:center}\n#loading strong{font:italic 700 clamp(24px,4vw,54px) Inter,sans-serif;letter-spacing:.15em}\n#loadnote{font:14px 'DM Mono',monospace;letter-spacing:.15em;color:var(--accent);max-width:90%}\n#loading a{padding:1em;font-size:14px}\n#notice{position:absolute;bottom:15%;left:50%;transform:translate(-50%,0);padding:.62em 1.3em;background:#050f20e8;border-left:2px solid var(--accent);font-size:clamp(12px,1.2vw,17px);pointer-events:none;width:max-content;max-width:88%;letter-spacing:.04em}\n#film{display:flex;align-items:end}\n#dock{width:100%;display:flex;align-items:center;justify-content:center;gap:clamp(4px,1.5vw,20px);padding:20px 4% max(env(safe-area-inset-bottom),12px);background:linear-gradient(transparent,#020919f0 35%);font-size:clamp(12px,1.25vw,17px);transition:opacity .22s}\n#dock.dim{opacity:0;pointer-events:none}\n#dock button{min-height:40px;white-space:nowrap}\n#scrub{min-width:0;flex:1;accent-color:var(--accent)}\n#stamp{font:14px 'DM Mono',monospace;color:var(--accent);white-space:nowrap}\nselect{background:#071427;border:1px solid #adcff844}\ndialog{color:#eef8ff;border:1px solid #7eceec77;border-top-color:var(--accent);background:linear-gradient(140deg,#0a2035fa,#030b19fb 65%);width:min(500px,94vw);padding:20px 26px;max-height:91dvh;box-shadow:0 16px 90px #000b}\ndialog::backdrop{background:#000711ab;backdrop-filter:blur(5px)}\nheader,footer,.row{display:flex;align-items:center;justify-content:space-between}\nheader{margin-bottom:16px}\nsmall{font:13px 'DM Mono',monospace;letter-spacing:.16em;color:var(--accent)}\nh1{font-size:24px;letter-spacing:.13em;margin:5px 0}\n#close{font-size:25px}\n.row{font-size:15px;border-top:1px solid #b9dbff24;min-height:44px;cursor:pointer}\n.row span{font:13px 'DM Mono',monospace;color:#afc3dc;margin-left:auto;margin-right:18px}\n.row input{appearance:none;width:38px;height:19px;background:#293950;position:relative;margin:0}\n.row input:checked{background:var(--accent)}\n.row input:before{content:\"\";position:absolute;top:3px;left:3px;width:13px;height:13px;background:var(--ink);transition:transform .18s}\n.row input:checked:before{transform:translateX(19px)}\ndialog p{font-size:13px;color:#bbcede;line-height:1.9}\nfooter{gap:10px}\nfooter button{font-size:14px;border:1px solid #9ed6f64d;flex:1;padding:.8em .3em}\n#done{background:var(--accent);color:#061324}\n@media(max-width:650px){#dock{flex-wrap:wrap;font-size:14px;padding:24px 8px 10px;gap:4px}#scrub{flex-basis:97%;order:-1}#dock button,#dock select{padding:.5em}#stamp{font-size:12px}dialog{padding:16px}.row{font-size:14px}.row span{font-size:12px}}\n@media(max-height:610px) and (orientation:landscape){\n #dock{padding:4px 2% 3px;font-size:11px;flex-wrap:nowrap;gap:4px}\n #dock button,#dock select{min-height:29px;padding:4px}\n #stamp{font-size:11px}#scrub{order:0;flex-basis:0}\n}\n\n:host{position:absolute;inset:0;padding:0}:host([hidden]){display:none!important}</style>\n<main id=\"stage\" aria-label=\"AFTERIMAGE　イベントCGギャラリー\">\n<canvas id=\"screen\" aria-label=\"イベントCG\"></canvas><div id=\"actions\"></div>\n<div id=\"film\" hidden>\n<div id=\"dock\">\n<button id=\"pause\" aria-label=\"一時停止\">Ⅱ</button><output id=\"stamp\">00.00 / 36</output>\n<input id=\"scrub\" aria-label=\"上映位置\" type=\"range\" min=\"0\" max=\"36\" step=\".001\" value=\"0\">\n<select id=\"rate\" aria-label=\"再生速度\"><option>0.25×</option><option>0.5×</option><option selected>1×</option><option>1.5×</option></select>\n<button id=\"mute\">音をオン</button><button id=\"stop\">一覧へ戻る</button>\n</div></div>\n<div id=\"notice\" role=\"status\" hidden></div>\n<div id=\"loading\"><strong>AFTERIMAGE</strong><span id=\"loadnote\">ASTER　 /　 08</span>\n<button id=\"retry\" hidden>再読み込み</button><noscript>ダウンロードしてブラウザで開いてください。</noscript></div>\n</main>\n<dialog id=\"settings\" aria-labelledby=\"caption\">\n<header><div><small>ASTER　/　08　　v0.2.0</small><h1 id=\"caption\">演出設定</h1></div><button id=\"close\" aria-label=\"設定を閉じる\">×</button></header>\n<div id=\"switches\"></div>\n<p>I　フォーカスと一覧の切替　 /　 M　音<br>一覧は矢印で選択、Enterで拡大。横スワイプ、ホイール、PageUp / Down でページ移動<br>1〜3　ヒロイン選択　 /　 V　表情差分<br>P　自動上映　 /　 Space　再生・停止<br>上映中は ← → でコマ送り、Shift 併用で1秒移動<br>鑑賞中は H で表示切替、＋ − で拡大縮小、0 で等倍</p>\n<footer><button id=\"resetFx\">初期設定に戻す</button><button id=\"done\">閉じる</button></footer>\n</dialog>\n";
const FILES=resources({"hall": 3, "mio-b": 19, "mio": 8, "reika-b": 20, "reika": 11, "sera-b": 21, "sera": 14, "sheet0": 22, "sheet1": 23, "sheet2": 24, "sheet3": 25, "cut004": 2, "cut005": 1, "cut006": 26, "cut007": 15, "cut008": 5, "cut009": 27, "cut010": 28, "cut011": 4, "cut012": 29, "cut013": 30, "cut014": 31, "cut015": 32, "cut016": 33, "cut017": 34, "cut018": 35, "cut019": 36, "cut020": 37, "cut021": 38, "cut022": 39, "cut023": 40, "cut024": 41, "cut025": 42, "cut026": 43, "cut027": 44, "cut028": 45, "cut029": 46, "cut030": 47, "cut031": 48, "cut032": 49, "cut033": 50, "cut034": 51, "cut035": 52, "cut036": 53, "cut037": 54, "cut038": 55, "cut039": 56, "cut040": 57, "cut041": 58, "cut042": 59, "cut043": 60, "cut044": 61, "cut045": 62, "cut046": 63, "cut047": 64, "cut048": 65, "cut049": 66, "cut050": 67, "cut051": 68, "cut052": 69, "cut053": 70, "cut054": 71, "cut055": 72, "cut056": 73, "cut057": 74, "cut058": 75, "cut059": 76, "cut060": 77, "cut061": 78, "cut062": 79, "cut063": 80, "cut064": 81, "cut065": 82, "cut066": 83, "cut067": 84, "cut068": 85, "cut069": 86, "cut070": 87, "cut071": 88, "cut072": 89, "cut073": 90, "cut074": 91, "cut075": 92, "cut076": 93, "cut077": 94, "cut078": 95, "cut079": 96, "cut080": 97, "cut081": 98, "cut082": 99, "cut083": 100, "cut084": 101, "cut085": 102, "cut086": 103, "cut087": 104, "cut088": 105, "cut089": 106, "cut090": 107, "cut091": 108, "cut092": 109, "cut093": 110, "cut094": 111, "cut095": 112, "cut096": 113, "cut097": 114, "cut098": 115, "cut099": 116, "cut100": 117, "music": 118});
const RECORDS=[{"id": "cut004", "name": "軌道上の展望室", "source": 6, "bg": "deck", "actors": []}, {"id": "cut005", "name": "三人の朝食", "source": 7, "bg": "coffee", "actors": []}, {"id": "cut006", "name": "二人の当直", "source": 6, "bg": "deck", "actors": ["reika", "mio"]}, {"id": "cut007", "name": "風を待つ", "source": 5, "bg": "sun", "actors": []}, {"id": "cut008", "name": "陽の昇る場所", "source": 6, "bg": "lounge", "actors": []}, {"id": "cut009", "name": "言葉の続き", "source": 6, "bg": "lounge", "actors": ["reika"]}, {"id": "cut010", "name": "朝一番の通信", "source": 6, "bg": "hangar", "actors": ["sera", "mio"]}, {"id": "cut011", "name": "第十二格納庫", "source": 6, "bg": "hangar", "actors": []}, {"id": "cut012", "name": "遠い灯台", "source": 6, "bg": "bay", "actors": ["mio"]}, {"id": "cut013", "name": "両手に花", "source": 8, "bg": "hall", "actors": ["sera", "reika"]}, {"id": "cut014", "name": "灯台の明かり", "source": 6, "bg": "bay", "actors": []}, {"id": "cut015", "name": "夕陽のなかで", "source": 6, "bg": "hangar", "actors": ["sera"]}, {"id": "cut016", "name": "青の向こう側", "source": 6, "bg": "deck", "actors": ["mio"]}, {"id": "cut017", "name": "重なる軌道", "source": 8, "bg": "hall", "actors": []}, {"id": "cut018", "name": "約束の場所", "source": 6, "bg": "lounge", "actors": ["mio", "reika", "sera"]}, {"id": "cut019", "name": "白い肩章", "source": 6, "bg": "deck", "actors": ["reika"]}, {"id": "cut020", "name": "日没まで", "source": 6, "bg": "bay", "actors": ["sera"]}, {"id": "cut021", "name": "休憩時間", "source": 6, "bg": "lounge", "actors": ["sera", "mio"]}, {"id": "cut022", "name": "出迎え", "source": 8, "bg": "hall", "actors": ["mio"]}, {"id": "cut023", "name": "帰還報告", "source": 6, "bg": "hangar", "actors": ["reika", "sera"]}, {"id": "cut024", "name": "眠らない街", "source": 6, "bg": "bay", "actors": ["reika"]}, {"id": "cut025", "name": "明日もここで", "source": 6, "bg": "deck", "actors": ["sera", "mio", "reika"]}, {"id": "cut026", "source": 3, "name": "通話待機", "second": 0.5}, {"id": "cut027", "source": 3, "name": "澪の回線", "second": 4.5}, {"id": "cut028", "source": 3, "name": "夜の通信室", "second": 5.5}, {"id": "cut029", "source": 3, "name": "周波数を合わせて", "second": 8.5}, {"id": "cut030", "source": 3, "name": "ひとりの夜", "second": 12.5}, {"id": "cut031", "source": 3, "name": "約束の時間", "second": 16.5}, {"id": "cut032", "source": 3, "name": "艦長の選択", "second": 23.5}, {"id": "cut033", "source": 3, "name": "礼華の回線", "second": 25.5}, {"id": "cut034", "source": 3, "name": "夜更けの微笑", "second": 28.5}, {"id": "cut035", "source": 3, "name": "もう一人の相手", "second": 32.5}, {"id": "cut036", "source": 3, "name": "セラの回線", "second": 33.5}, {"id": "cut037", "source": 3, "name": "格納庫から", "second": 36.5}, {"id": "cut038", "source": 3, "name": "おやすみの前に", "second": 39.5}, {"id": "cut039", "source": 6, "name": "軌道の交差", "second": 0.5}, {"id": "cut040", "source": 6, "name": "セラを探して", "second": 2.5}, {"id": "cut041", "source": 6, "name": "格納庫への誘い", "second": 5.5}, {"id": "cut042", "source": 6, "name": "最初の待ち合わせ", "second": 8.5}, {"id": "cut043", "source": 6, "name": "朝日のなかで", "second": 13.5}, {"id": "cut044", "source": 6, "name": "礼華を探して", "second": 17.5}, {"id": "cut045", "source": 6, "name": "展望室への誘い", "second": 20.5}, {"id": "cut046", "source": 6, "name": "星明かりの横顔", "second": 26.5}, {"id": "cut047", "source": 6, "name": "澪を探して", "second": 30.5}, {"id": "cut048", "source": 6, "name": "海辺への誘い", "second": 34.5}, {"id": "cut049", "source": 6, "name": "青い夜明け", "second": 38.5}, {"id": "cut050", "source": 6, "name": "静かな笑顔", "second": 43.5}, {"id": "cut051", "source": 5, "name": "水平線の灯", "second": 1.5}, {"id": "cut052", "source": 5, "name": "アステル湾", "second": 5.5}, {"id": "cut053", "source": 5, "name": "残光の帯", "second": 9.5}, {"id": "cut054", "source": 5, "name": "追いかけた光", "second": 11.5}, {"id": "cut055", "source": 5, "name": "最初の接触", "second": 15.5}, {"id": "cut056", "source": 5, "name": "呼び声", "second": 18.5}, {"id": "cut057", "source": 5, "name": "赤と白の記憶", "second": 22.5}, {"id": "cut058", "source": 5, "name": "軌道の復元", "second": 28.5}, {"id": "cut059", "source": 5, "name": "起動信号", "second": 32.5}, {"id": "cut060", "source": 5, "name": "最初の着信", "second": 39.5}, {"id": "cut061", "source": 7, "name": "交わる航路", "second": 6.5}, {"id": "cut062", "source": 7, "name": "セラの選択", "second": 10.5}, {"id": "cut063", "source": 7, "name": "薄明の航路", "second": 18.5}, {"id": "cut064", "source": 7, "name": "第一報", "second": 20.5}, {"id": "cut065", "source": 7, "name": "海峡へ", "second": 24.5}, {"id": "cut066", "source": 7, "name": "青い航跡", "second": 27.5}, {"id": "cut067", "source": 7, "name": "境界線", "second": 32.5}, {"id": "cut068", "source": 7, "name": "収束する光", "second": 36.5}, {"id": "cut069", "source": 7, "name": "港の座標", "second": 38.5}, {"id": "cut070", "source": 7, "name": "西埠頭の灯", "second": 40.5}, {"id": "cut071", "source": 7, "name": "視界の先", "second": 43.5}, {"id": "cut072", "source": 7, "name": "経過時間", "second": 47.5}, {"id": "cut073", "source": 7, "name": "二つの灯", "second": 51.5}, {"id": "cut074", "source": 7, "name": "東の回線", "second": 53.5}, {"id": "cut075", "source": 7, "name": "夜明けの珈琲", "second": 56.5}, {"id": "cut076", "source": 4, "name": "夜明け前の星", "second": 1.5}, {"id": "cut077", "source": 4, "name": "地表へ", "second": 5.5}, {"id": "cut078", "source": 4, "name": "アステル海峡", "second": 8.5}, {"id": "cut079", "source": 4, "name": "紅い境界", "second": 11.5}, {"id": "cut080", "source": 4, "name": "交差点", "second": 15.5}, {"id": "cut081", "source": 4, "name": "港湾区画", "second": 19.5}, {"id": "cut082", "source": 4, "name": "港の二択", "second": 23.5}, {"id": "cut083", "source": 4, "name": "西埠頭", "second": 28.5}, {"id": "cut084", "source": 4, "name": "灯の行方", "second": 34.5}, {"id": "cut085", "source": 2, "name": "第七ドック", "second": 0.5}, {"id": "cut086", "source": 2, "name": "展開図", "second": 2.5}, {"id": "cut087", "source": 2, "name": "機影", "second": 4.5}, {"id": "cut088", "source": 2, "name": "透過走査", "second": 6.5}, {"id": "cut089", "source": 2, "name": "構造の奥へ", "second": 8.5}, {"id": "cut090", "source": 2, "name": "浮遊する外装", "second": 10.5}, {"id": "cut091", "source": 2, "name": "一体化", "second": 13.5}, {"id": "cut092", "source": 2, "name": "バイザー", "second": 14.5}, {"id": "cut093", "source": 2, "name": "蒼い眼", "second": 15.5}, {"id": "cut094", "source": 2, "name": "メリディアン", "second": 18.5}, {"id": "cut095", "source": 1, "name": "深海の信号", "second": 0.5}, {"id": "cut096", "source": 1, "name": "反響の地形", "second": 3.5}, {"id": "cut097", "source": 1, "name": "声の輪郭", "second": 6.5}, {"id": "cut098", "source": 1, "name": "悠遠", "second": 10.5}, {"id": "cut099", "source": 1, "name": "水中の光", "second": 14.5}, {"id": "cut100", "source": 1, "name": "彼方へ", "second": 18.5}];
/* AFTERIMAGE / ASTER 08. One continuous rail for swipes, keys and the reel. */
const Archive=(()=>{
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
 const films=typeof RECORDS!=='undefined'?RECORDS:[...require('../plates.json'),...require('../films.json')];
 const chapter=['','PELAGIC','MERIDIAN','PRIVATE LINE','STRATEGIC THEATER','FIRST CONTACT','ORBITAL SYSTEM','INTEGRATION','AFTERIMAGE'];
 const title=['','深海の残響','機体照合','個人回線','戦略投影','初めての接触','軌道上の約束','薄明の航路','残像'];
 const tint=['','#77fddb','#8ecfff','#fda8d2','#84d7ff','#ffd9a7','#91f4ff','#c0aeff','#96dfff'];
 const locations={coffee:'展望ラウンジ',bay:'アステル湾',sun:'アステル湾',deck:'展望室',hangar:'第十二格納庫',hall:'記録室',lounge:'展望ラウンジ'};
 const number=(v,n=3)=>String(v).padStart(n,'0');
 const eventCount=cast.length;
 for(const entry of cast){entry.event=true;entry.kind='EVENT CG';entry.origin='AFTERIMAGE'}
 for(const data of films){
  const {source:k,actors:names,bg,second}=data;
  const actor=names?.length===1?cast.find(h=>h.id===names[0]):null;
  const label='STUDY '+number(k,2),place=chapter[k],kind=bg?'SCENE':'STILL';
  const jp=actor?.jp||(!bg?title[k]:locations[bg]);
  cast.push({...data,kind,origin:place,short:actor?.short??(bg?'SCENE':'LOG '+number(k,2)),room:bg?'シーン':'記録映像',jp,
   en:actor?.en??place,color:actor?.color||tint[k],spark:[.50,.33],eye:[.50,.38],place,
   time:bg?label:'00:'+number(Math.floor(second/60),2)+':'+number(Math.floor(second%60),2)})
 }
 const size=25,total=cast.length,pages=Math.ceil(total/size),pageOf=i=>Math.floor(wrap(i)/size);
 const pageIndex=(i,p)=>min(total-1,wrap(p,pages)*size+wrap(i)%size);
 const navigate=(i,delta)=>wrap(i+delta);
 const current=(q)=>q.auto?wrap(round(q.x),eventCount):wrap(round(q.x));
 function viewed(q,i){
  return i<eventCount?!!(q.mask&(3<<(i*2))):q.read?.includes(cast[i].id)
 }
 function mark(q,i,variant){
  if(i<eventCount){const old=q.mask;q.mask=inspect(q.mask,i,variant);return old!==q.mask}
  if(viewed(q,i))return false;
  q.read.push(cast[i].id);return true
 }
 function seen(q){return q.read.length+cast.slice(0,eventCount).filter((_,i)=>viewed(q,i)).length}
 function state(q){
  const id=q?.cursor, n=cast.findIndex(x=>x.id===id);
  const index=n>=0?n:Number.isInteger(q?.index)&&q.index>=0&&q.index<total?q.index:1;
  const read=Array.isArray(q?.read)?cast.slice(eventCount).filter(h=>q.read.includes(h.id)).map(h=>h.id):[];
  const grid=q?.grid===true;
  return {index,read,grid,blend:grid?1:0,flip:1,oldPage:pageOf(index),dir:1}
 }
 function select(q,i){
   q.x=q.goal=wrap(i);q.v=0;q.mix=q.variant[q.goal]||0;q.mixIndex=q.goal
 }
 function turn(q,target,dir){
  const i=wrap(q.goal),old=pageOf(i);
  q.oldPage=old;q.dir=dir||1;
  select(q,target);
  q.flip=old===pageOf(q.goal)||!q.fx.motion?1:0;
 }
 const defaults=()=>({mirror:true,space:true,glow:true,glass:true,kinetic:true,motion:true,words:true});
 function prefs(raw){
   const fx=defaults();
   for(const k of Object.keys(fx))if(typeof raw?.fx?.[k]==='boolean')fx[k]=raw.fx[k];
   return {fx,...state(raw),mask:Number.isInteger(raw?.mask)?raw.mask&63:0,
      variant:cast.slice(0,eventCount).map((_,i)=>raw?.variant?.[i]===1?1:0)}
 }
 function inspect(mask,i,v){return (mask|1<<(i*2+v))&63}
 function count(mask){return (mask&63).toString(2).split('1').length-1}
 function step(p,dt,drag=false){
   const speed=p.fx.motion?1.38:12;
   p.blend=K(p.blend+(p.grid?1:-1)*speed*dt);
   p.flip=K(p.flip+dt*(p.fx.motion?2.85:15));
   if(!drag){
    const w=p.fx.motion?11.3:54,d=p.x-p.goal,v=p.v+w*d,z=exp(-w*dt);
    p.x=p.goal+(d+v*dt)*z;p.v=(p.v-w*v*dt)*z;
    if(abs(p.x-p.goal)<.00025&&abs(p.v)<.012){p.x=p.goal;p.v=0}
   }
   const i=wrap(round(p.x));
   if(!p.want||abs(p.goal-p.x)<.045)p.open=K(p.open+(p.want?1:-1)*dt*(p.fx.motion?(p.want?1:1.48):6));
   const face=p.variant[i]||0;
   if(p.mixIndex!==undefined&&p.mixIndex!==i)p.mix=face;
   p.mixIndex=i;p.mix=K(M(p.mix,face,1-exp(-dt*19)));
   if(abs(p.mix-face)<.004)p.mix=face
 }
 // A 36 s seamless loop. Every 12 s, a different prop sends off the light pulse.
 const duration=36;
 function reel(t){
   t=K(t,0,duration);
   const n=Math.floor(t/12),q=t-n*12;
   const x=1+n+E(q,10.54,11.84);
   const open=K(min(q-2.07,(10.36-q)*1.25));
   const mix=S(q,6.48,6.82)*(1-S(q,9.75,10.33));
   return {t,x,open,mix,grid:false,blend:0,flip:1,zoom:1,ox:0,oy:0,quote:band(q,3.54,3.93,5.94,6.28)+band(q,6.93,7.28,9.04,9.46),
    signal:K((q-10.54)/1.3),px:Math.sin(t*.68)*.32,py:Math.sin(t*1.2)*.25,auto:true}
 }
 function fitted(w,h,z=1){const k=min(w/16,h/9)*z;return [k*16,k*9]}
 function pan(w,h,z,x,y){
   let [a,b]=fitted(w,h,z);const mx=max(0,(a-w)*.5),my=max(0,(b-h)*.5);
   return [K(x,-mx,mx),K(y,-my,my)]
 }
 function zoomAt(w,h,p,n,u=0,v=0){
   n=K(n,1,5);const m=n/p.zoom;
   [p.ox,p.oy]=pan(w,h,n,u+(p.ox-u)*m,v+(p.oy-v)*m);p.zoom=n
 }
 return {cast,number,current,pageOf,pageIndex,pages,total,size,eventCount,navigate,viewed,seen,mark,select,turn,K,M,S,E,band,TAU,wrap,step,prefs,inspect,count,defaults,duration,reel,fitted,pan,zoomAt}
})();
if(typeof module!=='undefined')module.exports=Archive;

function makePainter(canvas,art,surface){
 const {K,S,M,E,band,TAU,wrap,cast,count,fitted,number,pageOf,pages,size,total,viewed,seen}=Archive;
 const ring=n=>wrap(n,s.auto?Archive.eventCount:total);
 const limit=()=>s.auto?Archive.eventCount:total;
 const stamp=n=>number(n+1,s.auto?2:3);
 const {sin,cos,max,min,abs,round,floor,PI,pow,exp}=Math;
 const ink='#030914',ice='#9eeeff',fog='#b6cddd',white='#f6fbff';
 const mono='"DM Mono",monospace',bar='Barlow,sans-serif',eng='Inter,sans-serif',jp='"Yu Gothic","Hiragino Sans","Noto Sans CJK JP",sans-serif',serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';
 const c=canvas.getContext('2d',{alpha:false});
 let W,H,X,Y,mobile,s,fx,t,hero,hue,idx,hits,clock,baseW,baseH,baseY,u,slide,enter,hot;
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
   if(!op||s.film||(!s.auto&&s.open>0&&s.open<1)||s.auto&&!['demo','sound','settings','full'].includes(id))return;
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
 function small(i,x,y,w,h){
   const im=art['sheet'+pageOf(i)];
   if(!im){rect(x,y,w,h,'#11253d');four(x+w*.5,y+h*.5,w*.84,h*.81,9,'#759ca766',1);return}
   const n=i%size,sw=im.width/5,sh=im.height/5;
   c.drawImage(im,(n%5)*sw+.5,floor(n/5)*sh+.5,sw-1,sh-1,x,y,w,h)
 }
 function image(i,x,y,w,h,mix,src){
   const im=art[cast[i].id];if(!im){small(i,x,y,w,h);return}
   const [l,r,sw,sh]=src||[0,0,im.width,im.height];
   c.drawImage(im,l,r,sw,sh,x,y,w,h);
   const part=mix>.001?alternate(i):null;
   if(part){
    const [px,py]=regions[i],xx=x+(px-l)*w/sw,yy=y+(py-r)*h/sh;
    a(mix,()=>c.drawImage(part,xx,yy,part.width*w/sw,part.height*h/sh))
   }
 }
 let seed=8153;function rand(){seed=(Math.imul(1664525,seed)+1013904223)>>>0;return seed/4294967296}
 const stars=Array.from({length:335},()=>[rand(),rand(),rand(),rand()]);
 function backdrop(){
   rect(0,0,W,H,ink);
   const k=max(W/1600,H/900)*1.055;
   const x=X-800*k+s.px*15,y=Y-450*k+s.py*8;
   if(art.hall)c.drawImage(art.hall,x,y,1600*k,900*k);
   rect(0,0,W,H,grad(0,0,0,H,[0,'#030915ee'],[.19,'#01112555'],[.58,'#02071930'],[.89,'#0207129a'],[1,'#000510f2']));
   light(X,H*.5,W*.68,H*.59,hue,.17);
   light(X,H*.712,W*.45,H*.17,hue,.25);
   for(let side of [-1,1]){
    let h=cast[ring(idx+side)],z=X+side*W*.43;
    light(z,H*.566,W*.26,H*.32,h.color,.16);
    light(z,H*.69,W*.19,H*.072,h.color,.19);
   }
   for(const [a,b,v,n] of stars){
    let xx=a*W+v*s.px*23+6*sin(clock*.24+12*n),yy=(b*H-clock*(v*3+1)+8*H)%H;if(yy<0)yy+=H;
    let f=.5+.46*sin(clock*(.4+n)+v*49);
    if(n>.948&&yy>H*.18&&yy<.94*H){light(xx,yy,12*v+4,12*v+4,hue,.7*f);star(xx,yy,1.2+v*2.45,hue)}
    else aDot(xx,yy,1+v*1.7,f*.61)
   }
   if(mobile)return;
   // Ticks are drawn in a flattened orbital plane. Fine arcs pick up the selector's hue.
   at(X,H*.722,()=>{
    for(let [r,op] of [[510,.24],[533,.36],[542,.17],[703,.34],[714,.13]]){
     a(op,()=>{c.beginPath();c.ellipse(0,0,r,r*.177,0,0,TAU);c.lineWidth=1.1;c.strokeStyle=hue;c.stroke()})
    }
    for(let i=0;i<144;i++){const th=TAU*i/144+clock*.019-s.x*.15,m=cos(th),n=sin(th)*.177,b=i%6?543:560;
     line(533*m,533*n,b*m,b*n,i%6?hue+'4a':hue+'aa',i%6?1:2);
     if(i%36===0){diamond(544*m,544*n,3,hue);light(544*m,544*n,60,8,hue,.42)}
    }
   })
 }
 function aDot(x,y,r,alpha){c.globalAlpha=alpha;rect(x,y,r,r,ice);c.globalAlpha=1}

 // Card-local u,v map to a tilted rectangle at depth. Rasterize in device-aligned columns.
 const cache=[],recent=[];
 function plate(i,mix){
   if(!cache[i]){
     if(recent.length>=7){const k=recent.shift();cache[k]=undefined}
     cache[i]={};recent.push(i)
   }
   const b=cache[i],key=mix>.5?1:0;
   if(!b.img||b.v!==key||b.src!==art[cast[i].id]||b.part!==art[cast[i].id+'-b']){
    const im=art[cast[i].id],sheet=art['sheet'+pageOf(i)];if(!im&&!sheet)return;
    const q=b.img||(b.img=surface(864,486)),m=q.getContext('2d');
    if(im)m.drawImage(im,0,0,864,486);
    else m.drawImage(sheet,i%5*256,floor(i%size/5)*144,256,144,0,0,864,486);
    const part=alternate(i);
    if(part&&key){let [x,y]=regions[i];m.drawImage(part,x*864/im.width,y*486/im.height,part.width*864/im.width,part.height*486/im.height)}
    const m2=b.floor||(b.floor=surface(288,162)),m3=m2.getContext('2d');
    m3.save();m3.clearRect(0,0,288,162);m3.translate(0,162);m3.scale(1,-1);
    m3.filter='blur(2.8px)';m3.drawImage(q,0,0,288,162);m3.restore();
    m3.save();m3.globalCompositeOperation='destination-in';
    const fade=m3.createLinearGradient(0,0,0,162);
    for(let l=0;l<=18;l++)fade.addColorStop(l/18,'rgba(0,0,0,'+(exp(-l*.34)*(1-l/18))+')');
    m3.fillStyle=fade;m3.fillRect(0,0,288,162);m3.restore();
    b.v=key;b.src=im;b.part=art[cast[i].id+'-b'];
   }
   return b.img
 }
 function layout(d){
   const j=abs(d),sg=Math.sign(d),q=E(j,0,1),z=E(enter,.12,.65);
   const float=fx.motion?sin(clock*.88+d*.9)*2.55:0;
   if(mobile){
    const k=E(j,0,.995);
    return [X+sg*(k*215+max(0,j-1)*650),M(baseY,H-215,k)+float,M(baseW,386,k),M(baseH,218,k),0]
   }
   const dx=j<1?M(775*j,720*j,q):720+(j-1)*438;
   let x=X+sg*(dx+(fx.space?0:35*q)+z*q*389)+s.px*11*(.38+q);
   let y=baseY+M(0,12,q)+float+s.py*(2+q*7);
   const w=M(baseW,(fx.space?466:548)*(1-.4*z),q),h=M(baseH,(fx.space?363:310)*(1-.4*z),q);
   return [x,y,w,h,fx.space?(sg*q*.126):0]
 }
 function pane(index,d){
  const person=cast[index],j=abs(d),side=S(j,.04,.94),cardColor=person.color,front=j<.5;
  const level=1-S(j,1.01,1.48),alpha=level*(1-(front?0:S(enter,.04,.52)));
  if(alpha<.001)return;
  const mix=front?s.mix:(s.auto?0:s.variant[index]);
  let [x,y,w,h,tilt]=layout(d);
  const mv=front?slide:0;
  if(front){
    const [fw,fh]=fitted(W,H,s.zoom);
    x=M(x,X+s.ox,mv);y=M(y,Y+s.oy,mv);w=M(w,fw,mv);h=M(h,fh,mv);tilt*=1-mv
  }
  const L=x-w/2,T=y-h/2,R=x+w/2,B=y+h/2,rise=h*tilt*.5;
  const br=(1-mv)*(front?19:12);
  const quad=(extra=0)=>[[L+br-extra,T+rise-extra],[R+extra,T-rise-extra],[R+extra,B+rise-br+extra],[R-br+extra,B+rise+extra],[L-extra,B-rise+extra],[L-extra,T+rise+br-extra]];
  const pos=(n,q)=>[L+w*n,y+(q-.5)*h*(1+tilt*(2*n-1))];
  const bank=plate(index,mix);
  if(!bank)return;
  if(fx.mirror&&!mobile&&enter<.76){
   const bottom=baseY+baseH/2+25,ground=max(B+10,bottom-(side*31));
   const refY=ground*2-B,refH=h*.77;
   a(alpha*.226*(1-S(enter,0,.44)),()=>c.drawImage(cache[index].floor,L,refY,w,refH));
   light(x,ground+4,w*.67,28,cardColor,(1-side*.38)*.4*alpha*(1-S(enter,0,.4)))
  }
  a(alpha,()=>{
    if(mv>=.9999){image(index,L,T,w,h,mix);return}
    a(1-S(enter,.48,.89),()=>{
     path(quad(10),'#010912ed');path(quad(9),cardColor+(front?'82':'48'),1.3,true);
     if(fx.glass)path(quad(5),cardColor+(front?'50':'28'),1.25,true)
    });
    clip(quad(),()=>{
     if(abs(tilt)<.003){
       image(index,L,T,w,h,mix)
     }else{
       const dx=canvas.width/W,l=round(L*dx),r=round(R*dx),stride=max(2,round(3.35*dx));
       const uu=g=>g*(1+tilt)/(1+tilt*(2*g-1));
       const scale=w/h*9/16,offset=K((1-scale)*(person.eye[0]+Math.sign(d)*.11),0,max(0,1-scale));
       for(let k=max(l,-stride);k<min(canvas.width,r);k+=stride){
        const e=min(k+stride,r),v=(k-l)/(r-l),vn=(e-l)/(r-l);
        const height=h*(1+tilt*(v+vn-1));
        c.drawImage(bank,(offset+scale*uu(v))*bank.width,0,(uu(vn)-uu(v))*scale*bank.width,bank.height,k/dx,y-height*.5,(e-k)/dx,height)
       }
     }
     a(side*(s.hover==='side'+index ? .20 : .39),()=>rect(L,T-h*.2,w,h*1.4,'#020c21'));
     if(fx.glass){
      a((1-mv)*(.08+.38*side),()=>{
       rect(L,T-60,w,h+120,grad(L,T,R,T+h*.43,[0,cardColor+'ba'],[.19,white+'33'],[.39,white+'10'],[.4,'#8ccaff24'],[.46,'#03122f00'],[1,cardColor+'82']));
       if(side>.05)for(let j=0;j<h*1.24;j+=4)rect(L,T-h*.12+j,w,1,'#9fc8fe32')
      });
      const scan=((clock*.105+index*.25+1)%1)*1.8-.4;
      const m=L+w*scan;
      a(.095*(1-mv),()=>rect(L,T-55,w,h+110,grad(m-158,T,m+98,B,[0,'#ffffff00'],[.52,'#ffffff00'],[.53,'#ffffff55'],[.65,'#ffffffde'],[.9,'#ffffff00'],[1,'#ffffff00'])), 'lighter');
     }
     if(j>.45){
       const dir=Math.sign(d),tx=mobile?x:(dir<0?49:W-49);
       a(S(j,.45,.97),()=>{
        rect(L,y,w,h*.78,grad(0,y,0,B,[0,'#01061600'],[.87,'#020c1bd3'],[1,'#020919fd']));
        if(!mobile){
         let al=dir<0?'left':'right';
         txt(stamp(index)+'   /   '+person.short,tx,B-45,18,white,eng,2.2,al);
         line(tx,B-23,tx-dir*123,B-23,cardColor,1.5);rect(tx+(dir>0?-30:0),B-25,30,4,cardColor)
        }else{txt(person.jp,tx,B-39,29,white,jp,2,'center')}
       })
     }
     if(front&&enter>0&&fx.glass){
       const scan=S(enter,.01,.46)*1.45-.21,m=L+w*scan;
       a(band(enter,0,.14,.31,.64)*.52,()=>rect(L-20,T-10,w+40,h+20,grad(m-265,T,m+112,B,[0,cardColor+'00'],[.65,cardColor+'44'],[.71,white+'99'],[.72,white+'aa'],[.75,cardColor+'22'],[1,cardColor+'00'])),'lighter')
     }
    });
    a(1-S(enter,.35,.82),()=>{
     path(quad(1.6),cardColor+(front?'fd':'8a'),front?1.8:1.3,true);
     if(!front)return;
     const v=1-S(j,.16,.49);
     a(v,()=>{
      const f=fx.glass?12:4;
      const c0=quad(f);
      for(let k of [0,1,2,3,4,5]){
       const p=c0[k],p1=c0[(k+1)%6],p0=c0[(k+5)%6];
       for(let b of [p1,p0]){
        const u=min(1,(k===1||k===4?24:13)/Math.hypot(b[0]-p[0],b[1]-p[1]));
        line(...p,M(p[0],b[0],u),M(p[1],b[1],u),white,2.7)
       }
      }
      if(fx.glass){
       for(let e=0;e<2;e++){
        const k=e===1?-1:1,x0=e?R:L,y0=e?B:T;
        path([[x0+33*k,y0-9*k],[x0+100*k,y0-9*k],[x0+92*k,y0-3*k],[x0+27*k,y0-3*k]],cardColor);
        for(let j=0;j<5;j++)line(x0+k*(102+j*7),y0-k*3,x0+k*(109+j*7),y0-k*9,cardColor,3)
       }
       for(let j=-4;j<=4;j++)for(const b of [L-6,R+6])rect(b-1,y+j*8-1,2,3,cardColor)
      }
      flare(L+w*(.16+.11*sin(clock*.54)),T-2,157,cardColor,.97);
      flare(L+w*(.77+.16*cos(clock*.47)),B+2,192,cardColor,.9);
      if(s.hover==='view')path(quad(5),white,1.65,true);
      if(enter>0){
       const [xx,yy]=pos(...person.spark);const b=band(enter,.0,.12,.21,.38);
       flare(xx,yy,318,cardColor,b);
       a(b,()=>{dot(xx,yy,128*S(enter,0,.38),white,1);dot(xx,yy,134*S(enter,0,.38),cardColor,2)})
      }
     })
    })
  });
  if(enter<.02&&!s.auto&&abs(d)<1.23){
    hit(front?'view':'side'+index,front?person.name+'を鑑賞する':person.name+'を選択',L,T,w,h);
  }
 }

 function emblem(x,y,k){
   at(x,y,()=>{
    c.beginPath();c.ellipse(0,0,40,10,-.46,-1.42,4.36);c.strokeStyle=hue;c.lineWidth=2.3;c.stroke();
    path([[-24,20],[-3,-26],[0,-26],[21,20],[13,20],[-2,-13],[-18,20]],white);
    path([[-11,14],[22,-9],[1,14]],hue);
    star(18,-19,6,white);star(-24,13,3,hue);light(18,-19,16,16,hue,.46)
   },k)
 }
 function icon(name,x,y,k=1,col=white){
   at(x,y,()=>{
    const p=(ps,width=2)=>path(ps,col,width);
    if(name==='play')path([[-7,-11],[11,0],[-7,11]],col);
    if(name==='pause'){rect(-8,-11,5,22,col);rect(3,-11,5,22,col)}
    if(name==='sound')for(let j=-3;j<=3;j++){
       let h=s.sound?(7+abs(sin(t*6+j*.86))*18)*(1-abs(j)*.12):[7,15,22,14][abs(j)];
       rect(j*4-1,-h/2,2,h,col)
    }
    if(name==='sound'&&!s.sound){line(-13,13,13,-13,ink,4);line(-13,13,13,-13,col,2)}
    if(name==='settings')for(let j=-1;j<=1;j++){
      const x=j===0?5:j===1?-3:-6;
      line(-13,j*9,x-3,j*9,col,1.8);line(x+3,j*9,13,j*9,col,1.8);dot(x,j*9,3,col,1.9)
    }
    if(name==='full'||name==='open'){
      four(0,0,25,21,7,col,2.3);
      if(name==='open')diamond(0,0,4.9,col)
    }
    if(name==='close'){line(-10,-10,10,10,col,2.3);line(-10,10,10,-10,col,2.3)}
    if(name==='plus'||name==='minus'){line(-10,0,10,0,col,2.5);if(name==='plus')line(0,-10,0,10,col,2.5)}
    if(name==='back'){p([[-3,-9],[-12,0],[-3,9]]);line(-12,0,13,0,col,2.4)}
    if(name==='pin'){dot(0,-3,8,col,2);dot(0,-3,2.6,col);p([[-6,2],[0,12],[6,2]])}
    if(name==='layers'){p([[-13,-3],[0,-11],[13,-3],[0,5],[-13,-3]]);p([[-13,3],[0,11],[13,3]])}
    if(name==='star'){star(0,0,9,col)}
   },k)
 }
 function header(){
   const k=mobile?1.28:1, y=mobile?66:55;
   if(!mobile){
    line(46,99,1554,99,grad(46,0,1554,0,[0,hue+'69'],[.5,hue+'15'],[1,hue+'64']));
    for(let l of [45,1554])rect(l-1.5,97.5,3,3,white);
    for(let i=0;i<3;i++)line(47+8*i,95,54+8*i,95,hue,1.5)
   }
   emblem(mobile?73:77,y,k);
   at(mobile?130:128,y-6,()=>{
    c.transform(1,0,-.16,1,0,0);
    txt('AFTERIMAGE',0,0,mobile?36:34,white,eng,3.2)
   });
   txt('A S T E R    /    C G   A R C H I V E',mobile?131:128,y+22,mobile?15:13.2,hue,mono);
   if(!mobile){
    const i=seen(s);
    txt('閲覧',888,y,17,fog,jp,1);
    txt(number(i)+' / '+total,948,y,18,white,mono,.4);
    for(let j=0;j<8;j++){
      let v=1070+10*j;path([[v,y+7],[v+4,y-7],[v+10,y-7],[v+6,y+7]],j<Math.ceil(i*8/total)?hue:'#375369')
    }
    line(1172,y-12,1172,y+12,'#5f7c98')
   }
   if(!s.auto)modeSwitch();
   else txt('EVENT   /   REEL',mobile?X:621,mobile?167:y,mobile?22:17,hue,mono,3,'center');
   const entries=[['demo',s.paused?'再生':s.auto?'上映中':'自動上映',s.auto&&!s.paused?'pause':'play',mobile?505:1261],['sound',s.sound?'消音':'音をオン','sound',mobile?605:1387],['settings','演出設定','settings',mobile?705:1460],['full','全画面','full',mobile?805:1532]];
   for(let [id,name,ico,x] of entries){
     let b=hot===id,active=id==='sound'&&s.sound,m=id==='demo'&&!mobile;
     if(b)light(x,y,m?130:50,48,hue,.18);
     icon(ico,x-(m?51:0),y,m?.78:mobile?1.58:1.08,b||active?hue:white);
     if(m)txt(name,x+18,y,19,b?hue:white,jp,1.5,'center');
     const w=mobile?95:m?145:65;hit(id,name,x-w/2,y-w*.0-(mobile?47:34),w,mobile?95:68);
     if(b)rect(x-w*.27,y+33,w*.54,2,hue)
   }
 }
 function arrow(x,y,dir,k=1){
   const left=dir<0,id=left?'prev':'next',b=hot===id;
   at(x,y,()=>{
     light(0,0,b?57:38,b?76:50,hue,b?.52:.15);
     path([[-7,-15],[7,0],[-7,15]],b?hue:white,3.3);
     path([[-16,-15],[-2,0],[-16,15]],hue+'88',1.2)
   },k*dir,k);
   const w=mobile?110:65;hit(id,left?'前のCG':'次のCG',x-w/2,y-60,w,120)
 }
 function stamps(cx,cy,k){
   const w=125*k,h=66*k,person=cast[idx],im=art[person.id];
   const m=s.mix>.5?1:0;
   at(cx,cy,()=>{
    icon('layers',-121,-59,.73,hue);txt('表情差分',-99,-58,16,white,jp,1.4);
    txt('0'+(m+1)+' / 02',131,-58,16,hue,mono,1.5,'right');
    for(let n=0;n<=1;n++){
     const x=-132+n*139,y=-31,b=hot==='variant'+n,selected=n===m;
     const pt=bevel(x,y,125,66,8);
     clip(pt,()=>{
      if(im)image(idx,x,y,125,66,n,[person.eye[0]*im.width-242,person.eye[1]*im.height-112,484,255]);
      if(!selected&&!b)rect(x,y,125,66,'#04132775')
     });
     path(pt,selected?hue:b?white:'#748798',selected?2.2:1.2,true);
     if(selected){rect(x+2,y+71,120,2.5,hue);light(x+62,y+70,95,9,hue,.44)}
     hit('variant'+n,person.jp+'　表情 '+(n+1),cx+(x-3)*k,cy-38*k,w+7*k,h+19*k)
    }
   },k)
 }
 function info(){
   const phone=mobile,h=hero;
   const on=1-S(abs(s.x-round(s.x)),.02,.51),shift=(round(s.x)-s.x)*128;
   const y=phone?baseY+baseH/2+104:665;
   if(phone){
     arrow(82,y+45,-1,1.46);arrow(W-82,y+45,1,1.46);
   }else{
     arrow(326,baseY,-1);arrow(W-326,baseY,1);
   }
   a(on,()=>at(X+shift,y,()=>{
     const width=max(142,h.jp.length*14+33);
     for(let side of [1,-1]){
       const r=side*width;
       line(r,0,r+side*111,0,grad(r,0,r+side*111,0,[0,hue+'af'],[1,hue+'00']));
       diamond(r,0,3.7,hue)
     }
     txt(h.jp,0,0,24,hue,jp,3,'center');txt(h.name,0,56,min(44,536/h.name.length-6),white,serif,6,'center');
     // Scene titles stay pinned to the visual axis while the panels settle around them.
   },phone?1.21:1));
   if(phone){
    txt(h.room+'   /   '+h.time,X,y+143,26,fog,jp,2,'center',400)
   }else{
    at(58,692,()=>{
     txt('MEMORY   INDEX',0,-14,15,hue,mono,2.4);
     at(-3,43,()=>{c.transform(1,0,-.12,1,0,0);txt(stamp(idx),0,0,76,white,bar,1)});
     line(121,69,136,19,'#a4c4d5',1.5);txt(number(limit(),2),150,55,34,fog,bar,2);
     for(let i=0;i<(s.auto?3:pages);i++){
       const x=225+27*i,g=i===(s.auto?idx:pageOf(idx));rect(x,59,21,4,g?hue:'#486071');if(g)light(x+11,61,43,9,hue,.41)
     }
     icon('pin',8,107,.74,hue);txt(h.room,29,108,17,white,jp,1.1);
     txt(h.time,155,108,17,fog,mono,1.2);
    })
   }
   const btnY=phone?H-485:801,btnX=X,sk=phone?1.61:1;
   if(h.event)stamps(phone?X:W-190,phone?(btnY+y+126)/2:751,phone?1.75:1);
   else at(phone?X:W-194,phone?(btnY+y+126)/2:748,()=>{
    txt(h.kind==='STILL'?'映像アーカイブ':'シーンアーカイブ',0,-33,19,hue,jp,2,'center');
    txt('STUDY  '+number(h.source,2),0,3,34,white,bar,5,'center');
    txt(h.origin,0,37,15,fog,mono,1,'center')
   },phone?1.52:1);
   at(btnX,btnY,()=>{
     const b=hot==='open'||hot==='view';
     light(0,0,256,60,hue,b?.48:.22);
     const z=bevel(-141,-30,282,60,14);
     path(z,grad(-142,0,144,0,[0,hue],[.64,b?white:'#e8fbff'],[1,hue]));
     path(bevel(-146,-35,292,70,17),b?white:hue+'97',1.1,true);
     icon('open',-79,0,.89,'#0a2844');
     txt('鑑賞する',16,0,23,'#07172e',jp,3.5,'center')
   },sk);
   hit('open','鑑賞する',btnX-151*sk,btnY-39*sk,302*sk,78*sk);
   if(!mobile){
    const y=867;
    const note=s.auto?'E V E N T    C G     /     0 1  —  0 3':'←  →   選択       I   一覧表示       '+(h.event?'V   表情差分       ':'')+'P   自動上映';
    line(45,y-17,1555,y-17,'#7fcaea33');
    txt('ASTER   /   08',48,y+5,14,'#abc6db',mono,2);
    txt(note,X,y+5,15,fog,jp,1,'center',400);
    txt(h.place,W-47,y+5,14,fog,mono,2.3,'right');
    for(let i=0;i<3;i++){
     const x=X+(i-1)*39,y=114;
     if(i===(s.auto?idx:1))star(x,y,5,hue);else diamond(x,y,3,ice+'8e');
    }
   }else{
    txt('MEMORY   '+stamp(idx)+' / '+number(limit(),2)+'     SEEN    '+seen(s)+' / '+total,X,H-53,22,fog,mono,1,'center')
   }
 }

 // A continuous parameter drives both directions of the transition.
 // Blend 0 uses the rail's exact rectangle, blend 1 the chosen contact sheet cell.
 function glyph(grid,x,y,k,col){
   at(x,y,()=>{
    if(grid){
      for(let j=0;j<9;j++)rect((j%3-1)*8-2.8,(floor(j/3)-1)*8-2.8,5.6,5.6,col)
    }else{
      rect(-8,-9,16,18,col);rect(-14,-6,3,12,col);rect(11,-6,3,12,col)
    }
   },k)
 }
 function modeSwitch(){
   const k=mobile?1.48:1,cy=mobile?160:54,cx=mobile?X:625;
   const u=E(s.blend||0,0,1);
   at(cx,cy,()=>{
    path(bevel(-188,-25,376,50,10),'#050f21e8');
    path(bevel(-188,-25,376,50,10),'#8bb5cc65',1.3,true);
    const x=-185+u*185;
    path(bevel(x,-22,185,44,8),grad(x,0,x+185,0,[0,hue+'27'],[.54,hue+'47'],[1,hue+'15']));
    line(x+2,23,x+177,23,hue,2.5);
    light(x+97,24,106,15,hue,.62);
    for(let j=0;j<2;j++){
     const id=j?'grid':'focus',label=j?'一覧':'フォーカス',on=j===Number(s.grid);
     const xx=j?92:-92,col=on?white:hot===id?hue:fog;
     glyph(j,xx-57,0,.91,on?hue:col);
     txt(label,xx+(j?-10:16),0,19,col,jp,1.1,'center');
     if(j)txt('5×5',xx+47,1,16,on?hue:col,mono,0,'center');
     hit(id,j?'一覧表示 5 × 5':'フォーカス表示',cx+(xx-92)*k,cy-30*k,184*k,60*k)
    }
   },k)
 }
 function metrics(){
   const x=mobile?35:52,tw=mobile?156:197,dx=mobile?168:212,dy=mobile?K((H-1080)/5,120,151):125;
   const y=mobile?285:166,th=mobile?dy-14:111;
   return {x,y,tw,th,dx,dy,r:x+4*dx+tw,b:y+4*dy+th}
 }
 function cellBox(m,n){return [m.x+n%5*m.dx,m.y+floor(n/5)*m.dy,m.tw,m.th]}
 function frameTile(i,x,y,w,h,lit,phase,travel=false){
   const item=cast[i],color=item.color,edge=lit?color:'#a0d8ed67';
   const pts=bevel(x,y,w,h,Math.min(w*.062,13));
   if(lit){
    light(x+w/2,y+h,w*.79,41,color,.43);
    path(bevel(x-5,y-5,w+10,h+10,13),color+'87',1.3,true)
   }
   clip(pts,()=>{
     const ratio=w/h,ratioH=ratio>16/9?w*9/16:h,dw=ratioH*16/9,dx=x+(w-dw)/2,dy=y+(h-ratioH)/2;
     if(travel||item.event||lit&&art[item.id])image(i,dx,dy,dw,ratioH,s.variant[i]||0);
     else small(i,dx,dy,dw,ratioH);
     if(!lit)rect(x,y,w,h,'#00102427');
     if(!travel){
       const k=mobile?1.25:1;
       rect(x,y+h-43*k,w,44*k,grad(x,y+h-43*k,x,y+h,[0,'#00061600'],[1,'#010919df']));
       txt(stamp(i),x+10*k,y+h-13*k,15*k,white,mono,.85);
       if(viewed(s,i)){
         path([[x+50*k,y+h-13*k],[x+54*k,y+h-9*k],[x+61*k,y+h-17*k]],color,2.4*k)
       }
       if(item.event)icon('layers',x+w-20*k,y+h-17*k,.67*k,color);
       if(lit&&fx.glass){
        const m=x+((clock*.38)%1)*w*3-w;
        rect(x,y,w,h,grad(m,y,m+83,y+h*.5,[0,'#ffffff00'],[.63,'#ffffff00'],[.66,'#e3fbff40'],[1,'#ffffff00']))
       }
     }
     if(phase<1&&fx.glass){
       const m=x+phase*w;
       rect(m-69,y,70,h,grad(m-70,0,m,0,[0,color+'00'],[1,color+'94']));
       rect(m-2,y,2,h,white)
     }
   });
   path(pts,edge,lit?2.6:1.25,true);
   if(lit){
    const b=travel?9:6;
    four(x+w/2,y+h/2,w+2*b,h+2*b,travel?27:14,white,travel?2.8:2);
    flare(x+w*(.2+.09*sin(clock*1.6)),y-3,w*.46,color,.95);
    flare(x+w*.83,y+h+3,w*.33,color,.82)
   }else{line(x+w-22,y,x+w-2,y,color,2)}
 }
 function filmstrip(m,page,stage,level,previous){
   const cursor=idx%size,delta=s.dir||1;
   for(let j=0;j<size;j++){
    const i=page*size+j;if(i>=total)break;
    if(i===idx&&stage<1&&!previous)continue;
    const [x,y,w,h]=cellBox(m,j);
    if(!previous&&stage===1)hit('slot'+i,'No. '+stamp(i)+'　'+cast[i].name+'を大きく見る',x-4,y-5,w+8,h+10);
    const d=Math.hypot(j%5-cursor%5,floor(j/5)-floor(cursor/5));
    const arrive=E(stage,.15+d*.071,.55+d*.077);
    const lag=((delta>0?j%5:4-j%5)+floor(j/5)*.54)*.065;
    const turn=E(level,lag,lag+.58);
    const show=arrive*(previous?1-turn:turn);
    if(show<.002)continue;
    const isHot=hot==='slot'+i,lighted=!previous&&(i===idx||isHot);
    const nx=x+(previous?-1:1)*delta*(1-show)*w*.56;
    const ny=y+(1-arrive)*(j<cursor?-1:1)*42;
    a(show,()=>{
      at(nx+w/2,ny+h/2,()=>{
        frameTile(i,-w/2,-h/2,w,h,lighted,show);
        if(i===idx&&!isHot)path([[-7,-h/2-6],[7,-h/2-6],[0,-h/2+1]],hue)
      },.62+.38*show,.8+.2*show)
    })
   }
 }
 function pageBar(m,page){
  const cx=(m.x+m.r)/2,y=mobile?m.b+76:818,k=mobile?1.55:1;
  const gap=62;
  const edge=(pages-1)*gap/2+70;
  at(cx,y,()=>{
   for(let i=0;i<pages;i++){
    const id='page'+i,x=(i-(pages-1)*.5)*gap,on=page===i,col=on?hue:hot===id?white:fog;
    if(on){path(bevel(x-26,-19,52,38,6),hue+'24');light(x,17,44,9,hue,.68);line(x-22,18,x+20,18,hue,2.3)}
    txt(number(i+1,2),x,0,20,col,mono,1.6,'center');
    hit(id,(i+1)+' ページへ',cx+(x-30)*k,y-29*k,60*k,58*k)
   }
   for(let j of [-1,1]){
    const id=j<0?'backPage':'nextPage';
    at(j*edge,0,()=>{path([[-5,-10],[5,0],[-5,10]],hot===id?hue:white,2.6)},j,1);
    hit(id,j<0?'前のページ':'次のページ',cx+(j*edge-30)*k,y-27*k,60*k,54*k)
   }
  },k)
 }
 function detail(m,i){
   const item=cast[i],accent=item.color;
   const x=mobile?42:1148,w=mobile?816:400,h=w*9/16;
   const y=mobile?m.b+157+max(0,H-1870)*.44:211;
   const tx=x+w/2;
   const taken=viewed(s,i);
   if(!mobile){
    line(1122,130,1122,817,'#86bed951');
    for(let j=0;j<9;j++)line(1118,140+j*82,1126,140+j*82,ice+'ae');
    txt('SELECTED   FRAME',x,141,16,accent,mono,2.4);
    txt(stamp(i)+' / '+total,x+w,141,17,white,mono,1.35,'right');
    line(x,168,x+w,168,accent+'6d');rect(x,166,53,4,accent)
   }
   light(tx,y+h*.58,w*.72,h*.83,accent,.25);
   path(bevel(x-7,y-7,w+14,h+14,15),accent+'7c',1.2,true);
   clip(bevel(x,y,w,h,12),()=>image(i,x,y,w,h,s.variant[i]||0));
   four(tx,y+h/2,w+13,h+13,20,white,2.4);
   flare(x+w*.78,y+h+6,w*.46,accent);
   const kind=item.kind==='EVENT CG'?'EVENT CG   /   2 LAYERS':item.kind+'   /   STUDY '+number(item.source,2);
   if(mobile){
    txt(item.name,x,y+h+60,38,white,serif,3);
    txt(stamp(i)+'  /  '+total,x+w,y+h+59,24,accent,mono,2,'right');
    txt(kind,x,y+h+107,20,accent,mono,1.2);
    txt('タップで拡大',x+w,y+h+107,22,fog,jp,1,'right')
   }else{
    txt(kind,x,y+h+52,16,accent,mono,1.8);
    txt(taken?'閲覧済み':'未閲覧',x+w,y+h+51,17,taken?accent:fog,jp,1,'right');
    txt(item.name,x,y+h+116,min(38,365/item.name.length-3),white,serif,3);
    txt(item.jp,x,y+h+166,22,accent,jp,2);
    line(x,640,x+w,640,'#9ddbf94a');
    txt(item.event?item.room:item.origin,x,675,17,fog,item.event?jp:mono,1.1);
    txt(item.time,x+w,675,17,white,mono,1.1,'right');
    const btnY=763;
    at(tx,btnY,()=>{
      const over=hot==='enlarge'||hot==='detail';
      light(0,0,234,61,accent,over?.45:.23);
      path(bevel(-198,-31,396,62,12),grad(-198,0,198,0,[0,accent],[.63,over?white:'#e4f9ff'],[1,accent]));
      path(bevel(-203,-36,406,72,15),accent+'cc',1.2,true);
      glyph(false,-88,0,1,'#061630');
      txt('大きく見る',17,0,23,'#061630',jp,2,'center')
    });
    hit('enlarge','選択中のCGを大きく見る',x,btnY-39,w,78)
   }
   hit('detail','プレビューを大きく見る',x,y,w,h)
 }
 function mosaic(g){
   const m=metrics(),page=pageOf(idx),preview=hot.startsWith('slot')?Number(hot.slice(4)):idx;
   const probe=cast[preview]&&pageOf(preview)===page?preview:idx;
   a(S(g,.03,.5)*.84,()=>rect(0,98,W,H-98,'#020918e6'));
   const lev=s.flip??1;
   if(lev<1&&s.oldPage!==page)filmstrip(m,s.oldPage,g,lev,true);
   filmstrip(m,page,g,lev,false);
   a(S(g,.44,.92),()=>{
     const y=mobile?237:133;
     txt('MEMORY   INDEX',m.x,y,mobile?23:17,hue,mono,2.4);
     txt(stamp(page*size)+'   —   '+number(min(total,(page+1)*size))+'    /    '+total,m.r,y,mobile?22:17,white,mono,1,'right');
     if(!mobile){
       line(255,y,m.r-330,y,'#a4dcff42');
       for(let j=0;j<3;j++)line(m.r-357+8*j,y+4,m.r-352+8*j,y-4,hue,1.8);
       line(48,851,1552,851,'#76b3e75f');
       txt('ASTER   /   08',48,875,14,fog,mono,2.4);
       txt('矢印キー   選択      Enter   大きく見る      ホイール   ページ切替      I   フォーカス',X,875,16,fog,jp,.7,'center',400);
       txt('PAGE   '+number(page+1,2)+' / '+number(pages,2),1552,875,15,hue,mono,2,'right')
     }
     pageBar(m,page);
     a(.44+.56*S(lev,.02,.89),()=>detail(m,probe))
   });
   if(g>=1)return;
   // Tile flight is anchored to the selected cell, on a reversible time axis.
   const [tx,ty,tw,th]=cellBox(m,idx%size),[sx,sy,sw,sh]=layout(0);
   const f=E(g,.025,.898),pulse=sin(PI*f);
   const x=M(sx,tx+tw*.5,f),y=M(sy,ty+th*.5,f)-pulse*(mobile?3:4);
   const w=M(sw,tw,f)+pulse*13,h=M(sh,th,f)+pulse*7;
   if(fx.kinetic&&fx.motion){
     const barY=mobile?Y:H*.69;
     a(band(g,.05,.32,.46,.82)*.9,()=>at(X,barY,()=>{
      c.transform(1,0,-.12,1,0,0);
      for(let j=0;j<7;j++){
        const z=E(g,.018*j,.41+.018*j),r=E(g,.42+j*.024,.73+j*.024),top=-140+j*40;
        clip([[-W,top],[W,top],[W,top+40],[-W,top+40]],()=>{
          txt(s.grid?'INDEX':'FOCUS',(r+z-1)*W,0,260,hue,bar,15,'center')
        })
      }
     },mobile?.84:1.44,1))
   }
   if(fx.glass){
    const v=band(g,0,.25,.55,.92);
    for(let n=3;n>=1;n--){
      const d=E(g+n*.043*(s.grid?-1:1),.025,.898);
      const xx=M(sx,tx+tw/2,d),yy=M(sy,ty+th/2,d)-sin(PI*d)*(mobile?3:4);
      a(v*.55/n,()=>path(bevel(xx-M(sw,tw,d)*.5,yy-M(sh,th,d)*.5,M(sw,tw,d),M(sh,th,d),10),hue,1.7,true))
    }
   }
   frameTile(idx,x-w/2,y-h/2,w,h,true,g<.77?K(g/.77):1,g<.93);
   flare(x-w*.5+w*E(g,.08,.86),y+h*.5+3,W*.28,hue,pulse)
 }

 // Names are split into twelve optically independent slices. Clock runs identically in reverse.
 function typography(){
    if(!fx.kinetic||enter<.12||enter>.9)return;
    const h=hero,n=h.short,b=band(enter,.12,.33,.57,.849);
    const y=Y+H*.195,x=X;
    a(.74*b,()=>rect(0,0,W,H,grad(0,Y-H*.13,0,Y+H*.4,[0,'#00051500'],[.64,'#050a20'],[1,'#010613d9'])));
    const weight=(mobile?272:294)*(n.length>4?.83:1);
    const factor=mobile?.78:1.37;
    for(let j=0;j<12;j++){
      const z=enter+.043*sin(j*.58)+j*.003,r=E(z,.14,.52),e=E(z,.58,.854);
      const dx=(1-r)*(-W*.71+320*cos(j*68))+e*(W*.84+370*sin(j*47));
      const shift=(j-6)*weight/10;
      a(band(z,.15,.375,.63,.82),()=>at(x+dx,y,()=>{
       clip([[ -W,shift-1],[W,shift-1],[W,shift+weight/10],[ -W,shift+weight/10]],()=>{
        c.transform(1,0,-.105,1,0,0);
        txt(n,0,0,weight,grad(0,-weight*.4,0,weight*.5,[0,white],[.57,'#e5fcff'],[1,hue]),bar,10+12*e,'center')
       })
      },factor,1))
    }
    const p=K((enter-.22)/.4),w=W*.42;
    a(b,()=>{
      const yy=y+weight*.45;
      line(x-w,yy,x+w,yy,hue,1);
      flare(x-w+2*w*p,yy,W*.3,hue);
      txt(h.en,x,yy+35,mobile?30:21,white,eng,mobile?4:9,'center')
    });
    for(let j=0;j<17;j++){
     const m=(enter*2+j*.729)%1;
     a(b*(.2+(j%5)*.11),()=>rect(m*W-240,y+(j-9)*19,75+j%4*40,j%3===0?2:1,hue),'lighter')
    }
 }
 function quote(){
    const b=s.quote||0;if(!fx.words||b<.002)return;
    const who=hero,scale=mobile?1.14:1;
    const y=mobile?Y+W*.36:H-108;
    a(b,()=>{
      rect(0,y-127,W,230,grad(0,y-127,0,y+97,[0,'#00040b00'],[.68,'#010718df'],[1,'#01041400']));
      txt(who.jp,X,y-41,21*scale,hue,jp,6,'center');
      txt(who.caption[s.mix>.5?1:0],X,y+12+(1-b)*7,32*scale,white,serif,mobile?1.6:3,'center');
      for(let k of [-1,1])line(X+140*k,y-41,X+k*(140+96*b),y-41,hue+'ab')
    })
 }
 function viewer(){
   const n=mobile?1.55:1,x=mobile?51:48,yy=mobile?83:57;
   if(enter<1||s.auto||s.film)return;
   hit('clean','表示を切り替える',0,0,W,H);
   const b=s.tools;if(!b)return;
   a(b,()=>{
    rect(0,0,W,yy+87,grad(0,0,0,yy+87,[0,'#020918f8'],[1,'#02091800']));
    rect(0,H-205,W,205,grad(0,H-205,0,H,[0,'#01071500'],[1,'#010816ec']));
    function ctl(id,nm,ico,x,y,w=58){
     if(hot===id)light(x,y,61,43,hue,.3);
     icon(ico,x,y,n,hot===id?hue:white);hit(id,nm,x-w*n/2,y-34*n,w*n,68*n)
    }
    ctl('exit','一覧へ戻る','back',x+6,yy);
    const x1=x+45*n;
    txt(hero.name,x1,yy-9*n,24*n,white,serif,1);
    txt(hero.en,x1,yy+21*n,13.5*n,hue,mono,2.6);
    ctl('sound','音を切り替える','sound',W-122*n,yy);
    ctl('full','全画面','full',W-52*n,yy);
    const mid=mobile?Y:H*.5;
    for(const k of [-1,1]){a(.58,()=>dot(X+(X-53*n)*k,mid,34*n,'#000913'));arrow(X+(X-53*n)*k,mid,k,1.13*n)}
    const y=H-64*n;
    ctl('minus','縮小','minus',57*n,y);
    txt(Math.round(100*s.zoom)+'%',120*n,y,20*n,white,mono,0,'center');
    hit('reset','等倍に戻す',87*n,y-27*n,67*n,55*n);ctl('plus','拡大','plus',182*n,y);
    const v=s.mix>.5?2:1;
    if(hero.event)at(W-135*n,y,()=>{
      path(bevel(-104,-26,208,52,10),hot==='switch'?hue+'66':'#071322cc');
      path(bevel(-104,-26,208,52,10),hue+'aa',1.5,true);
      icon('layers',-77,0,.8,hue);txt('表情差分   '+v+' / 2',12,0,17,white,jp,.5,'center')
    },n);
    if(hero.event)hit('switch','表情差分を切り替える',W-246*n,y-35*n,223*n,70*n);
    if(!hero.event)txt(stamp(idx)+' / '+total,W-48*n,y,21*n,white,mono,2,'right');
    txt(mobile?'タップで表示を隠す':'クリックで表示を隠す     /     ホイールで拡大     /     Esc で戻る',X,mobile?H-183:y,17*n,fog,jp,.5,'center',400)
   })
 }
 return function draw(state,w=1600,h=900){
  W=w;H=h;X=w/2;Y=h/2;mobile=H>W;s=state;
  fx=s.fx;hot=s.hover||'';t=s.t;hits=[];idx=ring(round(s.x));hero=cast[idx];hue=hero.color;
  clock=fx.motion?t:0;enter=s.open;slide=E(enter,.27,1);
  const tall=mobile?K((H-1590)/340):0;
  baseW=mobile?M(738,826,tall):883;baseH=baseW*9/16;
  baseY=mobile?M(421,474,tall):373;
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);c.globalAlpha=1;c.globalCompositeOperation='source-over';
  c.imageSmoothingEnabled=true;
  if(slide<1){
    backdrop();
    a(S(enter,.1,.65),()=>rect(0,0,W,H,ink));
    const g=s.auto?0:s.blend||0;
    const pivot=round(s.x);
    if(g<.51){
      const queue=[-1,1,0].map(k=>pivot+k).sort((p,q)=>abs(q-s.x)-abs(p-s.x));
      a(1-S(g,.01,.41),()=>{
       for(const n of queue)if(!g||n!==pivot)pane(ring(n),n-s.x);
       a((1-S(enter,0,.26))*(s.hide?0:1),info)
      })
    }
    if(g>0)mosaic(g);
    a((1-S(enter,0,.26))*(s.hide?0:1),header);
    typography()
  }else{
   rect(0,0,W,H,'#000000');
   const [fw,fh]=fitted(W,H,s.zoom);image(idx,X+s.ox-fw/2,Y+s.oy-fh/2,fw,fh,s.mix);
   quote();viewer()
  }
  if(s.blend>0&&s.blend<1&&!s.auto)return hits.filter(b=>b.id==='grid'||b.id==='focus');
  return hits
 }
}

(()=>{
 const A=Archive, {K,wrap,zoomAt}=A, $=id=>root.getElementById(id);
 const stage=$('stage'),canvas=$('screen'),actions=$('actions'),dialog=$('settings'),film=$('film'),dock=$('dock');
 const key='aster.15.cg.v1',art={},buttons=new Map();
 const surface=(width,height)=>Object.assign(document.createElement('canvas'),{width,height});
 const paint=makePainter(canvas,art,surface);
 let saved;try{saved=JSON.parse(localStorage.getItem(key))}catch{}
 const p=A.prefs(saved);
 if(location.hash==='#grid'||location.hash==='#focus'){p.grid=location.hash==='#grid';p.blend=+p.grid}
 if(!saved&&(!port.settings().motion||matchMedia('(prefers-reduced-motion: reduce)').matches)){p.fx.motion=false;p.fx.kinetic=false}
 Object.assign(p,{x:p.index,goal:p.index,v:0,t:0,open:0,want:false,mix:p.variant[p.index]||0,tools:1,px:0,py:0,zoom:1,ox:0,oy:0,auto:false,hover:'',sound:false});
 let barHits=[],W=1600,H=900,ready=false,last=0,lastDraw=0,prevScene=-1,dirty=true,card=null,dx=0,dy=0,show=true,until=0,toast,clock=0,speed=1,paused=false,hideTimer,drag=false;
 const active=()=>wrap(Math.round(p.x));
 function store(){
  try{localStorage.setItem(key,JSON.stringify({index:wrap(p.goal),cursor:A.cast[wrap(p.goal)].id,grid:p.grid,read:p.read,mask:p.mask,fx:p.fx,variant:p.variant}))}catch{}
 }
 function note(msg){
  $('notice').textContent=msg;$('notice').hidden=false;clearTimeout(toast);
  toast=setTimeout(()=>$('notice').hidden=true,1650)
 }
 function fit(){
   if(!port.on&&W)return;
  const a=host.clientWidth,b=host.clientHeight;
  const tall=b>a*1.12;
  W=tall?900:1600;H=tall?K(900*b/a,1690,2060):900;
  let scale=Math.min(a/W,b/H);
  stage.style.width=W*scale+'px';stage.style.height=H*scale+'px';
  const ratio=Math.min(W===900?1.45:1.6,scale*(devicePixelRatio||1));
  canvas.width=Math.round(W*ratio);canvas.height=Math.round(H*ratio);
  [p.ox,p.oy]=A.pan(W,H,p.zoom,p.ox,p.oy);dirty=true
 }
 window.addEventListener('resize',fit);fit();
 // Native audio starts only on an explicit input. Scrubbing and focus loss don't leave orphan audio.
 const song=new Audio();song.preload='none';song.loop=true;song.volume=.71;song.src=FILES.music;
 let ac;
 function playAudio(sync=false){
  song.volume=port.volume();
  $('mute').textContent=p.sound?'消音':'音をオン';dirty=true;
  if(!p.sound||(!port.on||document.hidden)||dialog.open||p.auto&&paused){song.pause();return}
  song.playbackRate=p.auto?speed:1;
  if(sync&&p.auto)try{song.currentTime=clock%36}catch{}
  if(song.paused)song.play().catch(err=>{
   if(err.name==='AbortError')return;
   p.sound=false;$('mute').textContent='音をオン';note('音をオンにできませんでした。もう一度お試しください。')
  })
 }
 function sound(){
  p.sound=!p.sound;
  if(p.sound)try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();ac.resume().catch(()=>{})}catch{}
  playAudio(true);if(p.sound)tick(1)
 }
 function tick(strength=0){
  if(!port.on||!port.se()||!p.sound||!ac||ac.state!=='running'||p.auto)return;
  const t=ac.currentTime;
  for(let j=0;j<=strength;j++){
   const n=t+.057*j,o=ac.createOscillator(),g=ac.createGain();
   o.frequency.value=[659.25,987.77,1318.51][j];g.gain.setValueAtTime(0,n);
   g.gain.linearRampToValueAtTime((.044-.009*j)*port.se(),n+.006);g.gain.exponentialRampToValueAtTime(.0001,n+.25+j*.075);
   o.connect(g).connect(ac.destination);o.start(n);o.stop(n+.50)
  }
 }
 const fxRows={space:['パネルの遠近感','DEPTH'],mirror:['床の映り込み','MIRROR'],glass:['ガラスの反射光','GLASS'],glow:['光芒と発光','GLOW'],kinetic:['文字のモーション','TYPE'],motion:['一覧の動きと視差','MOTION'],words:['自動上映の台詞','SUBTITLE']};
 for(const [id,[label,tag]] of Object.entries(fxRows)){
   const el=document.createElement('label');el.className='row';
   el.innerHTML='<b>'+label+'</b><span>'+tag+'</span><input type="checkbox" id="fx-'+id+'">';
   el.lastChild.checked=p.fx[id];
   el.lastChild.onchange=ev=>{p.fx[id]=ev.target.checked;dirty=true;store();tick()};
   $('switches').append(el)
 }
 $('resetFx').onclick=()=>{p.fx=A.defaults();for(const id in fxRows)$('fx-'+id).checked=true;dirty=true;store();tick(1)};
 $('close').onclick=$('done').onclick=()=>dialog.close();
 dialog.onclose=()=>{last=0;playAudio(true);dirty=true};
 dialog.onclick=e=>{if(e.target===dialog){const b=dialog.getBoundingClientRect();if(e.clientX<b.left||e.clientX>b.right||e.clientY<b.top||e.clientY>b.bottom)dialog.close()}};
 function settings(){dialog.showModal();playAudio();$('close').focus()}
 function wake(time=2700){show=true;until=performance.now()+time;dirty=true}
 function expose(){
   dock.classList.remove('dim');clearTimeout(hideTimer);
   if(!paused)hideTimer=setTimeout(()=>{if(!dock.matches(':hover')&&!dock.contains(root.activeElement))dock.classList.add('dim')},2300)
 }
 function syncBar(){
  $('pause').textContent=paused?'▶':'Ⅱ';$('pause').setAttribute('aria-label',paused?'再生':'一時停止');
  $('stamp').textContent=clock.toFixed(2).padStart(5,'0')+' / 36';
  $('scrub').value=clock
 }
 function demo(){
  p.auto=!p.auto;clock=0;paused=false;last=0;p.hover='';dirty=true;
  film.hidden=!p.auto;actions.hidden=p.auto;
  if(p.auto){
   p.want=false;p.open=0;p.x=p.goal;p.v=0;p.zoom=1;p.ox=0;p.oy=0;p.mix=p.variant[active()]||0;
   syncBar();expose()
  }else{clearTimeout(hideTimer);wake()}
  playAudio(true)
 }
 function pause(b=!paused){
  paused=b;last=0;dirty=true;expose();playAudio(true);syncBar()
 }
 function seek(n){clock=K(n,0,36);pause(true)}
 $('scrub').oninput=e=>seek(+e.target.value);
 $('pause').onclick=e=>{pause();e.currentTarget.blur()};
 $('mute').onclick=e=>{sound();e.currentTarget.blur();expose()};
 $('stop').onclick=demo;
 $('rate').onchange=e=>{speed=parseFloat(e.target.value);e.target.blur();playAudio(true);expose()};
 film.onpointermove=expose;
 film.onpointerdown=e=>{
   if(e.target!==film){expose();return}
   const [x,y]=point(e);
   const header=barHits.find(b=>x>=b.x&&x<=b.x+b.w&&y>=b.y&&y<=b.y+b.h);
   if(header){
    ({demo:()=>pause(),sound,settings,full:fullscreen})[header.id]();return
   }
   if(!dock.classList.contains('dim')&&!paused){clearTimeout(hideTimer);dock.classList.add('dim')}
   else expose()
 };
 dock.onfocusin=expose;dock.onpointerleave=expose;
 function hideTools(){show=false;until=0;dirty=true}
 function zoom(n,x=0,y=0){zoomAt(W,H,p,n,x,y);wake()}
 // Pages share a single cursor with the focused view. Switching never reorders the data.
 function mode(grid,target=wrap(p.goal)){
  if(p.auto||p.open||p.want)return;
  if(grid===p.grid&&target===active())return;
  A.select(p,target);p.flip=1;p.grid=grid;p.hover='';dirty=true;
  tick(2);store();warm()
 }
 function selectCell(n,d=1){
   p.hover='';A.turn(p,n,d);tick();store();dirty=true;warm()
 }
 function page(n){
   if(!p.grid||p.auto)return;
   const old=A.pageOf(p.goal);
   if(wrap(n,A.pages)===old)return;
   selectCell(A.pageIndex(p.goal,n),Math.sign(n-old))
 }
 function change(n){
  tick();p.goal+=n;
  if(p.want||p.open>0){p.goal=Math.round(p.goal);p.x=p.goal;p.v=0;zoom(1);p.mix=p.variant[active()]||0}
  store();dirty=true
 }
 function variation(n){
  const i=active();if(!A.cast[i].event)return;p.variant[i]=n??1-p.variant[i];tick(1);store();dirty=true;if(p.want)wake()
 }
 function toggleView(to=!p.want){
  if(to===p.want||p.grid||p.blend>0)return;
  zoom(1);tick(to?2:0);p.want=to;p.goal=Math.round(p.goal);p.hover='';wake(4100)
 }
 async function fullscreen(){
  try{
   if(document.fullscreenElement)await document.exitFullscreen();
   else if(document.documentElement.requestFullscreen)await document.documentElement.requestFullscreen();
   else if(document.documentElement.webkitRequestFullscreen)document.webkitFullscreenElement?document.webkitExitFullscreen():document.documentElement.webkitRequestFullscreen();
   else throw Error()
  }catch{note('この表示では全画面にできません。外部ブラウザでお試しください。')}
 }
 function action(id){
  if(!id||dialog.open||p.auto)return;
  dirty=true;
  if(id==='grid'||id==='focus'){mode(id==='grid');return}
  if(id.startsWith('slot')){mode(false,Number(id.slice(4)));return}
  if(id.startsWith('page')){page(Number(id.slice(4)));return}
  if(id.startsWith('side')){
    const to=Number(id.slice(4));
    change(wrap(to-wrap(p.goal)+Math.floor(A.total/2))-Math.floor(A.total/2));return
  }
  const calls={
   enlarge:()=>mode(false),detail:()=>mode(false),backPage:()=>page(A.pageOf(p.goal)-1),nextPage:()=>page(A.pageOf(p.goal)+1),
   prev:()=>change(-1),next:()=>change(1),open:()=>toggleView(true),view:()=>toggleView(true),exit:()=>toggleView(false),
   variant0:()=>variation(0),variant1:()=>variation(1),switch:()=>variation(),full:fullscreen,
   minus:()=>zoom(p.zoom/1.35),plus:()=>zoom(p.zoom*1.35),reset:()=>zoom(1),
   clean:()=>show?hideTools():wake(4800),settings,demo,sound
  };calls[id]?.()
 }
 function syncActions(hits){
   const list=new Set();
   for(const {id,name,x,y,w,h} of hits){
    list.add(id);let el=buttons.get(id);
    if(!el){
      el=document.createElement('button');el.dataset.cmd=id;
      el.onclick=e=>{if(!e.detail)action(id)};
      el.onfocus=()=>{if(el.matches(':focus-visible')){p.hover=id;dirty=true;if(p.want)wake(7000)}};
      actions.append(el);buttons.set(id,el)
    }
    if(el.getAttribute('aria-label')!==name)el.setAttribute('aria-label',name);
    if(id==='grid'||id==='focus')el.setAttribute('aria-pressed',String(p.grid===(id==='grid')));
    if(id.startsWith('slot')||id.startsWith('page'))el.setAttribute('aria-current',String(id==='slot'+active()||id==='page'+A.pageOf(p.goal)));
    el.className=id==='clean'&&p.zoom>1?'panning':'';
    const box='left:'+x/W*100+'%;top:'+y/H*100+'%;width:'+w/W*100+'%;height:'+h/H*100+'%';
    if(el._box!==box){el.style.cssText=box;el._box=box}
   }
   for(const [id,el] of buttons)if(!list.has(id)){el.remove();buttons.delete(id)}
 }
 function paintFrame(now){
   port.frame(paintFrame);if((!port.on||document.hidden))return;
   const elapsed=last?(now-last)*.001:0;last=now;
   const dt=K(elapsed,0,.09);
   if(dialog.open&&!dirty)return;
   if(p.auto){
    if(!paused&&!dialog.open){
      clock=(clock+elapsed*speed)%36;
      if(p.sound&&!song.paused&&song.readyState>=3&&Math.abs(song.currentTime-clock)>.24)try{song.currentTime=clock}catch{}
      syncBar()
    }else if(!dirty)return
   }else{
    if(!dialog.open){
      p.t+=dt;
      const prior=p.open,priorMix=p.mix,priorTools=p.tools,priorGrid=p.blend,priorPage=p.flip;
      A.step(p,dt,drag);
      if(p.open===1&&until&&now>until&&!drag)hideTools();
      p.tools=K(p.tools+(show?dt:-dt)*6);
      if(p.open===1&&p.want&&(p.mix===0||p.mix===1)){
        if(art[A.cast[active()].id]&&A.mark(p,active(),p.mix))store()
      }
      p.px=A.M(p.px,p.fx.motion?dx:0,1-Math.exp(-dt*6));
      p.py=A.M(p.py,p.fx.motion?dy:0,1-Math.exp(-dt*6));
      let stable=priorGrid===p.blend&&priorPage===p.flip&&p.open===prior&&priorMix===p.mix&&priorTools===p.tools&&p.goal===p.x&&!drag;
      if(stable&&!dirty){
       if(p.open===1&&(!p.tools||!p.sound))return;
       if(!p.fx.motion&&!p.sound&&Math.abs(p.px)+Math.abs(p.py)<.0001)return;
       if(now-lastDraw<1000/40)return
      }
    }
   }
   const s=p.auto?{...p,...A.reel(clock),paused}:p, who=A.current(s);
   if(!p.auto)warm();
   if(who!==prevScene){
    host.style.setProperty('--accent',A.cast[who].color);
    canvas.setAttribute('aria-label',A.cast[who].jp+'「'+A.cast[who].name+'」');prevScene=who
   }
   const items=paint(s,W,H);lastDraw=now;dirty=false;
   if(!p.auto)syncActions(items);else barHits=s.open<.12?items:[]
 }
 const points=new Map();let fingers=null;
 function point(e){
   const r=stage.getBoundingClientRect();return [(e.clientX-r.x)*W/r.width,(e.clientY-r.y)*H/r.height]
 }
 function pinch(){
   const [[x,y],[a,b]]=[...points.values()];return {x:(x+a)/2-W/2,y:(y+b)/2-H/2,d:Math.max(1,Math.hypot(x-a,y-b))}
 }
 function moveZoom(x,y){[p.ox,p.oy]=A.pan(W,H,p.zoom,x,y);dirty=true}
 actions.onpointerdown=e=>{
   if(e.button!==0||p.auto||!ready)return;
   const [x,y]=point(e),id=e.target.dataset.cmd;
   if(points.size>=2)return;
   e.preventDefault();actions.setPointerCapture(e.pointerId);points.set(e.pointerId,[x,y]);
   if(points.size>1){
    if(p.open===1){fingers=pinch();card=null;drag=false}
    return
   }
   card={id,x,y,x0:p.x,ox:p.ox,oy:p.oy,moved:false,pointer:e.pointerId,u:x,t:e.timeStamp,v:0}
 };
 actions.onpointermove=e=>{
   const [x,y]=point(e);
   if(!points.has(e.pointerId)){
    const id=e.target.dataset.cmd||'';
    if(p.hover!==id){p.hover=id;dirty=true}
    dx=x/W*2-1;dy=y/H*2-1;
    if(p.open===1&&e.pointerType==='mouse'&&e.movementX**2+e.movementY**2>2)wake();
    return
   }
   points.set(e.pointerId,[x,y]);
   if(fingers&&points.size===2){
     const z=pinch();zoom(p.zoom*z.d/fingers.d,fingers.x,fingers.y);moveZoom(p.ox+z.x-fingers.x,p.oy+z.y-fingers.y);fingers=z;return
   }
   if(!card||card.pointer!==e.pointerId)return;
   const d=x-card.x,b=y-card.y;
   if(!card.moved&&Math.hypot(d,b)<(W===900?16:8))return;
   card.moved=true;
   if(p.open===0&&!p.want&&!p.grid&&!p.blend){
    const dist=W*.525;
    p.x=card.x0-K(d/dist,-1.05,1.05);p.v=0;drag=true;
    const dt=Math.max(5,e.timeStamp-card.t);
    card.v=A.M(card.v,1000*(card.u-x)/dt/dist,.56);card.u=x;card.t=e.timeStamp
   }else if(p.open===1&&card.id==='clean'&&p.zoom>1)moveZoom(card.ox+d,card.oy+b)
 };
 actions.onpointerleave=()=>{p.hover='';dx=dy=0;dirty=true};
 function release(e,cancel=false){
  if(!points.has(e.pointerId))return;
  points.delete(e.pointerId);fingers=null;
  if(!card||card.pointer!==e.pointerId)return;
  const [x,y]=point(e);
  if(drag){
    const a0=Math.round(card.x0),speed=cancel||e.timeStamp-card.t>140?0:K(card.v,-3.4,3.4);
    p.goal=cancel?a0:K(Math.round(p.x+.14*speed),a0-1,a0+1);p.v=speed;drag=false;store();tick()
  }else if(!cancel){
    if(!card.moved)action(card.id);
    else if(p.grid&&Math.abs(x-card.x)>W*.085&&Math.abs(x-card.x)>Math.abs(y-card.y))page(A.pageOf(p.goal)+(x<card.x?1:-1));
    else if(p.open===1&&p.zoom===1&&Math.abs(x-card.x)>W*.1&&Math.abs(x-card.x)>Math.abs(y-card.y))change(x<card.x?1:-1)
  }
  card=null;dirty=true
 }
 actions.onpointerup=e=>release(e);
 actions.onpointercancel=e=>release(e,true);
 actions.onlostpointercapture=e=>release(e,true);
 let wheelTime=-1000;
 actions.addEventListener('wheel',e=>{
  if(p.grid&&!p.auto){
    e.preventDefault();const amount=Math.abs(e.deltaX)>Math.abs(e.deltaY)?e.deltaX:e.deltaY;
    if(e.timeStamp-wheelTime>360&&Math.abs(amount)>.9){
     page(A.pageOf(p.goal)+Math.sign(amount));wheelTime=e.timeStamp
    }
    return
  }
  if(p.open<1)return;
  e.preventDefault();const [x,y]=point(e);
  zoom(p.zoom*Math.exp(-K(e.deltaY*(e.deltaMode===1?.025:.0017),-.55,.55)),x-W/2,y-H/2)
 },{passive:false});
 port.keyboard=e=>{
  if(!ready||dialog.open||e.metaKey||e.altKey||e.ctrlKey||points.size)return;
  const k=e.key.toLowerCase(),keyName=(e.composedPath()[0]||e.target).tagName;
  if(keyName==='SELECT'&&!['escape','p','m'].includes(k))return;
  if(keyName==='INPUT'&&!['escape','p','m',' ','arrowleft','arrowright'].includes(k))return;
  if((k==='enter'||k===' ')&&keyName==='BUTTON'&&(e.composedPath()[0]||e.target).matches(':focus-visible'))return;
  if(e.repeat&&!['arrowright','arrowleft','arrowup','arrowdown','+','-','='].includes(k))return;
  if(k==='m')sound();
  else if(k==='f')fullscreen();
  else if(k==='p')demo();
  else if(k==='c')settings();
  else if(k==='i'&&!p.auto&&!p.want&&!p.open)mode(!p.grid);
  else if(p.grid&&!p.auto&&['arrowright','arrowleft','arrowup','arrowdown','pageup','pagedown','home','end','1','2','3','4','enter',' ','escape'].includes(k)){
   const d={arrowleft:-1,arrowright:1,arrowup:-5,arrowdown:5}[k];
   if(d){if(keyName==='BUTTON')e.target.blur();selectCell(A.navigate(p.goal,d),Math.sign(d))}
   else if(k==='pageup'||k==='pagedown')page(A.pageOf(p.goal)+(k==='pageup'?-1:1));
   else if(k==='home'||k==='end')selectCell(k==='home'?0:A.total-1,k==='home'?-1:1);
   else if(/^[1-4]$/.test(k))page(Number(k)-1);
   else mode(false)
  }
  else if(k==='escape'){if(p.auto)demo();else if(p.want)toggleView(false);else return}
  else if(k==='arrowleft'||k==='arrowright'){
    const dir=k==='arrowleft'?-1:1;
    if(p.auto){$('scrub').blur();seek(clock+dir*(e.shiftKey?1:1/24))}
    else change(dir)
  }else if(k===' '&&p.auto)pause();
  else if(['g','r','t'].includes(k)){
    const id={g:'glow',r:'mirror',t:'kinetic'}[k];
    $('fx-'+id).click();note(fxRows[id][0]+(p.fx[id]?'　ON':'　OFF'))
  }else if(!p.auto){
   if(k==='v')variation();
   else if(k==='enter'||k===' ')toggleView();
   else if('123'.includes(k)&&k.length===1){
     A.select(p,Number(k)-1);zoom(1);store();tick();dirty=true
   }
   else if(p.open===1&&['+','=','-','0','h'].includes(k))action(({'+':'plus','=':'plus','-':'minus','0':'reset',h:'clean'})[k]);
   else return
  }else return;
  e.preventDefault()
 };
 document.addEventListener('visibilitychange',()=>{last=0;playAudio(true);dirty=true});
 window.addEventListener('pagehide',()=>song.pause());
 window.addEventListener('pageshow',()=>{last=0;if(ready)playAudio(true)});
 // Only keep nearby full-size images. Pending loads share the same priority queue.
 const pending=new Set(),recent=[],retryAfter=new Map();let desired=[],previous='';
 function pump(){
  while(pending.size<3){
   const id=desired.find(k=>!art[k]&&!pending.has(k)&&!(performance.now()<(retryAfter.get(k)||0)));
   if(!id)return;
   pending.add(id);
   picture(id).then(()=>{
    if(!desired.includes(id)){delete art[id];return}
    retryAfter.delete(id);recent.push(id);
    while(recent.length>5){
     const pos=recent.findIndex(k=>!desired.includes(k));if(pos<0)break;
     const [stale]=recent.splice(pos,1);delete art[stale]
    }
    dirty=true
   }).catch(()=>{
    retryAfter.set(id,performance.now()+8000);
    if(A.cast[active()].id===id)note('サムネイルで表示中です。画像の読み込みを再試行します。')
   }).finally(()=>{pending.delete(id);pump()})
  }
 }
 function warm(){
   const i=active(),probe=p.grid&&p.hover.startsWith('slot')?Number(p.hover.slice(4)):i;
   const code=i+'-'+probe;
   if(code===previous&&!retryAfter.size)return;
   previous=code;
   desired=[...new Set([i,probe,wrap(i-1),wrap(i+1)])].filter(n=>n>=A.eventCount&&A.cast[n]).map(n=>A.cast[n].id);
   pump()
 }
 function picture(name){
  return new Promise((ok,bad)=>{
   const im=new Image();im.decoding='async';
   const timeout=setTimeout(()=>bad(Error(name)),18000);
   im.onload=()=>{clearTimeout(timeout);art[name]=im;ok()};
   im.onerror=()=>{clearTimeout(timeout);bad(Error(name))};im.src=FILES[name]
  })
 }
 $('retry').onclick=()=>location.reload();
 async function boot(){
  try{
    const names=Object.keys(FILES).filter(k=>k!=='music'&&!k.startsWith('cut'));
    let n=0;
    await Promise.all([Promise.all(names.map(async name=>{
      try{await picture(name)}catch{await picture(name)}
      $('loadnote').textContent='ASTER   /   '+A.number(++n,2)+'   —   '+names.length
    })),Promise.race([Promise.all(['700 20px Inter','400 20px "DM Mono"','700 42px Barlow'].map(v=>document.fonts?.load(v))).catch(()=>{}),new Promise(r=>setTimeout(r,1200))])]);
    warm();fit();syncActions(paint(p,W,H));ready=true;$('loading').hidden=true;
    port.frame(paintFrame)
  }catch(error){
    console.error(error);$('loadnote').textContent='読み込みに失敗しました。ブラウザで開き直してください。';$('retry').hidden=false
  }
 }
 port.start=()=>{if(p.sound)ac?.resume?.().catch(()=>{});last=0;dirty=true;fit();playAudio(true)};
 port.end=()=>{song.pause();store();points.clear();clearTimeout(hideTimer);ac?.suspend?.().catch(()=>{})};
 boot()
})();

};
chapters.memory=function(root,host,port){
root.innerHTML="<style>\n/*FONTS*/\n:host{color-scheme:dark;--accent:#7cefff;--ink:#030813;font:16px Inter,\"Yu Gothic\",\"Hiragino Sans\",sans-serif;background:#01040b;color:#f2fbff}\n*{box-sizing:border-box}\n:host{height:100%;width:100%;margin:0;overflow:hidden;overscroll-behavior:none}\n:host{display:grid;place-items:center;background:radial-gradient(ellipse at center,#102338,#01040b 76%);user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent}\nbutton,input,select{font:inherit;color:inherit;cursor:pointer;touch-action:manipulation}\nbutton,select{background:transparent;border:0;padding:.5em .75em}\nbutton:hover,a,button:focus-visible{color:var(--accent)}\nbutton:focus-visible,input:focus-visible,select:focus-visible{outline:2px solid var(--accent);outline-offset:-2px}\n[hidden]{display:none!important}\n#stage{position:relative;isolation:isolate;touch-action:none;overflow:hidden}\ncanvas,#actions,#loading,#film{position:absolute;inset:0;display:block;width:100%;height:100%}\n#actions button{position:absolute;display:block;padding:0;touch-action:none}\n#actions .panning{cursor:grab}\n#actions .panning:active{cursor:grabbing}\n#loading{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:18px;background:var(--ink);text-align:center}\n#loading strong{font:italic 700 clamp(24px,4vw,54px) Inter,sans-serif;letter-spacing:.15em}\n#loadnote{font:14px 'DM Mono',monospace;letter-spacing:.15em;color:var(--accent);max-width:90%}\n#loading a{padding:1em;font-size:14px}\n#notice{position:absolute;bottom:15%;left:50%;transform:translate(-50%,0);padding:.62em 1.3em;background:#050f20e8;border-left:2px solid var(--accent);font-size:clamp(12px,1.2vw,17px);pointer-events:none;width:max-content;max-width:88%;letter-spacing:.04em}\ndialog{color:#eef8ff;border:1px solid #7eceec77;border-top-color:var(--accent);background:linear-gradient(140deg,#0a2035fa,#030b19fb 65%);width:min(500px,94vw);padding:20px 26px;max-height:91dvh;box-shadow:0 16px 90px #000b}\ndialog::backdrop{background:#000711ab;backdrop-filter:blur(5px)}\nheader,footer,.row{display:flex;align-items:center;justify-content:space-between}\nheader{margin-bottom:16px}\nsmall{font:13px 'DM Mono',monospace;letter-spacing:.16em;color:var(--accent)}\nh1{font-size:24px;letter-spacing:.13em;margin:5px 0}\n#close{font-size:25px}\n.row{font-size:15px;border-top:1px solid #b9dbff24;min-height:44px;cursor:pointer}\n.row span{font:13px 'DM Mono',monospace;color:#afc3dc;margin-left:auto;margin-right:18px}\n.row input{appearance:none;width:38px;height:19px;background:#293950;position:relative;margin:0}\n.row input:checked{background:var(--accent)}\n.row input:before{content:\"\";position:absolute;top:3px;left:3px;width:13px;height:13px;background:var(--ink);transition:transform .18s}\n.row input:checked:before{transform:translateX(19px)}\ndialog p{font-size:13px;color:#bbcede;line-height:1.9}\nfooter{gap:10px}\nfooter button{font-size:14px;border:1px solid #9ed6f64d;flex:1;padding:.8em .3em}\n#done{background:var(--accent);color:#061324}\n@media(max-width:650px){dialog{padding:16px}.row{font-size:14px}.row span{font-size:12px}}\n#actions input{position:absolute;opacity:0;cursor:ew-resize;margin:0;touch-action:none}\n#actions input:focus-visible{opacity:.85;accent-color:var(--accent)}\n#speak{position:absolute;clip-path:inset(50%);height:1px;width:1px;overflow:hidden}\n\n:host{position:absolute;inset:0;padding:0}:host([hidden]){display:none!important}</style>\n<main id=\"stage\" aria-label=\"RETRACE　回想モード\">\n<canvas id=\"screen\" aria-label=\"回想シアター\"></canvas><div id=\"actions\"></div>\n<div id=\"notice\" role=\"status\" hidden></div>\n<div id=\"loading\"><strong>RETRACE</strong><span id=\"loadnote\">ASTER　 /　 09</span>\n<button id=\"retry\" hidden>再読み込み</button><noscript>ダウンロードしてブラウザで開いてください。</noscript></div>\n</main>\n<div id=\"speak\" aria-live=\"polite\"></div>\n<dialog id=\"settings\" aria-labelledby=\"label\">\n<header><div><small>RETRACE　 /　 PREFERENCES</small><h1 id=\"label\">回想設定</h1></div><button id=\"close\" aria-label=\"閉じる\">×</button></header>\n<div id=\"options\"></div>\n<p>I　個別と一覧の切替　 /　 1〜3　人物を選ぶ<br>個別　Q・E で回想を切替　 /　 A・B で返答から再生<br>一覧　矢印で選択　 /　 Enter で個別　 /　 Space で再生<br>\n再生中 　Space で再生・停止　 /　 ← → で台詞送り<br>\nA・B で返答　 /　 R で選択肢へ　 /　 H で表示切替<br>\nM で音声切替　 /　 F で全画面　 /　 Esc で戻る<br>\n回想の記録はこの端末に保存。本編のセーブには影響しません。</p>\n<footer><button id=\"resetFx\">初期設定に戻す</button><button id=\"done\">閉じる</button></footer>\n</dialog>\n";
const FILES=resources({"bay": 31, "coffee": 1, "deck": 2, "hall": 3, "hangar": 4, "lounge": 5, "mio-b": 19, "mio-portrait": 6, "mio-smile": 7, "mio": 8, "reika-b": 20, "reika-portrait": 9, "reika-smile": 10, "reika": 11, "sera-b": 21, "sera-portrait": 12, "sera-smile": 13, "sera": 14, "sun": 15, "music": 119});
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
 const $=id=>root.getElementById(id),stage=$('stage'),canvas=$('screen'),actions=$('actions');
 const dialog=$('settings'),notice=$('notice'),key='aster.15.memory.v1',M=Memory;
 const get=()=>{try{return JSON.parse(localStorage.getItem(key))}catch{return null}};
 const s=M.create(get()),buttons=new Map(),audio=new Audio(),art={};
 if(!get()&&(!port.settings().motion||matchMedia('(prefers-reduced-motion: reduce)').matches))s.fx.motion=false;
 let W,H,paint,swipe=null,seekHold=false,ctx=null,raf=0,prev=0,alertTimer,lastSave='',dirty=true;
 const save=()=>{const raw=M.persist(s);if(lastSave===raw)return;lastSave=raw;
  try{localStorage.setItem(key,raw)}catch{if(s.t>0)note('この環境では、閉じるまでの記録になります。')}
 };
 function note(str){clearTimeout(alertTimer);notice.textContent=str;notice.hidden=false;alertTimer=setTimeout(()=>notice.hidden=true,1800)}
 function fit(){
  if(!port.on)return;
  const iw=host.clientWidth,ih=host.clientHeight,vertical=ih>iw*1.09;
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
  if(host.style.getPropertyValue('--accent')!==accent)host.style.setProperty('--accent',accent);
  sync(paint(s,W,H,!!turn));
  const speak=$('speak'),v=M.caption(s);
  const ev=M.current(s),str=s.screen==='play'?v.speaker+' '+v.line:s.screen==='choice'?ev.ask:s.screen==='end'?ev.ends[s.route]:s.screen==='grid'?indexLabel():ev.name;
  if(speak.textContent!==str)speak.textContent=str;
  dirty=false
 }
 audio.preload='none';audio.loop=true;audio.volume=.64;audio.src=FILES.music;
 function sound(){
   audio.volume=port.volume();if(!s.fx.sound||(!port.on||document.hidden)){audio.pause();return}
   if(audio.paused)audio.play().catch(()=>{});
   try{
    if(!ctx)ctx=new (window.AudioContext||window.webkitAudioContext)();
    if(ctx.state==='suspended')ctx.resume()
   }catch{}
 }
 function ping(k){
  if(!port.on||!port.se()||!ctx||!s.fx.sound)return;
  const now=ctx.currentTime;
  const motif=k==='rewind'?[1174.66,880,587.33]:['a','b','start'].includes(k)?[440,659.25,880]:[783.99];
  motif.forEach((hz,j)=>{
   const osc=ctx.createOscillator(),g=ctx.createGain(),t=now+j*.067;
   osc.type='sine';osc.frequency.value=hz;
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(.039*port.se(),t+.01);g.gain.exponentialRampToValueAtTime(.0001,t+.38);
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
 window.addEventListener('pointerup',e=>{if(port.on)release(e)});window.addEventListener('pointercancel',e=>{if(port.on)release(e)});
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
 actions.addEventListener('focusin',e=>{if((e.composedPath()[0]||e.target).matches(':focus-visible')){
   const id=buttonId(e);if(id.startsWith('card')){stopTurn();M.focus(s,+id.slice(4))}s.hot=id;dirty=true
  }});
 port.keyboard=e=>{
   if(!paint||e.isComposing||dialog.open||e.ctrlKey||e.metaKey||e.altKey)return;
   const k=e.key.toLowerCase();
   if(e.target.type==='range'&&['arrowleft','arrowright','home','end'].includes(k)&&(e.composedPath()[0]||e.target).matches(':focus-visible'))return;
   if(k==='enter'&&(e.composedPath()[0]||e.target).tagName==='BUTTON'&&(e.composedPath()[0]||e.target).matches(':focus-visible'))return;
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
 };
 let queued=false,warmKey='';
 function prepare(){
  if(queued||turn||!s.fx.motion||M.moving(s)||s.transition||!['menu','grid'].includes(s.screen))return;
  const k=[canvas.width,canvas.height,s.screen,s.filter,s.ev,lastSave].join('/');
  if(k===warmKey)return;
  queued=true;
  const task=()=>{
    queued=false;
    if(turn||(!port.on||document.hidden)||dialog.open||s.transition||M.moving(s)||!['menu','grid'].includes(s.screen))return;
    if(!paint.warm())warmKey=k
  };
  if(window.requestIdleCallback)requestIdleCallback(task,{timeout:120});
  else setTimeout(task,4)
 }
 function frame(now){
  raf=port.frame(frame);
  if(dialog.open||(!port.on||document.hidden)){prev=now;return}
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
 function refit(){if(!port.on||!paint)return;stopTurn();discard(parked);parked=null;settle();fit();render()}
 addEventListener('resize',refit);
 port.start=()=>{prev=0;dirty=true;refit();sound()};
 port.end=()=>{save();audio.pause();swipe=null;seekHold=false;clearTimeout(hoverTimer);ctx?.suspend?.().catch(()=>{})};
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
   paint=makePainter(canvas,art,surface);if(port.on){fit();render();sound()}$('loading').hidden=true;
   raf=port.frame(frame)
 }
 init().catch(err=>{console.error(err);$('loadnote').textContent='読み込みに失敗しました。再読み込みをお試しください。';$('retry').hidden=false})
})();

};
chapters.config=function(root,host,port){
root.innerHTML="<style>\n/*FONTS*/\n:host{color-scheme:dark;background:#010610;color:#effaff;font:16px Inter,\"Yu Gothic\",sans-serif}\n*{box-sizing:border-box}\n:host{margin:0;width:100%;height:100%;overflow:hidden;overscroll-behavior:none}\n:host{display:grid;place-items:center;user-select:none;-webkit-user-select:none;-webkit-tap-highlight-color:transparent;background:radial-gradient(ellipse at center,#11263c,#01050c 81%);padding:env(safe-area-inset-top) env(safe-area-inset-right) env(safe-area-inset-bottom) env(safe-area-inset-left)}\nmain{position:relative;width:100%;height:100%;display:grid;place-items:center;overflow:hidden}\n#stage{position:absolute;isolation:isolate;overflow:hidden;touch-action:none;width:100%;height:100%}\n#screen,#actions,#loading{position:absolute;inset:0;width:100%;height:100%;display:block}\n#actions>*{position:absolute;margin:0;padding:0;border:0;color:transparent;background:none;touch-action:none;cursor:pointer;outline:0}\n#actions button:focus-visible{outline:2px solid white;outline-offset:-3px}\n#actions input{opacity:0;cursor:ew-resize}\n#actions input:focus-visible{opacity:1;appearance:none;-webkit-appearance:none;outline:2px solid white;outline-offset:-3px}\ninput::-webkit-slider-thumb{-webkit-appearance:none;appearance:none;width:var(--thumb);height:100%;background:transparent;border:none;opacity:0}\ninput::-moz-range-thumb{border:0;width:var(--thumb);background:none}\ninput::-moz-range-track{background:none}\n#loading{background:#031023;display:flex;align-items:center;justify-content:center;flex-direction:column;gap:18px;letter-spacing:.13em;text-align:center}\n#loading strong{font:italic 700 clamp(24px,4.5vw,72px) Inter,sans-serif;letter-spacing:.13em}\n#loadnote,#loading a{color:#76eeff}\n#loading button{font:inherit;cursor:pointer;padding:.5em 1em;background:#14324d;color:white;border:1px solid #76eeff}\n#speak{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}\n[hidden]{display:none!important}\n\n:host{position:absolute;inset:0;padding:0}:host([hidden]){display:none!important}</style>\n<main aria-label=\"HARMONICS　環境設定\">\n<div id=\"stage\">\n<canvas id=\"screen\" aria-label=\"ASTER　会話と設定のプレビュー\"></canvas><div id=\"actions\"></div>\n<div id=\"loading\"><strong>HARMONICS</strong><span id=\"loadnote\">ASTER　 /　 10</span>\n<button id=\"retry\" hidden>再読み込み</button><noscript>ダウンロードしてブラウザで開いてください。</noscript></div>\n</div>\n<div id=\"speak\" role=\"status\" aria-live=\"polite\"></div>\n</main>\n";
const FILES=resources({"mio-b": 19, "mio": 8, "reika-b": 20, "reika": 11, "sera-b": 21, "sera": 14, "night": 120, "reply": 119});
// HARMONICS v0.1.0 · the configuration object stores only values for the game.
const Tune=(()=>{
 const K=(v,l=0,h=1)=>Math.max(l,Math.min(h,v)),mix=(a,b,p)=>a+(b-a)*p,wrap=(v,n)=>(v%n+n)%n;
 const ease=(x,start=0,end=1)=>{const u=K((x-start)/(end-start));return u*u*(3-2*u)};
 const people=[
  {id:'reika',name:'星宮 礼華',en:'REIKA HOSHIMIYA',color:'#ff94b2',eye:[.606,.236],offset:[824,110],lines:[
   ['艦内放送は、もう終わったわ。','ここからは二人だけの時間よ。'],
   ['窓に映ったあなたの顔、','さっきから、よく見えてるの。'],
   ['ねえ。グラスを置いたら、','もう一度、名前で呼んで。']]},
  {id:'mio',name:'水瀬 澪',en:'MIO MINASE',color:'#76eeff',eye:[.56,.256],offset:[724,148],lines:[
   ['片方、使いますか？','この曲、一緒に聴きたくて。'],
   ['……あ、聞こえました？','曲の奥に、小さな鈴の音。'],
   ['もう一度、最初から。','今度は、目を閉じてみてください。']]},
  {id:'sera',name:'セラ・ヴァレン',en:'SERA VALEN',color:'#ffc27a',eye:[.4,.214],offset:[524,100],lines:[
   ['おかえり。……へへっ、','今日はあたしが先に言えた。'],
   ['ほら、ここ。夕陽が沈むまで、','この特等席は二人のもの。'],
   ['明日も一緒に見ようよ。','約束したからな、絶対だぞ。']]}
 ];
 const slider=(id,label,init,min=0,max=100,step=1,unit='%')=>({id,label,init,min,max,step,unit});
 const select=(id,label,init,...options)=>({id,label,init,options,min:0,max:options.length-1,step:1});
 const toggle=(id,label)=>select(id,label,1,'OFF','ON');
 const tabs=[
  ['DIALOGUE','テキスト','type',[
   slider('rate','文字速度',24,4,60,2,'字/秒'), slider('size','文字サイズ',100,80,130,5),
   slider('glass','ウィンドウ濃度',76,12,100,2), select('font','書体',0,'明朝体','ゴシック'),
   select('auto','自動送り',2,'OFF','ゆっくり','標準','速い'),select('unread','未読スキップ',0,'OFF','ON')]],
  ['SOUND','サウンド','sound',[
   slider('master','マスター音量',70),slider('bgm','BGM 音量',45),slider('se','操作音量',55),
   select('track','試聴曲',0,'The Third Bell','Orbital Night'),select('tone','操作音',0,'ガラス','電子音','ベル')]],
  ['DISPLAY','映像','display',[
   slider('brightness','明るさ',100,60,130,2),slider('bloom','発光強度',54,0,100,2),
   slider('shade','周辺減光',38,0,100,2),select('theme','テーマカラー',0,'連動','シアン','ローズ','アンバー','ラベンダー'),
   select('hud','HUD 表示',2,'OFF','簡易','詳細')]],
  ['MOTION','モーション','motion',[
   toggle('motion','画面アニメーション'),slider('parallax','カメラの揺れ',35,0,100,5),
   slider('particles','光の粒子',44,0,100,2),toggle('face','表情の変化'),toggle('kinetic','文字演出'),toggle('focus','ピント・照明')]]
 ].map(([title,label,icon,rows])=>({title,label,icon,rows}));
 const schema=tabs.flatMap(t=>t.rows),map=new Map(schema.map(f=>[f.id,f]));
 const palette=['','#76eeff','#ff94b2','#ffc27a','#c0acff'];
 const clean=(f,v)=>K(f.min+Math.round((v-f.min)/f.step)*f.step,f.min,f.max);
 function read(raw){
  const out={};
  for(const f of schema)out[f.id]=Number.isFinite(raw?.[f.id])?clean(f,raw[f.id]):f.init;
  return out
 }
 const defaults=()=>read(null);
 function create(raw,reduced=false){
  const prefs=read(raw?.prefs);
  if(!raw?.prefs&&reduced){prefs.motion=0;prefs.auto=0}
  const who=people.findIndex(p=>p.id===raw?.person);
  return {draft:{...prefs},saved:{...prefs},i:who<0?1:who,tab:0,focus:0,t:0,age:0,sceneAge:5,old:-1,
   line:0,elapsed:0,compare:false,full:false,muted:true,hot:'',px:0,py:0,tx:0,ty:0,pulse:0,notice:'',noticeAge:5,paused:false}
 }
 const active=s=>s.compare?s.saved:s.draft;
 const color=s=>palette[active(s).theme]||people[s.i].color;
 const dirty=s=>schema.some(f=>s.draft[f.id]!==s.saved[f.id]);
 const serialize=s=>JSON.stringify({version:1,person:people[s.i].id,prefs:read(s.draft)});
 const save=s=>{s.saved={...s.draft};s.compare=false;return serialize(s)};
 const lines=s=>people[s.i].lines[s.line];
 const length=s=>lines(s).join('').length;
 const revealed=s=>Math.min(length(s),Math.floor(s.elapsed*active(s).rate));
 const interval=s=>length(s)/active(s).rate+[Infinity,6,3.6,1.6][active(s).auto];
 function repeat(s){s.elapsed=0;s.paused=false}
 function next(s,step=1){s.line=wrap(s.line+step,3);repeat(s)}
 function edit(s,id,val){
  const f=map.get(id);if(!f||!Number.isFinite(val))return;
  s.compare=false;s.draft[id]=clean(f,val);s.pulse=1;
  const row=tabs[s.tab].rows.indexOf(f);if(row>=0)s.focus=row;
  if(id==='rate'||id==='auto')repeat(s);
  if(id==='motion'&&!val){s.sceneAge=s.age=4;s.px=s.py=0}
  if(id==='kinetic'&&val)s.age=0
 }
 function category(s,k){
  k=wrap(k,tabs.length);if(s.tab===k)return;
  s.tab=k;s.age=0;s.focus=0;s.hot=''
 }
 function change(s,k){
  if(!people[k]||s.i===k)return;
  s.old=s.i;s.i=k;s.sceneAge=0;s.line=0;repeat(s)
 }
 function reset(s){
  s.compare=false;for(const f of tabs[s.tab].rows)s.draft[f.id]=f.init;
  s.pulse=1;if(s.tab===0)repeat(s)
 }
 function tick(s,dt){
  const p=active(s);
  const k=1-Math.exp(-7*dt);
  if(s.tab===3&&!p.motion)s.focus=0;
  s.noticeAge+=dt;s.pulse=Math.max(0,s.pulse-dt*2.6);
  if(p.motion){
   s.t+=dt;s.age+=dt;s.sceneAge+=dt;
   s.px=mix(s.px,s.tx,k);s.py=mix(s.py,s.ty,k)
  }else{s.age=s.sceneAge=4;s.px=s.py=0}
  // Hold the current line for a visual A/B comparison, even at fast auto speeds.
  if(!s.paused){
   if(!s.compare||revealed(s)<length(s))s.elapsed+=dt;
   if(!s.compare&&s.elapsed>=interval(s))next(s)
  }
 }
 return {K,mix,ease,wrap,people,tabs,schema,map,read,defaults,create,active,color,dirty,serialize,save,lines,length,revealed,interval,repeat,next,edit,category,change,reset,tick,palette}
})();
if(typeof module!=='undefined')module.exports=Tune;

function makeScene(canvas,art,surface){
 const {K,ease,mix,people,tabs,palette}=Tune;
 const {max,min,PI,cos,sin,abs}=Math,TAU=PI*2;
 const c=canvas.getContext('2d',{alpha:false});
 let W,H,s,p,m,t,accent,hero,hits,preview;
 const white='#effaff',light='#acc7da',night='#031023';
 const jp='"Yu Gothic","Hiragino Kaku Gothic ProN","Noto Sans CJK JP",sans-serif',serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",serif';
 const mono='"DM Mono",monospace',eng='Inter,sans-serif',bar='Barlow,sans-serif';
 const num=n=>String(n).padStart(2,'0'),alpha=(h,v)=>h+Math.round(255*K(v)).toString(16).padStart(2,'0');
 const at=(x,y,fn,k=1)=>{c.save();c.translate(x,y);c.scale(k,k);fn();c.restore()};
 const fade=(v,fn)=>{if(v<=0)return;c.save();c.globalAlpha*=K(v);fn();c.restore()};
 const box=(x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h)};
 const grad=(x,y,x1,y1,...st)=>{const g=c.createLinearGradient(x,y,x1,y1);for(let [u,col] of st)g.addColorStop(u,col);return g};
 function trace(v){c.beginPath();for(const pt of v)c.lineTo(...pt)}
 function poly(v,col,l=0,close=true){
  trace(v);if(close)c.closePath();
  if(l){c.strokeStyle=col;c.lineWidth=l;c.stroke()}else{c.fillStyle=col;c.fill()}
 }
 const line=(x,y,X,Y,col,l=1)=>poly([[x,y],[X,Y]],col,l,false);
 const cut=(x,y,w,h,d=10)=>[[x+d,y],[x+w,y],[x+w,y+h-d],[x+w-d,y+h],[x,y+h],[x,y+d]];
 const clip=(vs,fn)=>{c.save();trace(vs);c.closePath();c.clip();fn();c.restore()};
 const arc=(x,y,r,col,l=0,a=0,b=TAU)=>{c.beginPath();c.arc(x,y,r,a,b);if(l){c.strokeStyle=col;c.lineWidth=l;c.stroke()}else{c.fillStyle=col;c.fill()}};
 const diamond=(x,y,r,col,l=0)=>poly([[x,y-r],[x+r,y],[x,y+r],[x-r,y]],col,l);
 function text(str,x,y,size,col=white,font=jp,spacing=0,align='left',weight=font===mono?400:700){
  c.font=weight+' '+size+'px '+font;c.textAlign=align;c.textBaseline='middle';c.fillStyle=col;
  c.letterSpacing=spacing+'px';c.fillText(String(str),x+(align==='center'?spacing*.5:align==='right'?spacing:0),y);
  c.letterSpacing='0px'
 }
 const cache=new Map();
 function glow(x,y,w,h,col,power){
  if(!p.bloom||power<.001)return;
  if(!cache.has(col)){
   const img=surface(192,192),g=img.getContext('2d'),q=g.createRadialGradient(96,96,0,96,96,96);
   for(const [a,b] of [[0,1],[.2,.65],[.54,.2],[1,0]])q.addColorStop(a,alpha(col,b));
   g.fillStyle=q;g.fillRect(0,0,192,192);cache.set(col,img)
  }
  fade(power*p.bloom/60,()=>{c.globalCompositeOperation='lighter';c.drawImage(cache.get(col),x-w,y-h,w*2,h*2)})
 }
 function hit(id,label,x,y,w,h,key=null,choice=null){
  hits.push({id,label,x,y,w,h,key,choice})
 }
 const hot=id=>id===s.hot;
 const alts=people.map(person=>{
   const pic=art[person.id+'-b'];if(!pic)return;
   const w=pic.width,h=pic.height,img=surface(w,h),a=img.getContext('2d');
   a.drawImage(pic,0,0);a.globalCompositeOperation='destination-in';
   for(const v of [false,true]){
    const g=a.createLinearGradient(0,0,v?0:w,v?h:0);
    for(const [q,r] of [[0,0],[.09,1],[.91,1],[1,0]])g.addColorStop(q,alpha('#000000',r));
    a.fillStyle=g;a.fillRect(0,0,w,h)
   }
   return img
 });
 let seed=101;
 const random=()=>{seed=(1664525*seed+1013904223)>>>0;return seed/4294967296};
 const dust=Array.from({length:144},()=>[random(),random(),random(),random()]);
 function picture(i){
   const h=people[i],img=art[h.id],height=m&&!s.full?856:H;
   const power=p.motion?p.parallax/100:0;
   const x=W*(m||s.full?.516:.729)+power*(24*s.px+10*sin(t*.38));
   const y=height*(m?.352:.338)+power*(20*s.py+7*cos(t*.58));
   const k=max(height/img.height,W*(s.full?1:.73)/img.width)*(m&&s.full?1:1.22+power*.048*sin(t*.52));
   const dx=K(x-img.width*k*h.eye[0],W-img.width*k,(s.full||m?0:W*.41)),dy=K(y-img.height*k*h.eye[1],height-img.height*k,0);
   c.drawImage(img,dx,dy,img.width*k,img.height*k);
   if(p.motion&&p.face&&alts[i]){
     const z=(t+.6)%6.8,smile=ease(z,3.9,4.05)*(1-ease(z,4.74,4.96));
     if(smile>0&&art.locked?.(i))fade(smile,()=>c.drawImage(art[h.id+'-smile'],dx,dy,img.width*k,img.height*k));
     else if(smile>0)fade(smile,()=>c.drawImage(alts[i],dx+h.offset[0]*k,dy+h.offset[1]*k,alts[i].width*k,alts[i].height*k))
   }
   if(p.brightness<100)box(0,0,W,height,alpha('#00020a',1-p.brightness/100));
   if(p.brightness>100)fade((p.brightness-100)*.013,()=>{c.globalCompositeOperation='screen';c.drawImage(img,dx,dy,img.width*k,img.height*k)});
   glow(x+225,y-60,440,482,h.color,.087);
   if(p.shade){
    const g=c.createRadialGradient(x,y,height*.13,x,y,height*.86);
    g.addColorStop(0,'#02112500');g.addColorStop(1,alpha('#010619',p.shade*.009));box(0,0,W,height,g)
   }
   box(0,0,W,180,grad(0,0,0,175,[0,'#010818ea'],[.53,'#021023a0'],[1,'#01081800']));
   const bottom=m&&!s.full?872:H;
   box(0,bottom-387,W,389,grad(0,bottom-387,0,bottom,[0,'#02081700'],[.67,'#030b1ea0'],[1,'#020a19']));
 }
 function background(){
   box(0,0,W,H,night);picture(s.i);
   if(s.old>=0&&s.sceneAge<.52&&p.motion){
    const x=mix(-260,W+50,ease(s.sceneAge,0,.5));
    clip([[x,0],[W,0],[W,H],[x+184,H]],()=>{box(0,0,W,H,night);picture(s.old)});
    line(x,0,x+184,H,white,2);line(x-13,0,x+171,H,accent,2);
    glow(x+90,H*.47,270,H,accent,.22)
   }
   if(!s.full&&!m){
     box(0,0,933,H,grad(0,0,925,0,[0,'#030c1b'],[.58,'#041326'],[.77,'#061427fb'],[.87,'#07182ddd'],[1,'#06132900']));
     poly([[0,0],[786,0],[729,H],[0,H]],grad(0,0,800,H,[0,'#051a31e8'],[.5,'#031326f0'],[1,'#020a1cf5']));
     line(785,0,728,H,accent+'40');line(791,0,734,H,white+'13');
     for(let n=0;n<78;n++){
       const y=n*11+8,x=785-y*.06333;
       line(x,y,x+(n%6?4:10),y,white+(n%6?'42':'89'))
     }
     glow(711,310,335,500,accent,.067)
   }else if(m&&!s.full)box(0,860,W,H-860,grad(0,860,0,H,[0,'#020a19'],[.4,'#081b31'],[1,'#030c1b']));
   if(!s.full){
    const y=m?862:0,w=m?W:714;
    for(let i=0;i<w;i+=49)line(i,y,i,H,'#8acaff08');
    for(let j=y;j<H;j+=49)line(0,j,w,j,'#8acaff08');
    glow(90,m?990:248,452,190,accent,.091)
   }
   for(let j=0;j<(p.motion?dust.length:0)*p.particles/100;j++){
    const [u,v,l,r]=dust[j],x=(m||s.full?0:780)+u*(m||s.full?W:820)+11*sin(t*.27+u*19);
    const y=(m&&!s.full?820:H)*((v+1-t*(.012+l*.006)%1)%1);
    if((m||s.full?Math.abs(x-W*.5)<184:Math.abs(x-1160)<218)&&y<493)continue;
    const op=.55+.29*sin(t*1.6+v*25);
    arc(x,y,.65+1.4*r,alpha(white,op));
    if(l>.5)glow(x,y,14,14,accent,op*.66)
   }
 }
 function instrument(){
   if(!p.hud||s.full)return;
   const x=m?41:828,y=m?141:155,r=W-(m?41:61),bt=m?499:568;
   for(const a of [x,r])for(const b of [y,bt]){
    const dx=a===x?1:-1,dy=b===y?1:-1;
    poly([[a,b+dy*17],[a,b],[a+dx*20,b]],white+'bf',2.2,false)
   }
   const q=m?1.17:1;
   arc(x+26,y+25,4,accent);glow(x+26,y+25,18,18,accent,.55);
   text('LIVE PREVIEW',x+42,y+25,15*q,white,bar,3);
   text('CH  /  '+num(s.i+1),r-25,y+25,14*q,white,mono,2,'right');
   if(p.hud<2)return;
   const cx=m?453:1176,cy=m?321:358,R=m?340:323;
   for(let side of [-1,1]){
    const a=side>0?0:PI;
    arc(cx,cy,R,white+'58',1,a-.54,a+.54);arc(cx,cy,R+9,accent+'64',1,a-.43,a+.43);
    const q=a+.32*sin(t*.58+side);
    arc(cx,cy,R,accent,2,q-.084,q+.084);const u=cx+cos(q)*R,v=cy+sin(q)*R;
    diamond(u,v,4.1,white);glow(u,v,28,28,accent,.64);
    for(let i=-28;i<=28;i++){
     const a1=a+i*.018,b=cos(a1),d=sin(a1),k=R+(i%7?17:26);
     line(cx+b*(R+11),cy+d*(R+11),cx+b*k,cy+d*k,white+(i%7?'6b':'c1'),i%7?1:1.55)
    }
   }
   const marks=31;
   for(let i=0;i<marks;i++)box(x+24+i*4,bt-19,i%6?1:2,i%6?6:11,accent+'a8');
   text('ASTER   /   10',r-21,bt-19,14*q,white,mono,2,'right')
 }

 function icon(kind,x,y,col=white,k=1){
  at(x,y,()=>{
   c.lineJoin='round';c.lineCap='round';
   const l=(...v)=>poly(v,col,2.05,false),L=(...v)=>line(...v,col,2.05);
   if(kind==='type'){l([-10,-6],[-10,-10],[10,-10],[10,-6]);L(0,-10,0,10);L(-4,10,4,10)}
   if(kind==='sound')for(let j=-2;j<=2;j++){const h=[4,8,12,6,3][j+2];L(j*5,-h,j*5,h)}
   if(kind==='display'){poly(cut(-12,-9,24,16,2),col,2);L(0,7,0,10);L(-6,11,6,11)}
   if(kind==='motion'){l([-11,-9],[-3,0],[-11,9]);l([-1,-9],[7,0],[-1,9]);L(12,-8,12,8)}
   if(kind==='expand'||kind==='shrink')for(let a of [-1,1])for(let b of [-1,1]){
     const z=kind==='expand'?10:4,d=14-z;l([a*z,b*d],[a*z,b*z],[a*d,b*z])
   }
   if(kind==='mute'||kind==='speaker'){
    poly([[-12,-4],[-7,-4],[-1,-10],[-1,10],[-7,4],[-12,4]],col,2);
    if(kind==='mute'){L(4,-4,12,4);L(4,4,12,-4)}
    else for(let r of [7,12])arc(0,0,r,col,2,-.68,.68)
   }
   if(kind==='reset'){arc(0,0,9.5,col,2,-2.64,2.67);l([-10,-11],[-10,-3],[-3,-3])}
   if(kind==='compare'){arc(0,0,10.3,col,2);arc(0,0,7.6,col,0,-PI/2,PI/2);L(0,-12,0,12)}
   if(kind==='save')l([-10,0],[-3,7],[10,-7]);
   if(kind==='play')poly([[-6,-9],[10,0],[-6,9]],col);
   if(kind==='pause')for(const x of [-6,2])box(x,-8,4,16,col);
   if(kind==='next')l([-4,-7],[4,0],[-4,7]);
   if(kind==='back')l([5,-7],[-4,0],[5,7])
  },k)
 }
 function btn(id,label,ico,x,y,w,h,style=0,k=1){
  const lit=hot(id),b=cut(x,y,w,h,10*k),fill=style===2;
  if(style>0||lit){
   if(fill)glow(x+w/2,y+h*.85,w*.74,37,accent,.2);
   poly(b,fill?grad(x,y,x+w,y,[0,lit?white:accent],[1,lit?accent:white]):lit?accent+'35':'#0a2036ba');
   poly(b,fill?white:lit?accent:accent+'67',1.3)
  }
  const col=fill?night:lit?accent:white;
  icon(ico,x+w/2-(label?label.length*10.5*k+11*k:0),y+h/2,col,k);
  if(label)text(label,x+w/2+16*k,y+h/2,19*k,col,jp,1.3*k,'center');
  hit(id,label||({mute:s.muted?'音をオン':'消音',fs:'全画面の切り替え',pause:s.paused?'台詞を再開':'台詞を一時停止',prev:'前の台詞',next:'次の台詞',replay:'台詞を再表示'})[id],x,y,w,h)
 }
 function head(){
  const y=m?61:57;
  if(!m){
   at(68,y,()=>{
    c.transform(1,0,-.21,1,0,0);
    for(const [i,h] of [6,15,25,13,20,9,4].entries())box(i*8,-h,4,h*2,i===2?white:accent);
    text('HARMONICS',76,-9,30,white,eng,3.65);
    text('ASTER    /    SYSTEM CONFIG',76,18,12.4,accent,mono,1.82)
   })
  }
  const x=m?29:829,w=m?213:166,h=m?79:62;
  for(let j=0;j<3;j++){
   const left=x+w*j,id='person'+j,who=people[j],q=s.i===j,col=who.color;
   const mask=[[left+12,y-h/2],[left+w-3,y-h/2],[left+w-15,y+h/2],[left,y+h/2]];
   clip(mask,()=>{
    box(left,y-h/2,w,h,'#020c1cd9');
    const img=art[who.id],f=h*(j===2?2.95:3.45),cx=left+h*.59;
    fade(q?1:hot(id)?.88:.64,()=>{
     c.drawImage(img,cx-who.eye[0]*f*1.777,y-who.eye[1]*f,f*1.777,f)
    });
    box(left,y-h/2,w,h,grad(left,y,left+w,y,[0,'#04102200'],[.26,'#04102211'],[.51,'#061126fa'],[1,q?col+'5d':'#021022f8']));
    text(who.en.split(' ')[0],left+w*.69,y,m?25:19,q?white:light,bar,2.5,'center')
   });
   poly(mask,q?col:hot(id)?white:'#b4cfea42',q?1.8:1);
   if(q){line(left+1,y+h/2,left+w-15,y+h/2,col,2.9);glow(left+w*.55,y+h/2,90,14,col,.48)}
   hit(id,who.name+'のプレビュー',left,y-h*.6,w,h*1.2)
  }
  const k=m?1.43:1.22;
  btn('mute','',s.muted?'mute':'speaker',W-(m?204:209),y-30*k,62*k,60*k,0,k);
  btn('fs','',documentFull?'shrink':'expand',W-(m?108:124),y-30*k,62*k,60*k,0,k);
  line(m?37:65,m?122:111,W-(m?37:65),m?122:111,white+'32');
  if(!m){
   for(let x=488;x<733;x+=8)line(x,57,x+4,50,x<540?accent+'ae':white+'3a',1.25);
   line(65,111,163,111,accent,2)
  }
 }
 function waveform(x,y,w,amount){
  const n=floorMin(w/5.1),h=amount*12;
  for(let j=0;j<n;j++){
   const a=j/n,v=.3+.7*sin(PI*a);
   const u=1+h*v*(.56+.44*sin(16*a-t*2))*(.52+.48*sin(a*109+t*4));
   box(x+w*a,y-u,2,2*u,alpha(accent,.44+.56*v))
  }
 }
 const floorMin=x=>Math.max(1,Math.floor(x));
 function dialogue(){
  const x=m?36:s.full?201:819,w=W-x-(m?36:s.full?201:61),h=m?212:187;
  const y=m?(s.full?H-358:525):s.full?563:599,center=x+w/2;
  const shape=cut(x,y,w,h,19);
  poly(shape,grad(x,y,x+w,y+h,[0,alpha('#021023',p.glass/100)],[1,alpha('#071b35',p.glass*.009)]));
  poly(shape,accent+'86',1.25);line(x+19,y,x+w*.265,y,accent,2.35);
  line(x+w-85,y+h,x+w-20,y+h,accent,2);
  glow(x+89,y,152,15,accent,.22);
  const nx=x+33,ny=y+(m?45:40),scale=m?1.13:1;
  const length=hero.name.length;
  text(hero.name,nx,ny,26*scale,accent,jp,3);
  text(hero.en,nx+(length*28+22)*scale,ny+3,14.5*scale,light,bar,2.6);
  waveform(x+w-192,ny,154,s.paused?.1:.94);
  const cy=y+(m?108:94),size=(m?33:28)*p.size/100;
  let left=Tune.revealed(s);
  const lines=Tune.lines(s);
  for(const [j,str] of lines.entries()){
   c.save();c.shadowColor='#000c';c.shadowBlur=6;
   const visible=str.slice(0,max(0,left)),sz=min(size,(w-109)/str.length-1);
   text(visible,nx,cy+j*(m?51:45),sz,white,p.font?jp:serif,1.3,'left',p.font?600:500);
   c.restore();left-=str.length
  }
  if(left>=0){
   const x1=x+w-37,y1=y+h-36+sin(t*4)*2.2;
   diamond(x1,y1,8.5,accent,1.7);diamond(x1,y1,3.8,white);glow(x1,y1,18,18,accent,.48)
  }
  if(p.auto&&!s.compare)line(x+1,y+h-1,x+1+(w-22)*K(s.elapsed/Tune.interval(s)),y+h-1,accent+'c1',2);
  hit('line','台詞を全文表示して読み進める',x,y,w,h);
  const v=m?1.36:1.02,b=y+h+(m?15:24),k=m?1.21:1;
  btn('replay','','reset',x,b,55*v,59*v,0,v);
  btn('pause','',s.paused?'play':'pause',x+57*v,b,55*v,59*v,0,v);
  btn('prev','','back',x+130*v,b,50*v,59*v,0,v);
  text(num(s.line+1)+' / 03',x+223*v,b+29*v,16*v,white,mono,1,'center');
  btn('next','','next',x+266*v,b,50*v,59*v,0,v);
  btn('view',s.full?'設定に戻る':'会話プレビュー',s.full?'shrink':'expand',x+w-237*k,b,237*k,59*v,1,k);
  if(s.full)hit('advance','会話を進める',0,m?132:115,W,y-(m?132:115));
 }
 function nav(x,y,w){
  const item=w/4,k=m?1.16:1;
  for(const [i,tab] of tabs.entries()){
   const id='tab'+i,sel=i===s.tab,xx=x+item*i,cx=xx+item*.5,hh=58*k;
   const b=cut(xx,y-hh*.5,item-5,hh,8),col=sel?accent:hot(id)?white:light;
   poly(b,sel?grad(xx,y-30,xx,y+29,[0,accent+'17'],[1,accent+'4d']):hot(id)?accent+'1f':'#0c243a6b');
   if(sel){
    poly(b,accent+'80',1);line(xx,y+hh*.5,xx+item-14,y+hh*.5,accent,3);glow(cx,y+hh*.5,item*.6,10,accent,.57)
   }
   icon(tab.icon,cx-(13+10.5*tab.label.length)*k,y,col,k*.93);
   text(tab.label,cx+15*k,y,19*k,sel?white:col,jp,1.5,'center');
   hit(id,tab.label+'設定',xx,y-hh*.59,item-2,hh*1.18)
  }
 }
 function heading(x,y,w,tab){
  const step=m?1.15:1,word=tab.title;
  const animated=p.motion&&p.kinetic;
  at(x-2,y,()=>{
    c.transform(1,0,-.135,1,0,0);
    let u=0;
    c.font='700 92px Barlow,sans-serif';c.letterSpacing='0px';
    for(const [i,ch] of [...word].entries()){
     const a=animated?ease(s.age,.023*i,.295+.023*i):1;
     const cw=c.measureText(ch).width+2;
     fade(a,()=>{
      if(a<1)text(ch,u+13*(1-a),-9*(1-a),92,accent,bar);
      text(ch,u-13*(1-a),22*(1-a),92,a>.85?white:accent,bar)
     });u+=cw
    }
  },step);
  const a=x+w;
  text('0'+(s.tab+1),a-78,y+3,46,accent,bar,1,'right');
  line(a-66,y+23,a-52,y-16,light+'a1',1.6);
  text('04',a-6,y+12,22,light,mono,1,'right');
  for(let j=0;j<4;j++)box(a-130+j*32,y+39,26,3,j===s.tab?accent:white+'44')
 }
 function row(f,j,x,y,w){
  const k=m?1.15:1,xx=x+(m?254:224),r=x+w,bw=r-xx;
  const v=p[f.id],selected=j===s.focus,pick=!!f.options;
  const op=p.kinetic&&p.motion?ease(s.age,.045*j,.23+.045*j):1;
  const h=tabs[s.tab].rows.length>5?(m?64:58):m?80:72;
  const available=!(s.tab===3&&j>0&&!p.motion);
  if(selected&&available){
   box(x-14,y-h/2,w+20,h,grad(x-13,y,r,y,[0,accent+'20'],[1,accent+'02']));
   box(x-14,y-h*.32,3.3,h*.64,accent);
   glow(x-12,y,47,65,accent,.16);
   if(p.motion&&p.kinetic&&s.pulse>0){
    const pos=x-14+(w+17)*ease(1-s.pulse);
    line(pos,y-h*.48,min(pos+39,r),y-h*.48,alpha(accent,s.pulse),2.2);
    glow(pos,y-h*.48,58,13,accent,.47*s.pulse)
   }
  }
  fade((.44+.56*op)*(available?1:.43),()=>{
   text(f.label,x+11-8*(1-op),y,20*k,selected?white:'#c5d8ea',jp,1.27,'left',600);
   if(!pick){
    const len=bw-104*k,pos=(v-f.min)/(f.max-f.min),end=xx+len*pos;
    const progress=xx+(end-xx)*(.73+.27*op),high=selected||hot(f.id);
    const col=high?accent:alpha(accent,.81);
    line(xx,y,xx+len,y,white+'47',2.8*k);
    for(let n=0;n<=40;n++){
     const b=xx+len*n/40,z=n%5?3:7;
     line(b,y+6,b,y+6+z,n/40<=pos?accent+'88':light+'44',1.15)
    }
    line(xx,y,progress,y,col,3.5*k);
    glow(progress,y,55,13,accent,high?.51:.19);
    diamond(progress,y,10.5*k,night);diamond(progress,y,10.5*k,high?white:accent,1.9);diamond(progress,y,5.7*k,accent);
    const suffix=f.unit==='%'?'%':'字/秒';
    text(v,r-(suffix==='%'?31:51)*k,y-1,26*k,high?white:accent,mono,0,'right');
    text(suffix,r-2,y,15*k,light,suffix==='%'?mono:jp,.2,'right');
    if(available)hit(f.id,f.label,xx-10,y-h/2,len+20,h,f.id)
   }else{
    const count=f.options.length,step=bw/count;
    for(let i=0;i<count;i++){
     const left=xx+i*step,w=step-5,l=left+w/2,yes=v===i,id=f.id+'-'+i;
     const color=f.id==='theme'?palette[i]||hero.color:accent;
     const b=cut(left,y-21*k,w,42*k,7);
     poly(b,yes?color+'26':hot(id)?color+'18':'#081d318a');
     poly(b,yes?color:hot(id)?white:'#779cc858',yes?1.6:1);
     if(f.id==='theme'&&i>0){
       for(let a=-1;a<=1;a++)poly([[l-9+a*10,y-11],[l-2+a*10,y-11],[l+3+a*10,y+11],[l-4+a*10,y+11]],color)
     }else{
      const en=f.id==='track'||f.options[0]==='OFF'&&count===2;
      text(f.options[i],l,y, (en?17:18)*k,yes?white:light,en?eng:jp,en?.5:1,'center',yes?700:500)
     }
     if(yes)line(left+1,y+21*k,left+w-7,y+21*k,color,2.2);
     if(available)hit(id,f.label+'　'+f.options[i],left,y-h*.47,w,h*.94,f.id,i)
    }
   }
  })
 }
 function controls(){
   const x=m?45:66,w=m?810:640,y=m?902:171;
   const tab=tabs[s.tab];
   nav(x,y,w);heading(x+5,m?1014:269,w-6,tab);
   const first=m?1130:378,last=m?H-215:704,d=(last-first)/(tab.rows.length-1);
   for(let j=0;j<=tab.rows.length;j++)line(x-10,first+d*(j-.5),x+w+3,first+d*(j-.5),white+'2a');
   for(let [j,f] of tab.rows.entries())row(f,j,x,first+j*d,w);
   const k=m?1.2:1,b=m?H-118:802,h=62*k;
   const note=s.noticeAge<1.9?s.notice:s.compare?'保存した設定をプレビュー中':Tune.dirty(s)?'未保存の変更あり':s.tab===1&&s.muted?'音量を調整すると試聴を開始します':s.tab===0?'未読スキップも選択肢と結末で止まります':'';
   if(note)text(note,x+1,b-25*k,15.5*k,accent,jp,1.1);
   if(s.tab===1)waveform(x+w-160,b-26*k,160,s.muted?0:p.master*p.bgm/3200);
   btn('reset','タブを初期化','reset',x-7,b,191*k,h,0,k*.95);
   btn('compare',s.compare?'調整に戻る':'保存値と比較','compare',x+w*.316,b,w*.316,h,s.compare?2:1,k*.96);
   btn('save',s.compare?'調整値を保存':'設定を保存','save',x+w*.655,b,w*.345,h,2,k)
 }
 let documentFull=false;
 return function draw(state,width,height,fullscreen=false){
   W=width;H=height;s=state;m=H>W;t=s.t;hits=[];
   p=Tune.active(s);accent=Tune.color(s);hero=people[s.i];documentFull=fullscreen;
   c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
   background();instrument();head();
   if(!s.full)controls();
   dialogue();
   if(s.compare){
    const x=m?W-275:W-288,y=m?185:204;
    poly(cut(x,y,212,40,7),accent);text('保存値と比較中',x+106,y+20,18,night,jp,2,'center')
   }
   return hits
 }
}

(async()=>{
 const $=id=>root.getElementById(id),canvas=$('screen'),stage=$('stage'),actions=$('actions');
 const {people,tabs,map,active}=Tune;
 if(port.episode?.id==='radio-01')people.forEach((p,i)=>{
   const r=port.episode.routes[i];
   Object.assign(p,port.episode.cast[i],{lines:[[r.first,''],[r.scene,''],[r.ask,'']].map(([str])=>[str.slice(0,14),str.slice(14)])})
 });
 const prefKey='aster.15.config.v1';
 let saved;
 try{saved=JSON.parse(localStorage.getItem(prefKey))}catch{}
 saved={...saved,prefs:{...saved?.prefs,...port.settings()}};
 const s=Tune.create(saved,matchMedia('(prefers-reduced-motion: reduce)').matches);
 function say(msg){$('speak').textContent=msg}
 function flash(msg){s.notice=msg;s.noticeAge=0;say(msg)}
 const surface=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 const art={};
 function load(name){
  return new Promise((resolve,reject)=>{
    const pic=new Image();
    pic.onload=()=>{art[name]=pic;resolve()};pic.onerror=()=>reject(new Error(name));pic.src=FILES[name]
  })
 }
 try{
  await Promise.all(people.flatMap(({id})=>[load(id),load(id+'-b').catch(()=>{})]));
 }catch{
  $('loadnote').textContent='プレビュー画像を読み込めませんでした';
  $('retry').hidden=false;$('retry').onclick=()=>location.reload();return
 }
 for(const [i,person] of people.entries()){
   const id=person.id,img=art[id],parts=port.art(),x=img.width*person.eye[0],y=img.height*person.eye[1];
   let cached,smile;
   function compose(face){
     const q=surface(img.width,img.height),c=q.getContext('2d');
     const pic=parts[id+(face?'-smile':'-portrait')],z=.92;
     c.drawImage(parts[['lounge','deck','hangar'][i]],0,0,q.width,q.height);
     c.drawImage(pic,x-z*[537,508,463][i],y-z*[330,369,350][i],pic.width*z,pic.height*z);
     return q
   }
   Object.defineProperty(art,id,{get(){return port.unlocked()[i]?img:cached??=compose(false)}});
   Object.defineProperty(art,id+'-smile',{get(){return smile??=compose(true)}})
  }
  art.locked=i=>!port.unlocked()[i];
  const fonts=['700 18px Inter','700 92px Barlow','400 16px "DM Mono"'];
 if(document.fonts)await Promise.race([Promise.allSettled(fonts.map(f=>document.fonts.load(f))),new Promise(r=>setTimeout(r,650))]);
 const draw=makeScene(canvas,art,surface);
 let W,H,resizeNeeded=true;
 function fit(){
  if(!port.on)return;
  const w=stage.parentElement.clientWidth,h=stage.parentElement.clientHeight;
  const tall=h>w*1.05;
  W=tall?900:1600;H=tall?Tune.K(900*h/w,1700,2080):900;
  const k=Math.min(w/W,h/H),dpr=Math.min(devicePixelRatio||1,2,1.45/k);
  stage.style.width=W*k+'px';stage.style.height=H*k+'px';
  stage.style.setProperty('--thumb',20*k+'px');
  canvas.width=Math.max(1,Math.round(W*k*dpr));canvas.height=Math.max(1,Math.round(H*k*dpr));
  resizeNeeded=false
 }
 const queueResize=()=>{resizeNeeded=true};
 addEventListener('resize',queueResize);
 document.addEventListener('fullscreenchange',queueResize);
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(queueResize).observe(stage.parentElement);
 function expand(){
  try{
   const r=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen();
   r?.catch(()=>flash('全画面表示を利用できません'))
  }catch{flash('全画面表示を利用できません')}
 }
 // Route music through a gain node where possible, including mobile Safari.
 let ctx,bus,current=-1,lastTone=-1;
 const songs=['reply','night'].map(k=>{
  const a=new Audio();a.preload='none';a.loop=true;a.src=FILES[k];return a
 });
 function audio(){
  const p=active(s);
  if(s.muted||(!port.on||document.hidden)){
   songs.forEach(a=>a.pause());return
  }
  if(!ctx){
   try{
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    bus=ctx.createGain();bus.connect(ctx.destination);
    for(const song of songs)ctx.createMediaElementSource(song).connect(bus)
   }catch{bus=null}
  }
  if(ctx?.state==='suspended')ctx.resume().catch(()=>{});
  const v=p.master*p.bgm*.0001;
  if(current!==p.track){songs[current]?.pause();current=p.track}
  const track=songs[current];
  if(bus)bus.gain.setTargetAtTime(v,ctx.currentTime,.025);else track.volume=v;
  if(track.paused)track.play().catch(e=>{
   if(current===p.track&&e.name!=='AbortError'&&!s.muted&&!(!port.on||document.hidden)){
    s.muted=true;flash('試聴するには音をオンにしてください')
   }
  })
 }
 function tone(ok=false,soft=false){
  if(!ctx||s.muted||(!port.on||document.hidden))return;
  const t=ctx.currentTime,p=active(s);
  if(soft&&t-lastTone<.075)return;
  lastTone=t;
  const [type,hz,duration]=[['sine',1108,.14],['triangle',554,.1],['sine',739,.47]][p.tone];
  const vol=.12*p.master*p.se*.0001*(soft?.55:1);
  if(!vol)return;
  const notes=ok?[1,1.25,1.5]:[1];
  for(const [i,n] of notes.entries())for(const f of (p.tone===2?[1,2.52]:[1])){
   const a=ctx.createOscillator(),g=ctx.createGain(),b=t+i*.054;
   a.type=type;a.frequency.setValueAtTime(hz*f*n,b);
   if(p.tone===1)a.frequency.linearRampToValueAtTime(hz*1.5*n,b+.05);
   g.gain.setValueAtTime(.00001,b);g.gain.linearRampToValueAtTime(vol/f,b+.005);
   g.gain.exponentialRampToValueAtTime(.00001,b+duration);
   a.connect(g).connect(ctx.destination);a.start(b);a.stop(b+duration+.01)
  }
 }
 function apply(key,value,soft=false){
  Tune.edit(s,key,value);s.noticeAge=5;
  if(s.tab===1)s.muted=false;
  audio();tone(false,soft);changed=true
 }
 function save(){
   let msg='設定を保存しました';
   const value=Tune.save(s);
   try{localStorage.setItem(prefKey,value)}catch{msg='この画面を閉じるまで保持します'}
   flash(msg);port.apply(JSON.parse(value).prefs)
 }
 function act(id){
  changed=true;
  if(id==='save')save();
  else if(id==='reset'){Tune.reset(s);flash('このタブを初期値に戻しました')}
  else if(id==='compare'){s.compare=!s.compare;s.noticeAge=5;say(s.compare?'保存値と比較中':'調整中の値に戻りました')}
  else if(id==='mute')s.muted=!s.muted;
  else if(id==='fs')expand();
  else if(id==='replay')Tune.repeat(s);
  else if(id==='pause')s.paused=!s.paused;
  else if(id==='prev'||id==='next')Tune.next(s,id==='prev'?-1:1);
  else if(id==='view')s.full=!s.full;
  else if(id==='line'||id==='advance'){
   if(Tune.revealed(s)<Tune.length(s))s.elapsed=(Tune.length(s)+.001)/active(s).rate;
   else Tune.next(s)
  }
  else if(id.startsWith('tab')){Tune.category(s,Number(id.slice(3)));s.noticeAge=5}
  else if(id.startsWith('person'))Tune.change(s,Number(id.slice(6)));
  audio();tone(id==='save')
 }
 let changed=true,layout='',elements=new Map(),lastSpoken='';
 function select(f){
  const i=tabs[s.tab].rows.indexOf(f);
  if(i>=0&&s.focus!==i){s.focus=i;changed=true}
 }
 function control(h){
  const f=map.get(h.key),slider=f&&!f.options;
  const a=document.createElement(slider?'input':'button');
  if(slider){
   Object.assign(a,{type:'range',min:f.min,max:f.max,step:f.step});
   a.oninput=()=>apply(h.key,a.valueAsNumber,true);
  }else a.onclick=()=>f?apply(h.key,h.choice):act(h.id);
  a.onpointerenter=()=>{s.hot=h.id;changed=true};
  a.onpointerleave=()=>{if(s.hot===h.id)s.hot='';changed=true};
  if(f)a.onfocus=()=>select(f);
  a.id='ui-'+h.id;
  return a
 }
 function sync(hits){
  const sig=[W,H,s.tab,s.full,s.tab===3&&active(s).motion].join('/');
  if(layout!==sig){
   layout=sig;
   const keep=new Set(hits.map(v=>v.id));
   for(let [id,a] of elements)if(!keep.has(id)){a.remove();elements.delete(id)}
   for(let [n,h] of hits.entries()){
    let a=elements.get(h.id);
    if(!a){a=control(h);elements.set(h.id,a)}
    if(actions.children[n]!==a)actions.insertBefore(a,actions.children[n]||null);
    Object.assign(a.style,{left:h.x/W*100+'%',top:h.y/H*100+'%',width:h.w/W*100+'%',height:h.h/H*100+'%'})
   }
  }
  const pref=active(s);
  for(const h of hits){
   const a=elements.get(h.id);
   if(a.getAttribute('aria-label')!==h.label)a.setAttribute('aria-label',h.label);
   const f=map.get(h.key);
   if(f&&!f.options){
    if(a.valueAsNumber!==pref[h.key])a.value=pref[h.key];
    const v=pref[h.key]+f.unit;
    if(a.getAttribute('aria-valuetext')!==v)a.setAttribute('aria-valuetext',v)
   }
   const on=f&&f.options?pref[h.key]===h.choice:h.id.startsWith('tab')?'tab'+s.tab===h.id:
     h.id.startsWith('person')?'person'+s.i===h.id:({compare:s.compare,pause:s.paused,mute:s.muted,view:s.full})[h.id];
   if(on!==undefined&&a.getAttribute('aria-pressed')!==String(on))a.setAttribute('aria-pressed',on)
  }
  const line=people[s.i].name+'　'+Tune.lines(s).join('');
  if(lastSpoken!==line){lastSpoken=line;say(line)}
 }
 stage.addEventListener('pointermove',e=>{
  const b=stage.getBoundingClientRect();
  s.tx=(e.clientX-b.left)/b.width-.5;s.ty=(e.clientY-b.top)/b.height-.5
 });
 stage.addEventListener('pointerleave',()=>{s.tx=s.ty=0});
 port.keyboard=e=>{
  const k=e.key.toLowerCase();
  if(e.altKey||e.isComposing||((e.ctrlKey||e.metaKey)&&k!=='s'))return;
  if((k===' '||k==='enter')&&(e.composedPath()[0]||e.target).tagName==='BUTTON'&&(e.composedPath()[0]||e.target).matches(':focus-visible'))return;
  const dir=k==='arrowleft'||k==='arrowup'||k==='q'?-1:1;
  if(/^arrow/.test(k)){
    if(s.full)act(dir<0?'prev':'next');
    else{
     const list=tabs[s.tab].rows,n=s.tab===3&&!active(s).motion?1:list.length;
     if(s.focus>=n)s.focus=0;
     if(k==='arrowup'||k==='arrowdown'){
      s.focus=Tune.wrap(s.focus+dir,n);changed=true
     }else{
      const f=list[s.focus];
      apply(f.id,active(s)[f.id]+dir*f.step,true)
     }
     const f=list[s.focus];elements.get(f.options?f.id+'-'+active(s)[f.id]:f.id)?.focus({preventScroll:true})
    }
  }else if(!s.full&&(k==='e'||k==='q'))act('tab'+Tune.wrap(s.tab+dir,4));
  else if(/^[1-3]$/.test(k))act('person'+(Number(k)-1));
  else if(k==='escape'){
   if(s.full)act('view');else if(s.compare)act('compare');else return
  }else{
   const op=({' ': 'pause',enter:'line',h:'view',c:'view',r:'replay',m:'mute',f:'fs',v:'compare',s:'save'})[k];
   if(!op||s.full&&op==='save')return;
   if(!e.repeat)act(op)
  }
  e.preventDefault()
 };
 let last=0;
 document.addEventListener('visibilitychange',()=>{last=0;audio();changed=true});
 function render(now){
  const dt=last?Math.min(.12,(now-last)/1000):0;
  const quiet=s.age>.46&&s.sceneAge>.54&&Tune.revealed(s)===Tune.length(s);
  if(last&&quiet&&!changed&&!resizeNeeded&&dt<.032){port.frame(render);return}
  if(resizeNeeded)fit();
  last=now;Tune.tick(s,dt);
  sync(draw(s,W,H,!!document.fullscreenElement));
  changed=false;port.frame(render)
 }
 port.end=()=>{songs.forEach(track=>track.pause());s.full=s.compare=false;ctx?.suspend?.().catch(()=>{})};
 port.exit=()=>{if(Tune.dirty(s))save()};
 port.start=()=>{last=0;layout='';resizeNeeded=changed=true;audio()};
 render(performance.now());$('loading').hidden=true;
})();

};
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

// The story advances only through these commands. No browser or rendering dependency.
const Player=(()=>{
 const E=typeof Episode!=='undefined'?Episode:require('./episode.js');
 const {nodes,cast,routes,phases}=E;
 const K=(v,lo=0,hi=1)=>Math.max(lo,Math.min(hi,v)),M=(a,b,k)=>a+(b-a)*k;
 const S=(v,l=0,r=1)=>{let u=K((v-l)/(r-l));return u*u*(3-2*u)};
 const node=s=>nodes[s.path.at(-1)],length=n=>[...n.text.replaceAll('\n','')].length;
 const finished=s=>s.seen>=length(node(s)),ready=s=>!!node(s).choice&&finished(s);
 const prefs={rate:24,size:100,glass:78,font:0,auto:2,motion:1,focus:1,face:1,kinetic:1,glow:1,master:72,bgm:54,se:58,unread:0,brightness:100,bloom:54,shade:38,parallax:35,particles:44,theme:0,hud:2,tone:0};
 const ranges={rate:[4,60],size:[80,130],glass:[12,100],auto:[0,3],brightness:[60,130],bloom:[0,100],shade:[0,100],parallax:[0,100],particles:[0,100],theme:[0,4],hud:[0,2],tone:[0,2],master:[0,100],bgm:[0,100],se:[0,100]};
 function clean(raw){
  const q={...prefs};for(const k in prefs)if(Number.isFinite(raw?.[k]))q[k]=K(Math.round(raw[k]),...(ranges[k]||[0,1]));
  return q
 }
 const exits=n=>n.choice?n.choice.map(v=>v[1]):n.next?[n.next]:[];
 function create(raw,system,reduced=false){
  const path=[E.start],read=new Set(),valid=raw?.episode===E.id;
  if(valid){
   if(Array.isArray(raw.read))for(const id of raw.read)if(typeof id==='string'&&Object.hasOwn(nodes,id))read.add(id);
   if(Array.isArray(raw.path)&&raw.path[0]===E.start)for(const id of raw.path.slice(1,Object.keys(nodes).length)){
    if(!exits(nodes[path.at(-1)]).includes(id))break;
    path.push(id)
   }
  }
  const fx=clean(valid?raw.fx:system);
  if(reduced&&!valid&&!system)fx.motion=0;
  const visited=new Set([...path,...read]);
  if(valid&&Array.isArray(raw.visited))for(const id of raw.visited)if(typeof id==='string'&&Object.hasOwn(nodes,id))visited.add(id);
  return {path,read,visited,fx,t:0,age:0,seen:0,wait:0,reveal:0,version:0,revision:0,over:false,overlay:'',hidden:false,
   cursor:0,logPage:0,auto:false,skip:false,muted:true,hot:'',notice:'',ttl:0,px:0,py:0,tx:0,ty:0,justRead:false}
 }
 const dump=s=>JSON.stringify({episode:E.id,version:2,visited:[...s.visited],path:s.path,fx:s.fx,read:[...s.read]});
 function notify(s,str){s.notice=str;s.ttl=1.55}
 function reveal(s){
  const n=node(s);s.seen=length(n);s.wait=0;
  if(!s.read.has(n.id)){s.read.add(n.id);s.justRead=true;s.revision++}
  if(n.choice||n.end)s.skip=false
 }
 function skippable(s){
  const n=node(s);
  return !!(n.next&&!n.choice&&!n.end&&(s.fx.unread||s.read.has(n.id)&&!s.justRead))
 }
 function enter(s){
  s.visited.add(node(s).id);s.version++;s.revision++;s.age=s.seen=s.wait=s.reveal=s.cursor=s.ttl=0;
  s.hidden=s.over=s.justRead=false;s.overlay='';s.hot='';
  const n=node(s);
  if(s.skip&&!skippable(s)){
   s.skip=false;
   if(n.choice||n.end)reveal(s);
   notify(s,n.choice?'選択肢で停止しました':n.end?'結末に到達しました':'既読スキップ終了')
  }
 }
 function back(s,i,show=true){
  if(!Number.isInteger(i)||i<0||i>=s.path.length)return;
  s.auto=s.skip=false;s.path.length=i+1;enter(s);if(show)reveal(s)
 }
 function reset(s){s.auto=s.skip=false;s.path=[E.start];enter(s)}
 function forward(s){
  if(s.overlay)return;
  if(s.hidden){s.hidden=false;return}
  if(s.over)return;
  if(s.skip){s.skip=false;return}
  if(!finished(s)){reveal(s);return}
  const n=node(s);
  if(n.choice)return;
  if(n.end){s.over=true;s.auto=false;s.age=0;s.revision++;return}
  s.path.push(n.next);enter(s)
 }
 function select(s,i){
  const n=node(s);
  if(s.overlay||s.hidden||!ready(s)||!n.choice[i])return;
  s.path.push(n.choice[i][1]);enter(s)
 }
 function toggle(s,what){
  if(s.overlay||s.over)return;
  if(what==='auto'){if(!s.fx.auto)return notify(s,'自動送りは設定でオフになっています');s.auto=!s.auto;s.skip=false;s.wait=0}
  if(what==='skip'){
   if(s.skip){s.skip=false;return}
   if(!skippable(s)){notify(s,node(s).choice||node(s).end?'ここではスキップできません':'既読の台詞だけスキップできます');return}
   s.skip=true;s.auto=false;s.wait=0
  }
 }
 function menu(s,what){
  s.overlay=s.overlay===what?'':what;s.skip=false;s.hot='';s.logPage=0;s.ttl=0;
 }
 function tick(s,dt){
   const n=node(s),fx=s.fx;
   s.ttl=Math.max(0,s.ttl-dt);
   if(!s.overlay){
    s.t+=fx.motion?dt:0;s.age+=dt;
    const a=1-Math.exp(-5*dt);
    s.px=M(s.px,s.tx,a);s.py=M(s.py,s.ty,a)
   }
   if(s.hidden||s.over||s.overlay)return;
   if(s.skip){
    if(!skippable(s)){s.skip=false;return}
    s.wait+=dt;
    if(s.wait>=.14){s.path.push(n.next);enter(s)}
    return
   }
   if(!finished(s)){
    s.reveal+=dt*fx.rate;
    const str=n.text.replaceAll('\n','');
    while(s.seen<str.length&&s.reveal>=1){
      const ch=str[s.seen++];s.reveal-=1+(ch==='…'?.062:/[、。！？]/.test(ch)?.105:0)*fx.rate
    }
    if(finished(s))reveal(s)
   }else{
    s.wait+=dt;
    if(s.auto&&fx.auto&&!n.choice&&s.wait>=[0,4,2.15,1.12][fx.auto]+.021*length(n))forward(s)
   }
 }
 const endings=s=>Object.values(nodes).filter(n=>n.end&&s.read.has(n.id));
 function edit(s,key,val){if(!(key in prefs))return;s.fx=clean({...s.fx,[key]:val});s.revision++}
 return {skippable,E,K,M,S,cast,phases,routes,node,length,exits,create,dump,prefs,clean,finished,ready,notify,edit,reveal,back,reset,forward,select,toggle,menu,tick,endings}
})();
if(typeof module!=='undefined')module.exports=Player;

// CHECKPOINT. Save the route and the story position. The reader owns settings & read flags.
const Vault=(()=>{
 const P=typeof Player==='undefined'?require('./player.js'):Player;
 const {nodes,id:episode,start}=P.E;
 const size=6,pages=5,manual=pages*size;
 const labels=['01','02','03','04','05','AUTO','QUICK','体験用'];
 const shelves=['manual','auto','quick','sample'];
 const row=page=>page<pages?0:page-pages+1;
 const index=(page,i)=>page<pages?page*size+i:i;
 const time=x=>new Date(x);
 const two=x=>String(x).padStart(2,'0');
 const date=x=>{const d=time(x);return d.getFullYear()+'.'+two(d.getMonth()+1)+'.'+two(d.getDate())+'   '+two(d.getHours())+':'+two(d.getMinutes())};
 const idOf=entry=>entry.path.at(-1);
 function check(data){
  if(!data||data.episode!==episode||data.v!==1||!Number.isSafeInteger(data.stamp)||data.stamp<0||data.stamp>8640000000000000)return null;
  const path=data.path;
  if(!Array.isArray(path)||path[0]!==start||path.length>Object.keys(nodes).length)return null;
  for(let j=1;j<path.length;j++)if(!P.exits(nodes[path[j-1]]).includes(path[j]))return null;
  return {episode,v:1,path:path.slice(),stamp:data.stamp,lock:data.lock===true}
 }
 function capture(s,stamp=Date.now()){return check({episode,v:1,path:s.path,stamp})}
 function pathTo(id){
  const queue=[[start]],seen=new Set();
  while(queue.length){
    const path=queue.shift(),k=path.at(-1);if(k===id)return path;
    if(seen.has(k))continue;seen.add(k);
    for(const next of P.exits(nodes[k]))queue.push([...path,next])
  }
  throw Error('Unknown route '+id)
 }
 const demos=['cup','silence','call','r0.ask','r1.ask','r2.ask'].map(id=>({episode,v:1,path:pathTo(id),stamp:0,lock:false}));
 function hydrate(data){
   const items=(k,n)=>Array.from({length:n},(_,i)=>check(data?.[k]?.[i]));
   const pack=k=>items(k,size).filter(Boolean).map(o=>({...o,lock:false}));
   return {manual:items('manual',manual),auto:pack('auto'),quick:pack('quick')}
 }
 const array=(v,p)=>p===7?demos:v.data[shelves[row(p)]];
 const get=(v,p=v.page,i=v.sel)=>array(v,p)[index(p,i)]||null;
 const list=(v,p=v.page)=>Array.from({length:size},(_,i)=>get(v,p,i));
 const current=v=>get(v);
 const slot=(v,i=v.sel)=>['M','A','Q','S'][row(v.page)]+'–'+two(index(v.page,i)+1);
 const occupied=v=>v.data.manual.filter(Boolean).length;
 function fresh(data){
  return {data:hydrate(data),open:false,mode:'load',page:7,sel:4,prev:null,age:0,phase:0,step:0,turn:0,dir:1,glide:1,modal:'',confirm:0,
   toast:'',timer:0,write:0,session:false,flash:0,mark:null,fly:null,clock:0,revision:0}
 }
 function blank(v){
   let j=v.data.manual.findIndex(x=>!x);
   if(j<0)j=0;
   return [Math.floor(j/size),j%size]
 }
 function recent(v){
   let pick=v.story?[0,0]:[7,4],max=-1;
   for(let p=0;p<=6;p++)list(v,p).forEach((a,i)=>{if(a&&a.stamp>max){max=a.stamp;pick=[p,i]}});
   return pick
 }
 function show(v,mode='load',pair){
  const [p,i]=pair||(mode==='save'?blank(v):recent(v));
  Object.assign(v,{open:true,mode,page:p,sel:i,modal:'',timer:0,age:0,phase:0,step:1,turn:1,glide:1,prev:null,flash:0,fly:null,confirm:0});
 }
 function close(v){v.open=false;v.modal='';v.timer=0;v.fly=null}
 function move(v,p,i){
  if(!v.open||v.modal||v.fly||!Number.isInteger(p)||!Number.isInteger(i)||p<0||p>(v.mode==='save'?4:v.story?6:7)||i<0||i>=size)return;
  if(v.page===p&&v.sel===i)return;
  v.prev=current(v);v.glide=0;
  if(v.page!==p){v.turn=0;v.dir=p>v.page?1:-1}
  v.sel=i;v.page=p;v.step=0;v.timer=0
 }
 function switchMode(v,k){
  if(v.modal||v.fly||v.mode===k)return;
  const pair=v.page<pages&&current(v)?[v.page,v.sel]:undefined;
  show(v,k,pair);v.age=1
 }
 function message(v,str){v.toast=str;v.timer=2.3}
 function push(v,s,kind,stamp=Date.now()){
  const snap=capture(s,stamp);if(!snap||!['auto','quick'].includes(kind))return false;
  const a=v.data[kind];
  if(a[0]&&idOf(a[0])===idOf(snap))a.shift();
  a.unshift(snap);a.length=Math.min(a.length,size);v.revision++;return true
 }
 function autosave(v,s,before){
  const n=P.node(s);
  if(!before||before.id===n.id||s.skip||s.path.length<2)return;
  if(before.phase!==n.phase||n.choice||n.end)push(v,s,'auto')
 }
 function write(v,s,stamp=Date.now()){
  if(v.page>=pages||current(v)?.lock)return false;
  const entry=capture(s,stamp);if(!entry)return false;
  v.data.manual[index(v.page,v.sel)]=entry;v.revision++;v.flash=1;v.mark=slot(v);
  message(v,slot(v)+'　保存しました');return true
 }
 function restore(s,entry){
  const copy=check(entry);if(!copy)return false;
  const keep=s.fx,read=s.read;
  s.path=copy.path;for(const id of s.path)s.visited.add(id);P.back(s,s.path.length-1);
  s.fx=keep;s.read=read;
  return true
 }
 function ask(v,op){
  if(!v.open||v.fly||v.modal)return;
  const a=current(v);
  if(op==='load'||op==='quickLoad'){
    if(!a)return message(v,'このスロットは空です')
  }else{
    if(v.page>=pages)return;
    if(op==='lock'&&a){
     a.lock=!a.lock;v.revision++;message(v,a.lock?'記録を保護しました':'保護を解除しました');return
    }
    if(a?.lock)return message(v,'保護を解除してから操作してください');
    if(op==='delete'&&!a)return
  }
  v.modal=op;v.confirm=0;v.timer=0;v.phase=0
 }
 function cancel(v){if(v.modal==='quickLoad')close(v);else v.modal=''}
 function apply(v,s,stamp=Date.now()){
  const op=v.modal,a=current(v);v.modal='';
  if(op==='load'||op==='quickLoad'){
   if(!a)return;
   v.fly={entry:a,elapsed:0}
  }else if(op==='save')write(v,s,stamp);
  else if(op==='delete'&&a&&!a.lock&&v.page<pages){
   v.data.manual[index(v.page,v.sel)]=null;v.revision++;message(v,slot(v)+'　削除しました')
  }
 }
 function tick(v,s,dt){
  const u=s.fx.motion?dt:1;
  v.age+=u;v.phase+=u;v.step+=u;v.glide+=u;v.turn+=u;v.clock+=s.fx.motion?dt:0;
  v.timer=Math.max(0,v.timer-dt);v.flash=Math.max(0,v.flash-u*1.33);
  if(v.fly){
   v.fly.elapsed+=u;
   if(v.fly.elapsed>=.46){
    const ok=restore(s,v.fly.entry);v.fly=null;
    if(ok){close(v);return true}
    message(v,'この記録は復元できません')
   }
  }
  return false
 }
 function info(entry){
  const n=nodes[idOf(entry)],r=P.routes[n.route],ph=P.phases[n.phase];
  const title=n.end||(n.phase===2?r.chapter:ph[0]),voice=P.cast[n.who];
  return {n,title,voice,place:n.phase===2?r.where:ph[2],time:ph[3],col:n.phase===2?P.cast[n.route].color:voice.color,
   line:n.text.split('\n')[0],name:n.choice?'選択肢':voice.name||'航海日誌'}
 }
 return {two,date,size,pages,manual,labels,row,index,shelves,check,capture,idOf,demos,pathTo,hydrate,fresh,get,list,current,slot,occupied,recent,
   show,close,move,switchMode,message,push,autosave,write,restore,ask,cancel,apply,tick,info}
})();
if(typeof module!=='undefined')module.exports=Vault;

// One control surface owns navigation at a time. The story and checkpoint states stay alive.
const Nexus=(()=>{
 const options={
   new:['はじめから','NEW GAME'],continue:['つづきから','CONTINUE'],resumeGame:['会話に戻る','RESUME'],
   chart:['ルートマップ','CHRONICLE'],save:['セーブ','SAVE'],load:['ロード','LOAD'],cg:['CGギャラリー','GALLERY'],
   memory:['回想モード','MEMORIES'],config:['設定','CONFIG'],title:['タイトルに戻る','TITLE']
 };
 const library=['cg','memory','config'],external=h=>library.includes(h.page);
 const rows=h=>h.page==='pause'?['resumeGame','save','load','chart',...library,'title']:['new','continue','load','chart',...library];
 const disabled=(h,key)=>key==='continue'&&!h.has;
 function make(has=false,plate=0){
   return {page:'title',back:'title',has:!!has,cursor:has?1:0,age:0,time:0,stamp:0,modal:'',
    px:0,py:0,plate:(!Number.isInteger(plate)||plate<0||plate>3)?0:plate,previous:null,blend:1}
 }
 function choose(h,k){
  if(h.modal||disabled(h,k))return false;
  const i=rows(h).indexOf(k);if(i<0)return false;
  if(h.cursor!==i){h.cursor=i;h.stamp=0}
  return true
 }
 function step(h,d){
   const list=rows(h);let j=h.cursor;
   do j=(j+d+list.length)%list.length;while(disabled(h,list[j]));
   choose(h,list[j])
 }
 function slide(h,i){
  if(h.modal||h.page!=='title')return;
  i=(i+4)%4;if(h.plate===i)return;
  h.previous=h.plate;h.plate=i;h.blend=0
 }
 function transit(h,s,page){
  if(external(h)&&library.includes(page))return;
  if(library.includes(page)){h.back=h.page;h.hold=h.cursor}
  const old=h.page;
  h.page=page;h.stamp=h.age=0;h.modal='';s.hot='';s.skip=false;s.hidden=false;s.overlay='';s.ttl=0;
  if(page==='game')h.has=true;
  if(page==='title')s.auto=false;
  if(!external(h))h.cursor=library.includes(old)&&h.back===page?h.hold:page==='title'&&h.has?1:0
 }
 function navigate(h,s,key,P){
   if(h.modal){
     if(key==='no')h.modal='';
     else if(key==='yes'){
       if(h.modal==='new'){P.reset(s);transit(h,s,'game')}
       else transit(h,s,'title')
     }
     return
   }
   if(disabled(h,key))return;
   if(key==='new'){
     if(h.has)h.modal='new';else{P.reset(s);transit(h,s,'game')}
   }else if(key==='title'&&h.page!=='title'){
     h.modal='title'
   }else if(key==='continue'||key==='resumeGame')transit(h,s,'game');
   else if(key==='leave'&&external(h))transit(h,s,h.back);
   else if(library.includes(key)||key==='pause')transit(h,s,key)
 }
 function tick(h,dt,fx){
   const u=fx.motion?dt:1;
   h.age+=u;h.stamp+=u;h.time+=fx.motion?dt:0;h.blend=Math.min(1,h.blend+u/.55)
 }
 return {options,rows,disabled,external,make,step,choose,slide,transit,navigate,tick}
})();
if(typeof module!=='undefined')module.exports=Nexus;

// Build the junction graph directly from the episode, retaining each authored path.
const Chronicle=(()=>{
 const P=typeof Player==='undefined'?require('./player'):Player;
 const V=typeof Vault==='undefined'?require('./archive'):Vault;
 const {nodes,start}=P.E;
 function stop(id){
  let n=nodes[id];while(n.next&&!n.choice)n=nodes[n.next];
  return n.id
 }
 const split=stop(start),asks=P.exits(nodes[split]).map(stop);
 const ids=[start,split,...asks,...asks.flatMap(id=>P.exits(nodes[id]).map(stop))];
 const routes=ids.map(id=>V.pathTo(id));
 const branch=i=>i<2?-1:i<5?i-2:Math.floor((i-5)/2);
 const up=i=>i<1?-1:i<2?0:i<5?1:2+branch(i);
 const branchIndex=(i,k)=>5+2*i+k;
 function current(s){
   const n=P.node(s);
   if(n.end&&s.read.has(n.id))return ids.indexOf(n.id);
   if(n.route!==undefined)return n.route+2;
   return n.phase===1?1:0
 }
 function history(s){
   const reached=new Set([start,...s.read,...s.path,...s.visited]);
   return ids.map((id,i)=>i>=5?s.read.has(id):reached.has(id))
 }
 function enter(h,s,back=h.page){
  const i=current(s);
  h.map={back,old:h.cursor,index:i,prev:i,now:i,seen:history(s),age:0,t:0,confirm:false,play:null};
  h.page='chart';h.age=h.stamp=0;s.hot='';s.skip=false
 }
 function select(g,i){
   if(g.confirm||!Number.isInteger(i)||!ids[i])return;
   if(g.index!==i){g.prev=g.index;g.index=i;g.age=0}
 }
 function step(g,k){
   if(g.confirm)return;
   g.play=null;
   const i=g.index,r=branch(i),b=i>=5;
   const row=b?6:3,beg=b?5:2;
   if(k==='left')select(g,Math.max(0,up(i)));
   if(k==='right')select(g,i<2?i+1:b?i:branchIndex(r,0));
   if(k==='up'||k==='down')select(g,i<2?i===0?1:0:beg+(i-beg+(k==='down'?1:-1)+row)%row);
   if(k==='prev'||k==='next')select(g,(i+ids.length+(k==='prev'?-1:1))%ids.length)
 }
 function info(g,s,i=g.index){
  const r=branch(i),j=i>=5?(i-5)%2:-1,seen=g.seen[i],end=j>=0,who=P.cast[r];
  const route=r<0?null:P.routes[r],id=ids[i],node=nodes[id];
  const time=i===0?'04:52':i===1?'04:56':end?'05:00':'04:59';
  const title=i===0?P.E.title:i===1?'通話相手の選択':!end?(seen?route.chapter:who.name):seen?node.end:'未到達の結末';
  const line=i===0?P.E.lead||'四つのカップと、三人分の声。\n夜明けまで、あと八分。':
   i===1?(s.read.has(id)?node.text:'誰に最初の一言を届けるか。\nここで航跡が三つに分かれる。'):
   end?(seen?route.replies[j][0]:'この結末は、まだ記録されていません。'):
   (s.read.has(id)?node.text:who.role+'　／　'+who.en.split(' ')[0]+'\n返事を選ぶと、次の航跡が灯ります。');
  let dest=i;
  while(dest>0&&!g.seen[dest])dest=up(dest);
  const started=s.path.length>1||s.read.size>0;
  // The clock can be in the middle of a leg. Preserve that line when choosing the marker.
  const resume=i===g.now||(!seen&&(dest===g.now||!started||!g.seen[g.now]&&routes[g.now].includes(ids[dest])));
  const label=resume?(!started?'物語を始める':s.over?'結末に戻る':'続きを読む'):dest===0?'冒頭から読む':dest===1?'相手を選び直す':dest<5?'返事を選び直す':'結末を読み返す';
  return {i,id,r,j,seen,time,title,line,dest,resume,label}
 }
 function back(h,s){
   const g=h.map;h.page=g.back;h.cursor=g.old;h.age=h.stamp=0;h.map=null;s.hot=''
 }
 function resume(h,s){
  h.page='game';h.has=true;h.map=null;h.age=h.stamp=0;s.hot='';s.skip=false
 }
 function act(h,s,v,k){
  const g=h.map;
  if(g.confirm){
   if(k==='accept'){
    const d=info(g,s).dest;
    if(!g.seen[d])return;
    if(h.has)V.push(v,s,'auto');
    s.path=routes[d].slice();
    P.back(s,s.path.length-1,s.read.has(ids[d]));
    s.auto=false;resume(h,s)
   }else if(k==='cancel'||k==='leaveMap')g.confirm=false;
   return
  }
  if(k==='tour'){
   if(g.play){g.play=null;return}
   const set=g.seen.map((v,i)=>v?i:-1).filter(i=>i!==-1);
   const demo=set.length<3;
   const list=demo?[0,1,2,3,4]:set.sort((a,b)=>routes[a].join('/').localeCompare(routes[b].join('/')));
   g.play={list,at:0,time:0,demo,origin:g.index};select(g,list[0]);return
  }
  g.play=null;
  if(k.startsWith('node'))select(g,Number(k.slice(4)));
  else if(k==='leaveMap')back(h,s);
  else if(k==='locate')select(g,g.now);
  else if(k==='readHere'){
    if(info(g,s).resume)resume(h,s);
    else g.confirm=true
  }
  else step(g,k)
 }
 function tick(g,dt,fx){
  g.t+=fx.motion?dt:0;g.age+=fx.motion?dt:1;
  if(!g.play)return;
  const p=g.play;p.time+=dt;
  if(p.time>=1.95){
   p.at++;p.time=0;
   if(p.at>=p.list.length){g.play=null;select(g,p.origin)}
   else select(g,p.list[p.at])
  }
 }
 return {ids,routes,branch,up,current,history,enter,back,select,step,info,act,tick}
})();
if(typeof module!=='undefined')module.exports=Chronicle;

// A single library index for the title, map and both shelves. No second save of unlocks.
const Keeps=(()=>{
 const P=typeof Player==='undefined'?require('./player'):Player;
 const C=typeof Chronicle==='undefined'?require('./chronicle'):Chronicle;
 const {nodes,cast,routes,afterword}=P.E;
 const routesToEnd=C.routes.slice(5);
 function library(s){
  const shown=new Set([...s.visited,...s.path,...s.read]);
  const cg=[false,false,false,false];
  for(const id of shown){
   const n=nodes[id];
   if(n?.view==='cg')cg[n.route]=true;
   if(n?.view==='coffee')cg[3]=cg[n.route]=true
  }
  const memory=C.history(s).slice(5);
  return {cg,memory,complete:memory.every(Boolean)}
 }
 function rows(l,kind){
   if(kind==='cg')return l.cg.map((open,i)=>({
    open,person:i,art:i===3?'coffee':cast[i].id,
    name:open?(i===3?P.phases[3][0]:routes[i].chapter):i===3?'四人の記録':cast[i].name,
    hint:i===3?'誰かと朝を迎える':routes[i].request,
    line:i===3?P.phases[3][2]:routes[i].where
   }));
   const cards=l.memory.map((open,i)=>{
     const r=Math.floor(i/2),k=i%2;
     return {open,person:r,art:cast[r].id,name:open?nodes[routesToEnd[i].at(-1)].end:cast[r].name,
      hint:(k?'二番目':'一番目')+'の返事を選んで結末まで読む',line:routes[r].replies[k][0]}
   });
   cards.push({open:l.complete,person:3,art:'aster',name:l.complete?afterword.title:'未受信の伝言',hint:'六つの結末を読み終える',line:afterword.subtitle||'四人からのメッセージ'});
   return cards
 }
 function open(h,s,kind){
  const lib=library(s),cards=rows(lib,kind);
  const cur=P.node(s),last=cur.route===undefined?-1:kind==='cg'?(cur.phase===3?3:cur.route):2*cur.route+(cur.ending||0);
  const index=lib.complete&&kind==='memory'?6:cards[last]?.open?last:Math.max(0,cards.findIndex(c=>c.open));
  h.album={back:h.page,old:h.cursor,lib,cards,kind,index,view:'detail',layout:'detail',age:0,auto:false};
  h.page='album';h.age=0;s.hot='';s.skip=false
 }
 // Replay renders copies of the original lines and the actual answer. It never enters Player.
 function script(i){
  if(i===6)return afterword.lines.map(([who,text,focus,view='solo'])=>({who,text,view,focus,route:focus,phase:view==='coffee'?3:2}));
  const list=routesToEnd[i].map(k=>nodes[k]).filter(n=>n.phase>=2);
  return list.flatMap((n,j)=>{
   if(!n.choice)return [{...n}];
   const {choice,...prompt}=n;
   const text=choice.find(([,id])=>id===list[j+1].id)[0];
   return [prompt,{...prompt,id:undefined,who:3,text}]
  })
 }
 function act(h,k){
  const b=h.album,all=b.cards,N=all.length,old=b.view;
  const reading=old==='replay',photo=old==='photo';
  const go=i=>{b.index=(i+N)%N;b.age=0;b.hidden=false;b.zoom=0};
  const select=i=>{
   if(!all[i])return;
   go(i);
   if(old==='grid'){b.layout=b.view='detail';return}
   if(!all[i].open)return;
   if(b.kind==='cg')b.view='photo';
   else {b.view='replay';b.lines=script(i);b.line=0;b.auto=false;b.wait=0}
  };
  if(k==='return'){
   if(photo||reading){b.view=b.layout;b.auto=b.hidden=false;b.age=0}
   else {h.page=b.back;h.cursor=b.old;h.age=h.stamp=0;h.album=null}
  }else if(reading){
    if(k==='autoPlay'){b.auto=!b.auto;b.wait=0}
    if(k==='play'||k==='next'||k==='prev'){
      if(k==='prev')b.auto=false;
      if(k!=='prev'&&b.line===b.lines.length-1){b.view=b.layout;b.auto=false}
      else b.line=Math.max(0,b.line+(k==='prev'?-1:1));
      b.wait=b.age=0
    }
  }else if(photo&&['play','clean'].includes(k))b.hidden=!b.hidden;
  else if(photo&&k==='zoom')b.zoom=(b.zoom+1)%3;
  else if(k==='prev'||k==='next'||k==='up'||k==='down'){
    const d=k==='prev'?-1:k==='next'?1:(k==='up'?-1:1)*(old==='grid'?(b.cols||2):1);
    do go(b.index+d);while(photo&&!all[b.index].open)
  }else if(!photo){
   if(k==='layout'){b.view=b.layout=old==='grid'?'detail':'grid';b.age=0}
   else if(k==='play')select(b.index);
   else if(/^item\d$/.test(k)){
    const i=Number(k.slice(4));
    if(i===b.index||old==='grid')select(i);else if(all[i])go(i)
   }
  }
 }
 function tick(h,dt,fx){
   const b=h.album;b.age+=fx.motion?dt:1;
   if(b.view!=='replay'||!b.auto)return;
   b.wait+=dt;
   if(b.wait>[0,4,2.15,1.12][fx.auto]+.048*P.length(b.lines[b.line]))act(h,'next')
 }
 return {library,rows,open,act,tick,script}
})();
if(typeof module!=='undefined')module.exports=Keeps;

function makePainter(canvas,art,surface){
 const {K,S,M,E,cast,phases,routes,node,length,finished,ready}=Player;const TAU=Math.PI*2;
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
 function four(x,y,w,h,d,col,th=2){
  for(let k of [-1,1])for(let z of [-1,1]){
   const b=x+k*w/2,l=y+z*h/2;path([[b-k*d,l],[b,l],[b,l-z*d]],col,th)
  }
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
 const gold='#ffdb9a',rose='#ff9177',num=n=>('0'+n).slice(-2);
 const opacity=(col,op)=>col+round(255*K(op)).toString(16).padStart(2,'0');
 const eyes=[[[460,346,17,8],[614,324,18,8]],[[423,386,20,11],[592,353,19,11]],[[399,378,16,9],[536,334,16,9]]];
 // A low-res copy is sufficient for a second focal plane. Both layers share the lens.
 const soft=new Map();
 function blur(name){
  if(!soft.has(name)){
   const img=art[name],w=round(img.width/3),h=round(img.height/3);
   const small=surface(w,h),q=small.getContext('2d');
   q.drawImage(img,0,0,w,h);
   const out=surface(w,h),g=out.getContext('2d');g.filter='blur(1.35px)';g.drawImage(small,0,0);
   soft.set(name,out)
  }
  return soft.get(name)
 }
 const grain=surface(236,124),g=grain.getContext('2d');
 let seed=1191;const rand=()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
 for(let j=0;j<3600;j++){g.fillStyle=rand()<.5?'#a0cdff18':'#00031118';g.fillRect(rand()*236,rand()*124,1,1)}
 const dust=Array.from({length:67},()=>[rand(),rand(),rand(),rand()]);
 const old=surface(1,1),glass=surface(256,68),lens=surface(1,1);
 let version=-1,prior,transition=false,lastFocus=-1,chapterStart=0;
 function actor(i,x,y,k,weight,who){
   const f=faces[i],id=cast[i].id+'-portrait',pic=art[id],cx=f.x,cy=f.eye[1]+f.eye[3]*.5;
   const talk=n.who===i&&s.seen>0&&!finished(s)&&!s.overlay;
   const z=t*1.48+i*1.89;
   const breath=fx.motion?sin(z)*3.5:0;
   const delta=fx.motion?(sin(z*.51)*3+s.px*12):0;
   const b=(t+1.67*i+.38)%4.32;
   const blink=fx.face&&fx.motion?S(b,3.55,3.62)*(1-S(b,3.66,3.78)):0;
   const smile=fx.face&&n.smile&&n.who===i?(fx.motion?S(age,.16,.37)*(1-S(age,1.19,1.5)):1):0;
   at(x+delta,y+breath,()=>{
    c.translate(-cx,-cy);
    c.drawImage(pic,0,0);
    // Aim toward the speaker on two-shots. Translate tiny iris samples inside the eye.
    if(fx.face){
     const gaze=K((who?who:0)*2.8+(fx.motion?sin(z*.73)*.92+s.px*2.3:0),-4,4);
     for(const [ex,ey,r,h] of eyes[i])save(()=>{
      c.beginPath();c.ellipse(ex,ey,r+2,h+1,-.19,0,TAU);c.clip();
      c.drawImage(pic,ex-r-8,ey-h-6,2*r+16,2*h+12,ex-r-8+gaze,ey-h-6,2*r+16,2*h+12)
     });
     a(max(blink,smile),()=>c.drawImage(f.eyePatch,...f.eye.slice(0,2)));
     const speak=talk&&fx.motion?(.18+.52*S(sin(17*t+i)+sin(23*t)*.47,-.62,.79)):0;
     a(max(smile,speak),()=>c.drawImage(f.mouthPatch,...f.mouth.slice(0,2)))
    }
    if(weight<.998&&fx.focus){
     a(1-weight,()=>c.drawImage(blur(id),0,0,pic.width,pic.height));
     a((1-weight)*.48,()=>c.drawImage(shadows[i],0,0,pic.width,pic.height))
    }
    if(fx.focus&&weight>.05)a(weight*.085,()=>c.drawImage(rims[i],0,0,pic.width,pic.height),'screen')
   },k)
 }
 function tint(i,rim){
  const pic=art[cast[i].id+'-portrait'],q=surface(pic.width/2,pic.height/2),f=q.getContext('2d');
  f.drawImage(pic,0,0,q.width,q.height);f.globalCompositeOperation='source-in';
  const g=f.createLinearGradient(0,0,q.width,q.height*.3);
  g.addColorStop(0,gold);g.addColorStop(.42,'#ffffff35');g.addColorStop(1,cast[i].color);
  f.fillStyle=rim?g:'#02112e';f.fillRect(0,0,q.width,q.height);return q
 }
 const shadows=faces.map((_,i)=>tint(i,false)),rims=faces.map((_,i)=>tint(i,true));
 function cover(id,cx,cy,lx,ly,k,soften){
   const p=art[id],w=p.width,h=p.height;
   const z=max(W/w,H/h)*k,dx=K(cx-w*lx*z,W-w*z,0),dy=K(cy-h*ly*z,H-h*z,0);
   c.drawImage(p,dx,dy,w*z,h*z);
   if(soften)a(soften,()=>c.drawImage(blur(id),dx,dy,w*z,h*z));
 }
 function wave(x,y,w,h,col,j,power=1){
  const count=floor(w/5);
  for(let i=0;i<count;i++){
   let u=i/count,b=sin(PI*u),energy=abs(sin(21*u+.4*j)*cos(7*u+j*1.9));
   const v=power*(.55+.45*abs(sin(i*2.721+j)))*(.81+.19*sin(6*t-16*u));
   const hh=1.5+h*v*b*(.1+energy*.91);
   rect(x+u*w,y-hh,2.3,2*hh,opacity(col,.52+b*.44))
  }
 }
 // Four voice tracks. The dotted last segment is resolved in the final scene.
 function recorder(x,y,scale,full=false){
  const cut=n.id==='silence'||n.id==='last',col=cut?rose:ice,complete=n.phase===3;
  at(x,y,()=>{
   light(0,0,382,361,'#215993',.4);
   const grd=c.createRadialGradient(0,0,8,0,0,235);
   grd.addColorStop(0,'#041529d6');grd.addColorStop(.68,'#001631ac');grd.addColorStop(1,'#00153200');
   dot(0,0,235,grd);
   for(const r of [143,153,165,193])dot(0,0,r,col+'54',1.15);
   for(let i=0;i<120;i++){
    const b=i*TAU/120+t*.023,st=i%10?179:172;
    line(cos(b)*st,sin(b)*st,cos(b)*185,sin(b)*185,opacity(col,i%10?.42:.95),i%5?1.05:2.5)
   }
   for(let j=0;j<4;j++){
    const b=-PI/2+.05+j*PI/2,r=156,end=b+PI/2-.1,missing=j===3&&!complete;
    if(missing)c.setLineDash([4,8]);
    dot(0,0,r,missing?rose:col,missing?3:4,b,end);c.setLineDash([]);
    const p=b+.19+.62*S(.5+.5*sin(.8*t+j));
    if(!missing)dot(0,0,164,white,1.85,p,p+.24);
    diamond(201*cos(b-.05),201*sin(b-.05),4.5,white);
   }
   const angle=t*.39-.6;
   dot(0,0,192,col+'d1',2.3,angle,angle+.68);
   flare(192*cos(angle),192*sin(angle),78,col,.72);
   txt('VOICE  LOG',0,-88,16,white,mono,3.8,'center');
   txt(complete?'04':'03',-7,-25,73,white,bar,1,'right');
   line(1,-2,17,-40,col,1.7);
   txt('04',30,-15,33,complete?col:rose,bar,2);
   wave(-109,38,218,33,col,3,cut?.05:1);
   txt(complete?'ALL  HOME':cut?'SIGNAL LOST':'RETURN  CALL',0,91,14.5,cut?rose:col,mono,1.8,'center');
   if(full){
    for(const dir of [-1,1]){
     path([[dir*196,31],[dir*238,73],[dir*308,73]],col+'92',1.3);
     cross(dir*308,73,5,col)
    }
   }
  },scale)
 }
 function track(x,y,w,j){
  const missing=j===3,live=n.id==='last'&&missing,col=missing?rose:cast[j].color;
  const h=79;
  path(bevel(x,y,w,h,10),'#06172dd9');
  line(x,y+h,x+w-8,y+h,col+'78');
  txt(num(j+1),x+16,y+25,16,col,mono,1);
  txt(cast[j].en,x+59,y+23,18,white,bar,2);
  wave(x+17,y+54,w-34,17,col,j,missing?(live?.86:.04):1);
  diamond(x+w-24,y+24,6,col,missing?2:0);
 }
 function shot(){
  const phase=n.phase,duo=n.view==='duo',playing=n.view==='scope',all=n.view==='pick',still=n.view==='cg'||n.view==='coffee',i=n.focus;
  const drift=fx.motion?sin(t*.34)*fx.parallax/35:0;
  const eyeY=m?H*.303:all?258:291;
  const bg=phase===2?routes[n.route].bg:phases[phase][4];
  rect(0,0,W,H,ink);
  if(still){
    const id=phase===3?'coffee':cast[i].id,[u,v]=phase===3?[[.22,.284],[.51,.267],[.782,.27]][i]:cast[i].eye;
    const zoom=phase===3?(m?1.03:1.045):(m?1.04:1.22);
    cover(id,X+20*drift,eyeY,u,v,zoom+.021*drift,0)
  }else{
   cover(bg,X+30*drift-28*s.px,Y-18*s.py,.5,.49,1.115,fx.focus?(playing?.89:.58):0);
   if(playing)rect(0,0,W,H,'#020b1f75');
   const col=phase===0?'#ffab69':'#6cc8ff';
   light(W*.18,H*.44,W*.48,H*.48,col,.22+.04*drift);
   if(playing){
    recorder(m?X:W*.342,m?H*.276:342,m?min(1.34,H*.000815):1.036,true);
    for(let j=0;j<4;j++)track(m?56+404*(j%2):891,m?H*.48+floor(j/2)*95:154+99*j,m?384:493,j)
   }else if(all){
    for(let j of [0,2,1]){
     const v=m?.69:.84;
     actor(j,X+(j-1)*(m?293:471),eyeY+(j===1?22:-14),v,j===1?1:.83,0)
    }
   }else if(duo){
    const now=n.pair.indexOf(i),q=fx.motion?S(age,0,.46):1;
    for(let j of [1-now,now]){
     const id=n.pair[j],v=j===now?1:0;
     const w=lastFocus>=0?M(1-v,v,q):v;
     actor(id,X+(j-.5)*(m?460:665),eyeY+(1-w)*(-12)+16,(m?.864:.9)+.061*w,w,(j? -1:1)*(1-w))
    }
   }else{
    const zoom=fx.motion?S(age,0,1.1):1;
    const solo=phase===2;
    const x=m?X+(solo?0:65):W*(solo?.53:.62);
    light(x-222,eyeY+38,520,520,cast[i].color,.18);
    actor(i,x,eyeY+(m?19:5)+3*drift,(m?max(.98,H/1540):.937)+(solo?.112:0)+.018*zoom,1,0);
    if(!solo&&!s.hidden)recorder(m?176:W*.218,m?H*.482:365,m?.7:1.008)
   }
  }
  if(!s.hidden&&phase===3&&(n.end||s.over)){
   const u=fx.motion?S(age,0,.42):1;
   a(u,()=>recorder(m?151:162,m?H*.47:446,m?.51:.56))
  }
  // A portrait crop can expose the bottom of a waist-up sprite on tall displays.
  if(m&&(all||duo)){
   const floorY=min(H,eyeY+(all?720:910));
   rect(0,floorY-235,W,H-floorY+235,grad(0,floorY-235,0,floorY,[0,'#04112400'],[.64,'#04112483'],[1,'#041124']))
  }
  if(!playing)for(const [u,v,r,b] of dust){
   if(b>fx.particles/44)continue;
   const x=W*u+drift*r*14,y=H*((v+1-(t*(.012+b*.007)%1))%1);
   if(x>W*.24&&x<W*.78&&y<H*.6)continue;
   const k=sin(1.33*t+u*52)*.25+.5;
   dot(x,y,1+r,opacity(gold,k));if(b>.52)light(x,y,11,11,gold,k*.46)
  }
  const dark=c.createRadialGradient(X,Y*.86,H*.36,X,Y*.86,W*.67+H*.21);
  dark.addColorStop(0,'#02051a00');dark.addColorStop(1,opacity('#010515',fx.shade*.0171));rect(0,0,W,H,dark);
  if(fx.brightness!==100)rect(0,0,W,H,opacity(fx.brightness<100?'#000000':'#ffffff',abs(100-fx.brightness)*(fx.brightness<100?.01:.005)));
  if(s.hidden)return;
  rect(0,0,W,m?240:178,grad(0,0,0,m?240:178,[0,'#010719d9'],[1,'#03071300']));
  const sy=H-(m?785:431);
  rect(0,sy,W,H-sy,grad(0,sy,0,H,[0,'#02081a00'],[.76,'#03071676'],[1,'#030918df']));
 }
 function scene(){
  const same=version===s.version;
  if(!same){
   if(!prior||prior.phase!==n.phase||prior.route!==n.route)chapterStart=t-age;
   lastFocus=n.pair&&prior?.pair&&n.pair.join()===prior.pair.join()&&n.focus!==prior.focus?prior.focus:-1;
   transition=fx.motion&&prior&&(prior.view!==n.view||prior.phase!==n.phase||prior.route!==n.route||prior.view==='solo'&&prior.focus!==n.focus);
   if(transition&&lens.width===canvas.width&&lens.height===canvas.height){
    old.width=lens.width;old.height=lens.height;old.getContext('2d').drawImage(lens,0,0)
   }else transition=false;
   version=s.version;prior=n
  }
  shot();
  if(lens.width!==canvas.width||lens.height!==canvas.height){
   lens.width=canvas.width;lens.height=canvas.height;transition=false
  }
  if(fx.motion)lens.getContext('2d').drawImage(canvas,0,0);
  if(transition&&age<.45&&fx.motion){
   const q=S(age,0,.45);
   a(1-q,()=>c.drawImage(old,-W*.015*q,0,W*(1+.03*q),H));
   const x=(W+240)*q-120;
   a(.55*sin(PI*q),()=>{light(x,Y,380,H,ice,.52);line(x+88,0,x-88,H,white+'9a',2)})
  }
 }

 // The negatives are regenerated on demand. Only the route lives in storage.
 const frames=new Map();
 function negative(entry){
  const id=Vault.idOf(entry),key=id+'/'+fx.focus+fx.glow;
  if(frames.has(key)){
    const cached=frames.get(key);frames.delete(key);frames.set(key,cached);return cached
  }
  const safe=[c,W,H,X,Y,m,s,fx,n,t,age,hue];
  let img;
  try{
    img=surface(896,504);c=img.getContext('2d');
    c.setTransform(.56,0,0,.56,0,0);
    W=1600;H=900;X=800;Y=450;m=false;
    s={...s,path:entry.path,px:0,py:0,hidden:true,over:false,seen:999,wait:1};
    fx={...fx,motion:0};n=node(s);t=2;age=3;hue=cast[n.who].color;
    shot()
  }catch{img=null}
  finally{[c,W,H,X,Y,m,s,fx,n,t,age,hue]=safe}
  if(frames.size>=12)frames.delete(frames.keys().next().value);
  frames.set(key,img);return img
 }
 function printFrame(entry,x,y,w,h,zoom=1){
  const img=negative(entry);
  if(img){
   const z=max(w/img.width,h/img.height)*zoom,iw=w/z,ih=h/z;
   c.drawImage(img,(img.width-iw)*.5,(img.height-ih)*.32,iw,ih,x,y,w,h)
  }else{
   rect(x,y,w,h,'#10233a');emblem(x+w/2,y+h/2,.68)
  }
 }
 function fitLine(str,x,y,w,sz,col=white,font=jp,sp=1,wt=600){
  c.font=wt+' '+sz+'px '+font;
  const width=c.measureText(str).width+str.length*sp;
  if(width>w*1.17){
   while(str.length&&c.measureText(str+'…').width+str.length*sp>w)str=str.slice(0,-1);
   str+='…'
  }
  txt(str,x,y,sz*max(.855,min(1,w/max(1,width))),col,font,sp,'left',wt)
 }
 function orbit(){
   rect(0,0,W,H,grad(0,0,W*.85,H,[0,'#102638'],[.42,'#06101f'],[1,'#020713']));
   light(184,257,710,610,'#367ac1',.32);
   light(.95*W,.63*H,700,700,'#3864a9',.21);
   for(let j=0;j<3;j++){
    const r=(m?620:820)+j*19,xx=X*.46,yy=H*.73;
    dot(xx,yy,r,ice+(j===1?'19':'0d'),1.25);
    if(j===1)for(let i=0;i<220;i++){
     const rot=i*TAU/220+t*.012,dx=cos(rot),dy=sin(rot),k=i%5===0?13:5;
     line(xx+r*dx,yy+r*dy,xx+(r+k)*dx,yy+(r+k)*dy,ice+'32')
    }
   }
   for(const [u,v,r,z] of dust){
    const x=W*u,y=H*((1+v-(t*.008*z)%1)%1);
    if(z>.8)star(x,y,2.9,opacity(gold,.32+.27*sin(t+100*v)));
    else dot(x,y,.6+r,ice+'65')
   }
 }
 function archiveTop(v,saveMode){
  const left=m?38:64,y=m?68:56,by=m?134:103;
  emblem(left+30,y,m?1.06:.9);
  txt('ASTER',left+85,y-(m?16:13),m?30:25,white,eng,5.8);
  txt('CHECKPOINT',left+86,y+16,m?16:14,gold,mono,m?5.1:4.2);
  if(!m){
    line(322,36,306,78,ice+'72',1.2);
    txt(E.title,344,y,19,fog,jp,2)
  }
  const x0=m?334:845,b=m?156:197;
  for(let [i,k] of ['save','load'].entries()){
    if(v.origin==='title'&&!i)continue;
    const active=(i===0)===saveMode,bx=x0+b*i,cx=bx+b*.5;
    const col=active?gold:hot===k?white:fog;
    if(active){
     rect(bx,y-37,b,by-y+37,grad(bx,y-37,bx,by,[0,gold+'00'],[1,gold+'24']));
     line(bx,by,bx+b,by,gold,3);flare(cx,by,b*.76,gold,.48)
    }
    txt(i?'ロード':'セーブ',cx,y-8,m?30:23,col,jp,2,'center');
    txt(k.toUpperCase(),cx,y+(m?27:21),m?18:14,col,mono,3,'center');
    hit(k,i?'ロード':'セーブ',bx,y-42,b,by-y+42)
  }
  if(!m){
   icon('mute',1298,y,1.15,hot==='mute'?gold:white);hit('mute',s.muted?'音をオンにする':'消音する',1261,y-34,74,68)
  }
  button('resume',v.origin==='title'?'タイトルへ':v.origin==='pause'?'メニューへ':'会話へ  ›',W-left-(m?186:173),y-(m?38:29),m?186:173,m?76:58,false,ice,m?28:20);
  line(left,by,W-left,by,ice+'55');
  diamond(left,by,4,gold);cross(W-left,by,5,ice);
 }
 function reel(v,x,y,w,h,i,entry){
  const V=Vault,id='slot'+i,sel=v.sel===i,point=hot===id;
  const col=sel?gold:point?ice:'#819db6',badge=V.slot(v,i),p=entry&&V.info(entry);
  const u=fx.motion?S(min(v.turn,v.phase+.08),.022*i,.235+.022*i):1;
  const ft=m?min(h*.34,70):55,sh=h-ft;
  const slide=fx.motion?(1-u)*24*v.dir:0;
  const draw=()=>{
    const poly=bevel(0,0,w,h,14);
    clip(poly,()=>{
      rect(0,0,w,h,sel?'#24252c':'#0e1b2b');
      if(p){
       printFrame(entry,0,0,w,sh,1.015);
       rect(0,0,w,sh,grad(0,0,0,sh,[0,'#01091668'],[.42,'#01091600'],[1,'#020d2242']));
       if(!sel&&!point)rect(0,0,w,sh,'#08142c22');
       line(0,sh,w,sh,sel?gold:ice+'88');
       rect(0,sh,5,ft,p.col);
       fitLine(p.title,17,sh+ft*.49,w-(m?119:111),m?26:21,white,jp,1.25,700);
       txt(p.time,w-15,sh+ft*.5,m?23:18.5,sel?gold:fog,mono,0,'right');
       const short=p.n.view==='pick'||p.n.view==='duo'||p.n.view==='coffee';
       const tag=entry.lock?'保護中':v.page===7?(p.n.choice?'選択肢':'SCENE  '+num(p.n.phase+1)):V.date(entry.stamp).slice(-5);
       const tw=(entry.lock?3:v.page===7?5:3.7)*(m?23:18);
       const dy=short?sh-(m?44:36):10;
       rect(w-tw-10,dy,tw,m?36:29,'#020814bf');
       txt(tag,w-tw*.5-10,dy+(m?18:15),entry.lock||p.n.choice&&v.page===7?(m?20:16):(m?18:14.5),entry.lock?gold:white,v.page===7||entry.lock?jp:mono,.3,'center');
      }else{
       for(let j=0;j<7;j++)line(w-57+j*13,h-5,w-36+j*13,h-26,col+'45',1.5);
       cross(w/2,h*.408,16,col,2);dot(w/2,h*.408,26,col+'57',1.3);
       txt('NO DATA',w/2,h*.74,m?24:18,col,mono,3,'center')
      }
      const by=p&&['pick','duo','coffee'].includes(p.n.view)?sh-(m?45:37):0;
      path([[0,by],[98,by],[85,by+(m?45:37)],[0,by+(m?45:37)]],sel?gold:'#06111fee');
      txt(badge,45,by+(m?23:19),m?23:19,sel?ink:white,mono,1.4,'center');
      if(sel&&entry&&v.flash>0&&badge===v.mark){
       let r=h*M(-.12,1.4,S(1-v.flash,.4,1));
       rect(0,r-64,w,65,grad(0,r-64,0,r,[0,gold+'00'],[1,gold+'77']));line(0,r,w,r,white,2.6);flare(w*.5,r,w,gold,.67)
      }
    });
    path(poly,col+(sel?'ff':point?'cc':'70'),sel?2.5:1.3,true);
    if(sel){
      path([[w-40,h+5],[w-11,h+5],[w+5,h-11],[w+5,h-38]],gold,3);
      flare(w*.8+sin(t*1.4)*32,0,94,gold,.77);star(w-4,h-4,6,gold)
    }
  };
  a(.12+.88*u,()=>at(x+slide,y,draw));
  hit(id,badge+'　'+(p?p.title+'　'+p.time+(entry.lock?'　保護中':''):'空き')+(sel?'　選択中':''),x,y,w,h)
 }
 function shelfGrid(v,x,py,gy,bottom,w){
   const V=Vault,manual=v.mode==='save',ph=m?82:58;
   const sizes=[70,70,70,70,70,116,128,128],mul=w/(v.story&&!manual?594:722);
   let left=x;
   for(const [i,str] of V.labels.entries()){
     if(manual&&i>4||v.story&&i===7)break;
     const width=sizes[i]*mul,active=v.page===i,id='page'+i;
     const col=active?ice:hot===id?white:fog;
     if(active){
      path(bevel(left+2,py,width-4,ph,9),ice+'23');line(left+2,py+ph,left+width-2,py+ph,ice,2.6);
      diamond(left+width/2,py+ph,4.6,white);light(left+width/2,py+ph,95,21,ice,.44)
     }else if(i!==0)line(left,py+.29*ph,left,py+.71*ph,ice+'42');
     txt(str,left+width/2,py+ph/2,m?(i<5?30:25):(i<5?23:19),col,i<5?mono:i===7?jp:eng,1,'center');
     hit(id,i<5?'ページ '+str:str,left,py,width,ph);left+=width
   }
   if(manual){
    txt(V.two(V.occupied(v))+' / 30',left+(m?85:72),py+ph/2,m?23:19,fog,mono,.6,'center');
    button('quick','Q.SAVE',x+w-(m?204:176),py,m?204:176,ph,false,ice,m?25:19)
   }
   const gap=m?19:20,cw=(w-gap)/2,ch=(bottom-gy-gap*2)/3;
   V.list(v).forEach((entry,i)=>reel(v,x+i%2*(cw+gap),gy+floor(i/2)*(ch+gap),cw,ch,i,entry))
 }
 function hero(v,entry,x,y,w,h){
  const V=Vault,saveMode=v.mode==='save',p=V.info(entry),col=p.col;
  const u=fx.motion?S(v.glide,0,.34):1,pts=bevel(x,y,w,h,22),bottom=y+h;
  clip(pts,()=>{
   if(v.prev&&!saveMode&&u<1)printFrame(v.prev,x,y,w,h);
   a(!v.prev||saveMode?1:u,()=>printFrame(entry,x,y,w,h,1+.028*(1-u)));
   rect(x,y,w,h,grad(x,y,x,bottom,[0,'#01091652'],[.38,'#01091600'],[.58,'#0109162a'],[1,'#02091afb']));
   const code=saveMode?'NOW':V.current(v)?V.slot(v):'NOW';
   path([[x,y],[x+131,y],[x+111,y+49],[x,y+49]],gold);
   txt(code,x+61,y+25,25,ink,mono,2,'center');
   const en=p.n.route!=null&&p.n.phase===2?cast[p.n.route].en:phases[p.n.phase][1];
   txt(en,x+32,bottom-92,m?22:17,col,bar,3);
   title(p.title,x+29,bottom-45,m?49:43,white,serif,3,600,saveMode?1:v.step+.07);
   txt(p.place,x+w-30,bottom-43,m?25:20,white,jp,2,'right');
   if(!saveMode&&u<1){
    const dx=x+w*u;
    rect(dx-114,y,115,h,grad(dx-114,0,dx,0,[0,ice+'00'],[1,ice+'35']));line(dx,y,dx,bottom,ice+'df',2)
   }
  });
  path(pts,gold+'aa',1.6,true);
  path([[x-6,y+57],[x-6,y+20],[x+20,y-6],[x+80,y-6]],gold,2.6);
  path([[x+w+6,bottom-63],[x+w+6,bottom-20],[x+w-20,bottom+6],[x+w-74,bottom+6]],gold,2.6);
  flare(x+w*.25+sin(t)*37,bottom,126,gold,.6);
  for(let i=0;i<9;i++)line(x+w-94+i*8,y-4,x+w-89+i*8,y-12,i<3?gold:gold+'66',2);
  const qy=bottom+(m?44:36);
  const speaker=p.name,ls=m?23:19,sw=ls*speaker.length+29;
  path(bevel(x,qy-18,sw,36,7),col+'1b');
  txt(speaker,x+sw*.5,qy,ls,col,jp,1,'center');
  fitLine(p.line,x+sw+16,qy,w-sw-16,m?28:22,white,serif,.6,500);
  const y0=bottom+(m?112:91),l=x+48,r=x+w-48,pct=p.n.phase/3;
  const lineEnd=M(l,r,pct);
  line(l,y0,r,y0,fog+'46');line(l,y0,lineEnd,y0,gold,2);
  for(let j=0;j<=60;j++){
   const xx=M(l,r,j/60),k=j%5===0?5:2;
   if(j%20)line(xx,y0-k,xx,y0+k,j/60<pct?gold+'8d':ice+'43')
  }
  for(let j=0;j<4;j++){
   const xx=M(l,r,j/3),now=p.n.phase===j;
   diamond(xx,y0,now?10:6,ink);
   diamond(xx,y0,now?11:6,j<=p.n.phase?gold:fog,2);
   if(now){
    diamond(xx,y0,5,white);flare(xx,y0,89,gold,.9);
    dot(xx,y0,17+sin(3*t)*2,gold+'7a',1.15)
   }
   txt(phases[j][3],xx,y0+(m?36:29),m?24:18,now?gold:fog,mono,1,'center')
  }
 }
 function archiveScreen(v){
  const V=Vault,record=V.current(v),saveMode=v.mode==='save',live=V.capture(s);
  const entry=saveMode||!record?live:record;
  const x=m?38:64,w=m?824:678,y=m?259:214,h=m?K(340+(H-1500)*.27,340,462):374;
  const gy=y+h,ty=m?194:156,by=gy+(m?184:158),bh=m?84:65;
  orbit();archiveTop(v,saveMode);
  title(saveMode?'SAVE DATA':'LOAD DATA',x-2,ty,m?77:73,white,bar,2.7,700,v.phase+.045);
  const kind=saveMode?'現在のシーン':!record?'空きスロット':v.page===7?'体験用データ':V.date(record.stamp);
  const infoX=x+w;
  txt(kind,infoX,ty+(m?5:4),m?25:19.5,v.page===7?gold:ice,record&&v.page!==7&&!saveMode?mono:jp,1.6,'right');
  const edge=infoX-kind.length*(m?27:22)-27;
  if(edge>x+360){
   line(x+340,ty+3,edge,ty+3,ice+'45');diamond(edge,ty+3,4,ice)
  }
  hero(v,entry,x,y,w,h);
  const tools=v.page<5&&record,aw=tools?(m?462:383):w;
  const disabled=saveMode?record?.lock:!record;
  const label=saveMode?(record?.lock?'保護中':record?'ここに上書き':'ここにセーブ'):record?'ここから再開':'データなし';
  const poly=bevel(x,by,aw,bh,13);
  path(poly,disabled?'#182638':grad(x,by,x+aw,by,[0,'#e6b974'],[.5,hot==='primary'?white:'#ffeabf'],[1,'#edc581']));
  const col=disabled?fog:ink;
  txt(label,x+aw*.5,by+bh/2,m?30:24,col,jp,2.7,'center');
  if(!disabled){
    const xx=x+aw-49+4*sin(t*2),yy=by+bh*.5;
    path([[xx-21,yy],[xx+11,yy],[xx,yy-11]],ink,2.5);
    for(let j=0;j<6;j++)line(x+23+j*7,yy+9,x+32+j*7,yy-9,ink+(j<3?'c2':'45'),2);
    hit('primary',label,x,by,aw,bh)
  }
  if(tools){
    const size=(w-aw-26)/2;
    button('lock',record.lock?'保護解除':'保護',x+aw+13,by,record.lock?2*size+13:size,bh,false,record.lock?gold:ice,m?26:20);
    if(!record.lock)button('delete','削除',x+w-size,by,size,bh,false,rose,m?26:20)
  }
  const top=m?by+bh+28:131;
  shelfGrid(v,m?x:790,top,m?top+107:214,m?H-87:807,m?w:746);
  const fy=H-(m?42:43);
  line(x,fy-27,W-x,fy-27,ice+'45');
  const notice=v.session?'この画面を閉じるまで記録します':saveMode?'保存先を選択':v.page===7?'体験用の記録は読み取り専用です':v.page>=5?'新しい順に6件を記録':'再開する記録を選択';
  diamond(x+7,fy,6,gold,1.8);
  txt(notice,x+29,fy,m?23:18,v.session?rose:fog,jp,1.3);
  if(!m){
   txt(v.origin==='title'?'PGUP / PGDN      ESC   BACK':'F5   Q.SAVE      F9   Q.LOAD      PGUP / PGDN      ESC   BACK',W-x,fy,15.5,fog,mono,1.4,'right')
  }else{
   icon('mute',W-75,fy,1.45,hot==='mute'?gold:white);hit('mute',s.muted?'音をオンにする':'消音する',W-126,H-85,102,84)
  }
  if(v.flash>0&&v.mark===V.slot(v)&&!v.modal&&fx.motion){
    const x0=m?x:790,y0=m?top+107:214,gw=m?w:746,sp=m?19:20;
    const cw=(gw-sp)/2,ch=((m?H-87:807)-y0-2*sp)/3;
    const xx=x0+v.sel%2*(cw+sp),yy=y0+floor(v.sel/2)*(ch+sp);
    const from=m?[x+w*.5,gy]:[x+w,y+h*.52],to=m?[xx+cw*.5,yy]:[xx,yy+ch*.5];
    const ctrl=m?[from[0],to[1]-65]:[from[0]+16,to[1]];
    const pos=u=>[0,1].map(i=>M(M(from[i],ctrl[i],u),M(ctrl[i],to[i],u),u));
    const u=S(1-v.flash,0,.53);
    a(1-S(1-v.flash,.55,.93),()=>{
      for(let j=0;j<19;j++){
        const k=u-j*.021;
        if(k>0)path([pos(max(0,k-.021)),pos(k)],opacity(gold,1-j/19),2.4)
      }
      const [dx,dy]=pos(u);flare(dx,dy,119,gold,.86);star(dx,dy,8,white)
    })
  }
  if(v.timer>0&&!v.modal){
    const tw=m?602:477,b=by-2;
    a(K(v.timer*5),()=>{
     path(bevel(x+w*.5-tw*.5,b-59,tw,56,10),'#061426fa');
     txt(v.toast,x+w*.5,b-31,m?25:20,gold,jp,1,'center')
    })
  }
  if(v.modal){
    hits=[];const del=v.modal==='delete',writing=v.modal==='save';
    const w0=m?802:743,h0=m?582:480,x0=X-w0/2,y0=Y-h0/2,brand=del?rose:gold;
    rect(0,0,W,H,opacity('#01050f',fx.motion?.48+.33*S(v.phase,0,.16):.81));const border=bevel(x0,y0,w0,h0,24);
    path(border,'#0a1728');path(border,brand+'b9',1.8,true);
    line(x0+35,y0,x0+w0-35,y0,brand,3);flare(X,y0,185,brand,.7);
    const key=del?'DELETE':writing?(record?'OVERWRITE':'SAVE'):v.modal==='quickLoad'?'QUICK LOAD':'LOAD';
    const question=del?'この記録を削除しますか？':writing?(record?'ここに上書きしますか？':'ここにセーブしますか？'):'この記録から再開しますか？';
    txt(key+'   /   '+V.slot(v),X,y0+55,m?36:31,brand,bar,4,'center');
    txt(question,X,y0+116,m?39:33,white,jp,2,'center');
    const item=record||entry,q=V.info(item),mx=x0+44,my=y0+(m?183:158);
    printFrame(item,mx,my,222,125);
    four(mx+111,my+62.5,230,133,14,brand);
    txt(q.title,mx+253,my+19,m?33:28,white,serif,1.6);
    txt(q.place+'   /   '+q.time,mx+253,my+67,m?24:21,ice,jp,1);
    txt(v.page===7?'体験用データ':V.date(item.stamp),mx+253,my+106,m?22:18,fog,v.page===7?jp:mono,1);
    const msg=del?'削除すると元に戻せません':writing?(record?'上書き後　'+V.info(live).title:'この台詞から読み直せます'):'保存していない進行は失われます';
    txt(msg,X,y0+h0-(m?181:143),m?27:21,del?rose:fog,jp,1.1,'center');
    const cw=(w0-108)/2,cy=y0+h0-(m?131:104);
    button('cancel','キャンセル',mx,cy,cw,m?89:68);
    button('accept',del?'削除する':writing?(record?'上書きする':'セーブする'):'再開する',mx+cw+20,cy,cw,m?89:68,true,brand)
  }
  if(v.fly){
    hits=[];const u=S(v.fly.elapsed,0,.46);
    rect(0,0,W,H,opacity(ink,u));
    printFrame(v.fly.entry,M(x,0,u),M(y,0,u),M(w,W,u),M(h,H,u),1+.035*sin(PI*u));
    flare(X,M(y+h,H,u),W*.6,gold,sin(PI*u))
  }
 }

 // NEXUS shares the camera, fonts and interaction plane with the novel player.
 // Single-person plates are portraits until that route's event has actually appeared.
 const covers=['aster',...cast.slice(0,3).map(p=>p.id)];
 function portrait(i,x,y,w,h,scale=1){
  const pic=art[cast[i].id+'-portrait'],f=faces[i],k=scale*w/pic.width;
  c.drawImage(pic,x+w*.5-f.x*k,y+h*.41-(f.eye[1]+f.eye[3]/2)*k,pic.width*k,pic.height*k)
 }
 const palette=['','#76eeff','#ff94b2','#ffc27a','#c0acff'];
 function dial(cx,cy,r,col){
  at(cx,cy,()=>{
   for(const radius of [r,r+9,r-35,r-48])dot(0,0,radius,col+'35',1.05);
   for(let j=0;j<120;j++){
    const ang=j*TAU/120;
    const len=j%10===0?22:j%5===0?12:4,cs=cos(ang),sn=sin(ang);
    line(cs*(r-4),sn*(r-4),cs*(r-4-len),sn*(r-4-len),j%10===0?col+'b9':col+'55',j%10===0?2:1);
    if(!(j%10))diamond(cs*(r+9),sn*(r+9),3,col+'a1')
   }
   at(0,0,()=>{
    dot(0,0,r-35,col+'98',1.8,-1,.8);dot(0,0,r-35,col+'9b',2.4,1.7,2.1);
    star(r-35,0,7,col);flare(r-35,0,50,col,.55)
   },1,1,t*.083-1.12);
   at(0,0,()=>{dot(0,0,r+34,col+'67',1.8,0,TAU);star(r+34,0,8,gold)},1.52,.29,-.41)
  })
 }
 function keyArt(h,j){
   const asset=art[covers[j]],motion=fx.motion?fx.parallax/35:0;
   if(!j){
    const iw=(m?1170:1640)*(1+motion*.008*sin(t*.29)),ih=asset.height*iw/asset.width;
    const x=(m?W-iw+30:(W-iw)/2)+motion*(4*cos(t*.2)-h.px*9);
    c.drawImage(asset,x,m?H*.055:-4,iw,ih);
    if(m)rect(0,H*.055-1,W,120,grad(0,H*.055,0,H*.055+120,[0,'#03112c'],[1,'#03112c00']));
    return
   }
   if(!Keeps.library(s).cg[j-1]){
     cover(routes[j-1].bg,X,Y,.5,.5,1.06,.77);
     const col=cast[j-1].color;
     light(m?X:1060,348,654,612,col,.38);
     actor(j-1,(m?X:1060)-h.px*13*motion,m?H*.19:288,m?.93:1.1,1,0);
     return
   }
   const w=m?W:1254,hh=m?H*.498:888,centre=m?W*.50:W-532;
   const scale=max(w/asset.width,hh/asset.height)*(1+motion*(.024+.009*sin(t*.32)));
   const sw=asset.width*scale,sh=asset.height*scale;
   const eye=j?cast[j-1].eye:[.502,.258];
   const x=m?K(centre-eye[0]*sw,W-sw,0):j?min(W-sw,1100-sw*eye[0]):centre-sw*.5;
   const y=m?min(0,H*.18-sh*eye[1]):min(0,290-eye[1]*sh);
   c.drawImage(asset,x+motion*(4*cos(t*.29)-h.px*20),y-6+motion*(5*sin(t*.38)-h.py*10),sw,sh)
 }
 function plates(h,col){
  const lib=Keeps.library(s);
  const w=m?151:119,height=m?78:58,gap=m?16:13;
  const x=m?(W-4*w-3*gap)/2:W-60-4*w-3*gap,by=m?H*.484:H-109;
  for(let i=0;i<4;i++){
   const k=i===h.plate,id='plate'+i,b=x+(w+gap)*i,p=bevel(b,by,w,height,8);
   const u=art[covers[i]],v=i?cast[i-1].eye:[.50,.258],scale=w/u.width;
   clip(p,()=>{
    rect(b,by,w,height,'#081b38');
    if(i&&!lib.cg[i-1])portrait(i-1,b,by,w,height,1.24);
    else if(!i)c.drawImage(u,b-.275*w,by,w*1.275,u.height*scale*1.275);
    else c.drawImage(u,b,by+height*.39-u.height*scale*v[1],w,u.height*scale);
    if(!k&&hot!==id)rect(b,by,w,height,'#05142d70')
   });
   path(p,k?col:hot===id?white:'#a1c0de91',k?2:1.3,true);
   if(k){line(b,by+height+6,b+w-12,by+height+6,col,2);flare(b+w*.39,by+height+6,63,col,.88)}
   hit(id,'タイトルの絵　'+(i?cast[i-1].name:'夜明けの三人'),b-5,by-8,w+10,height+18)
  }
  if(!m){
   txt('KEY VISUAL',x-27,by+14,13.5,white,mono,2,'right');
   txt(num(h.plate+1)+'  /  04',x-26,by+43,19,col,mono,1.2,'right')
  }
 }
 function home(h){
  const pause=h.page==='pause',tone=palette[fx.theme]||[gold,'#ffafbd',ice,'#ffd091'][h.plate];
  t=h.time;const x=m?48:76,y=m?79:59,dy=m?H*.414:212;
  if(pause){
   shot();
   rect(0,0,W,H,'#01081952')
  }else{
   rect(0,0,W,H,'#03112c');
   if(h.previous!==null&&h.blend<1)keyArt(h,h.previous);
   a(h.previous===null?1:S(h.blend),()=>keyArt(h,h.plate));
   if(h.blend<1)flare(W*(1-h.blend),H*.39,470,tone,.44*sin(h.blend*PI))
  }
  if(m){
   rect(0,0,W,H,grad(0,0,0,H,[0,'#020819da'],[.12,'#010a1800'],[.263,'#010b1900'],[.412,'#020c23d7'],[.492,'#040b1a'],[1,'#020717']));
   light(358,H*.66,835,650,'#3175db',.16)
  }else{
   rect(0,0,W,H,grad(0,0,W,0,[0,'#040b1b'],[.147,'#060e20e3'],[.269,'#040e20a9'],[.344,'#0711274e'],[.405,'#0912230a'],[.66,'#030a1500'],[1,'#030a150c']));
   rect(0,0,W,H,grad(0,0,0,H,[0,'#0107169f'],[.16,'#01061100'],[.64,'#02091800'],[.89,'#04112cb0'],[1,'#010618fc']));
   light(283,285,550,650,'#1e6fc3',.26);
   a(.51,()=>dial(239,299,332,tone));
   line(43,96,43,H-86,ice+'49');diamond(43,101,4,gold);cross(43,H-86,5,ice)
  }
  if(m)a(.45,()=>dial(X-183,dy,253,tone));
  for(let [u,v,r,b] of dust){
   if(b>fx.particles/65)continue;
   const yy=((v+1-(t*.013*b)%1)%1)*H;
   if((m&&yy<H*.34)||(!m&&u>.41&&yy<H*.57))continue;
   const op=.54+.33*sin(u*65+t*1.7);
   star(u*W,yy,1.5+r*2,opacity(tone,op));if(r>.7)light(u*W,yy,14,14,tone,op*.56)
  }
  emblem(x+25,y,m?1.2:.91);
  txt('FIRST DAWN',x+(m?85:72),y,m?29:23,white,bar,4);
  if(!m){line(348,y-17,336,y+17,tone+'83',1.2);txt('ASTER    /    15',362,y,15,tone,mono,2.8)}
  for(const [j,id] of ['mute','fs'].entries()){
    const cx=W-(m?199:163)+(m?111:84)*j;
    dot(cx,y,m?42:30,'#051124aa');dot(cx,y,m?42:30,hot===id?tone:white+'61',1.35);
    icon(id,cx,y,m?1.76:1.25,hot===id?tone:white);
    hit(id,j?'全画面切替':s.muted?'音をオンにする':'消音する',cx-(m?53:39),y-(m?52:39),m?106:78,m?104:78)
  }
  const record=Keeps.library(s);
  const labels=Nexus.rows(h),left=m?75:x,bw=m?750:493;
  if(!pause){
   const xx=m?X-255:x+3;
   title('ASTER',xx,dy-(m?46:18),m?118:116,white,'Georgia,"Times New Roman",serif',m?24:23,400,h.age+.04);
   const sy=dy+(m?44:70);
   const extra=m?9:10;
   title(E.title,xx+(m?33:4),sy,m?47:43,white,serif,extra,600,h.age+.035);
   line(xx,sy-44,xx+455,sy-44,grad(xx,0,xx+455,0,[0,tone+'00'],[.48,tone],[1,tone+'00']),1.2);
   flare(xx+190+56*sin(.61*t),sy-44,182,tone,.96);star(xx+190+56*sin(.61*t),sy-44,10,white);
   if(!m)txt(E.phases[0][1].split('').join('  '),xx+8,sy+55,14,tone,mono,2.72);
   plates(h,tone)
  }else{
   title('PAUSE',left,dy-31,85,white,bar,8,700,h.age+.1);
   txt('SCENE  '+num(n.phase+1)+'   /   '+phases[n.phase][3],left+3,dy+43,m?24:17,gold,mono,2);
   txt(n.phase===2?routes[n.route].chapter:phases[n.phase][0],left+3,dy+91,m?37:29,white,serif,3);
  }
  const top=m?pause?dy+147:H*.484+118:pause?333:377;
  const gap=m?(H-top-123)/labels.length:pause?58:62;
  const height=min(m?108:60,gap-(m?10:8));
  for(let [j,id] of labels.entries()){
    const [jpLabel,en]=Nexus.options[id],sel=h.cursor===j,deny=Nexus.disabled(h,id);
    const cy=top+j*gap+height/2,ly=cy-height/2;
    const enter=fx.motion&&fx.kinetic?S(h.age+.145,j*.036,.29+j*.036):1;
    const xx=left-21*(1-enter),ink2=sel?'#09142a':white;
    a((deny?.43:1)*(.36+.64*enter),()=>{
     if(sel){
       const u=fx.motion?S(h.stamp,0,.27):1;
       path([[xx,ly],[xx+bw,ly],[xx+bw-25,ly+height],[xx,ly+height]],grad(xx,0,xx+bw,0,[0,tone],[.59,'#fff8e8'],[1,tone]));
       rect(xx-8,ly,3,height,white);flare(xx+bw*(.22+.58*u),ly,119,tone,.72);
       for(let i=0;i<3;i++)line(xx+bw-1+i*7,ly+height,xx+bw+23+i*7,ly,tone,1.65)
     }else{
       rect(xx,ly,bw,height,grad(xx,0,xx+bw,0,[0,'#23436371'],[.91,'#070c20b7'],[1,'#070c2000']));
       line(xx,ly+height,xx+bw-19,ly+height,white+'3a',1)
     }
     const l=xx+(m?46:35);
     txt(num(j+1),l,cy,m?23:16,sel?ink2:tone,mono,1,'center');
     line(l+(m?43:29),cy-11,l+(m?36:23),cy+11,sel?'#07122173':white+'68',1.3);
     txt(jpLabel,xx+(m?115:89),cy,m?33:24,ink2,jp,m?4:2.9);
     const counter=id==='cg'?record.cg.filter(Boolean).length+' / 4':id==='memory'?(record.complete?'EX':record.memory.filter(Boolean).length+' / 6'):'';
     if(counter)txt(counter,xx+bw-(m?235:179),cy,m?22:16,sel?ink2:tone,mono,.7,'right');
     txt(en,xx+bw-(m?86:68),cy,m?21:15,sel?ink2:fog,mono,1.6,'right');
     if(sel)diamond(xx+bw-39,cy,6,ink2,1.7)
    });
    if(!deny)hit(id,jpLabel,left,ly,bw,height+3)
  }
  const fy=H-(m?54:44);
  const count=Player.endings(s).length;
  txt('ENDINGS',left,fy,m?20:15.5,fog,mono,2);
  txt(num(count)+' / 06',left+(m?129:104),fy,m?22:16.5,tone,mono,1);
  for(let i=0;i<6;i++){
   const xx=left+(m?297:215)+i*(m?34:25),col=cast[floor(i/2)].color;
   if(record.memory[i]){star(xx,fy,m?11:7,col);light(xx,fy,30,30,col,.52)}
   else diamond(xx,fy,m?8:5.8,col+'91',1.35)
  }
  txt('v0.1.0',left+bw-17,fy,m?20:14.5,fog,mono,1.2,'right');
  if(h.modal){
   hits=[];const fresh=h.modal==='new',w=750,l=X-w/2,q=Y-180;
   rect(0,0,W,H,'#020611c9');const pts=bevel(l,q,w,360,21);path(pts,'#0a182d');path(pts,gold,1.7,true);
   flare(X,q,220,tone,.7);
   txt(fresh?'NEW GAME':'RETURN TO TITLE',X,q+62,31,gold,bar,4,'center');
   txt(fresh?'最初から読みますか？':'タイトルに戻りますか？',X,q+133,m?38:32,white,jp,1.8,'center');
   txt(fresh?'「つづきから」の位置が変わります。セーブは残ります。':'今の台詞から「つづきから」で再開できます。',X,q+200,m?23:20,fog,jp,.5,'center');
   button('no','キャンセル',l+42,q+252,313,71);
   button('yes',fresh?'はじめる':'タイトルに戻る',l+395,q+252,313,71,true,gold)
  }
 }

 // CHRONICLE. A cached polar survey carries thin projected traces. Control positions stay fixed.
 let water=null;
 function survey(){
  if(water)return water;
  water=surface(1632,1020);
  const q=c;c=water.getContext('2d');c.scale(1.2,1.2);
  let r=541;const rnd=()=>((r=(r*1664525+1013904223)>>>0)/4294967296);
  const tint='#70c5ff',w=1360;
  // Perspective projection of a time grid and the curved wavefront of the recording.
  function point(x,z,amp=0){
   const p=670/(z+750);
   return [563+x*p,39+(545-amp)*p-x*.067*p]
  }
  for(let j=-33;j<=33;j++){
   const col=opacity(tint,j%5?.11:.25);
   path([point(j*57,3800),point(j*57,-370)],col,.8)
  }
  for(let j=-5;j<56;j++){
   path([point(-2270,j*69),point(2170,j*69)],opacity(tint,j%5?.105:.28),.74);
   for(let i=-25;i<26;i++){
    const [x,y]=point(i*57,j*69);
    if(x<0||x>w||y>850)continue;
    if(i%5===0&&j%5===0)cross(x,y,3.2,'#b3ddfc90',.9);else rect(x,y,1.4,1.4,'#b4e2ff59')
   }
  }
  for(let j=0;j<45;j++){
   const zs=96+j*26;
   let p=[];
   for(let i=-140;i<137;i++){
    const x=i*12,h=99*sin(.006*x+zs*.003)+45*sin(.012*x-.007*zs)+26*cos(.026*x+.013*zs)+15*sin(.058*x-.009*zs);
    const [u,v]=point(x,zs,h);
    p.push([u,v]);if(rnd()<.08)rect(u,v,1.9,1.15,'#86cfff70')
   }
   path(p,opacity(tint,j%7?.078:.24),j%7?.82:1.45)
  }
  for(let i=0;i<1250;i++){
   const x=rnd()*w,y=rnd()*850,k=rnd();
   rect(x,y,.64+1.7*k,.65+k,'#d1ebff'+(28+floor(109*rnd())).toString(16));
   if(k>.982)star(x,y,k*3,'#d7ecff94')
  }
  at(435,462,()=>{
   for(let [i,r] of [122,153,198,372,391,397,548,627,648,803,836].entries()){
    dot(0,0,r,opacity(tint,i%3?.23:.41),.95);
    if(i%2)for(let a=0;a<180;a++){
      const ang=a*PI/90,L=a%5?5:16;
      line(cos(ang)*r,sin(ang)*r,cos(ang)*(r+L),sin(ang)*(r+L),opacity(tint,a%5?.38:.66),1.05)
    }
   }
  },1,.58,-.16);
  c=q;return water
 }
 function drawChart(h){
  const g=h.map,C=Chronicle,k=C.info(g,s),ix=g.index,r=k.r;
  t=g.t;
  const colors=['#ff839f','#62eaff','#ffb35d'],aqua='#78e9ff',dawn='#ffdd9f';
  const tint=i=>i===0?dawn:i===1?aqua:colors[C.branch(i)];
  const tone=tint(ix),drift=fx.motion?fx.parallax/35:0;
  const age=fx.motion?h.age:3,enter=S(age,0,.89),move=S(g.age,0,.49);
  const mapY=m?H*.328:448,spread=m?min(258,H*.143):209;
  const pos=[[116,mapY],[343,mapY]];
  for(let j=0;j<3;j++)pos.push([648,mapY+(j-1)*spread]);
  for(let j=0;j<6;j++)pos.push([933,mapY+(floor(j/2)-1)*spread+(j%2?1:-1)*spread*.234]);
  const sx=m?.84:1,ex=m?0:2;
  function target(i,nm,x,y,w,b){hit('node'+i,nm,ex+x*sx,y,w*sx,b)}
  const region=m?mapY+spread+136:803;
  const x0=m?0:1060,photoY=m?region+8:0;
  const shade=grad(0,0,0,H,[0,'#020916'],[.36,'#0a2043'],[.72,'#020e22'],[1,'#010819']);
  rect(0,0,W,H,shade);
  const bg=art.hall,by=mapY-405;
  a(.55,()=>c.drawImage(bg,-166,by,1560,850));
  rect(0,0,W,region,grad(0,0,0,region,[0,'#030916'],[.18,'#0611266b'],[.61,'#00041528'],[.91,'#02071b94'],[1,'#030a17']));
  const dx=h.px*drift,dy=h.py*drift;
  const z=m?1.18:1.04;
  a(.79,()=>c.drawImage(survey(),-112*sx+dx*27,mapY-450*z+dy*24,1360*sx,850*z),'lighter');
  light(342*sx,mapY,600,270,'#086ff6',.50);
  light(734*sx,mapY-spread,361,170,'#ff337c',.25);
  light(688*sx,mapY+spread,411,159,'#ff7d21',.19);
  // The upper edge of the deck refracts into a thin field of moving points.
  rect(0,0,1080*sx,mapY-200,grad(0,0,0,mapY-200,[0,'#030919b9'],[.45,'#03091987'],[1,'#03091900']));
  light(400*sx,mapY-249,562,106,'#0873ff',.3);
  for(let [u,v,b,f] of dust){
   if(f>fx.particles/55)continue;
   const x=u*1140*sx+dx*b*57,y=mapY+((v+1-t*.009*b%1)%1-.5)*673+dy*b*46;
   const col=y<mapY-114?colors[0]:y>mapY+108?colors[2]:aqua;
   if(b>.6)light(x,y,11,10,col,.38);
   star(x,y,1+2.5*b,opacity(white,.65+.24*sin(t*1.9+u*12)))
  }
  function poster(i){
    const item=C.info(g,s,i),j=item.r;
    const person=j>=0?j:i===1?1:0,subject=cast[person];
    const useCG=Keeps.library(s).cg[person];
    const pic=art[subject.id+(useCG?'':'-portrait')];
    const left=m?0:971,ww=W-left,hh=m?H-photoY:H;
    const pts=m?[[0,photoY+25],[W,photoY-3],[W,H],[0,H]]:[[1060,0],[1600,0],[1600,900],[976,900]];
    clip(pts,()=>{
     rect(left,photoY,ww,hh,'#040c21');
     if(!useCG){
      const img=art[['lounge','deck','hangar'][person]];
      c.drawImage(img,left-300,photoY,ww+600,hh);
      rect(left,photoY,ww,hh,'#06132964')
     }
     const destX=m?W*.692:1340,eyeY=photoY+(m?hh*.30:270);
     const [fx0,fy0]=useCG?subject.eye:[faces[person].x/pic.width,(faces[person].eye[1]+60)/pic.height];
     const iw=(useCG?(m?1440:1850):(m?784:986))*(1+drift*(.007*cos(t*.59)+.025*(1-move)));
     const ih=iw*pic.height/pic.width;
     const px=destX-iw*fx0-dx*15,py=min(photoY-4,eyeY-ih*fy0+dy*11);
     c.drawImage(pic,px,py,iw,ih);
     rect(left,photoY,ww,hh,grad(left,0,W,0,[0,'#030b1c'],[m?.32:.17,'#030b1c91'],[m?.62:.47,'#020b1a00'],[1,'#01061814']));
     rect(left,photoY,ww,hh,grad(0,photoY,0,photoY+hh,[0,'#000715bc'],[.2,'#02081705'],[.366,'#01071a00'],[.55,m?'#040c1e39':'#020b1adf'],[.77,'#030b1cf4'],[1,'#020812']));
     if(m)rect(left,photoY,ww,hh,grad(0,0,710,0,[0,'#020b20f1'],[.52,'#02091ae6'],[1,'#07132900']));
    })
  }
  if(move<1)poster(g.prev);
  a(move,()=>poster(ix));
  if(!m){
   line(1070,100,1003,812,grad(0,100,0,812,[0,tone+'00'],[.17,tone+'75'],[.79,tone+'b0'],[1,tone+'00']));
   const sy=130+607*((t*.094)%1);flare(1070-(sy-100)*.094,sy,66,tone,.65);
   if(move<1)flare(1321,151+move*457,352,tone,.82*sin(move*PI))
  }
  // Use the same routing function for the luminous stroke, dashed guide and travelling pulses.
  function trace(i){
   const parent=C.up(i),[x1,y1]=pos[parent],[x2,y2]=pos[i];
   const x=x1+(i>4?103:0),b=x2-(i>=2&&i<5?105:0),len=b-x;
   const my=i>1&&C.branch(i)===r,lead=my&&(ix===i||C.up(ix)===i)||i===1;
   const active=g.seen[i],col=tint(i),gain=lead?1:active?.87:.62;
   const end=S(age,.07+(i>=5?.38:i>=2?.18:0),i>=5?1.19:i>=2?.87:.55);
   const coord=(u,l=0)=>{
    const v=u*u*(3-2*u),en=sin(u*PI);
    return [x+len*(u+.067*sin(TAU*u)),M(y1,y2,v)+l*en]
   };
   const sample=(l,start,finish,step=28)=>{
    const pts=[];for(let j=0;j<=step;j++)pts.push(coord(M(start,finish,j/step),l));return pts
   };
   const center=sample(0,0,1);
   path(center,col+'38',1.4);
   if(!end)return;
   a(gain,()=>{
    const mid=sample(0,0,end);
    if(fx.glow){
     path(mid,col+'17',17);path(mid,col+'47',6)
    }
    for(const d of [-9,-5,6,11])path(sample(d,0,end),opacity(col,active?.46:.3),.92);
    if(!active&&!lead)save(()=>{c.setLineDash([6,5]);path(mid,col,1.8)});
    else path(mid,active?white:col,active?3.05:2);
    for(let j=0;j<5;j++){
      const u=(t*.25+j*.216+i*.074)%1;
      if(u>end)continue;
      const [px,py]=coord(u,j===0?0:sin(j*11)*9);
      if(!j||j===2){
        path(sample(0,max(0,u-.078),u,5),white,1.75);light(px,py,22,19,col,.75);
        if(!j)flare(px,py,37,col,.77)
      }
      dot(px,py,j?1.52:2.47,white)
    }
   })
  }
  const selected=ix;
  function chase(i){
   if(!fx.motion)return;
   let here=i,segments=[];
   while(here>0){segments.unshift(here);here=C.up(here)}
   const u=S(g.age,0,1.07)*segments.length;
   if(!segments.length||u>=segments.length)return;
   const d=segments[floor(u)],b=C.up(d),[x,y]=pos[b],[X1,Y1]=pos[d],f=u%1;
   const px=M(x+(d>4?103:0),X1-(d>=2&&d<5?105:0),f+.067*sin(TAU*f)),py=M(y,Y1,S(f));
   flare(px,py,140,tint(d),.95);light(px,py,66,65,tint(d),.65);
  }
  at(ex,0,()=>{
   for(let i=1;i<11;i++)trace(i);
   chase(ix);
   for(let i=0;i<2;i++){
    const [x,y]=pos[i],col=tint(i),lit=ix===i||hot==='node'+i,rad=i?48:41;
    const entered=g.seen[i];
    const nm=i?'通話選択':'プロローグ';
    if(lit)light(x,y,163,161,col,.33);
    if(i===selected){
     for(let d of [0,.5]){
      const phase=(t*.34+d)%1;
      dot(x,y,rad+18+phase*66,opacity(col,.43*(1-phase)),1.25)
     }
    }
    dot(x,y,rad+8,'#051126d9');
    for(let j=0;j<72;j++){
     const ang=j*TAU/72+sin(t*.29)*.13;
     const rr=rad+10,l=j%6?3:8;
     line(x+cos(ang)*rr,y+sin(ang)*rr,x+cos(ang)*(rr+l),y+sin(ang)*(rr+l),opacity(col,j%6?.59:.85),j%6?1:2)
    }
    dot(x,y,rad,col+'94',1.58);dot(x,y,rad-6,col+'42',1.2);
    at(x,y,()=>{
     for(let j=0;j<3;j++)dot(0,0,rad+3,col,2.5,j*TAU/3,j*TAU/3+.95);
     light(rad+3,0,28,25,col,.87);star(rad+3,0,7,white)
    },1,1,(i?-1:1)*t*.53);
    if(i){
     for(let j=0;j<13;j++){
      const l=3+abs(sin(17*j+t*1.1))*17*sin(PI*(j+1)/14);
      line(x-24+j*4,y-l,x-24+j*4,y+l,col,2.25)
     }
    }else emblem(x,y,.73);
    if(lit)four(x,y,rad*2+46,rad*2+46,14,white,2.1);
    txt(i?'04:56':'04:52',x,y-96,m?31:25,white,mono,1.3,'center');
    txt(nm,x,y+91,m?28:21,white,jp,2,'center');
    txt(i?'CHANNEL':'ORIGIN',x,y+123,m?18:14.5,col,mono,2.6,'center');
    target(i,nm,x-92,y-128,184,273)
   }
   for(let j=0;j<3;j++){
    const i=j+2,[x,y]=pos[i],col=colors[j],who=cast[j],w=m?285:266,b=m?143:125;
    const lit=ix===i||hot==='node'+i,raised=(lit?1.04:1);
    const show=S(age,j*.091+.13,j*.091+.57);
    at(x+15*(1-show),y,()=>{
     const shape=[[-w/2+20,-b/2],[w/2,-b/2],[w/2-20,b/2],[-w/2,b/2]];
     light(-20,0,254,b*1.03,col,lit?.39:.21);
     const face=art[who.id+'-portrait'],base=faces[j],off=j===1?10:0;
     clip(shape,()=>{
      rect(-w/2,-b/2,w,b,'#071021');
      const img=art[['lounge','deck','hangar'][j]];
      a(.66,()=>c.drawImage(img,-w/2,-b/2,w,b));
      const fw=m?441:391,scale=fw/face.width;
      c.drawImage(face,-base.x*scale-39,-(base.eye[1]+base.eye[3]/2)*scale-13+off,fw,face.height*scale);
      rect(-w/2,-b/2,w,b,grad(-w/2,0,w/2,0,[0,col+'33'],[.4,col+'00'],[1,'#070f26e0']));
      rect(-w/2,-b/2,w,b,grad(0,0,0,b/2,[0,'#01051103'],[1,'#010719ef']));
      if(show<1)rect(-w/2+w*show,-b/2,w,b,col)
     });
     path(shape,lit?white:col+'e1',lit?2.1:1.35,true);
     line(-w/2-6,b/2,-w/2+14,-b/2,col,3);
     line(-w/2,b/2+5,-w/2+(g.seen[i]?w-21:58),b/2+5,col,2.1);
     txt(who.name,1,b/2-21,m?26:20.5,white,jp,1.7,'center');
     txt(num(j+1),w/2-20,-b/2+25,25,col,bar,2,'right');
     if(lit)four(0,0,w+20,b+19,12,white,2.3);
     flare(-w/2+40+(w-99)*(.5+.46*sin(t*.69+j)),b/2+3,lit?95:54,col,.72)
    },raised,raised);
    target(i,who.name+'のルート',x-w/2-10,y-b/2-10,w+20,b+20)
   }
   for(let i=5;i<11;i++){
    const [x,y]=pos[i],lit=ix===i||hot==='node'+i,col=tint(i),seen=g.seen[i],size=m?30:25;
    if(lit||seen)light(x,y,84,85,col,.44);
    diamond(x,y,size+8,'#061229');
    diamond(x,y,size+6,col,lit?2:1.2);diamond(x,y,size,seen?col:col+'40',seen?0:1.3);
    if(lit)four(x,y,82,81,11,white,1.8);
    if(seen){star(x,y,13,'#09152c');flare(x+15,y-15,53,col,.76)}
    else{
     dot(x,y-3,6.2,'#d4eaff',2.25,PI,TAU);
     rect(x-8,y-3,16,13,'#e5f3ff');dot(x,y+2,2,ink)
    }
    txt(num(i-4),x+46,y,m?26:18.5,seen?white:col,mono,.6);
    target(i,'結末 '+num(i-4)+'　'+C.info(g,s,i).title,x-44,y-44,140,88)
   }
   const [lx,ly]=pos[g.now],top=ly-(g.now<2?145:g.now<5?89:0);
   if(g.now<5){star(lx,top,7,dawn);line(lx-48,top,lx-12,top,dawn);line(lx+12,top,lx+48,top,dawn)}
   else{star(lx-58,ly,9,dawn);flare(lx-58,ly,44,dawn,.95)}
  },sx,1);
  // Stable foreground labels keep the map usable while the survey moves underneath.
  const top=m?83:72;
  rect(0,0,W,m?192:147,grad(0,0,0,m?192:147,[0,'#010614b9'],[1,'#02081a00']));
  emblem(m?67:83,top,m?1.1:1.01);
  const hx=m?124:139;
  title('CHRONICLE',hx,top-9,m?60:56,white,bar,5.8,700,age+.04);
  txt('航跡記録',hx+1,top+39,m?21:16.5,aqua,jp,5.3);
  txt('ASTER   /   15',hx+(m?161:134),top+39,m?17.5:14,fog,mono,2.9);
  const tally=g.seen.slice(5).filter(Boolean).length;
  const px=m?452:841;
  txt('ENDINGS',px,top-15,m?19:15,white,mono,2.2);
  txt(num(tally),px+(m?112:105),top-16,m?32:28,dawn,mono,.5);
  txt('/ 06',px+(m?155:151),top-13,m?21:18,fog,mono,1.1);
  for(let j=0;j<6;j++){
   const x=px+9+j*32,col=colors[floor(j/2)];
   diamond(x,top+21,7,col,g.seen[j+5]?0:1.35);
   if(j%2===0)line(x+8,top+21,x+24,top+21,col+'79')
  }
  for(const [j,id] of ['mute','fs'].entries()){
    const cx=W-(m?175:174)+(m?106:90)*j;
    dot(cx,top,m?41:31,'#061023ad');dot(cx,top,m?41:31,hot===id?dawn:white+'9c',1.2);
    icon(id,cx,top,m?1.6:1.27,hot===id?dawn:white);
    hit(id,j?'全画面切替':s.muted?'音をオンにする':'消音する',cx-(m?50:41),top-44,m?100:82,88)
  }
  const x=m?43:1095,cap=m?810:444,bot=m?H-142:H-55,bh=m?90:67;
  const barY=m?region+18:475;
  if(m){
   line(21,barY+17,W-21,barY-10,tone,1.65);
   flare(382,barY+6,223,tone,.9)
  }else{
   const tx=533;
   txt('04:59',tx,123,16,white,mono,1.4);
   line(tx+71,122,tx+218,122,ice+'67',1);
   diamond(tx+226,122,4,aqua);
   line(48,768,1009,768,ice+'66');
   for(let j=0;j<=80;j++)line(48+12*j,767,48+12*j,767-(j%10?4:12),ice+(j%10?'5d':'ba'));
   for(let j=0;j<9;j++)txt(j===8?'05:00':'04:'+num(52+j),48+j*120,787,13.4,fog,mono,1,j===8?'right':!j?'left':'center')
  }
  const header=m?barY+79:517;
  const part=ix===0?'PROLOGUE':ix===1?'CHANNEL':ix<5?cast[r].en:'ENDING   '+num(ix-4);
  const tag=ix===g.now?'現在地':k.seen?'到達済み':'未到達';
  txt(part,x,header,m?24:18,tone,mono,2.9);
  const chipsX=m?x+315:x+cap-100;
  path(bevel(chipsX,header-17,103,33,6),tone+'28');
  txt(tag,chipsX+51,header,m?22:16,tone,jp,1.4,'center');
  line(x,header+32,x+cap,header+32,grad(x,0,x+cap,0,[0,tone],[1,tone+'00']));
  if(!m)flare(x+cap*move*.64,header+32,130,tone,.86);
  const titleY=header+(m?88:82),titleSize=m?46:40;
  title(k.title,x,titleY,titleSize,white,serif,m?2.5:3,600,g.age+.03);
  const lines=wrap(k.line,m?17:21);
  for(const [j,str] of lines.entries())txt(str,x+1,titleY+(m?70:65)+j*(m?40:34),m?25:20.5,'#d8e7f6',jp,.55,'left',500);
  const low=bot-bh;
  if(low-titleY>167&&lines.length<3){
   for(let n=0;n<42;n++){
    const l=2+10*abs(sin(n*62.5+t*2.2)*sin(.437*n+t*.94));
    rect(x+cap-164+n*4,low-36-l,2.15,2*l,n<21+16*sin(t*.8)?tone:tone+'65');
   }
   txt(k.time,x,low-35,m?32:22,tone,mono,2);
   txt(ix<2?'艦内時刻':ix<5?cast[r].name:phases[3][0],x+(m?137:94),low-34,m?22:16.5,fog,jp,2)
  }
  const body=bevel(x,low,cap,bh,13),hi=hot==='readHere';
  path(body,grad(x,low,x+cap,low,[0,hi?white:tone],[.78,white],[1,tone]));
  line(x+12,low-5,x+cap,low-5,tone,1.5);
  const mid=low+bh/2;
  txt(k.label,x+cap*.46,mid,m?32:24,'#071830',jp,3,'center');
  for(let j=0;j<2;j++)path([[x+cap-60+j*10,mid-9],[x+cap-51+j*10,mid],[x+cap-60+j*10,mid+9]],ink,2.2);
  hit('readHere',k.label,x,low,cap,bh);
  if(g.play)rect(x,bot+6,cap*K(g.play.time/1.95),3,tone);
  const foot=m?H-73:846;
  const leave=g.back==='title'?'タイトルへ':g.back==='game'?'本編に戻る':'メニューへ';
  const tour=g.play?'再生を停止':g.seen.filter(Boolean).length<3?'ルート紹介':'航跡を再生';
  const keys=[['leaveMap',leave],['tour',tour],['locate','現在地']];
  for(let j=0;j<3;j++){
   const [id,str]=keys[j],x=m?39+j*281:46+j*232,w=m?260:212,h=m?83:56;
   const col=hot===id?white:j===2?dawn:aqua;
   path(bevel(x,foot-h/2,w,h,11),hot===id?'#29567b':'#081829d1');
   path(bevel(x,foot-h/2,w,h,11),col+'8a',1.3,true);
   at(x+(m?39:35),foot,()=>{
    if(!j)path([[6,-10],[-4,0],[6,10]],col,2.5);
    if(j===1)icon(g.play?'auto':'skip',0,0,.81,col);
    if(j===2){dot(0,0,10,col,1.6);star(0,0,6,col)}
   },m?1.22:1);
   txt(str,x+w*.57,foot,m?27:20,white,jp,m?1.1:1.9,'center');
   hit(id,str,x,foot-h/2,w,h)
  }
  if(!m){
   txt('T',782,foot,17,ice,mono,0,'center');four(782,foot,31,30,8,ice+'ab',1.1);
   txt('マップ切替',808,foot,17,fog,jp,1);
   txt('P',941,foot,17,ice,mono,0,'center');four(941,foot,31,30,8,ice+'ab',1.1);
   txt('再生',968,foot,17,fog,jp,1)
  }
  if(g.confirm){
   hits=[];rect(0,0,W,H,'#010712c9');
   const b=bevel(X-379,Y-200,758,400,21);
   path(b,'#071931');path(b,tone,1.7,true);
   txt('CHRONICLE    /    REPLAY',X,Y-136,20,tone,mono,3,'center');
   txt('この地点から読み直しますか？',X,Y-61,m?37:31,white,jp,1.2,'center');
   txt(C.info(g,s,k.dest).time+'    '+C.info(g,s,k.dest).title,X,Y+5,26,tone,serif,2,'center');
   txt('今の位置をオートセーブに残します。',X,Y+61,m?25:21,fog,jp,1,'center');
   button('cancel','キャンセル',X-334,Y+97,315,73);
   button('accept','読み直す',X+19,Y+97,315,73,true,tone)
  }
 }

 // ASTER / collected frames and recordings share the same browsing controls.
 function drawAlbum(h){
   const b=h.album,list=b.cards,idx=b.index,row=list[idx],memory=b.kind==='memory',isGrid=b.view==='grid';
   const colFor=r=>r.person===3?gold:cast[r.person].color;
   const col=colFor(row),pad=m?38:62,opened=list.filter(u=>u.open).length;
   t=h.time;age=b.age;
   const sweep=fx.motion&&fx.kinetic?S(b.age,0,.39):1;
   const backLabel=b.back==='title'?'タイトルへ':b.back==='game'?'結末へ':'メニューへ';
   function toolbar(label){
    const y=m?70:57;
    rect(0,0,W,y*2.3,grad(0,0,0,y*2.3,[0,'#020818fd'],[1,'#03091500']));
    emblem(pad+25,y,m?1.12:.97);
    txt(label,pad+76,y,m?45:42,white,bar,4.6);
    const sub=memory?'回想モード':'CGギャラリー';
    if(!m)txt(sub,428,y+4,21,col,jp,3);
    button('return',backLabel,W-pad-(m?207:188),y-(m?41:30),m?207:188,m?82:60,false,ice);
    button('layout',isGrid?'個別表示':'一覧表示',W-pad-(m?427:398),y-(m?41:30),m?205:189,m?82:60,true,col);
    line(pad,y*2,W-pad,y*2,white+'46');flare(pad+245,y*2,162,col,.72);
   }
   function tile(r,j,x,y,w,height,large){
    const id='item'+j,active=j===idx,lit=active||hot===id,ink2=colFor(r);
    const pts=bevel(x,y,w,height,m?16:13),k=r.person;
    clip(pts,()=>{
      rect(x,y,w,height,'#0a1730');
      if(r.open){
       const image=art[r.art],eye=k===3?memory?[.66,.26]:[.50,.27]:cast[k].eye;
       const zoom=max(w/image.width,height/image.height)*(k===3?1:large?1.25:1.59);
       const iw=image.width*zoom,ih=image.height*zoom;
       c.drawImage(image,x+K(w*.5-iw*eye[0],w-iw,0),y+K(height*.34-ih*eye[1],height-ih,0),iw,ih)
      }else{
       if(k!==3)a(.45,()=>portrait(k,x,y,w,height,1.12));
       else a(.58,()=>dial(x+w*.5,y+height*.5,120,gold));
       rect(x,y,w,height,ink2+'17');
       for(let d=0;d<height;d+=5)rect(x,y+d,w,1,ink+'8e');
       const u=x+w/2,v=y+height*.41;
       dot(u,v,large?35:20,'#020919bc');
       diamond(u,v,large?21:12,ink2,2);diamond(u,v,4,ink2)
      }
      rect(x,y,w,height,grad(0,y,0,y+height,[0,ink+'3d'],[.37,ink+'00'],[.76,ink+'9e'],[1,ink+'fd']));
      if(large&&r.open)rect(x,y,w,50,grad(0,y,0,y+50,[0,ink+'d2'],[1,ink+'00']));
      if(!lit&&!large)rect(x,y,w,height,ink+'4a');
      const label=j===6?'EX':num(j+1);
      path([[x,y],[x+78,y],[x+61,y+39],[x,y+39]],lit?ink2:'#031026ee');
      txt(label,x+32,y+20,21,lit?ink:ink2,mono,1,'center');
      if(large){
       txt(r.name,x+22,y+height-(m?46:42),m?30:26,white,serif,2);
       txt(r.open?(memory?'REPLAY':'VIEW'):'LOCKED',x+w-18,y+24,m?19:16,ink2,mono,1.4,'right');
       if(memory&&j<6)txt(j%2?'B':'A',x+w-28,y+height-37,25,ink2,bar,1,'right')
      }else if(!m||list.length===4){
       txt(r.name,x+w*.5,y+height-23,m?20:18,white,jp,.6,'center')
      }else if(j<6)txt(j%2?'B':'A',x+w*.5,y+height-22,25,ink2,mono,1,'center');
      if(active&&sweep<1){
       const px=x+sweep*w;
       rect(px-44,y,44,height,grad(px-44,0,px,0,[0,ink2+'00'],[1,ink2+'a5']));line(px,y,px,y+height,white,2)
      }
    });
    path(pts,lit?ink2:ink2+'6b',lit?2.6:1.4,true);
    if(active){line(x,y+height+6,x+w-16,y+height+6,ink2,2);flare(x+w*.48,y+height+6,114,ink2,.87)}
    hit(id,(j===6?'特別回想':num(j+1))+'　'+r.name+(r.open?'':'　未解放'),x,y,w,height)
   }
   if(b.view==='replay'){
    // Temporarily use the actor camera and the dialogue panel. No tick or save of this proxy.
    n=b.lines[b.line];s={...s,path:[n.id||E.start],skip:false,auto:b.auto,seen:999,age,over:false};
    hue=palette[fx.theme]||cast[n.who].color;
    shot();panel();
    const top=m?66:54;
    rect(0,0,W,top*3,grad(0,0,0,top*3,[0,'#010816ef'],[1,'#02091800']));
    txt(idx===6?'05:01   /   EXTRA':'REPLAY    /    '+num(idx+1),pad,top-12,m?24:18,col,mono,3.3);
    txt(row.name,pad,top+30,m?34:27,white,serif,2.5);
    button('return','回想を閉じる',W-pad-246,top-(m?33:26),246,m?86:60,false,col);
    const y=H-(m?116:79),hh=m?85:59;
    button('prev','前の台詞',pad,y,m?184:167,hh,false,col);
    if(fx.auto)button('autoPlay',b.auto?'自動中':'自動',pad+(m?200:183),y,m?141:128,hh,b.auto,col);
    txt(num(b.line+1)+' / '+num(b.lines.length),m?485:X,y+hh/2,m?24:20,col,mono,1.8,'center');
    const caption=b.line+1===b.lines.length?'回想を終える':'次の台詞';
    button('next',caption,W-pad-(m?231:214),y,m?231:214,hh,true,col);
    hit('play','回想を進める',0,top*2.1,W,y-top*2.1);
    return
   }
   if(b.view==='photo'){
    const pic=art[row.art],scale=min(W/pic.width,H/pic.height)*[1,1.75,2.75][b.zoom||0];
    const w=pic.width*scale,hh=pic.height*scale;
    const cx=max(0,w-W),cy=max(0,hh-H);
    rect(0,0,W,H,ink);
    c.drawImage(pic,(W-w)*.5-cx*K(h.px*1.45,-.5,.5),(H-hh)*.5-cy*K(h.py*1.45,-.5,.5),w,hh);
    if(b.hidden){hit('clean','操作を表示',0,0,W,H);return}
    const y=H-(m?136:99),bh=m?93:65;
    rect(0,y-115,W,H-y+115,grad(0,y-115,0,H,[0,ink+'00'],[1,ink+'ef']));
    const names=[['prev','‹ 前へ'],['zoom',['全体','175%','275%'][b.zoom||0]],['clean','非表示'],['next','次へ ›'],['return','戻る']];
    const bw=m?153:184,step=bw+16;
    for(const [j,[key,label]] of names.entries())button(key,label,X+(j-2)*step-bw/2,y,bw,bh,j===4,col);
    if(!m)txt(row.name,pad,y+bh/2,24,white,serif,2);
    hit('play','操作を隠す',0,0,W,y);
    return
   }
   rect(0,0,W,H,ink);
   if(isGrid){
     cover('deck',X,Y,.5,.5,1.06,.7);rect(0,0,W,H,'#030b1ed9');
     a(.36,()=>dial(W-192,H*.52,m?362:433,col));
     const cols=m?2:memory?3:2,rows=memory?(m?4:3):2;
     b.cols=cols;
     const y=m?211:165,bt=H-(m?175:127),gap=m?22:23;
     const w=(W-pad*2-gap*(cols-1))/cols,hh=(bt-y-gap*(rows-1))/rows;
     list.forEach((r,j)=>{
       const k=floor(j/cols),xx=pad+(j%cols)*(w+gap),yy=y+k*(hh+gap);
       tile(r,j,xx,yy,j===6?W-pad*2:w,hh,true);
     })
   }else{
     const i=row.person,solo=i!==3;
     if(row.open){
      const eye=solo?cast[i].eye:memory?[.66,.26]:[.51,.28];
      cover(row.art,m?X:1069,m?H*.238:266,...eye,(m?1.005:1.19)+.04*(1-sweep)+.008*sin(t*.42),0)
     }else{
      cover(solo?routes[i].bg:'deck',X,Y,.52,.48,1.03,.9);
      rect(0,0,W,H,'#010a1d89');
      light(m?X:1082,296,750,748,col,.32);
      if(solo)actor(i,m?X:1082,m?H*.271:295,m?1.01:1.13,1,0);
      else a(.8,()=>dial(m?X:1082,m?H*.276:357,m?210:234,col))
     }
     if(!m)rect(0,0,W,H,grad(0,0,W,0,[0,'#040c1dfc'],[.209,'#051024df'],[.38,'#04122b94'],[.61,'#02091700']));
     const y=m?H-334:H-264,th=m?139:154,anchor=m?y-490:171;
     rect(0,0,W,H,grad(0,0,0,H,[0,ink+'00'],[m?.31:.45,ink+'00'],[m?.55:.77,'#020a1bed'],[1,'#020818']));
     a(.34,()=>dial(pad+129,anchor+145,m?226:242,col));
     const lead=idx===6?'05:01  /  SPECIAL':(memory?'RECORD  ':'FRAME  ')+num(idx+1)+'   /   '+(solo?'04:59':'05:00');
     txt(lead,pad+7,anchor+31,m?26:20,col,mono,3);
     line(pad+6,anchor+66,pad+(m?670:551),anchor+66,col+'86');
     star(pad+9,anchor+66,8,col);flare(pad+54+284*sweep,anchor+66,110,col,.6);
     title(row.name,pad+2,anchor+(m?144:131),m?62:50,white,serif,4,600,b.age+.07);
     txt(solo?cast[i].en:'A S T E R    /    E N S E M B L E',pad+6,anchor+(m?218:194),m?28:21,col,bar,4);
     const str=row.open?row.line:row.hint;
     txt(str,pad+6,anchor+(m?294:253),m?33:25,white,jp,1.3);
     const by=y-(m?142:126),bh=m?95:74;
     button('prev','‹',pad,by,m?120:89,bh,false,col,m?48:37);
     const xx=pad+(m?137:108),bw=m?550:341;
     if(row.open)button('play',memory?'回想を再生　▷':'原画を表示　＋',xx,by,bw,bh,true,col,m?32:24);
     else{
       path(bevel(xx,by,bw,bh,12),'#081324c9');path(bevel(xx,by,bw,bh,12),col+'71',1.5,true);
       txt('未解放',xx+bw/2,by+bh/2,m?32:25,fog,jp,6,'center')
     }
     button('next','›',xx+bw+(m?17:19),by,m?120:89,bh,false,col,m?48:37);
     const gap=m?10:16,ww=(W-2*pad-(list.length-1)*gap)/list.length;
     list.forEach((r,j)=>tile(r,j,pad+j*(ww+gap),y,ww,th,false))
   }
   toolbar(memory?'MEMORIES':'GALLERY');
   const fy=H-(m?83:53),numUnlocked=memory?b.lib.memory.filter(Boolean).length:opened;
   txt(num(numUnlocked)+' / '+(memory?'06':'04'),pad,fy,m?38:31,col,mono,1);
   txt(memory?'結末':'収集済み',pad+(m?207:173),fy,m?26:19,white,jp,2);
   if(b.lib.complete)button('extras',memory?'制作資料　回想 36':'制作資料　CG 100',W-pad-(m?356:264),fy-(m?42:28),m?356:264,m?84:56,false,gold);
   else txt(isGrid?'選択して詳細を表示':memory?'全結末で特別回想を受信':'本編で見た場面を収録',W-pad,fy,m?24:19,fog,jp,1.4,'right')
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
 const title=(str,x,y,size,col=white,font=jp,sp=1,wt=700,elapsed=age)=>{
   if(!fx.kinetic||!fx.motion||elapsed>.75)return txt(str,x,y,size,col,font,sp,'left',wt);
   let dx=0;
   for(const [i,ch] of [...str].entries()){
    const v=S(elapsed,.019*i,.24+.019*i);
    a(v,()=>txt(ch,x+dx,y+10*(1-v),size,col,font,sp,'left',wt));
    c.font=wt+' '+size+'px '+font;dx+=c.measureText(ch).width+sp
   }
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
 function header(){
   const [name,,location,time]=phases[n.phase],k=m?1.2:1,y=m?74:62;
   const nx=m?64:82;
   dot(nx,y,33,hot==='pause'?gold:ice+'aa',1.5);
   for(let j=-1;j<=1;j++)line(nx-14,y+j*8,nx+14,y+j*8,white,2.3);
   hit('pause','メニューを開く',nx-42,y-41,m?84:202,82);
   const left=m?119:138;
   if(!m){
    txt('MENU',left,y-10,27,white,eng,5.2);txt('FIRST DAWN',left+2,y+20,14,gold,mono,2);
    line(309,y-22,293,y+22,white+'55',1.25);
   }
   const bx=m?left:336;
   txt('SCENE   '+num(n.phase+1)+'   /   04',bx,y-17*k,14.5*k,gold,mono,2);
   title(n.phase===2?routes[n.route].chapter:name,bx,y+13*k,23*k,white,jp,2.1,700,t-chapterStart);
   const rx=W-(m?306:307);
   if(!m&&fx.hud>0){
     txt(n.phase===2?routes[n.route].where:location,rx-466,y+1,18,white,jp,2,'right');
     txt(time,rx-348,y,30,gold,mono,.8,'right')
   }
   button('save',m?'保存':'セーブ',rx-(m?210:308),y-(m?36:26),m?94:131,m?72:52,0,gold,m?25:20);
   button('load',m?'読込':'ロード',rx-(m?105:158),y-(m?36:26),m?94:131,m?72:52,0,ice,m?25:20);
   for(let [j,id] of ['mute','cfg','fs'].entries()){
    const cx=rx+54+j*85;
    if(hot===id)light(cx,y,61,56,gold,.38);
    icon(id,cx,y,k*1.19,hot===id?gold:white);
    hit(id,[s.muted?'音をオンにする':'消音する','設定を開く','全画面切替'][j],cx-42,y-41,84,82)
   }
   const ly=m?139:113,p=(n.phase+1)/4;
   line(47,ly,W-47,ly,white+'38');line(47,ly,47+p*(W-94),ly,gold+'ac',1.8);
   for(let j=0;j<5;j++)diamond(47+(W-94)*j/4,ly,3.3,j/4<=p?gold:white+'a5');
   flare(47+p*(W-94),ly,77,gold,.65)
 }
 function footer(){
  const k=m?(fx.unread?1.03:1.13):1,cy=H-(m?77:49),d=m?175:155;
  const mx=m?90:642,col=hot==='chart'?white:gold;
  const dots=[[-24,0],[0,0],[23,-12],[23,12]];
  at(mx-(m?31:46),cy,()=>{
   for(const k of [0,2,3])line(0,0,...dots[k],col,1.7);
   for(const [x,y] of dots)diamond(x,y,5.2,col)
  },m?1:.88);
  txt('航跡',mx+(m?31:11),cy,m?22:18.5,col,jp,1.2,'center');
  hit('chart','ルートマップを開く',mx-74,cy-36,148,72);
  if(!m){
    if(fx.hud===2)for(let i=0;i<20;i++)line(111+i*6,cy+4,117+i*6,cy-5,i<4?hue:white+'63',1.6);
    if(fx.hud>0)txt('LOG  '+String(s.path.length).padStart(3,'0'),261,cy,16,white,mono,1.6);
    if(s.read.has(n.id)&&!s.justRead)txt('既読',395,cy,17,gold,jp,2)
  }
  for(const [j,[id,label]] of [['log','ログ'],['auto','オート'],['skip',fx.unread?'全スキップ':'スキップ'],['hide','非表示']].entries()){
   const x=(m?536:W-100-2*d)+(j-1.5)*d,lit=s[id]===true,col=lit?gold:hot===id?hue:white;
   if(lit||hot===id){
    light(x,cy,d*.66,44,col,.26);line(x-d*.34,cy+26*k,x+d*.34,cy+26*k,col,2);
   }
   icon(id,x-13*k-label.length*10*k,cy,1.03*k,col);
   txt(label,x+17*k,cy,18.5*k,col,jp,1.5*k,'center');
   hit(id,label,x-d*.5,cy-34*k,d-1,68*k)
  }
 }
 function wrap(str,cap){
  const lines=[];
  for(let part of str.split('\n')){
   while(part.length>cap){
    let b=cap;
    if(m&&part.length<=cap*2){
      b=Math.ceil(part.length/2);
      const words=Array.from(part).map((ch,i)=>'、。！？'.includes(ch)?i+1:0).filter(i=>i>=part.length-cap&&i<=cap&&abs(i-b)<6);
      if(words.length)b=words.sort((x,y)=>abs(x-b)-abs(y-b))[0]
    }
    if('、。！？……」』'.includes(part[b]))b--;
    if('「『'.includes(part[b-1]))b--;
    lines.push(part.slice(0,b));part=part.slice(b)
   }
   lines.push(part)
  }
  return lines
 }
 function panel(){
   const speaker=cast[n.who],narr=n.who===5;
   const w=m?824:1360,x=(W-w)/2,base=H-(m?147:96);
   const size=(m?35:31)*fx.size/100,sp=1.65,cap=floor((w-(m?104:225))/(size+sp)),rows=wrap(n.text,cap);
   const leading=size*1.54,bodyH=max(m?258:138,rows.length*leading+23);
   const h=bodyH+(m?115:91),y=base-h;
   const pts=[[x,y+23],[x+23,y],[x+w*.305,y],[x+w*.305+21,y+12],[x+w,y+12],[x+w,base-28],[x+w-28,base],[x,base]];
   clip(pts,()=>{
    const g=glass.getContext('2d'),k=canvas.height/H;
    g.drawImage(canvas,x*k,y*k,w*k,h*k,0,0,glass.width,glass.height);
    a(.6,()=>c.drawImage(glass,x,y,w,h));
    const op=fx.glass*.01;
    rect(x,y,w,h,grad(x,y,x+w*.18,base,[0,opacity('#020b1d',min(.98,op+.13))],[.43,opacity('#05172b',op)],[1,opacity('#030b1b',min(.99,op+.13))]));
    rect(x,y,w,h,grad(x,y,x+w,y,[0,hue+'1e'],[.32,hue+'00'],[1,'#1f335812']));
    for(let j=x;j<x+w;j+=236)for(let b=y;b<base;b+=124)a(.38,()=>c.drawImage(grain,j,b));
    light(x+182,y,343,79,hue,.18)
   });
   path(pts,white+'63',1.25,true);
   path([[x,y+78],[x,y+24],[x+24,y],[x+w*.305,y],[x+w*.305+21,y+12],[x+w*.44,y+12]],hue,2);
   path([[x+w,base-85],[x+w,base-28],[x+w-28,base],[x+w-109,base]],hue,2.4);
   const mx=x+(m?46:60),my=y+(m?66:51);
   diamond(mx+2,my,10,hue,1.8);diamond(mx+2,my,4,white);
   const jpName=narr?'航海日誌':speaker.name;
   title(jpName,mx+32,my,m?34:28,hue,jp,3);
   const nx=mx+37+jpName.length*(m?37:31);
   if(!m||jpName.length<7)txt(narr?'LOGBOOK':speaker.en,nx+23,my+3,m?19:17,white,bar,2.4);
   if(!m){
    if(speaker.role)txt(speaker.role,x+w-267,my+1,16,fog,jp,2,'right');
    line(x+w-242,my-9,x+w-242,my+10,white+'6e');
    wave(x+w-215,my,152,18,hue,n.who,finished(s)?.26:1)
   }else wave(x+w-169,my,127,16,hue,n.who,finished(s)?.32:1);
   line(mx-9,my+(m?38:30),x+w-48,my+(m?38:30),white+'30');
   const top=my+(m?52:40)+leading/2;
   let start=0;
   save(()=>{
    c.shadowColor='#000b';c.shadowBlur=4;
    const font=fx.font?jp:serif;
    for(let [j,v] of rows.entries()){
     const visible=v.slice(0,max(0,s.seen-start)),sy=top+leading*j;
     const hl=n.accent&&v.indexOf(n.accent);
     if(fx.kinetic&&n.accent&&hl>=0){
      const a=visible.slice(0,hl),b=visible.slice(hl,hl+n.accent.length),d=visible.slice(hl+n.accent.length);
      let dx=mx;
      for(let [r,str] of [a,b,d].entries()){
       const lift=r===1&&!finished(s)&&fx.motion?-2.5:0;
       if(r===1&&str.length&&fx.motion){
        const w=str.length*(size+sp);
        light(dx+w*.5,sy,w*.84,size*1.55,gold,finished(s)?.08:.16)
       }
       txt(str,dx,sy+lift,size,r===1?gold:white,font,sp,'left',500);
       c.letterSpacing=sp+'px';dx+=c.measureText(str).width;c.letterSpacing='0px'
      }
     }else txt(visible,mx,sy,size,white,font,sp,'left',500);
     start+=v.length
    }
   });
   if(!ready(s)){
    const xx=x+w-(m?76:91),yy=base-(m?57:65);
    at(xx,yy,()=>{
     const v=finished(s),r=23,angle=v?t*.73:-PI*.5;
     dot(0,0,r,white+'58',1.3);
     dot(0,0,r,hue,2,angle,angle+(v?4.26:TAU*s.seen/length(n)));
     if(v){
      diamond(0,sin(t*3)*2,10,hue,2);diamond(0,sin(t*3)*2,4,white);
      light(0,0,37,36,hue,.34)
     }
    },m?1.21:1);
    if(!m)txt(s.skip?'SKIP':s.auto?'AUTO':n.end?'END':'NEXT',xx,yy+38,12,hue,mono,2,'center')
   }
   return y
 }
 function button(id,str,x,y,w,h,selected=false,col=ice,sz=m?29:21){
  const lit=hot===id||selected,b=bevel(x,y,w,h,13);
  path(b,lit?grad(x,y,x+w,y,[0,col],[1,white]):'#061326ed');
  path(b,lit?white:col+'93',1.6,true);
  txt(str,x+w/2,y+h/2,sz,lit?ink:white,jp,1.2,'center');
  hit(id,str,x,y,w,h)
 }
 function choices(y){
   const count=n.choice.length,w=m?782:count===3?445:620,h=m?91:84;
   const top=y-(m?count*(h+11)+25:h+39);
   for(let [j,[str]] of n.choice.entries()){
    const x=X-w/2+(m?0:(j-(count-1)/2)*(w+21));
    const id='pick'+j,sel=s.cursor===j,col=count===3?cast[j].color:gold,cy=top+(m?j*(h+11):0);
    const op=fx.motion&&fx.kinetic?S(s.wait,.045*j,.2+.045*j):1;
    a(.48+.52*op,()=>at(29*(1-op),0,()=>{
      const b=bevel(x,cy,w,h,15);
      path(b,'#041123f5');path(b,grad(x,cy,x+w,cy,[0,col+(sel?'59':'17')],[1,col+'02']));
      path(b,sel?col:col+'8e',sel?2.5:1.3,true);
      path([[x+11,cy+h-1],[x+72,cy+h-1],[x+87,cy+1],[x+15,cy+1],[x+1,cy+16],[x+1,cy+h-1]],sel?col:col+'3a');
      txt(['A','B','C'][j],x+42,cy+h/2,31,sel?ink:col,bar,1,'center');
      txt(str,x+(m?120:101),cy+h/2,m?30:count===3?21:24,white,jp,1.2);
      diamond(x+w-46,cy+h/2,10,col,1.4);if(sel){diamond(x+w-46,cy+h/2,4,white);flare(x+93,cy+h,137,col,.72)}
    }));
    hit(id,str,x,cy,w,h)
   }
 }
 function ending(){
   const y=m?H*.535:466,amount=Player.endings(s).length;
   rect(0,0,W,H,grad(0,0,0,H,[0,'#02061400'],[.38,'#02122410'],[.69,'#020d20dc'],[1,'#020717ef']));
   line(X-320,y,X+320,y,gold+'9e');star(X,y,12,gold);flare(X,y,211,gold);
   txt('A S T E R     /     E P I L O G U E    '+num(n.route*2+n.ending+1),X,y+48,18,gold,mono,1.5,'center');
   txt(n.end,X,y+120,m?57:51,white,serif,6,'center',600);
   txt('結末　'+num(amount)+' / 06　　'+(amount===6?'特別回想を受信しました':'回想に収録しました'),X,y+186,m?25:19,gold,jp,3,'center');
   const w=m?640:225,h=m?72:68;
   for(let [j,[key,str]] of [['again','返事を選び直す'],['route','別の相手を選ぶ'],['reset','最初から読む'],['endTitle','タイトルに戻る'],['chart','ルートマップ'],['memory',amount===6?'特別回想へ':'回想を見る']].entries()){
    const x=m?X-w/2:X+(j-2.5)*(w+21)-w/2;
    button(key,str,x,y+(m?220+j*78:238),w,h,s.cursor===j,gold)
   }
 }
 function overlay(){
  rect(0,0,W,H,'#010616b5');
  const w=m?828:1136,h=m?min(1430,H-82):804,x=X-w/2,y=Y-h/2,r=x+w,b=y+h;
  const shape=bevel(x,y,w,h,27);
  path(shape,grad(x,y,r,b,[0,'#102944f8'],[.4,'#07172bf9'],[1,'#030d21f9']));
  path(shape,ice+'84',1.4,true);
  line(x+27,y,x+w*.48,y,gold,2);
  light(x+128,y+74,277,142,ice,.15);
  txt('BACKLOG',x+43,y+64,m?59:54,white,bar,3);
  txt('会話履歴',x+(m?308:292),y+70,m?26:21,gold,jp,2);
  icon('close',r-66,y+64,m?1.7:1.26,hot==='close'?gold:white);
  hit('close','閉じる',r-111,y+18,90,90);
  line(x+42,y+121,r-42,y+121,white+'40');
  {
   const list=s.path,count=5,end=list.length-s.logPage*count,start=max(0,end-count),dh=(h-(m?360:275))/count;
   txt('行を選ぶと、その場面から読み直せます。',x+46,y+157,m?23:17,fog,jp,1);
   for(let i=start;i<end;i++){
    const v=E.nodes[list[i]],sp=cast[v.who],id='jump'+i,yy=y+(m?214:185)+(i-start)*dh;
    const xx=x+41,len=w-82,hh=dh-7;
    const q=hot===id||i===list.length-1,cc=sp.color;
    path(bevel(xx,yy,len,hh,10),q?cc+'22':white+'08');
    rect(xx,yy+10,3,hh-20,cc);
    txt(num(i+1),xx+25,yy+(m?35:27),m?23:17,cc,mono,2);
    txt(sp.name||'航海日誌',xx+76,yy+(m?35:27),m?26:20,cc,jp,1.4);
    if(v.choice){
     const choice=v.choice.find(p=>p[1]===list[i+1]);
     txt(choice?'選択　'+choice[0]:'選択待ち',xx+len-19,yy+(m?35:27),m?20:16,gold,jp,.8,'right')
    }
    const lines=wrap(v.text.replaceAll('\n',m?'':'　'),m?26:45);
    for(const [j,str] of lines.entries())txt(str,xx+25,yy+(m?85:56)+j*(m?36:24),m?24.5:20,white,serif,.65,'left',500);
    hit(id,(sp.name||'航海日誌')+'　'+v.text,xx,yy,len,hh)
   }
   const h0=m?83:58,y0=b-(m?116:75);
   if(start)button('older','前の記録',x+42,y0,210,h0,0,gold);
   if(end<list.length)button('newer','次の記録',r-252,y0,210,h0,0,gold);
   txt(num(start+1)+' – '+num(end)+'  /  '+num(list.length),X,y0+h0/2,m?25:20,white,mono,1.5,'center')
  }
 }
 return function draw(state,width,height,book=null,hub=null){
  W=width;H=height;X=W/2;Y=H/2;m=H>W;s=state;t=s.t;n=node(s);age=s.age;hot=s.hot;hits=[];fx=s.fx;
  hue=palette[fx.theme]||cast[n.who].color;
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  if(book?.open){if(book.fly)prior=null;t=book.clock;archiveScreen(book);return hits}
  if(hub?.page==='album'){drawAlbum(hub);return hits}
  if(hub?.page==='chart'){drawChart(hub);return hits}
  if(hub&&hub.page!=='game'){home(hub);return hits}
  scene();
  if(!s.hidden){
   header();
   if(s.over)ending();
   else{
    const y=panel();
    if(ready(s))choices(y);
    else hit('go','台詞を全文表示・次へ',0,m?137:113,W,H-(m?277:200));
    footer()
   }
   if(s.ttl>0){
    const y=m?179:157;
    const k=fx.motion?S(s.ttl,0,.18)*S(1.65-s.ttl,0,.23):1;
    a(k,()=>at(X,y+12*(1-k),()=>{
     path(bevel(-244,-28,488,56,9),'#030e22ef');
     line(-222,-27,222,-27,gold+'99');flare(-208+416*k,27,135,gold,.7);
     star(-215,0,8,gold);star(215,0,8,gold);
     txt(s.notice,0,0,m?24:20,gold,jp,1,'center')
    }))
   }
  }else hit('show','ウィンドウを表示',0,0,W,H);
  if(s.overlay){hits=[];overlay()}
  return hits
 }
}

// The driver mounts each study once. Inactive studies keep their cursor, never an active RAF or song.
function connectViews(getSettings,apply,exit,unlocked,art){
 const $=id=>document.getElementById(id),rack=$('collection'),contents=$('views');
 const ports=new Map();
 let owner=null;
 function mount(kind){
   const host=document.createElement('section');
   contents.append(host);
   const root=host.attachShadow({mode:'open'});
   const port={kind,episode:Episode,unlocked,art,host,root,on:true,request:0,pending:null,settings:getSettings,apply,
     se:()=>getSettings().master*getSettings().se*.0001,volume:()=>getSettings().master*getSettings().bgm*.0001,
     frame(callback){
       port.pending=callback;
       if(!port.on||port.request)return;
       port.request=requestAnimationFrame(now=>{
         port.request=0;
         if(port.on){port.pending=null;callback(now)}
       });
       return port.request
     }};
   ports.set(kind,port);
   chapters[kind](root,host,port);
   return port
 }
 function open(kind,back){
  if(owner)return;
  $('chapter').textContent=({config:'CONFIG',memory:'MEMORIES',cg:'GALLERY'})[kind];
  $('leave').textContent=back==='album'?'‹　作品に戻る':back==='title'?'‹　タイトルに戻る':back==='pause'?'‹　メニューに戻る':'‹　会話に戻る';
  $('home').hidden=back==='title';
  $('apply').hidden=kind!=='config';
  $('novel').inert=true;rack.hidden=false;
  if(ports.has(kind)){
    owner=ports.get(kind);
    owner.host.hidden=false;owner.on=true;owner.start?.();
    if(owner.pending)owner.frame(owner.pending)
  }else owner=mount(kind);
  rack.classList.toggle('animate',!!getSettings().motion);
  $('leave').blur()
 }
 function close(){
  if(!owner)return;
  const p=owner;
  p.exit?.();p.on=false;p.end?.();
  cancelAnimationFrame(p.request);p.request=0;
  p.host.hidden=true;rack.hidden=true;owner=null;$('novel').inert=false
 }
 function key(e){
  if(!owner||owner.root.querySelector('dialog[open]'))return;
  if(e.target.closest?.('#crossbar')&&['Enter',' '].includes(e.key))return;
  owner.keyboard?.(e);
  if(e.key==='Escape'&&!e.defaultPrevented){e.preventDefault();exit(false)}
 }
 $('leave').onclick=$('apply').onclick=()=>exit(false);
 $('home').onclick=()=>exit(true);
 return {open,close,key}
}

(async()=>{
 const P=Player,$=id=>document.getElementById(id),stage=$('stage'),canvas=$('screen'),actions=$('actions');
 const V=Vault,slots='aster.15.slots.v1',key='aster.15.progress.v1',meta='aster.15.navigation.v1',read=k=>{try{return JSON.parse(localStorage.getItem(k))}catch{return null}};
 const book=V.fresh(read(slots)||read('aster.14.slots.v1')||read('aster.13.slots.v1')||read('aster.12.slots.v1'));
 const prior=read(key)||read('aster.14.progress.v1')||read('aster.13.progress.v1')||read('aster.12.progress.v1')||read('aster.11.dialogue.v1'),system=read('aster.10.harmonics.v1')?.prefs;
 const s=P.create(prior,system,matchMedia('(prefers-reduced-motion: reduce)').matches);
 const Hubs=Nexus,nav=read(meta)||read('aster.14.navigation.v1')||read('aster.13.navigation.v1'),hub=Hubs.make(nav?.has??(s.path.length>1||s.read.size>0),nav?.plate);
 book.story=true;
 let lib=Keeps.library(s);
 const views=connectViews(()=>s.fx,changeSettings,leaveView,()=>lib.cg,()=>art);
 function changeSettings(prefs){
  s.fx=P.clean({...s.fx,...prefs});s.revision++;dirty=true;
  if(!s.fx.auto)s.auto=false;
  persist();mix()
 }
 function arrive(){
   if(!s.fx.motion||!stage.animate)return;
   stage.getAnimations().forEach(a=>a.cancel());
   stage.animate([{opacity:.48,transform:'translateY(4px)'},{opacity:1,transform:'none'}],{duration:235,easing:'ease-out'})
 }
 function leaveView(toTitle){
  views.close();
  if(toTitle){Hubs.transit(hub,s,'title');hub.cursor=hub.has?1:0}
  else Hubs.navigate(hub,s,'leave',P);
  resize();last=0;persist();mix();arrive();
  requestAnimationFrame(render)
 }
 const surface=(w,h)=>Object.assign(document.createElement('canvas'),{width:w,height:h});
 const art={};
 const load=name=>new Promise((resolve,reject)=>{
  const img=new Image();img.onload=()=>{art[name]=img;resolve()};img.onerror=()=>reject(Error(name));img.src=FILES[name]
 });
 try{
  const names=Object.keys(FILES).filter(k=>!['table','echo','home'].includes(k));
  const fonts=['700 26px Inter','700 32px Barlow','400 15px "DM Mono"'];
  await Promise.all([...names.map(load),Promise.race([new Promise(r=>setTimeout(r,700)),Promise.allSettled(fonts.map(f=>document.fonts?.load(f)))])])
 }catch(err){
  $('loadnote').textContent='画像を読み込めませんでした　'+err.message;
  $('retry').hidden=false;$('retry').onclick=()=>location.reload();return
 }
 const paint=makePainter(canvas,art,surface);
 let W,H,dirty=true,fitting=true,revision=-1,blocked=false,last=0,v=-1;
 const resize=()=>{fitting=dirty=true};
 addEventListener('resize',resize);document.addEventListener('fullscreenchange',resize);
 if(typeof ResizeObserver!=='undefined')new ResizeObserver(resize).observe(stage.parentElement);
 function fit(){
  const w=stage.parentElement.clientWidth,h=stage.parentElement.clientHeight;
  W=h>w*1.05?900:1600;H=W===900?P.K(h*900/w,1500,2080):900;
  const k=Math.min(w/W,h/H),dpr=Math.min(devicePixelRatio||1,2,1.35/k);
  stage.style.width=W*k+'px';stage.style.height=H*k+'px';
  canvas.width=Math.max(1,Math.round(W*k*dpr));canvas.height=Math.max(1,Math.round(H*k*dpr));fitting=false
 }
 let saved=read(slots)?0:-1,lastNav='';
 function note(str){if(book.open)V.message(book,str);else P.notify(s,str)}
 function persist(){
  const token=hub.plate+':'+hub.has;
  if(token!==lastNav){
   lastNav=token;
   try{localStorage.setItem(meta,JSON.stringify({has:hub.has,plate:hub.plate}))}catch{}
  }
  if(book.revision!==saved){
   saved=book.revision;
   try{localStorage.setItem(slots,JSON.stringify(book.data));book.session=blocked}
   catch{book.session=true;note('この画面を閉じるまで記録します')}
  }
  if(s.revision!==revision){
   revision=s.revision;
   const next=Keeps.library(s);
   if(hub.page==='game'&&!book.open){
    if(next.memory.some((on,i)=>on&&!lib.memory[i])){note(next.complete?'特別回想　'+P.E.afterword.title:'結末を記録　／　回想に追加');sound('bell')}
    else if(next.cg.some((on,i)=>on&&!lib.cg[i])){note('CG ギャラリーに追加しました');sound('select')}
   }
   lib=next;
   try{localStorage.setItem(key,P.dump(s))}catch{
    if(!blocked){note('この画面を閉じるまで記録します');blocked=book.session=true}
   }
  }
 }
 // Synchronized loops keep the musical phrase when the camera cuts.
 let ctx,channels=[],master,fxBus,loading=false;
 function mix(){
   if(!ctx)return;
   const phase=hub.page==='album'?(hub.album.view==='replay'?2:1):hub.page==='chart'?1:hub.page==='title'?0:P.node(s).phase,q=phase===1?1:phase>=2?2:0,t=ctx.currentTime;
   if(Hubs.external(hub)){master.gain.setTargetAtTime(0,t,.01);if(ctx.state==='running')ctx.suspend().catch(()=>{});return}
   if(!s.muted&&!document.hidden&&ctx.state==='suspended')ctx.resume().catch(()=>{});
   master.gain.setTargetAtTime(s.muted||document.hidden?0:s.fx.master*.01,t,.022);
   fxBus.gain.setTargetAtTime(s.fx.se*.01,t,.035);
   channels.forEach((bus,i)=>bus.gain.setTargetAtTime(i===q?s.fx.bgm*((book.open||s.overlay||hub.page==='pause')?.0045:.009):0,t,.23))
 }
 async function enable(){
  if(s.muted||document.hidden){mix();return}
  try{
   if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)();
    master=ctx.createGain();master.connect(ctx.destination);
    fxBus=ctx.createGain();fxBus.connect(master);mix()
   }
   if(ctx.state==='suspended')await ctx.resume();
   if(channels.length||loading)return;
   loading=true;
   const tracks=await Promise.all(['table','echo','home'].map(async name=>{
    const src=FILES[name];let buffer;
    if(src.startsWith('data:')){
      const raw=atob(src.split(',')[1]),u=new Uint8Array(raw.length);
      for(let i=0;i<raw.length;i++)u[i]=raw.charCodeAt(i);buffer=u.buffer
    }else buffer=await (await fetch(src)).arrayBuffer();
    return ctx.decodeAudioData(buffer)
   }));
   const start=ctx.currentTime+.05;
   channels=tracks.map((buffer,i)=>{
    const src=ctx.createBufferSource(),gain=ctx.createGain();gain.gain.value=0;
    src.buffer=buffer;src.loop=true;src.connect(gain);gain.connect(master);src.start(start);return gain
   });mix()
  }catch{loading=false;s.muted=true;note('音声を読み込めませんでした');mix()}
 }
 function sound(id){
  if(!ctx||s.muted||s.skip||document.hidden||Hubs.external(hub))return;
  const ring=id==='bell',cut=id==='cut';
  const notes=ring?[880,1318.51]:cut?[132,99]:id==='select'?[659.25,987.77]:[783.99];
  for(let [j,hz] of notes.entries()){
   const t=ctx.currentTime+j*(ring?.46:.068),o=ctx.createOscillator(),g=ctx.createGain();
   o.type=s.fx.tone===1?'triangle':'sine';o.frequency.value=hz*(s.fx.tone===2?.82:1);
   const end=t+(ring?1.67:cut?.34:.14);
   g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(ring?.19:cut?.21:.06,t+.007);
   g.gain.exponentialRampToValueAtTime(.0001,end);o.connect(g);g.connect(fxBus);o.start(t);o.stop(end+.01)
  }
 }
 function enlarge(){
   const fail=()=>P.notify(s,'全画面表示を利用できません');
   try{(document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen()).catch(fail)}catch{fail()}
 }
 const menuEnd=['again','route','reset','endTitle','chart','memory'];
 function turn(d){
   const count=book.mode==='save'?5:7;
   const p=(book.page+d+count)%count;
   V.move(book,p,0)
 }
 function shelfCommand(id){
   if(book.modal){
    if(id==='cancel')V.cancel(book);
    if(id==='accept')V.apply(book,s);
    return
   }
   if(id==='resume')V.close(book);
   else if(id==='load'||id==='save')V.switchMode(book,id);
   else if(id==='primary')V.ask(book,book.mode);
   else if(id==='delete'||id==='lock')V.ask(book,id);
   else if(id==='next'||id==='prev')turn(id==='next'?1:-1);
   else if(id.startsWith('page'))V.move(book,Number(id.slice(4)),0);
   else if(id.startsWith('slot')){
     const i=Number(id.slice(4));
     if(book.sel===i)V.ask(book,book.mode);
     else V.move(book,book.page,i)
   }
 }
 function autoCheck(before,depth){
   if(s.path.length===depth+1&&s.path[depth-1]===before.id)V.autosave(book,s,before)
 }
 function menuAction(id){
   if(id.startsWith('plate'))Hubs.slide(hub,Number(id.slice(5)));
   else if(id==='save'||id==='load'){
    V.show(book,id);book.origin=hub.page;s.hot='';s.skip=false;s.ttl=0
   }else{
    Hubs.navigate(hub,s,id==='cfg'?'config':id,P);
    if(Hubs.external(hub)){
     mix();views.open(hub.page,hub.back)
    }
   }
 }
 function act(id){
   if(book.fly||Hubs.external(hub))return;
   const before=P.node(s),depth=s.path.length;
   const writing=id==='accept'&&book.modal==='save';
   if(id==='resume')s.ttl=0;
   dirty=true;
   if(id==='mute'){s.muted=!s.muted;enable()}
   else if(!book.open&&id==='fs')enlarge();
   else if(!book.open&&hub.page==='album'){
    const b=hub.album,old=b.view;if(id==='zoom'){s.tx=s.ty=hub.px=hub.py=0}
    if(id==='extras'&&b.lib.complete){menuAction(b.kind)}
    else{
      Keeps.act(hub,id);s.hot='';
      if(hub.page!=='album'||b.view!==old)arrive()
    }
   }
   else if(!book.open&&!hub.modal&&(id==='cg'||id==='memory')){Keeps.open(hub,s,id);arrive()}
   else if(!book.open&&hub.page==='chart'){
    Chronicle.act(hub,s,book,id);
    if(hub.page!=='chart'){v=-1;arrive()}
   }
   else if(!book.open&&id==='chart'){Chronicle.enter(hub,s);arrive()}
   else if(!book.open&&(hub.page!=='game'||id==='pause'||id==='cfg'))menuAction(id);
   else if(book.open&&book.origin==='title'&&['quick','save','qload'].includes(id))return;
   else if(id==='quick'&&!book.modal){
    if(V.push(book,s,'quick'))note('クイックセーブしました')
   }
   else if(id==='qload'&&!book.modal){
    if(!book.data.quick.length)note('クイックセーブはありません');
    else{
     const open=book.open;if(!open)book.origin=hub.page;
     V.show(book,'load',[6,0]);V.ask(book,open?'load':'quickLoad')
    }
   }
   else if(book.open)shelfCommand(id);
   else if(id==='save'||id==='load'){
     menuAction(id)
   }
   else if(id==='auto'||id==='skip')P.toggle(s,id);
   else if(id==='hide'||id==='show'){s.hidden=!s.hidden;s.skip=false}
   else if(id==='go')P.forward(s);
   else if(id==='log')P.menu(s,id);
   else if(id==='close')P.menu(s,'');
   else if(id==='older'||id==='newer')s.logPage=P.K(s.logPage+(id==='older'?1:-1),0,Math.ceil(s.path.length/5)-1);
   else if(id.startsWith('jump'))P.back(s,Number(id.slice(4)));
   else if(id.startsWith('pick'))P.select(s,Number(id.slice(4)));
   else if(id==='again'||id==='route')P.back(s,s.path.indexOf(id==='again'?'r'+P.node(s).route+'.ask':'call'));
   else if(id==='reset')P.reset(s);
   else if(id==='endTitle')Hubs.transit(hub,s,'title');
   if(id!=='accept')autoCheck(before,depth);
   if(!book.open)book.origin=null;
   if(['new','continue','resumeGame','pause','yes','endTitle','resume'].includes(id)&&!hub.modal)arrive();
   mix();sound(writing||id==='quick'?'bell':id.startsWith('pick')||id==='accept'?'select':'key');persist()
 }
 function moveCursor(id){
  if(hub.page==='chart'||hub.page==='album')return;
  if(!book.open&&hub.page!=='game'){Hubs.choose(hub,id);return}
  if(id.startsWith('pick'))s.cursor=Number(id.slice(4));
  if(s.over&&menuEnd.includes(id))s.cursor=menuEnd.indexOf(id)
 }
 let controls=new Map(),geometry='';
 function sync(hits){
  const sig=hits.map(h=>[h.id,h.x,h.y,h.w,h.h].join('@')).join('|')+W+'/'+H;
  if(sig!==geometry){
   geometry=sig;
   const ids=new Set(hits.map(h=>h.id));
   for(const [id,b] of controls)if(!ids.has(id)){b.remove();controls.delete(id);if(s.hot===id)s.hot=''}
   for(let [i,h] of hits.entries()){
    const id=h.id;let b=controls.get(id);
    if(!b){
     b=document.createElement('button');b.id='cmd-'+id;b.type='button';
     b.onclick=()=>{
      if(hub.page==='album'&&hub.album.dragEnd>performance.now()-140)return;
      act(id)
     };
     b.onpointerenter=e=>{s.hot=id;if(e.pointerType!=='touch')moveCursor(id);dirty=true};
     b.onpointerleave=()=>{if(s.hot===id)s.hot='';dirty=true};
     b.onfocus=()=>{moveCursor(id);dirty=true};
     controls.set(id,b)
    }
    if(actions.children[i]!==b)actions.insertBefore(b,actions.children[i]||null);
    Object.assign(b.style,{left:h.x/W*100+'%',top:h.y/H*100+'%',width:h.w/W*100+'%',height:h.h/H*100+'%'})
   }
  }
  for(const {id,name} of hits){
   const a=controls.get(id);
   if(a.getAttribute('aria-label')!==name)a.setAttribute('aria-label',name);
   if(id==='auto'||id==='skip')if(a.getAttribute('aria-pressed')!==String(s[id]))a.setAttribute('aria-pressed',s[id])
  }
 }
 stage.addEventListener('pointerdown',e=>{
  if(hub.page==='album'&&hub.album.view==='photo'&&hub.album.zoom&&e.target.id.match(/^cmd-(play|clean)$/)){
   const p=hub.album.drag={x:e.clientX,y:e.clientY,tx:s.tx,ty:s.ty};
   e.target.setPointerCapture?.(e.pointerId)
  }
 });
 for(const type of ['pointercancel','pointerup'])stage.addEventListener(type,e=>{
  const b=hub.album;
  if(b?.drag){
   if(Math.hypot(b.drag.x-e.clientX,b.drag.y-e.clientY)>6)b.dragEnd=performance.now();
   b.drag=null
  }
 });
 stage.addEventListener('pointermove',e=>{
  const p=hub.page==='album'&&hub.album.drag;
  if(p){
   s.tx=P.K(p.tx+(p.x-e.clientX)/canvas.clientWidth,-.5,.5);
   s.ty=P.K(p.ty+(p.y-e.clientY)/canvas.clientHeight,-.5,.5);
   return
  }
  if(e.pointerType==='touch')return;
  const b=stage.getBoundingClientRect();s.tx=(e.clientX-b.left)/b.width-.5;s.ty=(e.clientY-b.top)/b.height-.5
 });
 stage.addEventListener('pointerleave',e=>{if(e.pointerType!=='touch'&&!hub.album?.drag)s.tx=s.ty=0});
 stage.addEventListener('contextmenu',e=>{e.preventDefault();if(book.open)act(book.modal?'cancel':'resume');else if(hub.page==='album')act('return');else if(hub.modal)act('no');else if(hub.page==='chart')act('leaveMap');else if(hub.page==='pause')act('resumeGame');else if(hub.page!=='game')return;else if(s.overlay)act('close');else if(!s.over)act('hide')});
 let lastScroll=-1000;
 stage.addEventListener('wheel',e=>{
  if(!e.deltaY||e.ctrlKey||s.hidden)return;
  e.preventDefault();
  if(e.timeStamp-lastScroll<260)return;lastScroll=e.timeStamp;
  if(hub.page==='chart'||hub.page==='album'){act(e.deltaY>0?'next':'prev');return}
  if(!book.open&&hub.page!=='game'){if(!hub.modal){Hubs.step(hub,e.deltaY>0?1:-1);dirty=true}return}
  if(book.open)act(e.deltaY<0?'prev':'next');else if(!s.overlay&&e.deltaY<0)act('log');else if(s.overlay==='log')act(e.deltaY<0?'older':'newer')
 },{passive:false});
 addEventListener('keydown',e=>{
  if(Hubs.external(hub)){views.key(e);return}
  const k=e.key.toLowerCase(),advance=k==='enter'||k===' ';
  if(e.altKey||e.metaKey||e.ctrlKey||e.isComposing)return;
  if(advance&&e.target.tagName==='BUTTON'&&e.target.matches(':focus-visible')&&e.target.id!=='cmd-go'&&e.target.id!=='cmd-show')return;
  if((k==='f5'||k==='f9')&&!s.overlay&&!s.hidden)e.preventDefault();
  if(e.repeat&&!k.startsWith('arrow'))return;
  let op;
  if(book.open){
   if(book.fly)return;
   if(book.modal){
    if(k==='escape')op='cancel';else if(advance)op='accept'
   }else if(k.startsWith('arrow')||/^[1-6]$/.test(k)){
    const d=({arrowleft:-1,arrowright:1,arrowup:-2,arrowdown:2})[k];
    V.move(book,book.page,d?(book.sel+d+6)%6:Number(k)-1);
    if(e.target.tagName==='BUTTON')e.target.blur();
    dirty=true;e.preventDefault();return
   }else op=advance?'primary':({escape:'resume',d:'save',r:'load',m:'mute',f5:'quick',f9:'qload',pageup:'prev',pagedown:'next'})[k]
  }else if(hub.page==='album'){
   op=advance?'play':({escape:'return',arrowleft:'prev',arrowright:'next',arrowup:'up',arrowdown:'down',g:'layout',h:'clean',z:'zoom',a:'autoPlay',m:'mute',f:'fs'})[k];
   if(op==='autoPlay'&&!s.fx.auto)op='';
   if(op&&e.target.tagName==='BUTTON')e.target.blur()
  }else if(hub.page==='chart'){
   if(hub.map.confirm)op=advance?'accept':k==='escape'?'cancel':'';
   else op=advance?'readHere':({escape:'leaveMap',t:'leaveMap',home:'locate',p:'tour',m:'mute',f:'fs',arrowleft:'left',arrowright:'right',arrowup:'up',arrowdown:'down','1':'node2','2':'node3','3':'node4'})[k];
   if(op&&e.target.tagName==='BUTTON')e.target.blur()
  }else if(hub.page!=='game'){
   if(!hub.modal&&k==='t')op='chart';
   else if(hub.modal)op=k==='escape'?'no':advance?'yes':'';
   else if(k.startsWith('arrow')){
     if(e.target.tagName==='BUTTON')e.target.blur();
     if(k==='arrowup'||k==='arrowdown')Hubs.step(hub,k==='arrowup'?-1:1);
     else Hubs.slide(hub,hub.plate+(k==='arrowright'?1:-1));
     dirty=true;persist();e.preventDefault();return
   }else if(advance)op=Hubs.rows(hub)[hub.cursor];
   else if(k==='escape'&&hub.page==='pause')op='resumeGame';
   else op=({m:'mute',f:'fs',c:'config',r:'load',g:'cg',d:hub.page==='pause'?'save':''})[k]
  }else if(s.overlay){
   if(k==='escape'||k==='l')op='close';
   else if(s.overlay==='log')op=({arrowleft:'older',arrowup:'older',arrowdown:'newer',arrowright:'newer',pageup:'older',pagedown:'newer'})[k]
  }else if(s.hidden){if(advance||k==='escape'||k==='h')op='show'}
  else if(k==='t')op='chart';
  else if(k==='escape')op='pause';
  else if(['f5','f9','d','r'].includes(k))op=({f5:'quick',f9:'qload',d:'save',r:'load'})[k];
  else if(k==='m'||k==='f'||k==='c'||k==='l')op=({m:'mute',f:'fs',c:'cfg',l:'log'})[k];
  else if(s.over||P.ready(s)){
    const list=s.over?menuEnd:P.node(s).choice.map((_,i)=>'pick'+i);
    if(k.startsWith('arrow')){
      s.cursor=(s.cursor+list.length+(['arrowleft','arrowup'].includes(k)?-1:1))%list.length;
      if(e.target.tagName==='BUTTON')e.target.blur();dirty=true;e.preventDefault();return
    }
    if(advance)op=list[s.cursor];else if(/^[1-6]$/.test(k))op=list[Number(k)-1];
    else if(k==='h'&&!s.over)op='hide'
  }else if(advance||k==='arrowright')op='go';
  else op=({h:'hide',a:'auto',s:'skip',arrowleft:'log'})[k];
  if(op){e.preventDefault();act(op)}
 });
 addEventListener('aster:config',e=>{if(e.detail?.prefs)changeSettings(e.detail.prefs)});
 addEventListener('pagehide',persist);
 document.addEventListener('visibilitychange',()=>{last=0;dirty=true;mix();if(document.hidden)persist()});
 function render(now){
  if(Hubs.external(hub))return;
  const dt=last?Math.min(.13,(now-last)/1000):0;
  const pause=!book.open&&hub.page!=='game'?(hub.age<.7||hub.stamp<.25||hub.blend<1?.012:s.fx.motion?.032:.1):book.open?(book.fly||book.glide<.4||book.phase<.65||book.flash>0?.012:s.fx.motion?.032:.096):
   (s.overlay||(!s.fx.motion&&P.finished(s)))?.096:P.finished(s)&&s.age>.7?.032:.012;
  if(!dirty&&last&&dt<pause){
   requestAnimationFrame(render);return
  }
  if(fitting)fit();last=now;
  if(book.open){
   if(V.tick(book,s,dt)){Hubs.transit(hub,s,'game');book.origin=null;mix();sound('bell')}
  }else if(hub.page!=='game'){
    if(hub.page==='chart'){
     const g=hub.map,i=g.index;
     Chronicle.tick(g,dt,s.fx);
     if(g.index!==i)sound('select');
    }
    if(hub.page==='album'){
     const b=hub.album,mode=b.view;
     Keeps.tick(hub,dt,s.fx);
     if(mode!==b.view){s.hot='';mix()}
     const row=b.cards[b.index],line=b.view==='replay'?b.lines[b.line]:null;
     const msg=line?P.cast[line.who].name+'　'+line.text:row.name+'　'+(row.open?row.line:row.hint);
     if($('speak').textContent!==msg)$('speak').textContent=msg
    }
    Hubs.tick(hub,dt,s.fx);const f=1-Math.exp((hub.page==='album'&&hub.album.view==='photo'?-17:-5)*dt);
    hub.px+=(s.tx-hub.px)*f;hub.py+=(s.ty-hub.py)*f
  }else{
    const before=P.node(s),depth=s.path.length;
    P.tick(s,dt);autoCheck(before,depth)
  }
  if(hub.page==='game'&&v!==s.version){
   v=s.version;const n=P.node(s);
   $('speak').textContent=P.cast[n.who].name+'　'+n.text;
   mix();if(n.cue)sound(n.cue)
  }
  if(hub.page==='chart'){
    const k=Chronicle.info(hub.map,s),str='航跡　'+k.time+'　'+k.title+'　'+k.label;
    if($('speak').textContent!==str)$('speak').textContent=str
  }
  sync(paint(s,W,H,book,hub));persist();dirty=false;
  requestAnimationFrame(render)
 }

 render(performance.now());$('loading').hidden=true
})();
