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

const hierarchy=lab.build('region,code,amount\n123,001,0\n123,001,\n123,002,4',
  {...opts,subgroup:'code'})
assert.equal(hierarchy.total.sum,'4')
assert.equal(hierarchy.quality[0].missing,1)
assert.equal(hierarchy.details[0].zeros,1)
assert.equal(hierarchy.details[0].missingPercent,50)
assert.throws(()=>lab.build('region,amount\nEast,7',{...opts,subgroup:'absent'}))
for(const format of ['pdf','docx','xlsx','json'])assert.ok(lab.encode(hierarchy,format).length>100)
const doc=new TextDecoder().decode(lab.encode(hierarchy,'docx'))
assert.equal((doc.match(/<w:tbl>/g)||[]).length,2)
const book=new TextDecoder().decode(lab.encode(hierarchy,'xlsx'))
assert.ok(book.includes('>123</t>')&&book.includes('>001</t>'))
console.log('Two-level reports, zero counts, missing data and text identifiers passed')

const checks=await readFile('site/validation/index.html','utf8')
const links=[...checks.matchAll(/<article id="([a-z-]+)">/g)].map(m=>m[1])
assert.equal(new Set(links).size,17)
for(const name of links){
  assert.ok(checks.includes('github.com/Bloodstride-Labs/'+name+'/pull/'))
  await readFile('site/docs/'+name+'/index.html')
}

assert.ok(book.includes('xl/worksheets/sheet2.xml'))
assert.ok(doc.includes("w:orient='landscape'"))
const outlined=new TextDecoder().decode(lab.encode(hierarchy,'pdf'))
assert.ok(outlined.includes('/Outlines')&&outlined.includes('/Title (Breakdown)'))

const letter=new TextDecoder().decode(lab.encode(hierarchy,'pdf',{paper:'Letter'}))
assert.ok(letter.includes('/MediaBox [0 0 612 792]'))
assert.throws(()=>lab.encode(hierarchy,'pdf',{paper:'Unknown'}))
assert.ok((await readFile('site/peakstride/index.html','utf8')).includes('id="range-reader"'))
await readFile('site/peakstride/viewport.mjs')
