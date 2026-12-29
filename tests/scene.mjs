import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {matrix, material, poses, sculpture, sizes, software} from '../site/forms.mjs'
import {mount} from '../site/scene.mjs'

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

function field(){
  const tokens=new Set()
  return {
    classList:{add:k=>tokens.add(k),remove:k=>tokens.delete(k),contains:k=>tokens.has(k),
      toggle(k,flag){if(flag)tokens.add(k);else tokens.delete(k)}},
    addEventListener(k,fn){this[k]=fn},
    setAttribute(k,v){this[k]=v},
    getBoundingClientRect(){return {width:300,height:300,left:0,top:0}},
    setPointerCapture(){},focus(){},scrollIntoView(){},
    click(){this.onclick()}
  }
}
const fields=new Map()
function byId(id){
  if(!fields.has(id))fields.set(id,field())
  return fields.get(id)
}
const reduced=Object.assign(field(),{matches:true})
const filters=keys.map(filter=>Object.assign(field(),{dataset:{filter}}))
const groups=keys.map(group=>({dataset:{group},querySelector:()=>({textContent:group})}))
const document=Object.assign(field(),{
  getElementById:byId,querySelector:q=>byId(q.slice(1)),
  querySelectorAll:q=>q.includes('button')?filters:groups
})
let pending=0, observe, selected, rotation
const env={document,matchMedia:()=>reduced,location:{href:'https://example.org/?area=docs'},
  addEventListener(){},cancelAnimationFrame(){pending=0},
  requestAnimationFrame(fn){pending=fn;return 1},
  IntersectionObserver:class{constructor(fn){observe=fn}observe(){}}
}
const canvas=field()
mount({canvas, interval:30, render(i,m){selected=i;rotation=m},restore(){}},env)
assert.equal(selected,3)
assert.equal(pending,0)
assert.equal(byId('motion')['aria-label'],'Play motion')
byId('next-form').click()
assert.equal(byId('area-link').href,'?area=media#projects')
byId('next-form').click()
assert.equal(selected,0)
byId('prev-form').click()
assert.equal(selected,4)
const start=rotation
canvas.keydown({key:'ArrowLeft',preventDefault(){}})
assert.notDeepEqual(rotation,start)
canvas.keydown({key:'Home',preventDefault(){}})
assert.deepEqual(rotation,start)
const event={pointerId:1,isPrimary:true,button:0,clientX:10,clientY:10}
canvas.pointerdown(event)
canvas.pointermove({...event,clientX:80})
canvas.lostpointercapture(event)
assert.notDeepEqual(rotation,start)
assert.equal(pending,0)
byId('motion').click()
pending(1)
pending(80)
assert.equal(typeof pending,'function')
observe([{isIntersecting:false}])
assert.equal(pending,0)
observe([{isIntersecting:true}])
assert.equal(typeof pending,'function')
document.hidden=true
document.visibilitychange()
assert.equal(pending,0)
document.hidden=false
document.visibilitychange()
canvas.webglcontextlost({preventDefault(){}})
assert.equal(pending,0)
canvas.webglcontextrestored()
assert.equal(typeof pending,'function')
reduced.change()
assert.equal(pending,0)
assert.equal(byId('motion')['aria-label'],'Play motion')
console.log('Five 3D forms, bounded silhouettes, software depth, rotation, pause and reduced motion passed')
