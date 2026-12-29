import assert from 'node:assert/strict'
import {readFile,readdir} from 'node:fs/promises'
const names=await readdir('site/docs',{withFileTypes:true})
let count=0
for(const entry of names){
  if(!entry.isDirectory())continue
  const name=entry.name
  if(['framegate','maskstride','windowjoin','pulse-asgi'].includes(name))continue
  const base='../site/'+name+'/workbench/'
  const {execute}=await import(base+'operation.mjs')
  const {config}=await import(base+'config.mjs')
  const sample=Object.fromEntries(config.fields.map(f=>[f.id,f.value]))
  const result=await execute({...sample,sample:true},url=>readFile(url))
  assert.ok(result.report!==undefined||result.file,name)
  count++
}
assert.equal(count,13)
console.log(count+' embedded workbench samples passed')

// An adapter and its matching Blood binary must be deployed together.
const {createBloodframe} = await import('../site/bloodframe/bloodframe.mjs')
const table = await createBloodframe(await readFile('site/bloodframe/bloodframe.wasm'))
const best = table.groupedTopK(Uint32Array.of(0,1,0), Int32Array.of(2,0,4), 2, 1)
assert.deepEqual([...best.ids], [2,1])
const {createRunmask} = await import('../site/runmask/runmask.mjs')
const masks = await createRunmask(await readFile('site/runmask/runmask.wasm'))
const patch = {counts:Uint32Array.of(0,4), height:2, width:2, x:0, y:0}
assert.deepEqual([...masks.offsetBatch([[patch,{...patch,x:1,y:1}]],3,3)], [1,7])
console.log('Grouped rankings and offset overlap passed with the embedded modules')

const partA = table.partialGroups(Int32Array.of(-8,4), Int32Array.of(-5,9))
const partB = table.partialGroups(Int32Array.of(-8,10), Int32Array.of(7,0))
assert.deepEqual([...table.mergeGroups(partA,partB).stats.slice(0,4)], [2n,2n,-5n,7n])

// Recalculate the displayed medians from all three rotating-order runs.
const studies = await Promise.all([1,2,3].map(async i =>
  JSON.parse(await readFile('benchmarks/field/optimized/run-'+i+'.json','utf8')).samples))
const median = a => {
  const sorted = a.slice().sort((x,y)=>x-y)
  return (sorted[(a.length-1)>>1]+sorted[a.length>>1])/2
}
const home = await readFile('site/index.html','utf8')
for(const [name,current,previous,ref] of [
  ['jsonstride','jsonNew','jsonOld','builtIn'], ['framegate','frameNew','frameOld','opencv']
]){
  const rows = [current,previous,ref].map(k=>studies.flatMap(s=>s[k]))
  const [now,old,other] = rows.map(median)
  const count = rows[0].filter((v,i)=>v<rows[2][i]).length
  const card = home.split('id="study-'+name+'"')[1].split('See '+name[0].toUpperCase()+name.slice(1)+' results')[0]
  for(const v of [now,old,other]) assert.ok(card.includes(v.toFixed(3)+' ms'))
  for(const v of [old,other]) assert.ok(card.includes((v/now).toFixed(2)+'×'))
  assert.ok(card.includes(count+' of 90 rounds'))
}
console.log('Two benchmark cards checked against raw samples and Bloodframe partitions merged')
