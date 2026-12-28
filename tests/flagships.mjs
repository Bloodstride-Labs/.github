import {readFile} from 'node:fs/promises'
import assert from 'node:assert/strict'
import {createBloodframe} from '../site/bloodframe/bloodframe.mjs'
import {createMathstride} from '../site/mathstride/mathstride.mjs'
import {createClient} from '../site/forgestride/forgestride.mjs'

const table=await createBloodframe(await readFile('site/bloodframe/bloodframe.wasm'))
assert.deepEqual([...table.order(Int32Array.of(7,99,7,0),Uint8Array.of(1,0,1,1),
  {descending:true,nulls:'last'})],[0,2,3,1])
const math=await createMathstride(await readFile('site/mathstride/mathstride.wasm'))
assert.deepEqual([...math.quantiles(Float64Array.of(9,1,5,3),Float64Array.of(0,.25,.5,1))],[1,2.5,4,9])
const client=await createClient({fetch:async()=>new Response('[{"id":5,"contributions":7}]')})
const report=await client.contributorReport(['org/first','org/second'])
assert.deepEqual(report.accounts,[{id:5,contributions:14}])
assert.equal(report.truncated,false)
console.log('Flagship adapter checks passed')
const reader = table.csvReader({types: {customer: 'int32'}})
reader.push(new TextEncoder().encode('customer,amount\n7,9\n2,6'))
const orders = reader.finish()
const clients = table.fromRows([['customer','name'],['7','A'],['7','B']])

assert.deepEqual([...orders.join(clients,'customer',{how:'left'})],[0,0,0,1,1,-1])
assert.equal(math.weightedFit(Float64Array.of(1,2,3),Float64Array.of(3,99,7),Float64Array.of(1,0,1)).slope,2)
client.clearContributorCache()
console.log('CSV, left joins, weighted fit and cache reset verified')
const {execute}=await import('../site/bloodframe/workbench/operation.mjs')
const {config}=await import('../site/bloodframe/workbench/config.mjs')
const sample=Object.fromEntries(config.fields.map(x=>[x.id,x.value]))
const cleaned=await execute({...sample,mode:'orders'},url=>readFile(url))
assert.deepEqual(cleaned.report.accepted.map(r=>r.source),[1,2,3])
assert.equal(cleaned.report.rejected.length,4)
assert.equal(math.mad(Float64Array.of(1,2,3,4,100)).mad,1)
assert.equal(math.rolling(2).push(Float64Array.of(1,3))[5],1)
assert.equal(typeof client.getWithRetry,'function')
console.log('Audit, rolling statistics, robust spread and GET helper passed')
