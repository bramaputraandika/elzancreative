// Read only the public Work tab and public project modules in an isolated Chrome session.
// No login, saved profile, private API, tokens, or challenge solving.
import {chromium} from 'playwright-core'
import {setTimeout as wait} from 'node:timers/promises'
const profile='https://www.behance.net/bramaputraa'
const selector='article [class*="Work-cover"]'
const challenge=/client challenge|access denied|verify you are human|captcha|just a moment/i
async function open(page,url,ready,manual){
  const response=await page.goto(url,{waitUntil:'domcontentloaded',timeout:60000})
  if(!response||(!response.ok()&&!manual))throw Error('Behance HTTP '+response?.status()+'. Gunakan npm run manual di komputer sendiri.')
  if(manual) console.log('Jika Behance meminta verifikasi, selesaikan di Chrome. Tidak perlu login.')
  for(let i=0;i<(manual?360:60);i++){
    if(await page.locator(ready).count())return
    if(!manual&&(challenge.test(await page.title())||await page.locator('#captchaImage, #capInput').count())){
      throw Error('Behance meminta verifikasi. Jalankan npm run manual di komputer sendiri.')
    }
    await wait(500)
  }
  throw Error('Halaman publik belum siap atau format Behance berubah. Data lama dipertahankan.')
}
async function work(page,manual){
  await open(page,profile,selector,manual)
  if(new URL(page.url()).pathname.replace(/\/$/,'')!=='/bramaputraa')throw Error('Profil publik tidak sesuai.')
  let previous=0,stable=0
  for(let i=0;i<50;i++){
    const count=await page.locator(selector).count()
    stable=count===previous?stable+1:0
    if(stable>=3)break
    previous=count
    await page.locator(selector).last().scrollIntoViewIfNeeded()
    await page.evaluate(()=>window.scrollTo(0,document.body.scrollHeight))
    await wait(1100)
  }
  if(stable<3)throw Error('Daftar karya belum selesai dimuat.')
  const cards=await page.locator(selector).evaluateAll(nodes=>nodes.map(node=>{
    const image=node.querySelector('img')
    const gallery='a[href*="/gallery/"]'
    const link=node.closest(gallery)||node.querySelector(gallery)||node.closest('article')?.querySelector(gallery)
    const sources=[image?.currentSrc,image?.src,image?.getAttribute('data-src'),image?.srcset?.split(/[ ,]/)[0]]
    return {name:node.getAttribute('aria-label')||link?.getAttribute('aria-label')||image?.alt,
      url:link?.href,cover:sources.find(u=>u?.includes('/projects/'))}
  }))
  if(!cards.length||cards.some(c=>!c.name||!c.cover||!/^https:\/\/www\.behance\.net\/gallery\/\d+\//.test(c.url)))throw Error('Kartu atau sampul tidak lengkap.')
  return cards
}
async function readProject(page,card,manual){
  await open(page,card.url,'.project-module-container img',manual)
  await page.locator('time[datetime]').first().waitFor({state:'attached',timeout:20000})
  const id=card.url.split('/')[4]
  if(!new URL(page.url()).pathname.startsWith('/gallery/'+id+'/'))throw Error('Proyek tidak sesuai '+id)
  const root=page.locator('.project-module-container')
  let last=0,stable=0
  for(let i=0;i<15;i++){
    await root.last().scrollIntoViewIfNeeded()
    const n=await root.locator('img').count()
    stable=n===last?stable+1:0
    if(stable>=3)break
    last=n
    await wait(850)
  }
  if(stable<3)throw Error('Gambar belum selesai dimuat pada '+id)
  const images=await root.locator('img').evaluateAll(nodes=>nodes.map(img=>{
    const sources=[...(img.closest('picture')?.querySelectorAll('source')||[])]
    const candidates=[img.currentSrc,img.src,img.srcset,img.getAttribute('data-srcset'),...sources.flatMap(s=>[s.srcset,s.getAttribute('data-srcset')]),img.getAttribute('data-src')]
    return candidates.map(x=>x?.trim().split(/[ ,]/)[0]).find(u=>u?.includes('/project_modules/'))||null
  }))
  return {...card,images,date:await page.locator('time[datetime]').first().getAttribute('datetime')}
}
export async function capture(manual){
  const browser=await chromium.launch({channel:'chrome',headless:!manual})
  try{
    const page=await browser.newPage({locale:'en-US',viewport:{width:1363,height:900}})
    const cards=await work(page,manual)
    const projects=[]
    for(const card of cards)projects.push(await readProject(page,card,manual))
    // Changes while the export was in progress must not create a partial publication.
    const again=await work(page,manual)
    if(JSON.stringify(again)!==JSON.stringify(cards))throw Error('Daftar karya berubah selama pembacaan. Coba lagi nanti.')
    return projects
  }finally{await browser.close()}
}
