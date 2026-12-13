/* Bake a fictitious coastal height field and a rotary assembly platen. */
function surfaces(){
 const rand=Motion.rng(5318),N=2048;
 const tile=(n)=>{const el=document.createElement('canvas');el.width=el.height=n;return el.getContext('2d')};
 const c=tile(N),r=tile(N),arr=new Float32Array(N*N);
 for(let k=0;k<9;k++){
  const size=(1<<k)*4, step=N/size,amp=.53**k;
  const table=Float32Array.from({length:(size+1)**2},()=>rand()-.49);
  for(let j=0;j<N;j++){
   const y=j/step,a=~~y,b=(a*(size+1)),dy=y-a,Y=dy*dy*(3-2*dy);
   for(let i=0;i<N;i++){
    const x=i/step,d=~~x,h=b+d,dx=x-d,X=dx*dx*(3-2*dx);
    arr[j*N+i]+=amp*((1-Y)*(table[h]*(1-X)+table[h+1]*X)+Y*(table[h+size+1]*(1-X)+table[h+size+2]*X));
   }
  }
 }
 const im=c.createImageData(N,N),data=im.data,level=arr[N*N/2+N/2]-.014;
 for(let i=0;i<arr.length;i++){
   const f=arr[i]-level, d=Math.abs(f),g=Math.abs(arr[i-1]-arr[i+1])*.45+Math.abs(arr[i-N]-arr[i+N])*.45+.001;
   const l=(x,w)=>Math.max(0,1-Math.abs(x)/g/w);
   data[4*i]=128+f*355;data[4*i+1]=255*Math.min(1,l(f,2.6)+l(f+.032,1.8)*.53+.45*l(f-.076,1.9)+.33*l((d+.009)% .018-.009,.98));
   data[4*i+2]=Math.min(255,Math.max(0,92+(arr[i+N]-arr[i-1])*4300))*Math.min(1,Math.max(0,f*35));
   data[4*i+3]=255;
 }
 c.putImageData(im,0,0);
 const tau=Math.PI*2;
 r.translate(1024,1024);r.font='bold 17px monospace';r.textAlign='center';
 function arc(radius,w,angle,len,color){
    r.strokeStyle=color;r.lineWidth=w;r.beginPath();r.arc(0,0,radius,angle,angle+len);r.stroke()
 }
 for(let n=0;n<18;n++){
   const rad=[76,141,168,196,255,260,285,313,362,372,404,428,467,486,510,624,752,902][n];
   arc(rad,n===5?4:1.35,0,tau,n%3?'#5c98bb':'#193c62');
   const count=[24,72,144,36,180,360][n%6];
   for(let j=0;j<count;j++){
     const a=j*tau/count,k=(j%5===0?11:4)*(n>12?1.8:1);
     r.save();r.rotate(a);r.fillStyle=n%3?'#93dfff':'#3974a6';r.fillRect(-.75,rad+2,1.5,k);
     if(n===14&&!(j%6)){r.fillStyle='#9ad5ff';r.fillText(String(j*360/count).padStart(3,'0'),0,-rad-17)}
     if(n===16&&!(j%10)){r.fillStyle='#98daff';r.fillRect(-14,-rad,28,1.6);r.fillRect(-.8,-rad-14,1.6,28)}
     r.restore();
   }
   if([2,7,10,13,15,17].includes(n))for(let i=0;i<14;i++){
     arc(rad-7,3+rand()*7,i*tau/14,.025+.39*rand(),i%4?'#4badd9':'#f32462');
     if(i%3===0)for(let j=0;j<19;j++)arc(rad-20,8,i*tau/14+j*.008,.003,'#92c5d8');
   }
 }
 return [c.canvas,r.canvas]
}
