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
