// Lock a continuous score to the same timeline as the pictures. Effects keep their existing cue player.
function makeScore(url,failed=()=>{}){
 let track,running=false,previous=0;
 return (play,frames,speed=1)=>{
  if(!play||!url){if(running){track.pause();running=false}return}
  const seconds=frames/24;
  if(!track){track=new Audio(url);track.volume=.68;track.preload='auto'}
  if(!running||seconds<previous||track.playbackRate!==speed||
     (track.readyState>=3&&!track.seeking&&Math.abs(track.currentTime-seconds)>.1)){
    track.playbackRate=speed;track.currentTime=seconds
  }
  previous=seconds;
  if(!running){
   running=true;
   track.play().catch(e=>{if(e.name!=='AbortError'&&running){running=false;failed()}});
  }
 }
}
