import {readFileSync as read, writeFileSync as write} from 'node:fs'
import assert from 'node:assert/strict'
import {fileURLToPath} from 'node:url'

process.chdir(fileURLToPath(new URL('..', import.meta.url)))
const {papers,groups,authors} = JSON.parse(read('library.js','utf8').replace(/^const survey = /,'').trim().slice(0,-1))
const topics=Object.assign({}, ...groups.map(g=>g.topics))
const repo='https://github.com/fazen1ko/Awesome-Interactive-Streaming-Video-Generation'
const site='https://fazen1ko.github.io/Awesome-Interactive-Streaming-Video-Generation/'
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
  for(const link of [p.url,p.code].filter(Boolean)) assert(new URL(link).protocol==='https:'&&!/[\s"<>]/.test(link),p.id)
}
const defs=read('scripts/illustrations.svg','utf8').match(/<defs>[\s\S]*<\/defs>/)[0]
const colors=[
 ['#225ed3','#7faafa','#eaf3ff'],['#7242cc','#b69aea','#f3edff'],
 ['#087f71','#69cabc','#e5f9f4'],['#b6570e','#f5b366','#fff3e0'],['#c83f67','#ef93b0','#ffedf3']
]
const fig=groups.map(({id,title,topics},i)=>{
 const [ink,line,fill]=colors[i]
 const n=Object.keys(topics).length
 const tree=Object.entries(topics).map(([key,label],j)=>{
   const y=166+29*j
   assert(papers.some(p=>p.topics.includes(key)),key)
   return `<a href="${anchor(key)}" data-topic="${key}" aria-label="${esc(label)}">
      <path d="M16 ${y}h13" fill="none" stroke="${line}" stroke-width="1.5"/>
      <circle cx="29" cy="${y}" r="3.2" fill="${line}"/>
      <rect x="34" y="${y-13.5}" width="188" height="27" rx="5" fill="transparent"/>
      <text x="41" y="${y+5}" font-size="15.3" fill="#26354b">${esc(label)}</text>
    </a>`
 }).join('\n    ')
 return `<g transform="translate(${10+240*i} 0)" id="stage-${id}" color="${ink}">
    <a href="${anchor(id)}" data-topic="${id}" aria-label="${title}">
      <rect x="0" y="0" width="220" height="139" fill="transparent"/>
      <use href="#${id}-art" x="40" y="1"/>
      <rect x="1" y="98" width="218" height="41" rx="9" stroke="${line}" stroke-width="1.4" fill="${fill}"/>
      <text x="110" y="125" font-size="18" font-weight="bold" text-anchor="middle" fill="${ink}">${title}</text>
    </a>
    ${i===4?'':`<path d="M184 49H272" stroke="#97a7bf" stroke-width="1.6" stroke-dasharray="4 4"/><path d="M267 44L276 49L267 54Z" fill="#8597b3"/>`}
    <path d="M16 140V${166+29*(n-1)}" stroke-width="1.5" stroke="${line}"/>
    ${tree}
  </g>`
}).join('\n  ')
const svg=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 307" font-family="Inter, Arial, sans-serif" role="group" aria-label="Survey pipeline">
  <title>Interactive streaming video generation — survey pipeline</title>
  <desc>Five branches of the survey. Select a heading or topic to see its references.</desc>
  ${defs}
  <rect width="1200" height="307" rx="12" fill="#fff"/>
  ${fig}
</svg>`.replace(/^ +$/gm,'')
write('assets/survey-pipeline.svg',svg+'\n')
const authorLine=list=>list.map(a=>`<span>${esc(a)}</span>`).join(' ')
const names=[authors.slice(0,9),authors.slice(9)].map(list=>`<div>${authorLine(list)}</div>`).join('\n')
const citation=`@unpublished{jia2026perceive,
  title = {${title}},
  author = {${authors.join(' and\n            ')}},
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
const inTopic=(p,id)=>id==='benchmarks'?p.topics.some(t=>t.endsWith('-eval')):p.topics.includes(id)
const links=p=>`[${text(p.title)}](${url(p.url)})${p.code?' · [Code]('+p.code+')':''}`
const table=xs=>['| Year | Venue | Paper and resources |','| --- | --- | --- |',...xs.map(p=>`| ${p.year} | ${text(p.venue)} | ${links(p)} |`)].join('\n')
const byYear=(a,b)=>b.year-a.year
let md=`<div align="center">

# Perceive, Remember, Respond
### Towards Interactive Streaming Video Generation

${authors.slice(0,9).join(' · ')}<br>
${authors.slice(9).join(' · ')}

[![Project page](https://img.shields.io/badge/Project_page-Visit-2563eb)](${site})
[![References](https://img.shields.io/badge/References-${papers.length}-7351ce)](${site}#papers)
[![Code](https://img.shields.io/badge/Code_links-${codes}-168673)](${site}#papers?code=1)
[![BibTeX](https://img.shields.io/badge/Cite-BibTeX-d26b23)](#citation)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-278641)](#contributing)

</div>

What happens when a user changes a command while a video is playing? Our survey follows the command from input to the first visible response. It also asks what the model remembers when a scene leaves the screen and later returns.

[**Explore the searchable library**](${site}#papers) · [Datasets](${anchor('datasets')}) · [Benchmarks](${anchor('benchmarks')}) · [Suggest a paper](${repo}/issues/new)

## Survey pipeline

[![Five branches of interactive streaming video generation](assets/survey-pipeline.svg)](${site}#pipeline)

[Interactive diagram](${site}#pipeline) · [Vector figure](assets/survey-pipeline.svg)

## Contents

${groups.map(g=>'- **['+g.title+'](#'+g.title.toLowerCase().replaceAll(' ','-')+')** — '+Object.entries(g.topics).map(([id,label])=>'['+label+']('+anchor(id)+')').join(' · ')).join('\n')}

## Selected reading

${table(papers.slice(0,8))}

## Reference index

Expand a topic to browse its references by year. A work can appear under several topics. Years and venues follow the survey bibliography. The collection includes papers, project reports and technical demonstrations.

`
for(const g of groups) {
 md+='### '+g.title+'\n\n'
 for(const [id,label] of Object.entries(g.topics)) {
  const xs=papers.filter(p=>inTopic(p,id)).sort(byYear)
  md+=`<details>
<summary><strong>${esc(label)}</strong> · ${xs.length} references</summary>

[Filter this topic on the project page](${anchor(id)})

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

Please [open an issue](${repo}/issues/new) with the paper title, public link, topic and optional implementation. Pull requests are welcome. Edit [library.js](library.js) and run \`node scripts/generate.mjs\` to check the data and refresh the README, figure and page. To preview, open [index.html](index.html) locally.

## Acknowledgments

The organization of this collection and its survey diagram draws inspiration from [Awesome Open Vocabulary](https://github.com/jianzongwu/Awesome-Open-Vocabulary) and [Awesome Segmentation With Transformer](https://github.com/lxtGH/Awesome-Segmentation-With-Transformer).
`
write('README.md',md)
console.log(`${papers.length} references, ${codes} code links, ${Object.keys(topics).length} topics`)
