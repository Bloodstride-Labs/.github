// Render an original field of incandescent contour lines once at device resolution.
(() => {
  const canvas = document.querySelector("#flare");
  const ctx = canvas.getContext("2d");
  const lab = document.body.dataset.view === "lab";
  const s = Math.min(1.7, window.devicePixelRatio || 1);
  canvas.width = 940*s;
  canvas.height = 800*s;
  ctx.scale(s,s);
  let seed = lab ? 731 : 911;
  function rnd() {
    seed = Math.imul(1664525,seed)+1013904223|0;
    return (seed>>>0)/4294967296;
  }
  function glow(x,y,rad,colors) {
    const g = ctx.createRadialGradient(x,y,0,x,y,rad);
    for (const [at,c] of colors) g.addColorStop(at,c);
    ctx.fillStyle = g;
    ctx.fillRect(x-rad,y-rad,rad*2,rad*2);
  }
  ctx.globalCompositeOperation = "lighter";
  glow(527,387,480,[[0,"#ff2400"],[.24,"#b70700"],[.49,"#520005"],[1,"#13000000"]]);
  glow(700,480,390,[[0,"#bb1900ac"],[1,"#35000000"]]);
  for(let i=0;i<2500;i++){
    const x=rnd()*940,y=rnd()*800,r=.2+rnd()**6*1.5;
    ctx.fillStyle="rgba(255,131,84,"+rnd()*.62+")";
    ctx.fillRect(x,y,r,r);
  }
  const tau=Math.PI*2;
  function orbit(yaw, lift, side, hue) {
    ctx.save();ctx.translate(516+side*66,394);ctx.rotate(yaw);
    for(let j=0;j<94;j++){
      const n=j/93, phase=n*tau;
      const w=156+96*n, h=109+72*n;
      const brightness=(1+Math.cos(phase*2))*.5;
      ctx.beginPath();
      for(let i=0;i<=340;i++){
        const a=i/340*tau, lobes=1+.105*Math.sin(3*a+phase*.53)+.036*Math.cos(5*a-1.1);
        const x=w*lobes*Math.cos(a)+23*Math.cos(phase);
        const y=h*lobes*Math.sin(a)+lift*Math.sin(phase)+20*Math.cos(2*a+phase);
        if (i===0)ctx.moveTo(x,y);else ctx.lineTo(x,y);
        if(rnd()<.012){
          const d=rnd()*2.2;
          ctx.fillStyle="rgba(255,156,78,.7)";
          ctx.fillRect(x,y,d,d);
        }
      }
      ctx.strokeStyle="rgba("+hue+","+(0.12+.35*brightness)+")";
      ctx.lineWidth=j%13===0?1.35:.64;ctx.stroke();
    }
    ctx.restore();
  }
  if(lab) {
    ctx.globalCompositeOperation="source-over";
    const sun=ctx.createRadialGradient(489,352,2,495,386,188);
    sun.addColorStop(0,"#10090b");sun.addColorStop(.78,"#210508");sun.addColorStop(.96,"#740908");sun.addColorStop(.997,"#ff5935");sun.addColorStop(1,"#fff8b0");
    ctx.beginPath();ctx.arc(495,386,188,0,tau);ctx.fillStyle=sun;ctx.fill();
    ctx.globalCompositeOperation="lighter";
    glow(362,254,158,[[0,"#ffecac"],[.04,"#ff8848"],[.22,"#e4220a"],[1,"#b0000000"]]);
    ctx.save();ctx.translate(495,386);ctx.rotate(-.43);
    for(let j=0;j<200;j++){
      const u=j/199;
      ctx.beginPath();
      for(let i=0;i<=420;i++){
        const t=i/420*tau;
        const a=(235+186*u)*Math.cos(t),b=(50+50*u)*Math.sin(t)+13*Math.sin(3*t+u*5);
        const back=b<0&&a*a+b*b<187*187;
        if(!i||back)ctx.moveTo(a,b);else ctx.lineTo(a,b);
        if(!back&&rnd()<.008) {
          ctx.fillStyle="#ff7332";ctx.fillRect(a,b,1+rnd()*3,.5+rnd());
        }
      }
      ctx.strokeStyle="rgba(255,"+(32+u*37)+",8,"+(.025+.28*(1-u)**2+.2*rnd()**10)+")";
      ctx.lineWidth=j%20===0?1.22:.64;ctx.stroke();
    }
    ctx.restore();
    glow(613,474,107,[[0,"#ff782a99"],[1,"#ff220000"]]);
  } else {
    orbit(-.57,32,-1,"255,39,6");
    orbit(.59,-27,1,"255,68,21");
    glow(511,402,120,[[0,"#ff7335aa"],[1,"#ff220000"]]);
  }
  for(let i=0;i<800;i++){
    const x=rnd()*940,y=rnd()*800;
    if(lab && (x-495)**2+(y-386)**2<185**2) continue;
    const r=rnd()**9*3;
    ctx.fillStyle="rgba(255,150,76,"+(.14+rnd()*.7)+")";
    ctx.fillRect(x,y,1+r,r+.5);
  }
})();
