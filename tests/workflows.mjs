import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {createLab} from '../site/workflows/core.mjs'
const lab=await createLab(url=>readFile(url))
const opts={mode:'sales',group:'region',amount:'amount',delimiter:'comma'}
const report=lab.build('region,amount\n"East, HQ",12\nWest,0\nWest,\nWest,-3',opts)
assert.equal(report.profile.missing,1)
assert.equal(report.groups[1].sum,'-3')
assert.equal(report.groups[0].group,'East, HQ')
const uptime=lab.build('start,end\n2025-01-01T05:30:00+05:30,2025-01-01T00:02:00Z\n2025-01-01T00:01:00Z,2025-01-01T00:03:00Z',
  {mode:'outages',start:'2025-01-01T00:00:00Z',end:'2025-01-01T00:10:00Z'})
assert.equal(uptime.summary.covered,180000)
assert.equal(uptime.groups[0].availability_pct,70)
for(const value of [report,uptime]){
  for(const ext of ['pdf','docx','xlsx']){
    const file=lab.encode(value,ext)
    assert.equal(String.fromCharCode(...file.slice(0,2)),ext==='pdf'?'%P':'PK')
  }
  assert.deepEqual(JSON.parse(new TextDecoder().decode(lab.encode(value,'json'))),value)
}
assert.throws(()=>lab.build('region,amount\nA,3.14',opts))
assert.throws(()=>lab.build('region,amount\nA',opts))
assert.throws(()=>lab.build('region,amount',opts))
console.log('Both reports, four export types, nulls, overlap and invalid inputs passed')
