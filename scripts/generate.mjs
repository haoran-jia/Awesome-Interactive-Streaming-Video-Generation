import {existsSync, readFileSync as read, writeFileSync as write} from 'node:fs'
import assert from 'node:assert/strict'
import buildPaperIndex from '../paper-index.js'
import {fileURLToPath} from 'node:url'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const {papers,groups,authors,authorLinks} = JSON.parse(read('library.js','utf8').replace(/^const survey = /,'').trim().slice(0,-1))
const repoOf=link=>link?.match(/^https:\/\/github\.com\/([^/]+\/[^/]+)/)?.[1]
// shields.io reads the live count from GitHub whenever the README is viewed, so nothing needs refreshing.
const starBadge=p=>repoOf(p.code)?` [![GitHub stars](https://img.shields.io/github/stars/${repoOf(p.code)}?style=flat&label=%E2%98%85)](${p.code})`:''
const {sections:readmeGroups,resources,byTopic}=buildPaperIndex({groups,papers})
const branches=Object.keys(resources.topics)
const topics=Object.assign({}, ...groups.map(g=>g.topics))
const repo='https://github.com/haoran-jia/Awesome-Interactive-Streaming-Video-Generation'
const site='https://haoran-jia.github.io/Awesome-Interactive-Streaming-Video-Generation/'
const title='Perceive, Remember, Respond: Towards Interactive Streaming Video Generation'
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;')
const text=s=>esc(s).replace(/([\[\]|*])/g,'\\$1')
const url=s=>s.replaceAll('(','%28').replaceAll(')','%29')
const anchor=id=>site+'#papers?topic='+id
const codes=papers.filter(p=>p.code).length
assert.equal(new Set(papers.map(p=>p.id)).size,papers.length,'Duplicate paper ID')
for (const p of papers) {
  assert(/^[\w-]+$/.test(p.id) && p.authors.length && p.title && p.venue && Number.isInteger(p.year),p.id)
  assert(p.topics.length && p.topics.every(t=>topics[t]),p.id)
  assert.equal(new Set(p.topics).size,p.topics.length,'Repeated topic for '+p.id)
  const roles=branches.filter(t=>p.topics.includes(t))
  assert.deepEqual(Object.keys(p.resources||{}).sort(),roles.sort(),'Resource roles for '+p.id)
  if(roles.length){
    assert(Object.hasOwn(resources.directions,p.direction),'Missing research direction for '+p.id)
    for(const role of roles)assert(p.resources[role].trim(),'Missing resource name for '+p.id)
  }
  if(p.arxiv)assert(/^https:\/\/arxiv\.org\/abs\/\d{4}\.\d{4,5}$/.test(p.arxiv),'Invalid arXiv link for '+p.id)
  for(const link of [p.url,p.arxiv,p.code].filter(Boolean)) assert(new URL(link).protocol==='https:'&&!/[\s"<>]/.test(link),p.id)
}
// A publication can serve multiple roles but keeps one library and one BibTeX record.
const seen=new Map()
function identify(kind,key,id){
  if(!key)return
  const token=kind+':'+key.toLowerCase()
  const first=seen.get(token)
  assert(!first || first===id,`Duplicate ${kind}: ${first} and ${id}`)
  seen.set(token,id)
}
function checkLink(s,id){
  const link=new URL(s)
  const arxiv=link.hostname.endsWith('arxiv.org') && link.pathname.match(/^\/(?:abs|pdf)\/(\d{4}\.\d{4,5})(?:v\d+)?(?:\.pdf)?$/i)
  if(arxiv)identify('arXiv',arxiv[1],id)
  else if(link.hostname==='doi.org')identify('DOI',decodeURIComponent(link.pathname.slice(1)),id)
  else identify('source',link.host+link.pathname.replace(/\/$/,'')+link.search,id)
}
for(const p of papers){
  identify('title',p.title.normalize('NFKC').replace(/[^\p{L}\p{N}+]/gu,''),p.id)
  checkLink(p.url,p.id)
  if(p.arxiv)checkLink(p.arxiv,p.id)
}
const bibIds=[]
for(const record of read('references.bib','utf8').split(/^@/m).slice(1)){
  const id=record.match(/^\w+\{([^,]+),/u)?.[1]
  assert(id,'Invalid bibliography record')
  bibIds.push(id)
  const fields=Object.fromEntries([...record.matchAll(/^\s*(\w+)\s*=\s*\{(.+)\},?\s*$/gm)].map(m=>[m[1].toLowerCase(),m[2]]))
  assert(fields.title&&fields.author&&fields.year,'Missing fields in '+id)
  identify('BibTeX title',fields.title.replace(/[^\p{L}\p{N}+]/gu,''),id)
  identify('DOI',fields.doi?.replace(/^https?:\/\/doi\.org\//i,''),id)
  identify('arXiv',fields.eprint?.replace(/v\d+$/i,''),id)
  if(fields.url)checkLink(fields.url,id)
}
assert.deepEqual(bibIds.sort(),papers.map(p=>p.id).sort(),'Keep one BibTeX record per paper')

// One flat reading path, with the subtopics grouped under their parent sections.
const colors=['#66829f','#537e76','#817291','#a08255','#717a87']
const fig=groups.map((group,i)=>{
  const {id,title,topics}=group
  const line=colors[i]
  const isIntro=id==='foundations'
  const heading=isIntro?'Introduction':title
  const items=isIntro?[]:Object.entries(topics)
  const linked=readmeGroups.includes(group)
  const node=(key,label,body)=>linked
    ? `<a href="${anchor(key)}" data-topic="${key}" aria-label="${esc(label)}">${body}</a>`
    : `<g>${body}</g>`
  const tree=items.map(([key,label],j)=>{
    const y=98+41*j
    if(linked)assert(byTopic.get(key)?.length,key)
    return node(key,label,`
      <rect x="12" y="${y}" width="216" height="34" fill="white" stroke="${line}"/>
      <text x="120" y="${y+23}">${esc(label)}</text>
    `)
  }).join('\n    ')
  const next=i<groups.length-1?`<path d="M217 38H255" stroke="#303944" stroke-width="1.4"/><path d="M263 38L254 34V42Z" fill="#303944"/>`:''
  const branch=items.length?`
    <path d="M120 60V81" stroke="${line}" stroke-width="1.5"/>
    <path d="M120 88L116 80H124Z" fill="${line}"/>
    <rect x="5" y="91" width="230" height="${41*items.length+7}" stroke="${line}" stroke-dasharray="5 4" fill="none"/>
    ${tree}`:''
  const header=node(id,heading,`
      <rect x="24" y="17" width="192" height="42" rx="3" fill="#fff" stroke="${line}" stroke-width="1.6"/>
      <text x="120" y="44" font-size="${id===resources.id?17:19}" font-weight="bold">${esc(heading)}</text>
    `)
  return `<g transform="translate(${240*i} 0)" id="stage-${id}" color="${line}">
    ${header}${next}${branch}
  </g>`
}).join('\n  ')
const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="307" viewBox="0 0 1200 307" font-family="Times New Roman, Times, serif" font-size="17.5" text-anchor="middle" fill="#18212b" role="group" aria-label="Survey pipeline">
  <title>Interactive streaming video generation — survey pipeline</title>
  <desc>Browse papers through Core Technologies, Applications, and Datasets &amp; Benchmarks. Introduction and Future Directions are shown for context.</desc>
  <rect width="1200" height="307" fill="#fff"/>
  <path d="M0 2H1168L1200 38L1168 74H0Z" fill="#edf0f3"/>
  ${fig}
</svg>`
write('assets/survey-pipeline.svg',svg+'\n')
// Pick up profiles added in the GitHub byline for missing or empty entries.
const header=existsSync('README.md')?read('README.md','utf8').split('[![Project page]',1)[0]:''
for(const [,name,link] of header.matchAll(/\[([^\]\n]+)\]\(((?:https:\/\/[^)\s]+)?)\)/g)){
  if(authors.includes(name)&&!authorLinks[name])authorLinks[name]=link
}
for(const [name,link] of Object.entries(authorLinks)){
  assert(authors.includes(name),'Unknown survey author: '+name)
  if(link==='')continue
  assert(new URL(link).protocol==='https:'&&!/[\s"<>]/.test(link),'Invalid author link: '+name)
}
const authorRows=[authors.slice(0,9),authors.slice(9)]
function htmlAuthor(name){
  const link=authorLinks[name]
  if(link==='')return `<a aria-disabled="true">${esc(name)}</a>`
  return link ? `<a href="${esc(link)}" target="_blank" rel="noopener">${esc(name)}</a>` : esc(name)
}
const mdAuthor=name=>Object.hasOwn(authorLinks,name) ? `[${text(name)}](${url(authorLinks[name])})` : text(name)
const names=authorRows.map(row=>`<div>${row.map(name=>`<span>${htmlAuthor(name)}</span>`).join(' ')}</div>`).join('\n')
const readmeAuthors=authorRows.map(row=>row.map(mdAuthor).join(' · ')).join('<br>\n')
const citation=`@unpublished{jia2026perceive,
  title = {${title}},
  author = {${authors.join(' and ')}},
  year = {2026},
  note = {Survey manuscript},
  url = {${site}}
}`
write('survey.bib',citation+'\n')
const html=read('index.html','utf8')
 .replace(/<!-- pipeline -->[\s\S]*?<!-- end pipeline -->/,()=>`<!-- pipeline -->\n${svg}\n<!-- end pipeline -->`)
 .replace(/<!-- authors -->[\s\S]*?<!-- end authors -->/,()=>`<!-- authors -->${names}<!-- end authors -->`)
 .replace(/<!-- bib -->[\s\S]*?<!-- end bib -->/,()=>`<!-- bib -->${esc(citation)}<!-- end bib -->`)
write('index.html',html)
const links=p=>`[${text(p.title)}](${url(p.url)})${p.arxiv?' · [arXiv]('+p.arxiv+')':''}${p.code?' · [Code]('+p.code+')':''}${starBadge(p)}`
const table=xs=>['| Year | Venue | Paper and resources |','| --- | --- | --- |',...xs.map(p=>`| ${p.year} | ${text(p.venue)} | ${links(p)} |`)].join('\n')
function contents(g){
  const slug=g.title.toLowerCase().replace('&','').replaceAll(' ','-')
  const links=Object.entries(g.topics).map(([id,label])=>'['+label+']('+(g===resources?'#'+id:anchor(id))+')')
  return '- **['+g.title+'](#'+slug+')** — '+links.join(' · ')
}
function resourceIndex(id,label){
  const entries=byTopic.get(id)
  const description=id==='datasets'?'training datasets and data collection methods':'benchmarks, metrics and evaluation protocols'
  const rows=Object.entries(resources.directions).map(([area,title])=>{
    const xs=entries.filter(p=>p.direction===area)
    assert(xs.length,'Empty group: '+id+'/'+area)
    const names=id==='datasets'?'Dataset or training data':'Benchmark or protocol'
    const items=xs.map(p=>`| ${text(p.resources[id])} | ${p.year} | ${text(p.venue)} | ${links(p)} |`)
    return `<details>
<summary><strong>${esc(title)}</strong> · ${xs.length} references</summary>

[Browse this direction](${anchor(id)}&direction=${area})

| ${names} | Year | Venue | Paper and resources |
| --- | --- | --- | --- |
${items.join('\n')}

</details>`
  })
  return `#### ${label}

[Browse ${entries.length} references](${anchor(id)}) on ${description} by research area.

${rows.join('\n\n')}

`
}
let md=`[![Awesome](https://awesome.re/badge.svg)](https://github.com/sindresorhus/awesome)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-brightgreen.svg?style=flat)](${repo}/pulls)
<br />

<div align="center">

# Perceive, Remember, Respond
### Towards Interactive Streaming Video Generation

${readmeAuthors}

[![Project page](https://img.shields.io/badge/Project_page-Visit-2563eb)](${site})
[![References](https://img.shields.io/badge/References-${papers.length}-7351ce)](${site}#papers)
[![Code](https://img.shields.io/badge/Code_links-${codes}-168673)](${site}#papers?code=1)
[![BibTeX](https://img.shields.io/badge/Cite-BibTeX-d26b23)](#citation)

</div>

What happens when a user changes a command while a video is playing? Our survey follows the command from input to the first visible response. It also asks what the model remembers when a scene leaves the screen and later returns.

[**Explore the searchable library**](${site}#papers) · [Datasets](${anchor('datasets')}) · [Benchmarks](${anchor('benchmarks')}) · [Download references.bib](references.bib) · [Suggest a paper](${repo}/issues/new)

## Survey pipeline

[![Interactive streaming video generation survey pipeline](assets/survey-pipeline.svg)](${site}#pipeline)

[Interactive diagram](${site}#pipeline) · [Vector figure](assets/survey-pipeline.svg)

## Contents

${readmeGroups.map(contents).join('\n')}

## Reference index

The [library](${site}#papers) and [BibTeX file](references.bib) contain ${papers.length} distinct works. Papers that contribute a method, dataset or benchmark appear in each relevant section.

`
for(const g of readmeGroups) {
 md+='### '+g.title+'\n\n'
 for(const [id,label] of Object.entries(g.topics)) {
  if(g===resources){
    md+=resourceIndex(id,label)
    continue
  }
  const xs=byTopic.get(id)
  md+=`<details>
<summary><strong>${esc(label)}</strong> · ${xs.length} references</summary>

[Explore this topic on the project page](${anchor(id)})

${table(xs)}

</details>

`
 }
}
md+=`## Citation

\`\`\`bibtex
${citation}
\`\`\`

## Contributing

Please [open an issue](${repo}/issues/new) with the paper title, public link, topic and optional implementation. Pull requests are welcome. Add one record to [references.bib](references.bib) and one matching entry to [library.js](library.js) with the primary topic first. If the main link is not arXiv but an arXiv version exists, add it as \`arxiv\`. For datasets or benchmarks, include the research direction and the resource name for each role. Then run \`node scripts/generate.mjs\` (Node.js 18 or later) to check the data and refresh the README, figure and page. The same check runs automatically on every pull request. To preview, open [index.html](index.html) locally.

## Contact

\`\`\`
haoran_jia@stu.pku.edu.cn
\`\`\`
`
write('README.md',md)
console.log(`${papers.length} references, ${codes} code links, ${Object.keys(topics).length} topics`)
