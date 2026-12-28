// Node 22+, no network: exercise the actual task filter against the published markup.
const fs = require('node:fs')
const vm = require('node:vm')
const assert = require('node:assert/strict')
const root = 'site/contribute/'
const html = fs.readFileSync(root+'index.html','utf8')
const code = fs.readFileSync(root+'tasks.js','utf8')
const choices = Object.fromEntries([...html.matchAll(/<select id="(\w+)">([\s\S]*?)<\/select>/g)]
  .map(([,id,body]) => [id,[...body.matchAll(/<option(?: value="([^"]*)")?>([^<]+)</g)]
    .map(([,value,label])=>({value:value??label}))]))
const origin = 'https://bloodstride-labs.vercel.app/contribute'
const nav = html.match(/<select aria-label="Switch project">([\s\S]+?)<\/select>/)[1]
const urls = [...nav.matchAll(/value="([^"]+)"/g)].map(m => new URL(m[1]).href)
assert.equal(new Set(urls).size, choices.project.length)
async function test(mode) {
  const groups = [...html.matchAll(/data-project="([^"]+)"([\s\S]*?)<\/section>/g)].map(([,project,body])=>{
    const tasks = [...body.matchAll(/data-kind="([^"]+)" data-level="([^"]+)" data-issue="(\d+)"[^>]*>\s*<a href="([^"]+)"/g)]
      .map(([,kind,level,issue,link])=>{
        assert.equal(link,'https://github.com/Bloodstride-Labs/'+project+'/issues/'+issue)
        return {dataset:{kind,level,issue}}
      })
    const empty=body.includes('data-empty="true"')
    assert.equal(empty, tasks.length===0)
    if(empty)assert.ok(body.includes('href="https://github.com/Bloodstride-Labs/'+project+'/issues"'))
    return {dataset:{project},tasks,querySelector:()=>empty,querySelectorAll:()=>tasks}
  })
  assert.deepEqual(groups.map(g=>g.dataset.project),choices.project.slice(1).map(o=>o.value))
  const fields = {}
  for(const id of [...Object.keys(choices),'filters','clear','result']) {
    fields[id]={id,value:'',options:choices[id],focus(){},addEventListener(key,fn){this[key]=fn}}
  }
  const fetch = async (url,opts)=>{
    assert.equal(opts.credentials,'omit')
    const request = new URL(url)
    assert.equal(request.pathname,'/search/issues')
    assert.match(request.searchParams.get('q'),/-linked:pr/)
    if(mode==='offline')throw Error('offline')
    const items=groups.flatMap(g=>g.tasks.slice(mode==='prune'?2:0).map(t=>({
      html_url:'https://github.com/Bloodstride-Labs/'+g.dataset.project+'/issues/'+t.dataset.issue
    })))
    const split=mode==='pages' ? 100 : 0
    if(split)for(let i=0;i<100;i++)items.unshift({html_url:'https://github.com/Bloodstride-Labs/extra/issues/'+i})
    const start=(Number(request.searchParams.get('page'))-1)*100
    return {ok:mode!=='rate',json:async()=>mode==='invalid'?{}:{
      items:items.slice(start,start+100), total_count:items.length, incomplete_results:mode==='partial'
    }}
  }
  const location={href:origin+'?project=runmask',search:'?project=runmask'}
  const document={getElementById:id=>fields[id],querySelectorAll:()=>groups}
  const history={replaceState(a,b,url){location.href=url.href}}
  vm.runInNewContext(code,{fetch,URL,URLSearchParams,setTimeout,AbortController,clearTimeout,location,history,document})
  await new Promise(resolve=>setImmediate(resolve))
  const all = groups.flatMap(g=>g.tasks)
  const visible=()=>all.filter(t=>!t.hidden)
  assert.equal(fields.project.value,'runmask')
  fields.clear.click()
  assert.equal(location.href,origin)
  if(mode==='prune') {
    assert.deepEqual(visible(),groups.flatMap(g=>g.tasks.slice(2)))
  } else {
    assert.equal(visible().length,all.length)
  }
  if(!['ok','pages'].includes(mode)) {
    if(mode!=='prune')assert.match(fields.result.textContent,/Check availability/)
    return
  }
  assert.match(fields.result.textContent,/Open and unassigned/)
  let cases=0
  for(const p of choices.project)for(const k of choices.kind)for(const l of choices.level){
    fields.project.value=p.value
    fields.kind.value=k.value
    fields.level.value=l.value
    fields.kind.change()
    const expected=groups.filter(g=>!p.value||g.dataset.project===p.value)
      .flatMap(g=>g.tasks).filter(t=>(!l.value||t.dataset.level===l.value)&&
        (!k.value||t.dataset.kind.split(' ').includes(k.value)))
    assert.deepEqual(visible(),expected)
    for(const g of groups)assert.equal(g.hidden,!g.tasks.some(t=>expected.includes(t)) && !(g.dataset.project===p.value && !g.tasks.length))
    assert.equal(fields.result.textContent.startsWith('No matches'),!expected.length)
    const query=new URL(location.href).searchParams
    for(const id of Object.keys(choices))assert.equal(query.get(id)??'',fields[id].value)
    cases++
  }
  fields.clear.click()
  assert.equal(visible().length,all.length)
  console.log(cases,'combinations checked for',all.length,'tasks')
}
Promise.all(['ok','offline','prune','rate','invalid','partial','pages'].map(test)).then(()=>console.log('All contribution checks passed'))
