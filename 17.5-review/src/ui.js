const UI=(()=>{
 const paths={
 star:'M12 2 15.1 8.4 22 9.3 17 14.2 18.2 21 12 17.8 5.8 21 7 14.2 2 9.3 9 8.4Z',
 pencil:'M4 16 16 4l4 4L8 20H4zm10-10 4 4',
 
 book:'M4 4h6l2 2 2-2h6v15h-6l-2 2-2-2H4z M12 6v15',
 undo:'M9 5 3 11l6 6M3 11h11q6 0 6 7',redo:'m15 5 6 6-6 6m6-6H10q-6 0-6 7',
 folder:'M2 20V4h7l3 3h9v4M2 20l3-10h17l-3 10z',
 export:'M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5',
 list:'M3 5h2m4 0h12M3 12h2m4 0h12M3 19h2m4 0h12',
 plus:'M12 4v16M4 12h16',minus:'M4 12h16',search:'M17 10a7 7 0 1 0-14 0 7 7 0 0 0 14 0Zm-2 5 6 6',
 monitor:'M2 4h20v13H2zM8 21h8m-4-4v4',mute:'M3 9h4l6-5v16l-6-5H3zM17 10l5 5m0-5-5 5',sound:'M2 9h5l6-5v16l-6-5H2zM16 9q3 3 0 6m3-9q6 6 0 12',
 expand:'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6',reset:'M4 4v6h6m-6 0a8 8 0 1 1 1 7',
 back:'M5 5v14m13-14-10 7 10 7z',next:'M19 5v14M6 5l10 7-10 7z',play:'M6 4v16l13-8Z',pause:'M5 4h4v16H5zm10 0h4v16h-4z',
 flow:'M2 9h6v6H2zM16 3h6v6h-6zM16 15h6v6h-6zM8 12h4V6h4M12 12v6h4',
 compare:'M10 4H2v16h8zm4 0h8v16h-8z',text:'M4 8V4h16v4M12 4v16m-4 0h8',sliders:'M3 6h5m4 0h9M3 18h9m4 0h5M3 12h13m4 0h1M8 4v4m8 2v4m-4 2v4',
 check:'M4 12l5 5L20 6',keys:'M2 5h20v14H2zM6 10h1m4 0h1m4 0h1M8 15h8',x:'M5 5l14 14M19 5 5 19',
 right:'M9 5l7 7-7 7',up:'M5 15l7-7 7 7',down:'M5 9l7 7 7-7',end:'M6 21V3h13l-3 5 3 5H6',
 trash:'M4 6h16M9 3h6M6 6l1 15h10l1-15M10 10v7m4-7v7',
 msg:'M3 4h18v13H10l-5 4v-4H3zM7 9h10M7 13h6',
 branch:'M5 4v16m0-4q12 0 12-10m-4 4 4-5 4 5',pin:'M5 10a7 7 0 1 1 14 0q0 4-7 11-7-7-7-11m9 0a2 2 0 1 1-4 0 2 2 0 1 1 4 0',
 duplicate:'M3 3h13v4H7v9H3zM8 8h13v13H8z',warn:'M12 3 2 21h20ZM12 10v4m0 3v.2'
 };
 const icon=(k,w=17)=>'<svg width="'+w+'" height="'+w+'" viewBox="0 0 24 24" fill="'+(['play','pause'].includes(k)?'currentColor':'none')+'" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.65" aria-hidden="true"><path d="'+paths[k]+'"/></svg>';
 const esc=s=>String(s??'').replace(/[<>&"']/g,m=>({'<':'&lt;','>':'&gt;','&':'&amp;','"':'&quot;',"'":'&#39;'}[m])),num=n=>String(n).padStart(2,'0');
 const cast=Object.fromEntries(seed.cast.map(r=>[r.id,r])),art=media.art;
 const faceCache={};
 // Cache cropped face thumbnails at a fixed size, independent of layout scale.
 function faces(){
  for(const r of seed.cast){
   const pic=new Image(),guest=r.i>=3;
   pic.onload=()=>{
    const cv=document.createElement('canvas');cv.width=cv.height=100;
    const a=pic.width/(guest?3:1),x=(guest?r.i-3:0)*a;
    const size=Math.min(a,pic.height*(guest?.34:.45));
    cv.getContext('2d').drawImage(pic,x+Math.max(0,Math.min(a-size,a*r.eye[0]-size*.5)),Math.max(0,r.eye[1]*pic.height-size*.44),size,size,0,0,100,100);
    document.body.style.setProperty('--face-'+r.id,'url("'+cv.toDataURL('image/jpeg',.9)+'")')
   };
   pic.src=art[r.id]||art.guests
  }
 }
 const face=id=>cast[id]?'<i class="face" style="background-image:var(--face-'+id+');background-color:'+cast[id].color+'40"></i>':'<i>'+icon('text')+'</i>';
 const artCss=k=>{let a=cast[k];return a?.i>=3?'background-image:url("'+art.guests+'");background-position:'+(a.i-3)*50+'% 18%;background-size:300% auto':'background-image:url("'+art[k]+'")'};
 function plate(root,n,index,ch){
  const line=n.lines[index],r=cast[line.actor],guest=cast[n.pic]?.i>=3;
  root.innerHTML='<div class="shot" style="--ink:'+(r?.color||'#ffe0ad')+'"><div class="art"></div>'+(guest?'<div class="art trio"></div>':'')+'<div class="veil"></div><div class="stagefx '+(n.fx==='scan'?'scans':'')+'"></div><div class="spark"></div><div class="halo">CHAPTER　'+num(n.ch+1)+'<b>'+esc(ch.title)+'</b><i></i></div><div class="timecode"><span>'+esc(ch.place)+'</span>'+esc(ch.time)+'</div><div class="captionBox"><div class="speaker">'+esc(Director.names[line.actor])+'<small>'+(r?r.en+'　/　'+r.role:'ASTER')+'</small><div class="wave">'+('<i></i>'.repeat(21))+'</div></div><div class="words"></div><i class="dia"></i></div></div>';
  const box=root.firstChild,arts=box.querySelectorAll('.art'),wave=box.querySelectorAll('.wave i'),name=box.querySelector('.halo'),words=box.querySelector('.words');
  arts[0].style.cssText=artCss(guest?'deck':n.pic);if(guest)arts[1].style.cssText=artCss(n.pic);
  if(n.fx==='stars')box.querySelector('.spark').innerHTML=Array.from({length:36},(_,i)=>'<b style="left:'+(i*773%100)+'%;top:'+(i*i*13%69)+'%;width:'+(i%3+1)+'px;height:'+(i%3+1)+'px;opacity:'+(i%7+1)/9+'"></b>').join('');
  const particles=box.querySelector('.spark'),chars=Array.from(line.text),dur=Math.min(85,Math.max(16,chars.length*1.25));
  words.style.fontSize=chars.length>90?'2.1cqw':'';
  return frame=>{
   const t=frame/95,ease=1-(1-t)**3,z=n.zoom/100*(1+(n.motion==='still'?0:n.motion==='pull'?1-ease:ease)*.055);
   for(const a of arts)a.style.transform='translateX('+(z-1)*n.pan*.46+'%) scale('+z+')';
   name.style.transform='translateX('+(-13*(1-ease))+'px)';name.style.opacity=Math.min(1,.35+t*4);
   particles.style.transform='translateY('+(-2*t)+'%)';
   words.textContent=chars.slice(0,Math.floor(chars.length*Math.min(1,frame/dur))).join('')||'　';
   wave.forEach((el,i)=>el.style.height=(16+Math.abs(Math.sin(i*2.714+frame*.24))*Math.sin(i*.15)*84)+'%')
  }
 }
 return {icon,esc,num,face,faces,cast,artCss,plate}
})();
