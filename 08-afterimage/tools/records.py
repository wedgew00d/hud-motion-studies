"""Recreate the 75 supplemental film stills from HUD Motion Studies 01–07."""
from pathlib import Path
from concurrent.futures import ThreadPoolExecutor
import subprocess,sys,json
ROOT=Path(__file__).resolve().parents[1]
REPO=Path(sys.argv[1]).resolve()
# chapter, first index (one based), midpoint of whole-second intervals, Japanese shot titles
groups=[
(3,26,[0,4,5,8,12,16,23,25,28,32,33,36,39],'通話待機 澪の回線 夜の通信室 周波数を合わせて ひとりの夜 約束の時間 艦長の選択 礼華の回線 夜更けの微笑 もう一人の相手 セラの回線 格納庫から おやすみの前に'),
(6,39,[0,2,5,8,13,17,20,26,30,34,38,43],'軌道の交差 セラを探して 格納庫への誘い 最初の待ち合わせ 朝日のなかで 礼華を探して 展望室への誘い 星明かりの横顔 澪を探して 海辺への誘い 青い夜明け 静かな笑顔'),
(5,51,[1,5,9,11,15,18,22,28,32,39],'水平線の灯 アステル湾 残光の帯 追いかけた光 最初の接触 呼び声 赤と白の記憶 軌道の復元 起動信号 最初の着信'),
(7,61,[6,10,18,20,24,27,32,36,38,40,43,47,51,53,56],'交わる航路 セラの選択 薄明の航路 第一報 海峡へ 青い航跡 境界線 収束する光 港の座標 西埠頭の灯 視界の先 経過時間 二つの灯 東の回線 夜明けの珈琲'),
(4,76,[1,5,8,11,15,19,23,28,34],'夜明け前の星 地表へ アステル海峡 紅い境界 交差点 港湾区画 港の二択 西埠頭 灯の行方'),
(2,85,[0,2,4,6,8,10,13,14,15,18],'第七ドック 展開図 機影 透過走査 構造の奥へ 浮遊する外装 一体化 バイザー 蒼い眼 メリディアン'),
(1,95,[0,3,6,10,14,18],'深海の信号 反響の地形 声の輪郭 悠遠 水中の光 彼方へ')]
def extract(row):
 study,offset,times,names=row
 names=names.split()
 assert len(times)==len(names)
 mp4=next(REPO.glob('0%d-*/*.mp4'%study))
 result=[]
 for i,(n,title) in enumerate(zip(times,names)):
  result.append(dict(id='cut%03d'%(offset+i),source=study,name=title,second=n+.5))
 if not all((ROOT/'cuts'/(r['id']+'.webp')).exists() for r in result):
  vf="fps=fps=1:start_time=0,select='"+"+".join("eq(n,%d)"%n for n in times)+"',scale=1152:648:flags=lanczos"
  subprocess.run(['ffmpeg','-nostdin','-loglevel','error','-threads','2','-filter_threads','1','-i',str(mp4),'-vf',vf,'-fps_mode','vfr','-c:v','libwebp','-quality','83','-threads','2','-f','image2','-start_number',str(offset),'-y',str(ROOT/'cuts/cut%03d.webp')],check=True)
 print('chapter',study,'ok',flush=True)
 return result
if __name__=='__main__':
 (ROOT/'cuts').mkdir(exist_ok=True)
 with ThreadPoolExecutor(3) as pool:
  data=[c for group in pool.map(extract,groups) for c in group]
 assert len(data)==75
 (ROOT/'films.json').write_text(json.dumps(data,ensure_ascii=False,indent=1),encoding='utf8')
