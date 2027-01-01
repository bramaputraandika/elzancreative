import test from 'node:test'
import assert from 'node:assert/strict'
import {imageSize} from 'image-size'
import {readFile} from 'node:fs/promises'
import {createHash} from 'node:crypto'
import {normalize} from './sync.mjs'

const {projects}=JSON.parse(await readFile('portfolio.json','utf8'))
const html=await readFile('../index.html','utf8')
const checksum=bytes=>createHash('sha256').update(bytes).digest('hex').slice(0,12)
const asset=rel=>readFile('../assets/'+rel)
function dimensions(bytes){
  const {width,height}=imageSize(bytes)
  assert.ok(width>0 && height>0)
  return [width,height]
}

test('Tolak daftar kosong, proyek ganda, gambar kosong, dan URL di luar CDN',()=>{
  const p=projects[0]
  const card={...p,images:p.files,date:'December 26th 2026'}
  assert.equal(normalize([card])[0].year,'2026')
  assert.equal(normalize([{...card,date:'2027-01-01T00:00:00Z'}])[0].year,'2027')
  for(const invalid of [[],[card,card],[{...card,images:[]}],[{...card,cover:'https://example.org/img.png'}]]){
    assert.throws(()=>normalize(invalid))
  }
})
test('Halaman dan skrip memuat data galeri yang sama',async()=>{
  assert.equal(new Set(projects.map(x=>x.id)).size,projects.length)
  const js=await asset('elzan.js')
  assert.ok(html.includes('./assets/elzan.js?v='+checksum(js)))
  for(const p of projects) assert.ok(html.includes('./assets/covers/'+p.coverFile)&&js.includes(p.coverFile))
})
for(const p of projects)test('Periksa sampul dan '+p.files.length+' gambar proyek '+p.id,async()=>{
  const cover=await asset('covers/'+p.coverFile)
  dimensions(cover)
  assert.ok(p.coverFile.includes(checksum(cover)))
  const first=await asset('galeri/'+p.firstFile)
  assert.ok(p.firstFile.includes(checksum(first)))
  const sizes=[dimensions(first)]
  for(const file of p.parts){
    const text=(await asset('galeri/'+file)).toString().trim()
    const prefix='window.elzanGalleryPart("./assets/galeri/'+file+'",'
    assert.ok(text.startsWith(prefix)&&text.endsWith(');'))
    const data=text.slice(prefix.length,-2)
    assert.ok(file.includes(checksum(data)))
    const group=JSON.parse(data)
    assert.equal(group.length,Math.min(6,p.files.length-sizes.length))
    for(const src of group){
      assert.ok(/^data:image\/(jpeg|gif|webp|png);base64,/.test(src))
      sizes.push(dimensions(Buffer.from(src.slice(src.indexOf(',')+1),'base64')))
    }
  }
  assert.equal(p.files.length,sizes.length)
  assert.deepEqual(sizes,p.images)
})
