 return function draw(state,width,height,dt=1/30){
  s=state;W=width;H=height;X=W/2;Y=H/2;m=W<H;age=s.age;t=s.t;hot=s.hot;hits=[];fx={glow:true,bloom:53};
  c.setTransform(canvas.width/W,0,0,canvas.height/H,0,0);
  people=V.chs(s);now=N[s.k];chapter=C[now.ch];lens=Optics.view(s,W,H,dt);P=lens.project;
  if(s.mode==='map')mapView();else story();
  if(s.panel)menu();
  if(s.confirm)confirmBox();
  if(s.ttl>0&&!s.confirm)a(min(1,s.ttl*3),()=>{
   const y=m?H*.39:107,w=m?803:675;
   path(bevel(X-w/2,y,w,72,17),black+'ec');line(X-w/2+20,y,X+w/2,y,gold,2);
   fit(s.hint,X,y+36,w-47,m?27:21,gold,jp,1,'center')
  });
  return hits
 }
}
