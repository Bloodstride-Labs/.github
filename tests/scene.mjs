import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {matrix, material, poses, sculpture, sizes, software} from '../site/forms.mjs'
import vm from 'node:vm'

const html=await readFile('site/index.html','utf8')
const keys=Array.from(html.matchAll(/data-group="([^"]+)"/g),match=>match[1])
assert.deepEqual(keys,['api','data','text','docs','media'])
const draw=software(128,128,material(128))
const hashes=new Set()
for(const [index,key] of keys.entries()){
  assert.ok(html.includes('src="./forms/'+key+'.webp"'))
  for(const small of [true,false]){
    const mesh=sculpture(index,small)
    const {vertices,indices}=mesh
    assert.ok(vertices.every(Number.isFinite))
    assert.ok(indices.every(i=>i<vertices.length/7))
    assert.equal(indices.length%3,0)
    for(let i=0;i<vertices.length;i+=7){
      const radius=Math.hypot(vertices[i],vertices[i+1],vertices[i+2])
      // Bound the silhouette at any orientation, including perspective.
      assert.ok(radius*sizes[index]/Math.sqrt(1-(radius/14)**2)<.98)
      assert.ok(Math.abs(Math.hypot(vertices[i+3],vertices[i+4],vertices[i+5])-1)<.00001)
    }
    const frame=draw(mesh,matrix(...poses[index]),sizes[index]).slice()
    const lit=frame.filter((v,i)=>i%4===3&&v).length
    assert.ok(lit>2100 && lit<14500)
    hashes.add(lit)
    assert.notDeepEqual(frame,draw(mesh,matrix(.4,-.7,.23),sizes[index]))
  }
}
assert.ok(hashes.size>=5)

// Exercise the same planet renderer as the homepage, with a mock frame clock.
assert.match(html,/data-view="lab"/)
assert.match(html,/<canvas id="flare"/)
assert.match(html,/id="motion"/)
assert.match(html,/<script src="\.\/flare\.js"><\/script>/)
const source=await readFile('site/flare.js','utf8')
const motion={matches:true,addEventListener(name,fn){this[name]=fn}}
const button={setAttribute(name,value){this[name]=value}}
const hero={addEventListener(name,fn){this[name]=fn},
  getBoundingClientRect(){return {left:0,top:0,width:500,height:400}}}
let frames=0, strokes=0, spheres=0, scheduled, observe
const ctx={
  clearRect(){frames++},stroke(){strokes++},arc(){spheres++},
  createRadialGradient(){return {addColorStop(){}}},
  save(){},restore(){},beginPath(){},moveTo(){},lineTo(){},fillRect(){},clip(){},
  translate(){},scale(){},rotate(){}
}
const canvas={getContext:()=>ctx}
const document={
  body:{dataset:{view:'lab'}},
  querySelector:name=>name==='#flare'?canvas:hero,
  getElementById:()=>button,
  addEventListener(name,fn){this[name]=fn}
}
vm.runInNewContext(source,{
  document,window:{matchMedia:()=>motion},devicePixelRatio:1,innerWidth:1280,
  cancelAnimationFrame(){scheduled=null},
  requestAnimationFrame(fn){scheduled=fn;return 1},
  IntersectionObserver:class{constructor(fn){observe=fn}observe(){}}
})
assert.equal(frames,1)
assert.ok(strokes>100 && spheres>0)
assert.equal(scheduled,null)
assert.equal(button['aria-label'],'Play motion')
button.onclick()
assert.equal(button['aria-label'],'Pause motion')
hero.pointermove({clientX:250,clientY:125})
scheduled(100)
scheduled(140)
assert.equal(frames,2)
hero.pointerleave()
observe([{isIntersecting:false}])
assert.equal(scheduled,null)
observe([{isIntersecting:true}])
assert.equal(typeof scheduled,'function')
document.hidden=true
document.visibilitychange()
assert.equal(scheduled,null)
document.hidden=false
document.visibilitychange()
button.onclick()
assert.equal(scheduled,null)
motion.change({matches:false})
assert.equal(typeof scheduled,'function')
motion.change({matches:true})
assert.equal(scheduled,null)
console.log('Directory previews, planet rendering, motion toggle and visibility checks passed')
