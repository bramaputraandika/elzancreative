import snapshot from '../portfolio.json' with {type:'json'}
export const behance = 'https://www.behance.net/bramaputraa'
export const projects = snapshot.projects.map(p=>({
  ...p, alt:'Sampul '+p.name,
  cover:'./assets/covers/'+p.coverFile,
  file:i=>i===0?'./assets/galeri/'+p.firstFile:{
    path:'./assets/galeri/'+p.parts[Math.floor((i-1)/6)],
    slot:(i-1)%6
  }
}))
