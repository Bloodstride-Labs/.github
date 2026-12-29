const assert = require('node:assert/strict')
const fs = require('node:fs')
const vm = require('node:vm')
const html = fs.readFileSync('site/index.html','utf8')
const profile = fs.readFileSync('profile/README.md','utf8')
const testFields = {}
const field = id => testFields[id] ??= {
  matches(){return false},value:'',addEventListener(event,fn){this[event]=fn},setAttribute(k,v){this[k]=v},focus(){}
}
const buttons=[...html.matchAll(/data-filter="(.*?)"/g)].map(([,filter])=>({...field(filter),dataset:{filter}}))
const groups=[...html.matchAll(/data-group="([^"]+)"[\s\S]*?<h3[^>]*>([^<]+)<\/h3>([\s\S]*?)<\/section>/g)]
  .map(([,group,title,body])=>{
    const articles=[...body.matchAll(/<article id="([^"]+)" data-terms="([^"]*)">([\s\S]*?)<\/article>/g)]
      .map(([,id,terms,markup])=>{
        const repo='Bloodstride-Labs/'+id
        assert(profile.includes('github.com/'+repo+')'))
        assert(markup.includes('data-star-repo="'+repo+'"'))
        assert(markup.includes('href="https://github.com/'+repo+'"'))
        assert(markup.includes('href="/contribute?project='+id+'"'))
        assert(markup.includes('href="/docs/'+id+'/"'))
        const domain=({'sheetstride':'sheetstride-eta','peakstride':'peakstride-two'})[id] || id
        const url=['timestride','spanstride'].includes(id)?'https://bloodstride-labs.vercel.app/'+id+'/':'https://'+domain+'.vercel.app/'
        assert(markup.includes('href="'+url+'workbench/'),id)
        const guide=fs.readFileSync('site/docs/'+id+'/index.html','utf8')
        for(const required of [url+'workbench/', '<h1>', 'Expected result', '<pre><code>', 'github.com/'+repo, '/contribute?project='+id]) assert(guide.includes(required),id)
        const measured=['pulse-asgi','framegate','windowjoin','maskstride','peakstride'].includes(id)
        assert.equal(guide.includes('class="figures"'),measured)
        const textContent=markup.replace(/<[^>]*>/g,' ')
        return {id,dataset:{terms},querySelector:()=>({textContent})}
      })
    assert(articles.length)
    return {dataset:{group},articles,querySelector:()=>({textContent:title}),querySelectorAll:()=>articles}
  })
const document={
  getElementById:field,querySelector:field,querySelectorAll:selector=>selector==='[data-filter]'?buttons:groups
}
const location={href:'https://bloodstride-labs.vercel.app/#projects',hash:'#projects'}
const history={replaceState(a,b,url){location.href=url.href}}
vm.runInNewContext(fs.readFileSync('site/directory.js','utf8'),{document,location,history,URL,window:{addEventListener(){}}})
const items=groups.flatMap(g=>g.articles)
assert.equal(new Set(items.map(a=>a.id)).size,17)
assert.equal(items.length,17)
assert.equal(groups.length,5)
for(const button of buttons){
  button.click()
  const selected=groups.filter(g=>button.dataset.filter==='all'||g.dataset.group===button.dataset.filter)
  assert.deepEqual(items.filter(a=>!a.hidden),selected.flatMap(g=>g.articles))
}
field('reset').click()
for(const [query,target] of [[' GitHub SDK ','forgestride'],['XLSX','sheetstride'],['PDF','pagestride'],['UTC buckets','timestride'],['downtime','spanstride'],['no-such-library',null]]){
  field('search').value=query
  field('search').input()
  assert.deepEqual(items.filter(a=>!a.hidden).map(a=>a.id),target?[target]:[])
}
field('reset').click()
assert.equal(items.filter(a=>!a.hidden).length,17)
console.log('17 unique project links and task routes, five categories, searches and reset passed')

async function testStars() {
  const counter = {hidden:true}
  const link = {dataset:{starRepo:'Bloodstride-Labs/test'},querySelector:()=>counter,setAttribute(){}}
  let requests = 0
  let saved
  const context = {
    document:{querySelectorAll:()=>[link],addEventListener(){}},window:{addEventListener(){}},
    localStorage:{getItem:()=>saved,setItem:(_,v)=>{saved=v}},
    AbortController,setTimeout,clearTimeout,setInterval(){},
    fetch:async()=>({ok:++requests===1,json:async()=>[{full_name:link.dataset.starRepo,stargazers_count:0}]})
  }
  const start = async()=>{
    counter.hidden=true
    vm.runInNewContext(fs.readFileSync('site/project-stars.js','utf8'),context)
    await new Promise(resolve=>setImmediate(resolve))
  }
  await start()
  assert.equal(counter.textContent,'0')
  await start()
  assert.equal(requests,1)
  saved=JSON.stringify({...JSON.parse(saved),time:Date.now()-600000})
  await start()
  assert.equal(requests,2)
  assert.equal(counter.hidden,false)
  assert.match(link.title,/checked/)
  saved=null
  await start()
  assert.equal(counter.hidden,true)
}
testStars().catch(e=>{ console.error(e); process.exitCode=1 })

import('./scene.mjs').catch(error=>{console.error(error);process.exitCode=1})
