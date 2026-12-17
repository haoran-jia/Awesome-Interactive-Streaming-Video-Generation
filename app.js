'use strict'

const $ = s => document.querySelector(s)
const $$ = s => [...document.querySelectorAll(s)]
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const icon = name => `<svg aria-hidden="true"><use href="#${name}"/></svg>`
const {groups, papers} = survey
const repoOf = link => link?.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)/)?.[1]
const topics = Object.assign({}, ...groups.map(g=>g.topics))
const palettes = groups.map(g => $('#stage-'+g.id))
const groupOf = topic => groups.find(g=>g.id===topic || Object.hasOwn(g.topics,topic))
const {sections,resources,byTopic,primary}=buildPaperIndex(survey)
const allDirections = Object.entries(resources.directions)
const tone = topic => palettes[groups.indexOf(groupOf(topic))].getAttribute('color')
const normalize = s => s.normalize('NFKD').toLowerCase().replace(/[\u0300-\u036f]/g,'').replace(/[^\p{L}\p{N}]+/gu,'')
const index = new Map(papers.map(p=>{
  const fields=[p.title,...p.authors,p.venue,p.year,p.id,p.url,...(p.aliases||[]),...Object.values(p.resources||{}),
    resources.directions[p.direction]||'',topics[primary.get(p)],...p.topics.map(t=>topics[t])]
  return [p,fields.map(v=>normalize(String(v))).join(' ')]
}))
const years = [...new Set(papers.map(p=>p.year))].sort((a,b)=>b-a)
for (const year of years) $('#year').add(new Option(year,year))
const size = 12
const empty = {topic:'',year:'',q:'',sort:'',code:false,page:1}
let state={...empty}
const diagram = $('#diagram')
const big = $('#big')
const menu = $('.mobile')
const path = t => '#papers'+(t?'?topic='+t:'')
function toggleMenu(show){
  $('#nav-items').classList.toggle('open',show)
  menu.setAttribute('aria-expanded',String(show))
}
menu.onclick=()=>toggleMenu(!$('#nav-items').classList.contains('open'))
document.addEventListener('click',e=>{
  if(!e.target.closest('header')) toggleMenu(false)
})
const more=$('.more-authors')
more.textContent='+'+(survey.authors.length-3)+' authors'
more.onclick=()=>{
  const open=$('.authors').classList.toggle('expanded')
  more.setAttribute('aria-expanded',String(open))
  more.textContent=open?'Show fewer':'+'+(survey.authors.length-3)+' authors'
}
for(const d of $$('dialog')){
  d.querySelector('.icon').onclick=()=>d.close()
  d.addEventListener('click',e=>{
    if(e.target===d && !d.matches(':hover')) d.close()
  })
}
for(const btn of $$('[data-show]')) btn.onclick=()=>$('#'+btn.dataset.show).showModal()
const small=matchMedia('(max-width:900px)')
function updateDiagram(){diagram.inert=small.matches&&!big.open}
small.addEventListener('change',updateDiagram)
updateDiagram()
$('#expand-diagram').onclick=()=>{
  diagram.inert=false
  $('.pan').append(diagram)
  big.showModal()
}
big.onclose=()=>{
  $('#pipeline').insertBefore(diagram,$('#mobile-diagram'))
  updateDiagram()
}
let timer
$('#copy-bib').onclick=async()=>{
  let copied=false
  const label=$('#copy-bib span')
  try {
    await navigator.clipboard.writeText($('#citation pre').textContent)
    copied=true
  } catch {
    const range=document.createRange()
    range.selectNodeContents($('#citation pre'))
    const selection=window.getSelection()
    selection.removeAllRanges()
    selection.addRange(range)
    copied=document.execCommand('copy')
    if(copied)selection.removeAllRanges()
  }
  label.textContent=copied?'Copied!':'Press Ctrl/Cmd + C'
  clearTimeout(timer)
  timer=setTimeout(()=>label.textContent='Copy BibTeX',2000)
}
function subgroups(g,allLabel){
  const options=Object.entries(g.topics)
  return g===resources?options:[[g.id,allLabel],...options]
}
$('#mobile-diagram').innerHTML=groups.map((g,i)=>{
  const stage=palettes[i]
  const label=esc(stage.querySelector('text').textContent)
  if(stage.querySelectorAll('text').length===1){
    return `<span style="--tone:${tone(g.id)}">${label}</span>`
  }
  const items=sections.includes(g)
    ? subgroups(g,'View all').map(([id,title])=>`<a href="${path(id)}" data-topic="${id}">${esc(title)}</a>`)
    : Object.values(g.topics).map(title=>`<span>${esc(title)}</span>`)
  return `<details style="--tone:${tone(g.id)}"><summary>${label}${icon('down')}</summary><div>${items.join('')}</div></details>`
}).join('')
function renderPaper(p){
  const name=p.resources?.[state.topic]
  const display=primary.get(p)
  const names=p.authors
  const short=names.length>5
  const by=short?names.slice(0,4).join(', '):names.join(', ')
  const reveal=short?` <button data-authors="${p.id}" aria-expanded="false">et al.</button>`:''
  const paperLabel=['Blog','Decart','Google DeepMind','Microsoft Research','NVIDIA Research','Boson AI','Decart and Etched'].includes(p.venue)?'Source':'Paper'
  return `<article>
    <div>
      <div class="meta"><span>${esc(p.venue)} ${p.year}</span>
      ${name?`<span class="alias">${esc(name)}</span>`:''}
      ${name?'':`<button data-filter="${display}" style="--dot:${tone(display)}">${esc(topics[display])}</button>`}</div>
      <h3><a href="${p.url}" target="_blank" rel="noopener">${esc(p.title)}</a></h3>
      <p>${esc(by)}${reveal}</p>
    </div>
    <div class="paper-actions">
      <a href="${p.url}" target="_blank" rel="noopener" class="btn">${icon('file')}${paperLabel}</a>
      ${p.arxiv?`<a href="${p.arxiv}" target="_blank" rel="noopener" class="btn">${icon('file')}arXiv</a>`:''}
      ${p.code?`<a href="${p.code}" target="_blank" rel="noopener" class="btn">${icon('github')}Code${repoOf(p.code)?`<img class="stars" alt="" loading="lazy" src="https://img.shields.io/github/stars/${repoOf(p.code)}?style=flat&label=%E2%98%85">`:''}</a>`:''}
    </div>
  </article>`
}
function pageButtons(max){
  if(max<2)return ''
  const button=(page,label)=>`<button data-page="${page}" ${page===state.page?'aria-current="page"':''} ${page<1||page>max?'disabled':''}>${label}</button>`
  const nums=[1,...[state.page-1,state.page,state.page+1].filter(i=>i>1&&i<max),max]
  if(nums[1]===3)nums.splice(1,0,2)
  if(nums.at(-2)===max-2)nums.splice(-1,0,max-1)
  return button(state.page-1,'Prev')+nums.map((n,i)=>(n-nums[i-1]>1?' … ':'')+button(n,n)).join('')+button(state.page+1,'Next')
}
function setNav(){
  const inLibrary=$('#papers').getBoundingClientRect().top<innerHeight*.45 || scrollY+innerHeight>=document.documentElement.scrollHeight-1
  const group=groupOf(state.topic)
  const topic=group===resources?state.topic:sections.includes(group)?group.id:''
  const target=inLibrary?path(topic):'#overview'
  for(const a of $$('nav a')){
    if(a.hash===target)a.setAttribute('aria-current','page')
    else a.removeAttribute('aria-current')
  }
}
const choice=([t,label],active)=>`<button aria-pressed="${active===t}" data-filter="${t}">${esc(label)}</button>`
$('#groups').innerHTML=[['','All papers'],...sections.map(g=>[g.id,g.title])].map(x=>choice(x,'')).join('')
function renderResources(results,openGroups){
  const help=state.topic==='datasets'
    ? 'Training datasets and data collection methods'
    : 'Benchmark suites, metrics and evaluation protocols'
  const expand=Boolean(state.q.trim()||state.year||state.code)
  const sections=allDirections.map(([id,label])=>{
    const items=results.filter(p=>p.direction===id)
    if(!items.length)return ''
    const open=openGroups?.has('dir-'+id) ?? expand
    return `<details class="direction" id="dir-${id}" ${open?'open':''}>
      <summary>${icon('down')}<span>${esc(label)}</span><small>${items.length}</small></summary>
      ${items.map(renderPaper).join('')}
    </details>`
  })
  return `<div class="resource-info"><span>${help}</span><button id="toggle-areas">Expand all</button></div>${sections.join('')}`
}
function updateExpandLabel(){
  const button=$('#toggle-areas')
  if(button)button.textContent=$('.direction:not([open])')?'Expand all':'Collapse all'
}
$('#results').addEventListener('toggle',updateExpandLabel,true)
function render(openGroups){
  if(state.topic===resources.id)state.topic='datasets'
  const g=groupOf(state.topic)
  // Older bookmarks may use topics that are no longer linked from the diagram.
  const diagramFilter=g&&!sections.includes(g)
  const entries=diagramFilter
    ? byTopic.get('').filter(p=>p.topics.some(t=>t===state.topic||groupOf(t).id===state.topic))
    : byTopic.get(state.topic)
  const search=state.q.trim().split(/\s+/).map(normalize).filter(Boolean)
  const results=entries.filter(p=>(!state.year||p.year===+state.year)&&(!state.code||p.code)&&search.every(q=>index.get(p).includes(q)))
  if(state.sort==='recent')results.sort((a,b)=>b.year-a.year)
  if(state.sort==='old')results.sort((a,b)=>a.year-b.year)
  if(state.sort==='title')results.sort((a,b)=>a.title.localeCompare(b.title))
  const max=g===resources?1:Math.ceil(results.length/size)
  state.page=Math.max(1,Math.min(max,state.page))
  if($('#query').value!==state.q)$('#query').value=state.q
  $('#sort').value=state.sort
  $('#year').value=state.year
  $('#count').textContent=results.length
  $('#status').textContent=`${results.length} results. Page ${state.page}.`
  $('#with-code').setAttribute('aria-pressed',String(state.code))
  const section=diagramFilter?'':g?.id||''
  for(const b of $$('#groups button'))b.setAttribute('aria-pressed',String(b.dataset.filter===section))
  const tabs=$('#groups')
  const selected=tabs.querySelector('[aria-pressed=true]')
  if(tabs.scrollWidth>tabs.clientWidth)tabs.scrollLeft+=selected.getBoundingClientRect().left-tabs.getBoundingClientRect().left-10
  const sub=$('#subtopics')
  const subKey=diagramFilter?state.topic:section
  if(sub.dataset.group!==subKey){
    sub.dataset.group=subKey
    if(diagramFilter){
      const label=esc(topics[state.topic]||$('#stage-'+g.id+' text').textContent)
      sub.innerHTML=`<button data-filter="" aria-label="Clear ${label} filter">${label} ×</button>`
    }else{
      sub.innerHTML=g?subgroups(g,'All').map(x=>choice(x,state.topic)).join(''):''
    }
  }
  for(const b of $$('#subtopics [aria-pressed]'))b.setAttribute('aria-pressed',String(b.dataset.filter===state.topic))
  const grouped=g===resources&&results.length>0
  $('#results').innerHTML=grouped?renderResources(results,openGroups):results.length?results.slice((state.page-1)*size,state.page*size).map(renderPaper).join(''):`<div class="empty"><h3>No results found</h3><p>Try another keyword or clear the filters.</p><button class="btn" id="reset">Clear filters</button></div>`
  if(grouped)updateExpandLabel()
  $('.pagination').innerHTML=pageButtons(max)
  setNav()
}
function sync(change,push=false,scroll=false){
  state={...state,page:1,...change}
  render('sort' in change ? new Set($$('.direction[open]').map(d=>d.id)) : undefined)
  const params=new URLSearchParams()
  for(const [k,v] of Object.entries(state))if(v!==empty[k])params.set(k,k==='code'?'1':v)
  const hash='#papers'+(params.size?'?'+params:'')
  if(location.hash!==hash)history[push?'pushState':'replaceState'](null,'',hash)
  if(scroll)$('#papers').scrollIntoView()
}
function navigate(){
  const [section,args]=location.hash.split('?')
  const p=new URLSearchParams(args)
  const raw=p.get('topic')
  const legacy={'video-eval':'video','edit-eval':'editing','av-eval':'live','robot-eval':'embodied'}
  const oldLink=Object.hasOwn(legacy,raw)
  const topic=oldLink?'benchmarks':raw
  const requested=oldLink?legacy[raw]:p.get('direction')
  const direction=Object.hasOwn(resources.directions,requested)?requested:''
  state={...empty,topic:groupOf(topic)?topic:'',q:p.get('q')||'',code:p.get('code')==='1',
    year:years.includes(+p.get('year'))?p.get('year'):'',sort:['recent','old','title'].includes(p.get('sort'))?p.get('sort'):'',
    page:parseInt(p.get('page'),10)||1}
  render(direction ? new Set(['dir-'+direction]) : undefined)
  if(section==='#papers'){
    const selected=direction&&document.getElementById('dir-'+direction)
    ;(selected||$('#papers')).scrollIntoView()
  }
  if(section==='#overview')window.scrollTo(0,0)
}
document.addEventListener('click',e=>{
  const a=e.target.closest('a[data-topic], header a[href^="#"],footer a[href^="#"]')
  if(!a||e.ctrlKey||e.metaKey||e.shiftKey||e.altKey)return
  e.preventDefault()
  if(big.open)big.close()
  toggleMenu(false)
  const hash=a.dataset.topic?path(a.dataset.topic):a.hash
  if(location.hash!==hash)history.pushState(null,'',hash)
  navigate()
})
$('#papers').onclick=e=>{
  const b=e.target.closest('button')
  if(!b)return
  if(b.id==='toggle-areas'){
    const open=Boolean($('.direction:not([open])'))
    for(const group of $$('.direction'))group.open=open
    updateExpandLabel()
    return
  }
  if(b.id==='reset')sync(empty)
  if(b.id==='with-code')sync({code:!state.code})
  if(b.dataset.filter!==undefined)sync({topic:b.dataset.filter},false,!!b.closest('article'))
  if(b.dataset.page)sync({page:+b.dataset.page},true,true)
  if(b.dataset.authors){
    const names=papers.find(p=>p.id===b.dataset.authors).authors
    const show=b.getAttribute('aria-expanded')==='false'
    b.parentElement.firstChild.textContent=(show?names:names.slice(0,4)).join(', ')+' '
    b.textContent=show?'Show fewer':'et al.'
    b.setAttribute('aria-expanded',String(show))
  }
}
$('#query').oninput=e=>sync({q:e.target.value})
$('#sort').onchange=e=>sync({sort:e.target.value})
$('#year').onchange=e=>sync({year:e.target.value})
document.addEventListener('keydown',e=>{
  if(e.key==='Escape')toggleMenu(false)
  if(e.key!=='/'||e.metaKey||e.ctrlKey||e.altKey||e.target.matches('input,select')||$('dialog[open]'))return
  e.preventDefault()
  $('#papers').scrollIntoView()
  $('#query').focus({preventScroll:true})
})
window.addEventListener('hashchange',navigate)
window.addEventListener('scroll',setNav,{passive:true})
navigate()
