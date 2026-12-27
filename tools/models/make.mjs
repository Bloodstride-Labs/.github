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
function butterfly(){
 const gold=0xffbe7a, ember=0xff6729, coral=0xff3333, ruby=0xc70e30, shadow=0x370821
 function bead(x,y,z,r,c,sx=1,sy=1,sz=1){
   mesh(new T.SphereGeometry(r,12,8).scale(sx,sy,sz),c,x,y,z)
 }
 function panel(s,points,color,z,thickness=.055,edge=.024){
   const path=new T.Shape()
   path.moveTo(s*points[0],points[1])
   for(let i=2;i<points.length;i+=6)
     path.bezierCurveTo(s*points[i],points[i+1],s*points[i+2],points[i+3],s*points[i+4],points[i+5])
   path.closePath()
   const g=new T.ExtrudeGeometry(path,{curveSegments:7,depth:thickness,bevelThickness:edge,bevelSize:edge,bevelSegments:2})
   mesh(g,color,0,0,z)
 }
 for(const s of [-1,1]){
   panel(s,[.09,.16, .4,1.12,1.9,2.17,2.56,2.01, 2.79,1.94,2.24,.29,1.83,.05, 1.54,-.14,.55,-.17,.09,.16],shadow,0,.09,.045)
   panel(s,[.07,.01, 1.2,.26,2.34,.06,1.95,-.6, 1.81,-.98,1.94,-1.22,1.42,-1.54, .75,-2,.3,-1.51,.07,.01],shadow,-.1,.1,.05)
   panel(s,[.21,.27, .5,1,1.59,1.74,2.19,1.81, 1.89,1.5,1.11,.66,.21,.27],ruby,.13)
   panel(s,[.37,.26, 1,.54,1.62,1.08,1.96,1.42, 2.06,.95,1.56,.42,.37,.26],ember,.13)
   panel(s,[.55,.18, 1.49,.32,1.76,.54,2,.89, 1.93,.05,1.19,-.03,.55,.18],coral,.13)
   panel(s,[.13,-.04, .54,-.28,.85,-1.2,.78,-1.42, .45,-1.31,.25,-.77,.13,-.04],coral,.035)
   panel(s,[.23,-.08, .73,-.38,1.18,-.93,1.28,-1.36, .98,-1.53,.86,-.9,.23,-.08],ember,.03)
   panel(s,[.35,-.04, 1.13,-.19,1.67,-.69,1.61,-1.12, 1.37,-1.27,1.03,-.53,.35,-.04],ruby,.025)
   panel(s,[.51,.005, 1.23,-.115,1.63,.14,1.7,-.55, 1.44,-.38,.92,-.15,.51,.005],coral,.02)
   for(let j=0;j<7;j++){
     bead(s*(2.42-.074*j),1.84-.224*j,.145,.061-j*.004,gold,1,1.42,.6)
     bead(s*(1.81-.078*j-.014*j*j),-.43-.24*j+.009*j*j,.066,.044,gold)
   }
   wire([[s*.04,.57,.22],[s*.12,1.03,.25],[s*.43,1.38,.21],[s*.52,1.48,.2]],.022,gold)
   bead(s*.52,1.48,.2,.054,gold)
 }
 bead(0,-.23,.21,.12,0x611029,1,7,.88)
 bead(0,.22,.24,.144,0xff8149,1,2.15,1)
 bead(0,.62,.235,.124,gold)
 for(let i=0;i<6;i++)bead(0,-.21-.13*i,.275,.102-i*.009,ember,1,.45,.6)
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
for(const [name,build] of Object.entries({runmask:butterfly,peakstride:phones,bloodframe:database})){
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
