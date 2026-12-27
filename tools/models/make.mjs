import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'
import fs from 'node:fs'
const pi=Math.PI,half=pi/2,R=0xdb1323,L=0xff4734,D=0x4a0915,K=0x21151f,S=0xaea8a8,G=0xff9658,W=0xffedd0,F=0xffac34,B=0x100c18
let root
function mesh(g,c,x=0,y=0,z=0,rx=0,ry=0,rz=0){
 const a=new T.Mesh(g);a.userData.c=c;a.position.set(x,y,z);a.rotation.set(rx,ry,rz);root.add(a);return a
}
const box=(x,y,z,w,h,d,c,r=.06,rz=0)=>mesh(new RoundedBoxGeometry(w,h,d,1,r),c,x,y,z,0,0,rz)
const cyl=(x,y,z,r,h,c,rx=0,rz=0)=>mesh(new T.CylinderGeometry(r,r,h,48),c,x,y,z,rx,0,rz)
const ring=(x,y,z,r,w,c,rx=0,ry=0)=>mesh(new T.TorusGeometry(r,w,10,56),c,x,y,z,rx,ry)
const ball=(x,y,z,r,c,a=1,b=1,d=1)=>mesh(new T.SphereGeometry(r,32,18).scale(a,b,d),c,x,y,z)
function wire(points,r,c){mesh(new T.TubeGeometry(new T.CatmullRomCurve3(points.map(p=>new T.Vector3(...p))),36,r,8,false),c)}
function profile(points,c){
 const g=new T.LatheGeometry(points.map(([x,y])=>new T.Vector2(x,y)),64)
 return mesh(g,c)
}
function mask(){
 const shape=new T.Shape()
 shape.moveTo(0,.63)
 shape.bezierCurveTo(.68,1.23,1.61,.54,2.65,1.22)
 shape.bezierCurveTo(2.46,-.42,1.73,-1.47,.58,-.58)
 shape.quadraticCurveTo(.29,-.43,0,-1.14)
 shape.quadraticCurveTo(-.29,-.43,-.58,-.58)
 shape.bezierCurveTo(-1.73,-1.47,-2.46,-.42,-2.65,1.22)
 shape.bezierCurveTo(-1.61,.54,-.68,1.23,0,.63)
 for(const s of [-1,1]){
 let p=new T.Path();p.moveTo(s*.49,.04);p.bezierCurveTo(s*.8,.5,s*1.68,.32,s*2,.41);p.bezierCurveTo(s*1.62,-.32,s*.9,-.48,s*.49,.04)
 shape.holes.push(p)
 }
 for(const [offset,color,scale] of [[-.22,D,1.045],[0,R,1]]){
 const g=new T.ExtrudeGeometry(shape,{curveSegments:22,depth:.17,bevelThickness:.065,bevelSize:.065,bevelSegments:4})
 const old=g.attributes.position,arr=[]
  function split(a,b,c,n){
   const pairs=[[a,b,c],[b,c,a],[c,a,b]].sort((u,v)=>v[0].distanceToSquared(v[1])-u[0].distanceToSquared(u[1]))
   const [x,y,z]=pairs[0]
   if(n<8 && x.distanceToSquared(y)>.095){
    const mid=x.clone().lerp(y,.5)
    split(x,mid,z,n+1);split(mid,y,z,n+1)
   }else arr.push(...x.toArray(),...y.toArray(),...z.toArray())
  }
  for(let idx=0;idx<old.count;idx+=3)split(...[0,1,2].map(i=>new T.Vector3().fromBufferAttribute(old,idx+i)),0)
  g.setAttribute('position',new T.Float32BufferAttribute(arr,3))
  const p=g.attributes.position
 for(let i=0;i<p.count;i++){
 const x=p.getX(i),y=p.getY(i)
 p.setXYZ(i,x*scale,y*scale*1.22,offset+p.getZ(i)-.175*x*x+.38*Math.exp(-6*x*x)*(1-y))
 }
 g.computeVertexNormals();mesh(g,color)
 }
 for(const s of [-1,1]){
 for(let j=0;j<4;j++){const x=1.85+j*.15;ball(s*x,.57+j*.085,.25-.175*x*x,.048,G)}
 wire([[s*.32,.58,.39],[s*1,.79,.08],[s*1.8,.75,-.29],[s*2.48,1.16,-.83]],.033,G)
 }
 mesh(new T.OctahedronGeometry(.25),G,0,.47,.55).scale.set(.8,1.4,.6)
}
function phones(){
 for(const z of [-.21,.21])mesh(new T.TorusGeometry(2.1,.105,12,64,pi),S,0,.04,z)
 mesh(new T.TorusGeometry(2.12,.255,16,54,pi*.81).scale(1,1,1.74),K,0,0,0,0,0,.095*pi)
 mesh(new T.TorusGeometry(2.28,.105,10,54,pi*.8).scale(1,1,3.7),R,0,0,0,0,0,.1*pi)
 for(const s of [-1,1]){
  box(s*2.1,.17,0,.33,.51,.73,R,.12)
  for(const sign of [-1,1])wire([[s*2.1,.16,sign*.19],[s*2.17,-.13,sign*.83],[s*1.9,-1.02,sign*1.07]],.074,L)
  const start=root.children.length
  cyl(0,0,0,1,.67,R,0,half)
  cyl(s*.33,0,0,.93,.15,D,0,half);cyl(s*.42,0,0,.83,.13,K,0,half)
  ring(s*.49,0,0,.77,.044,L,0,half)
  ring(-s*.51,0,0,.74,.315,K,0,half)
  ring(-s*.29,0,0,.93,.06,S,0,half)
  for(let j=-2;j<=2;j++)box(s*.5,0,j*.116,.042,.65-.19*Math.abs(j),.061,L)
  const pad=new T.Group();root.add(pad)
  for(const m of root.children.slice(start,-1))pad.add(m)
  pad.position.set(s*1.79,-1.14,0);pad.rotation.z=-s*.26;pad.scale.y=1.16
 }
}
function database(){
 for(let j=-1;j<=1;j++){
 const y=j*1.19
 cyl(-.32,y,0,1.83,1.04,j===0?D:R)
 ring(-.32,y+.48,0,1.8,.067,L,half)
 ring(-.32,y-.48,0,1.78,.062,D,half)
 for(let m=0;m<3;m++)ball(-1.45+.26*m,y,Math.sqrt(1.83**2-(-1.13+.26*m)**2),.081,m===0?W:F)
 }
 cyl(-.32,1.72,0,1.72,.042,L)
 box(.98,-.41,1.88,2.47,2.16,.22,K,.14)
 for(let i=0;i<4;i++)for(let j=0;j<4;j++)box(.16+i*.55,.34-j*.5,2.025,.49,.41,.12,j===0?L:i===1?G:0x875255,.045)
}
for(const [name,build] of Object.entries({runmask:mask,peakstride:phones,bloodframe:database})){
 root=new T.Group();build();root.updateMatrixWorld(true)
 const bounds=new T.Box3().setFromObject(root),center=bounds.getCenter(new T.Vector3())
 const vertices=[],faces=[],map=new Map()
 for(const obj of root.getObjectsByProperty('isMesh',true)){
  const geo=obj.geometry.clone().applyMatrix4(obj.matrixWorld)
  const pos=geo.attributes.position,normal=geo.attributes.normal
  const ids=[]
  for(let j=0;j<pos.count;j++){
   let p=new T.Vector3().fromBufferAttribute(pos,j).sub(center)
   let n=new T.Vector3().fromBufferAttribute(normal,j)
   let data=[...p.toArray().map(x=>Math.round(x*5000)),...n.toArray().map(x=>Math.round(x*120)),obj.userData.c]
   let k=data.join()
   if(!map.has(k)){map.set(k,vertices.length);vertices.push(data)}
   ids.push(map.get(k))
  }
  for(const i of geo.index?.array??ids.keys())faces.push(ids[i])
 }
 if(vertices.length>=65536)throw Error('mesh size')
 let buf=Buffer.alloc(8+vertices.length*12+faces.length*2)
 buf.writeUInt32LE(vertices.length);buf.writeUInt32LE(faces.length,4)
 let off=8
 for(const [x,y,z,a,b,c,color] of vertices){
  for(const q of [x,y,z]){buf.writeInt16LE(q,off);off+=2}
  for(const q of [a,b,c,color>>16,color>>8,color])buf[off++]=q
 }
 for(const i of faces){buf.writeUInt16LE(i,off);off+=2}
 fs.writeFileSync(name+'.mesh',buf);console.log(name,vertices.length,faces.length/3)
}
