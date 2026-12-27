// Perspective projection and a depth buffer keep the models usable without a GPU.
(() => {
 const canvas = document.querySelector('#volume')
 const toggle = document.querySelector('#rotate')
 const ctx = canvas.getContext('2d')
 const data = Uint8Array.from(atob('MODEL_BYTES'),c=>c.charCodeAt(0))
 const view = new DataView(data.buffer)
 const count=view.getUint32(0,true)
 const index=new Uint16Array(data.buffer,8+count*12,view.getUint32(4,true))
 const points=new Float32Array(count*6)
 const colors=new Float32Array(count*3)
 const projected=new Float32Array(count*6)
 const [azimuth,elevation,sweep,scale]=[-.1,.13,.4,.57]
 let radius=0
 for(let i=0;i<count;i++){
   const off=8+12*i
   for(let c=0;c<3;c++){
     points[6*i+c]=view.getInt16(off+2*c,true)/5000
     points[6*i+3+c]=view.getInt8(off+6+c)/120
     colors[i*3+c]=data[off+9+c]
   }
   radius=Math.max(radius,Math.hypot(points[i*6],points[i*6+1],points[i*6+2]))
 }
 const ratio=1.125
 const H=600,W=Math.round(H*ratio)
 canvas.width=W;canvas.height=H
 const frame=ctx.createImageData(W,H),rgba=frame.data,depth=new Float32Array(W*H)
 const motion=matchMedia('(prefers-reduced-motion: reduce)')
 let t=0,angle=0,pitch=0,paused=motion.matches,visible=true,last=0,id=0,drag
 function render(){
   rgba.fill(0);depth.fill(-Infinity)
   const yaw=azimuth+angle+sweep*Math.sin(t*.84)
   const tilt=elevation+pitch+.095*Math.sin(t*1.17)
   const co=Math.cos(yaw),si=Math.sin(yaw),cp=Math.cos(tilt),sp=Math.sin(tilt)
   const cy=H*(.525+.027*Math.sin(t*1.4))
   const flap=.36+.29*Math.sin(t*2.5)+.05*Math.sin(t*5)
   const wingCos=Math.cos(flap),wingSin=Math.sin(flap)
   const bank=.12+.09*Math.sin(t*.87), ca=Math.cos(bank), sa=Math.sin(bank)
   for(let i=0;i<count;i++){
     const j=i*6, px=points[j],py=points[j+1],pz=points[j+2]
     const fixed=Math.abs(px)<.15 || (py>.78 && Math.abs(px)<.58)
     const turn=fixed?0:Math.sign(px)*wingSin, cos=fixed?1:wingCos
     const xx=px*cos-pz*turn, z=px*turn+pz*cos
     const x=xx*ca-py*sa,y=xx*sa+py*ca
     const q=z*co-x*si,d=q*cp+y*sp
     const f=H*scale/(radius*(1-d/(radius*5.8)))
     projected[j]=W/2+(x*co+z*si)*f
     projected[j+1]=cy-(y*cp-q*sp)*f
     projected[j+2]=d
     const nx=points[j+3]*cos-points[j+5]*turn
     const u=nx*ca-points[j+4]*sa,v=nx*sa+points[j+4]*ca
     const w=points[j+3]*turn+points[j+5]*cos,r=w*co-u*si
     const a=u*co+w*si,b=v*cp-r*sp,c=v*sp+r*cp
     const key=Math.max(0,-.48*a+.69*b+.54*c)
     const side=Math.max(0,.86*a+.38*b-.32*c)
     const gloss=155*Math.pow(Math.max(0,-.36*a+.45*b+.817*c),34)
     const edge=112*Math.pow(Math.max(0,.83*a+.32*b+.456*c),18)
     const rim=87*Math.pow(1-Math.min(Math.abs(c),1),3)
     const light=.35+.83*key+.32*side
     projected[j+3]=colors[3*i]*light+gloss+edge+rim+45*side
     projected[j+4]=colors[3*i+1]*light+gloss*.91+edge*.65+rim*.33
     projected[j+5]=colors[3*i+2]*light+gloss*.86+edge*.58+rim*.28
   }
   for(let i=0;i<index.length;i+=3){
     const a=index[i]*6,b=index[i+1]*6,c=index[i+2]*6
     const x=projected[a],y=projected[a+1],x1=projected[b],y1=projected[b+1],x2=projected[c],y2=projected[c+1]
     const ux=x1-x,uy=y1-y,vx=x2-x,vy=y2-y,det=ux*vy-uy*vx
     if(Math.abs(det)<.0001)continue
     const start=Math.max(0,Math.ceil(Math.min(x,x1,x2))),stop=Math.min(W-1,Math.floor(Math.max(x,x1,x2)))
     const top=Math.max(0,Math.ceil(Math.min(y,y1,y2))),bottom=Math.min(H-1,Math.floor(Math.max(y,y1,y2)))
     const du=vy/det,dv=-uy/det
     for(let py=top;py<=bottom;py++){
       let u=((start-x)*vy-(py-y)*vx)/det,v=((py-y)*ux-(start-x)*uy)/det
       for(let px=start;px<=stop;px++,u+=du,v+=dv){
         const w=1-u-v
         if(u<-.00001||v<-.00001||w<-.00001)continue
         const k=py*W+px,d=w*projected[a+2]+u*projected[b+2]+v*projected[c+2]
         if(depth[k]>=d)continue
         depth[k]=d
         for(let channel=3;channel<6;channel++)
           rgba[k*4+channel-3]=w*projected[a+channel]+u*projected[b+channel]+v*projected[c+channel]
         rgba[k*4+3]=255
       }
     }
   }
   ctx.putImageData(frame,0,0)
 }
 function tick(now){
   if(now-last>=40){
     if(last)t+=Math.min(now-last,130)/1000
     last=now;render()
   }
   id=requestAnimationFrame(tick)
 }
 function sync(){
   cancelAnimationFrame(id);last=0;render()
   if(toggle){
     toggle.hidden=false
     toggle.textContent=paused?'Play motion':'Pause motion'
     toggle.setAttribute('aria-label',toggle.textContent)
   }
   if(!paused&&visible&&!document.hidden)id=requestAnimationFrame(tick)
 }
 if(toggle)toggle.onclick=()=>{paused=!paused;sync()}
 canvas.onpointerdown=e=>{drag=e.clientX;canvas.setPointerCapture(e.pointerId)}
 canvas.onpointerup=canvas.onpointercancel=()=>{drag=undefined}
 canvas.onpointermove=e=>{
   if(drag!==undefined){angle+=(e.clientX-drag)*.012;drag=e.clientX;render()}
 }
 canvas.onkeydown=e=>{
   if(['ArrowRight','ArrowLeft'].includes(e.key)){angle+=e.key==='ArrowRight'?.19:-.19;render();e.preventDefault()}
 }
 document.addEventListener('visibilitychange',sync)
 motion.onchange=()=>{paused=motion.matches;sync()}
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(canvas)
 sync()
})();
