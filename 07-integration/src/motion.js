/* Motion primitives. No browser, rendering or game dependencies. Seconds, in absolute time. */
const Motion = (() => {
  const clamp = (x,a=0,b=1)=>Math.max(a,Math.min(x,b));
  const mix = (a,b,k)=>a+(b-a)*k;
  const unit = (t,a,b)=>a===b?+(t>=a):clamp((t-a)/(b-a));
  const smooth = (t,a,b)=>{const u=unit(t,a,b);return u*u*(3-2*u)};
  const out = (t,a,b)=>1-(1-unit(t,a,b))**4;
  const band = (t,a,b,c,d)=>smooth(t,a,b)*(1-smooth(t,c,d));
  const tween = (p,q,k)=>p.map((n,i)=>mix(n,q[i],k));
  function at(keys,t){
    if(t<=keys[0][0])return keys[0][1];
    for(let i=1;i<keys.length;i++){
      const [b,q,curve=smooth]=keys[i], [a,p]=keys[i-1];
      if(t<=b)return tween(p,q,curve(t,a,b));
    }
    return keys[keys.length-1][1];
  }
  // Constant speed even when segment lengths differ. Accepts a normalised progress.
  function trim(path,progress){
    if(path.length<2)return path.slice();
    const lengths=path.slice(1).map(([x,y],i)=>Math.hypot(x-path[i][0],y-path[i][1]));
    let left=clamp(progress)*lengths.reduce((a,b)=>a+b,0), pts=[path[0]];
    for(let i=0;i<lengths.length&&left>0;i++){
      const l=lengths[i]; if(!l)continue;
      pts.push(tween(path[i],path[i+1],Math.min(left/l,1))); left-=l;
    }return pts;
  }
  function rng(seed=73){let s=seed>>>0;return ()=>((s=(Math.imul(s,1664525)+1013904223)>>>0)/4294967296)}
  // XYZ model -> view -> 2D. The exact same columns are passed to the vertex shader.
  function rig([x,y,scale,yaw=0,pitch=0,roll=0],focal=2000){
    const [a,b,c]=[yaw,pitch,roll].map(Math.cos),[d,e,f]=[yaw,pitch,roll].map(Math.sin);
    const col=(i,j,k)=>{
      const u=a*i+d*k, v=a*k-d*i, w=b*j-e*v;
      return [(u*c-w*f)*scale,(u*f+w*c)*scale,(e*j+b*v)*scale];
    };
    const basis=[...col(1,0,0),...col(0,1,0),...col(0,0,1)];
    function project([i,j,k]){
      const coord=l=>basis[l]*i+basis[l+3]*j+basis[l+6]*k;
      const w=focal/Math.max(focal-coord(2),1);
      return [x+w*coord(0),y-w*coord(1),w];
    }
    return {basis,origin:[x,y,focal],project};
  }
  return {clamp,mix,unit,smooth,out,band,tween,at,trim,rng,rig};
})();
if(typeof module==='object'&&module.exports)module.exports=Motion;
