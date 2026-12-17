'use strict'

// Shared by the README generator and the offline-capable project page.
function buildPaperIndex({groups,papers}){
  const sections=groups.filter(g=>!['foundations','future'].includes(g.id))
  const resources=sections.find(g=>g.id==='evaluation')
  const branches=Object.keys(resources.topics)
  const byTopic=new Map(sections.flatMap(g=>Object.keys(g.topics).map(id=>[id,[]])))
  const primary=new Map()

  // Some papers are cited primarily in the introduction or outlook.
  const indexOverrides={
    jota2013latency:'live',
    stivers2009turntaking:'live',
    yang2026onlineinteractors:'perception',
    ma2026controllable:'perception',
    li2024longvideo:'generation',
    shao2026efficient:'serving',
    yu2025interactive:'live',
    liu2026interactiveworld:'worlds',
    shneiderman1983direct:'perception',
    black2025realtimechunking:'embodied',
    shen2026nativeomni:'live',
    song2026shownow:'serving',
    duan2026swerve:'serving',
    zhang2026videobanana:'editing',
    zhou2026statestream:'memory',
    shi2024yell:'embodied',
    kravtsov2026avtr:'avatars'
  }
  for(const paper of papers){
    const first=paper.topics[0]
    const topic=indexOverrides[paper.id] ?? (branches.includes(first) ? first : paper.topics.find(t=>byTopic.has(t)))
    if(!byTopic.has(topic))throw new Error('Missing paper index topic for '+paper.id)
    primary.set(paper,topic)
    byTopic.get(topic).push(paper)
    // Each resource role gets one listing, even for papers with a method.
    for(const role of branches){
      if(role!==topic&&paper.topics.includes(role))byTopic.get(role).push(paper)
    }
  }

  const directions=Object.keys(resources.directions)
  for(const [topic,items] of byTopic){
    const grouped=branches.includes(topic)
    items.sort((a,b)=>{
      if(grouped&&a.direction!==b.direction)return directions.indexOf(a.direction)-directions.indexOf(b.direction)
      return b.year-a.year
    })
  }
  const all=new Set()
  for(const group of sections){
    const items=Object.keys(group.topics).flatMap(t=>byTopic.get(t))
    if(group!==resources)byTopic.set(group.id,items)
    for(const paper of items)all.add(paper)
  }
  byTopic.set('',[...all])
  return {sections,resources,byTopic,primary}
}

if(typeof module!=='undefined')module.exports=buildPaperIndex
