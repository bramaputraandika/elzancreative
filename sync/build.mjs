import {build} from 'esbuild'
import {readFile,writeFile,rm} from 'node:fs/promises'
import {fileURLToPath} from 'node:url'
import {resolve} from 'node:path'
import {createHash} from 'node:crypto'
process.chdir(fileURLToPath(new URL('.',import.meta.url)))
const options={bundle:true,loader:{'.js':'jsx'},jsx:'automatic',target:'es2022',define:{'process.env.NODE_ENV':'"production"'}}
const staged=process.argv.includes('--stage')
if(staged)options.plugins=[{name:'staging',setup(api){
  api.onResolve({filter:/portfolio\.json$/},()=>({path:resolve('.pending/portfolio.json')}))
}}]
const input=contents=>({contents,resolveDir:resolve('src'),loader:'jsx'})
const render=resolve('.render.mjs')
await build({...options,platform:'node',format:'esm',packages:'external',outfile:render,stdin:input(`
  import {renderToString} from 'react-dom/server'
  import Home from './page.js'
  export default renderToString(<Home/>)
`)})
const {default:markup}=await import('./.render.mjs')
await rm(render)
const client=await build({...options,platform:'browser',minify:true,write:false,format:'iife',stdin:input(`
  import {hydrateRoot} from 'react-dom/client'
  import Home from './page.js'
  hydrateRoot(document.getElementById('elzan'), <Home />)
`)})
const js=client.outputFiles[0].contents
const version=createHash('sha256').update(js).digest('hex').slice(0,12)
const template=await readFile('template.html','utf8')
const html=template.replace('VERSION_TAG',version).replace('BODY_CONTENT',()=>markup.replace(/<link\b[^>]*>/gi,''))
await writeFile(staged?'.pending/elzan.js':'../assets/elzan.js',js)
await writeFile(staged?'.pending/index.html':'../index.html',html)
