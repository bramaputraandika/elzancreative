import {useRef,useState,useEffect} from 'react'
const images = new Map(), requests = new Map()
globalThis.elzanGalleryPart = (url, parts) => images.set(url,parts)
function load(url) {
  if(images.has(url))return Promise.resolve(images.get(url))
  if(requests.has(url))return requests.get(url)
  const promise = new Promise((resolve,reject)=>{
    const script = document.createElement('script')
    script.src=url
    script.async=true
    script.onerror=script.onload=()=>{
      script.remove()
      requests.delete(url)
      if(images.has(url))resolve(images.get(url))
      else reject(new Error('Galeri belum tersedia'))
    }
    document.head.appendChild(script)
  })
  requests.set(url,promise)
  return promise
}
export function Design({src,...props}) {
  if(typeof src==='string')return <img src={src} {...props}/>
  return <Packed {...props} {...src}/>
}
function Packed({path,slot,...props}) {
  const ref=useRef(null)
  const [src,set]=useState(()=>images.get(path)?.[slot])
  const [failed,fail]=useState(false)
  useEffect(()=>{
    if(src||failed)return
    let active=true,observer
    function start(){
      observer?.disconnect()
      load(path).then(list=>{if(active)set(list[slot])}).catch(()=>{if(active)fail(true)})
    }
    if('IntersectionObserver' in window && props.loading!=='eager'){
      observer=new IntersectionObserver(rows=>{if(rows.some(r=>r.isIntersecting))start()},
        {root:ref.current.closest('.gallery-pane'),rootMargin:'650px 0px'})
      observer.observe(ref.current)
    }else start()
    return ()=>{active=false;observer?.disconnect()}
  },[path,slot,props.loading,src,failed])
  if(failed)return props.alt?<button className="image-retry" onClick={()=>fail(false)}>Gambar gagal dimuat. Coba lagi</button>:<span>Ketuk untuk mencoba lagi</span>
  return <img {...props} ref={ref} src={src} data-state={src?'ready':'loading'} style={{aspectRatio:props.width+'/'+props.height}}/>
}
