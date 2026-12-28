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
