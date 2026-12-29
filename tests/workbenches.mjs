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
