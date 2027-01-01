import {fileURLToPath} from 'node:url'
import {resolve,basename} from 'node:path'
import {mkdir,readFile,writeFile,rm,rename} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {execFileSync} from 'node:child_process'
import {imageSize} from 'image-size'
import {capture} from './capture.mjs'

const hash=data=>createHash('sha256').update(data).digest('hex').slice(0,12)
const host=/^mir-s3-cdn(?:-cf)?\.behance\.net$/
function asset(url,id,type){
  const u=new URL(url)
  if(u.protocol!=='https:'||!host.test(u.hostname)||u.port||u.username||u.password||
    !u.pathname.startsWith('/'+type+'/')||!basename(u.pathname).includes(id))throw Error('Sumber gambar tidak sesuai proyek '+id)
  return u.href
}
export function normalize(cards){
  if(!Array.isArray(cards)||!cards.length)throw Error('Tidak ada proyek publik yang dapat dikonfirmasi.')
  const ids=new Set()
  return cards.map(card=>{
    const url=new URL(card.url)
    const id=url.pathname.match(/^\/gallery\/(\d+)(?:\/|$)/)?.[1]
    if(!id||url.origin!=='https://www.behance.net'||url.username||url.password||ids.has(id)||!card.name?.trim()||card.name.length>300)throw Error('Identitas proyek tidak valid.')
    ids.add(id)
    const iso=card.date?.match(/^(\d{4}-\d{2}-\d{2})(?:T|$)/)
    const dt=iso?new Date(iso[1]+'T12:00:00Z'):new Date(card.date.replace(/(\d+)(st|nd|rd|th)\b/gi,'$1')+' 12:00 UTC')
    if(!Number.isFinite(+dt))throw Error('Tanggal tidak terbaca untuk '+id)
    if(!card.images?.length||card.images.some(x=>!x))throw Error('Gambar belum lengkap untuk '+id)
    return {id,name:card.name.trim(),url:url.origin+url.pathname,year:String(dt.getUTCFullYear()),
      date:dt.toLocaleDateString('id-ID',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'}),
      cover:asset(card.cover,id,'projects'),files:card.images.map(src=>asset(src,id,'project_modules'))}
  })
}
async function download(url){
  const res=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(30000)})
  if(!res.ok)throw Error('CDN Behance mengembalikan HTTP '+res.status)
  return Buffer.from(await res.arrayBuffer())
}
function unpack(b){
  const {width,height,type}=imageSize(b)
  if(!(width>=1&&height>=1)||!['webp','jpg','png','gif'].includes(type)||b.length>15000000)throw Error('Gambar tidak didukung atau terlalu besar.')
  if(type==='webp'&&b.readUInt32LE(4)+8!==b.length)throw Error('Berkas WebP tidak lengkap.')
  return {width,height,type,mime:type==='jpg'?'jpeg':type}
}
export async function update(cards,reader=download,accept=false){
  const projects=normalize(cards)
  const previous=await readFile('portfolio.json','utf8').then(JSON.parse,e=>{if(e.code==='ENOENT')return {projects:[]};throw e})
  const before=previous.projects
  if(!accept && before.length>0 && before.filter(old=>!projects.some(p=>p.id===old.id)).length>Math.max(1,Math.floor(before.length*.3)))throw Error('Banyak proyek hilang. Periksa tab Work sebelum menyetujui penghapusan massal.')
  // Reuse complete projects, including their original image bytes. A changed cover,
  // gallery source, order, or image count invalidates the corresponding project.
  const staging='.pending'
  await rm(staging,{recursive:true,force:true})
  for(const dir of ['covers','galeri'])await mkdir(staging+'/'+dir,{recursive:true})
  let count=0
  for(const p of projects){
    const old=before.find(o=>o.id===p.id)
    if(old&&old.cover===p.cover&&JSON.stringify(old.files)===JSON.stringify(p.files)){
      Object.assign(p,{coverFile:old.coverFile,images:old.images,parts:old.parts,firstFile:old.firstFile})
      for(const rel of ['covers/'+p.coverFile,'galeri/'+p.firstFile,...p.parts.map(f=>'galeri/'+f)]){
        if(!/^(covers|galeri)\/[a-z0-9.-]+$/.test(rel))throw Error('Nama aset salah')
        await writeFile(staging+'/'+rel,await readFile('../assets/'+rel))
      }
      continue
    }
    count++
    const cover=await reader(p.cover)
    p.coverFile=p.id+'-'+hash(cover)+'.'+unpack(cover).type
    await writeFile(staging+'/covers/'+p.coverFile,cover)
    p.images=[];p.parts=[]
    let group=[]
    for(let i=0;i<p.files.length;i++){
      const bytes=await reader(p.files[i])
      const {width,height,type,mime}=unpack(bytes)
      p.images.push([width,height])
      if(i===0){
        p.firstFile=p.id+'-'+hash(bytes)+'.'+type
        await writeFile(staging+'/galeri/'+p.firstFile,bytes)
        continue
      }
      group.push('data:image/'+mime+';base64,'+bytes.toString('base64'))
      if(group.length===6||i===p.files.length-1){
        const data=JSON.stringify(group)
        if(data.length>24000000)throw Error('Kelompok gambar terlalu besar.')
        const file=p.id+'-'+(p.parts.length+1)+'-'+hash(data)+'.js'
        p.parts.push(file)
        await writeFile(staging+'/galeri/'+file,'window.elzanGalleryPart("./assets/galeri/'+file+'",'+data+');\n')
        group=[]
      }
    }
  }
  const result={projects}
  console.log(projects.length+' proyek, '+projects.reduce((n,p)=>n+p.images.length,0)+' gambar. '+count+' galeri diperbarui.')
  if(JSON.stringify(previous)===JSON.stringify(result)){await rm(staging,{recursive:true});return}
  // Only build after the entire collection has passed validation.
  await writeFile(staging+'/portfolio.json',JSON.stringify(result,null,2)+'\n')
  execFileSync(process.execPath,['build.mjs','--stage'],{stdio:'inherit'})
  const rollback=[]
  try {
    for (const [src,to] of Object.entries({covers:'../assets/covers',galeri:'../assets/galeri','elzan.js':'../assets/elzan.js','portfolio.json':'portfolio.json','index.html':'../index.html'})){
      const backup=staging+'/old-'+src
      try {
        await rename(to,backup)
        rollback.push(()=>rename(backup,to))
      }catch(e){if(e.code!=='ENOENT')throw e}
      await rename(staging+'/'+src,to)
      rollback.push(()=>rename(to,staging+'/'+src))
    }
  }catch(e){for(const undo of rollback.reverse())await undo();throw e}
  await rm(staging,{recursive:true})
}
if(process.argv[1] && resolve(process.argv[1])===fileURLToPath(import.meta.url)){
  process.chdir(fileURLToPath(new URL('.',import.meta.url)))
  try{await update(await capture(process.argv.includes('--manual')),download,process.argv.includes('--confirm-removals'))}
  catch(err){console.error('Sinkronisasi dihentikan. '+err.message);process.exitCode=1}
}
