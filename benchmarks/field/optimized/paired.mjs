// Run against separate checkouts, without reusing any results across calls.
import {readFile,writeFile} from 'node:fs/promises'
import {resolve,join} from 'node:path'
import {pathToFileURL} from 'node:url'
import assert from 'node:assert/strict'
import {performance} from 'node:perf_hooks'
import {cpus} from 'node:os'
import {spawn} from 'node:child_process'
import {createInterface} from 'node:readline'
import {fileURLToPath} from 'node:url'
import {once} from 'node:events'
import {createHash} from 'node:crypto'
const [source,baseline,folder,out,kind='both',num='30']=process.argv.slice(2)
const rounds=Number(num)
const read=name=>readFile(join(folder,name))
const load=(root,n,f)=>import(pathToFileURL(resolve(root,n,f)))
const timings={node:process.version,cpu:cpus()[0].model,samples:{}}
function median(xs){const a=xs.slice().sort((a,b)=>a-b);return (a[(a.length-1)>>1]+a[a.length>>1])/2}
async function measure(variants,verify){
  const names=Object.keys(variants)
  for(const name of names){
    timings.samples[name]=[]
    for(let i=0;i<10;i++){
      const v=await variants[name]()
      if(name==='opencv')assert.ok(v>0)
      else verify(v)
    }
  }
  for(let i=0;i<rounds;i++)for(let j=0;j<names.length;j++){
    const name=names[(i+j)%names.length]
    if(name==='opencv'){
      const elapsed=await variants[name]()
      assert.ok(Number.isFinite(elapsed)&&elapsed>0)
      timings.samples[name].push(elapsed)
      continue
    }
    const start=performance.now()
    const result=await variants[name]()
    const elapsed=performance.now()-start
    verify(result)
    timings.samples[name].push(elapsed)
  }
  for(const name of names)console.log(name,median(timings.samples[name]).toFixed(3),'ms')
}
if(kind!=='video'){
 const src=await read('events.ndjson'),expected=JSON.parse(await read('projected.json')),text=src.toString()
 timings.ndjsonSHA256=createHash('sha256').update(src).digest('hex')
 assert.equal(expected.length,234)
 const map={id:['/event_id','/id'],time:['/time','/properties/time'],mag:['/mag','/properties/mag']}
 async function create(root){
   const lib=await load(root,'jsonstride','tools/project.mjs')
   return async()=>{
     const out=[]
     for await(const row of lib.coalesceStream([src],map,{strict:true,maxBytes:65536}))out.push(row.json)
     return out
   }
 }
 const builtIn=()=>text.trimEnd().split('\n').map(line=>{
    const x=JSON.parse(line)
    return JSON.stringify({id:x.event_id??x.id,time:x.time??x.properties.time,mag:x.mag??x.properties.mag})
 })
 await measure({jsonOld:await create(baseline),jsonNew:await create(source),builtIn},lines=>assert.deepEqual(lines.map(line=>{
    const {id,time,mag}=JSON.parse(line)
    return [id,time,mag]
 }),expected))
}
if(kind!=='json'){
 const film=await read('gray.raw'),expected=JSON.parse(await read('clips.json'))
 async function create(root){
   const frame=await load(root,'framegate','site/framegate.mjs')
   const open=await frame.createFramegate(await readFile(join(root,'framegate/site/framegate.wasm')))
   return async()=>{
     const items=[]
     for await(const row of frame.motionClips(open,[film],192,144,
       {channels:1,threshold:20,minimum:675,preRoll:3,postRoll:4,mergeGap:2}))items.push(row)
     return items
   }
 }
 timings.graySHA256=createHash('sha256').update(film).digest('hex')
 assert.equal(expected.length,11)
 const child=spawn(process.env.PYTHON||'python',['-u',fileURLToPath(new URL('./opencv_probe.py',import.meta.url)),folder],
    {stdio:['pipe','pipe','inherit']})
 const exit=once(child,'exit')
 const lines=createInterface({input:child.stdout})[Symbol.asyncIterator]()
 try{
   Object.assign(timings,JSON.parse((await lines.next()).value))
   const opencv=async()=>{
     child.stdin.write('run\n')
     return Number((await lines.next()).value)
   }
   await measure({frameOld:await create(baseline),frameNew:await create(source),opencv},
      rows=>assert.deepEqual(rows,expected))
 }finally{
   child.stdin.end()
   assert.equal((await exit)[0],0)
 }
}
if(out!=='-')await writeFile(out,JSON.stringify(timings,null,2)+'\n')
