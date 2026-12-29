import {readFile, writeFile} from 'node:fs/promises'
import {resolve, join} from 'node:path'
import {pathToFileURL} from 'node:url'
import {cpus, platform, arch, release} from 'node:os'
import assert from 'node:assert/strict'
import {performance} from 'node:perf_hooks'

const root=resolve(process.argv[2]), folder=resolve(process.argv[3])
const load=(name,file='node.mjs')=>import(pathToFileURL(join(root,name,file)).href)
const raw=name=>readFile(join(folder,name))
const json=async name=>JSON.parse(await raw(name+'.json'))
const reference=await json('reference'), rows=await json('records')
const output={node:process.version,cpu:cpus()[0].model,os:[platform(),release(),arch()],samples:{}}
const quick=process.argv.includes('--check')
async function measure(key,fn,verify,repeats=1){
  verify(await fn())
  if(quick)return
  for(let i=0;i<3;i++)await fn()
  const samples=[]
  for(let i=0;i<15;i++){
    const start=performance.now()
    let result
    for(let j=0;j<repeats;j++)result=await fn()
    samples.push((performance.now()-start)/repeats)
    verify(result)
  }
  output.samples[key]={repeats,ms:samples}
  console.log(key,[...samples].sort((a,b)=>a-b)[7].toFixed(3),'ms')
}
const csv=await load('csvstride','tools/convert.mjs')
const text=(await raw('events.csv')).toString()
const schema={id:{},mag:{type:'decimal',scale:2}}
await measure('csvstride',()=>csv.importRows(text,schema),result=>{
  assert.equal(result.rejected.length,0)
  assert.deepEqual(result.accepted.map(r=>r.data),rows.map(({id,mag})=>({id,mag})))
})
const log=await load('jsonstride','tools/project.mjs')
const src=await raw('events.ndjson')
const map={id:['/event_id','/id'],time:['/time','/properties/time'],mag:['/mag','/properties/mag']}
const projected=await json('projected')
const testLog=out=>assert.deepEqual(out.map(line=>{
  const {id,time,mag}=JSON.parse(line)
  return [id,time,mag]
}),projected)
await measure('jsonstride',async()=>{
  const out=[]
  for await(const row of log.coalesceStream([src],map,{strict:true,maxBytes:65536}))out.push(row.json)
  return out
},testLog)
const ndjson=src.toString()
await measure('JSON.parse',()=>ndjson.trimEnd().split('\n').map(line=>{
  const x=JSON.parse(line)
  return JSON.stringify({id:x.event_id??x.id,time:x.time??x.properties.time,mag:x.mag??x.properties.mag})
}),testLog)
const x=await json('fit')
const readings=Float64Array.from(x.x),targets=Float64Array.from(x.y)
const math=await (await load('mathstride')).load()
await measure('mathstride',()=>math.calibrate(readings,targets,x.train),r=>{
  for(const k of ['slope','intercept','mae','rmse','bias'])
    assert.ok(Math.abs(x[k]-(r[k]??r.calibrated[k]))<1e-8,k)
},25)
const windowjoin=await load('windowjoin')
const history=rows.map(r=>({group:r.net,time:r.time}))
const expected=await json('neighbors')
const db=windowjoin.prepare(history,{capacity:history.length})
const testJoins=results=>assert.deepEqual(results.map(r=>[r.left,r.right]),expected)
try{
  await measure('windowjoin',()=>db.brackets(history,{before:3600000,after:1800000,exact:false}),testJoins)
  await measure('rebuild',()=>{
    const session=windowjoin.prepare(history,{capacity:history.length})
    try{return session.brackets(history,{before:3600000,after:1800000,exact:false})}
    finally{session.close()}
  },testJoins)
}finally{db.close()}

const places=await json('catalog')
const normal=s=>s.trim().replace(/\s+/gu,' ').normalize('NFC').toLowerCase()
const list=places.map((label,i)=>({label,id:String(i),aliases:[label.replace(/^.*? km \w+ of /,'')]}))
const textApi=await (await load('textstride')).load()
const index=textApi.aliases(list)
const queries=list.slice(0,64).map(r=>r.aliases[0])
const wanted=queries.map(q=>list.filter(r=>[r.label,...r.aliases].some(t=>normal(t)===normal(q))).map(r=>r.id))
await measure('textstride',()=>queries.map(q=>index.resolve(q,{cutoff:1,limit:5})),results=>{
  for(const [i,r] of results.entries()){
    if(wanted[i].length>1)assert.equal(r.status,'review')
    else assert.equal(r.id,wanted[i][0])
  }
})
const frame=await load('framegate','site/framegate.mjs')
const open=await frame.createFramegate(await readFile(join(root,'framegate/site/framegate.wasm')))
const film=await raw('gray.raw'), clips=await json('clips')
assert.equal(film.length,reference.frames*192*144)
await measure('framegate',async()=>{
  const segments=[]
  for await(const value of frame.motionClips(open,[film],192,144,
      {channels:1,threshold:20,minimum:675,preRoll:3,postRoll:4,mergeGap:2}))segments.push(value)
  return segments
},value=>assert.deepEqual(value,clips))

const groups=rows.map(({net,status,nst})=>({net,status,nst}))
const pivot={row:'net',column:'status',value:'nst'}
const table=await json('table')
for(const [name,ext] of [['sheetstride','xlsx'],['docstride','docx'],['pagestride','pdf']]){
  const lib=await (await load(name)).load()
  const records=lib.pivot(groups,pivot)
  assert.deepEqual([Object.keys(records[0]),...records.map(row=>Object.values(row))],table)
  const writer=await load(name,'tools/report.mjs')
  const file=writer.run({groups,pivot})
  await writeFile(join(folder,'stations.'+ext),file)
  await measure(name,()=>writer.run({groups,pivot}),result=>assert.deepEqual(result,file))
}
const jobs=JSON.parse(await readFile(new URL('./jobs.json',import.meta.url),'utf8'))
const sdk=await load('forgestride','web/forgestride.mjs')
const payload=JSON.stringify(jobs)
const client=await sdk.createClient({fetch:async()=>new Response(payload,{headers:{'Content-Type':'application/json'}})})
const getJobs=async()=>{
  const pages=[]
  for await(const page of client.attemptPages('Bloodstride-Labs','pulse-asgi',52463468808,{through:1,requests:1}))pages.push(page)
  return pages
}
await measure('forgestride',getJobs,pages=>{
  assert.equal(pages.length,1)
  assert.equal(pages[0].next,null)
  assert.deepEqual(pages[0].jobs.map(x=>x.id),jobs.jobs.map(x=>x.id))
},10)
if(!quick)await writeFile(join(folder,'timing.json'),JSON.stringify(output,null,2)+'\n')
console.log('All ten field checks passed')
