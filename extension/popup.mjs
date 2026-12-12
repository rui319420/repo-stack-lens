import {groups} from './detect.mjs'
import {analyze,getRepo} from './github.mjs'
const $=id=>document.getElementById(id)
const labels=['','低','中','高']
const icons = {
  'Next.js':'nextjs', Vue:'vuejs', 'Tailwind CSS':'tailwindcss', 'Spring Boot':'spring', Vite:'vitejs',
  'C++':'cplusplus', 'C#':'csharp', HTML:'html5', CSS:'css3', Nuxt:'nuxtjs', SvelteKit:'svelte',
  'React Native':'reactnative', Cypress:'cypressio', 'Docker Compose':'docker',
  'GitHub Actions':'githubactions', 'GitLab CI':'gitlab', 'VS Code':'vscode',
  Husky:null, VitePress:null, Supertest:null, Prettier:null, Dependabot:null, Renovate:null
}
function el(tag,text,cls) {
  const n=document.createElement(tag)
  if(text)n.textContent=text
  if(cls)n.className=cls
  return n
}
function card(item,base) {
  const detail=el('details'), title=el('summary')
  const logo = Object.hasOwn(icons,item.name) ? icons[item.name] : item.name.toLowerCase()
  if(logo && (item.group!==4 || item.name==='VS Code')){
    const icon=el('img')
    icon.alt=''
    icon.src='icons/'+logo+'.svg'
    title.append(icon)
  } else title.append(el('span',item.group===4?'⌘':item.name.slice(0,2),'glyph'))
  title.append(el('span',item.name),el('span','信頼度 '+labels[item.level],'badge l'+item.level))
  const list=el('ul')
  for(const e of item.evidence){
    const li=el('li'),link=el('a',e.path)
    link.href=base+e.path.split('/').map(encodeURIComponent).join('/')
    link.target='_blank'
    link.rel='noopener noreferrer'
    li.append(e.reason+' · ',link)
    list.append(li)
  }
  detail.append(title,list)
  return detail
}
async function run(){
  $('retry').hidden=true
  $('results').replaceChildren()
  $('warnings').hidden=true
  $('status').textContent='既定ブランチのファイルを解析中…'
  try {
    const [tab]=await chrome.tabs.query({active:true,currentWindow:true})
    const repo=tab?.url && getRepo(tab.url)
    if(!repo){$('status').textContent='GitHub の公開リポジトリを開いて拡張を起動してください。';return}
    const slug=repo.owner+'/'+repo.repo
    $('repo').textContent=slug
    const data=await analyze(repo.owner,repo.repo)
    $('status').textContent='既定ブランチ · '+data.sha.slice(0,7)+' · '+data.results.length+' 件の候補'
    for(const i of [0,1,2,5,3,6,4]){
      const name = groups[i]
      const items=data.results.filter(row=>row.group===i)
      if(!items.length && i!==4)continue
      const section=el('section',null,i===4?'ai':'')
      section.append(el('h3',name))
      if(i===4)section.append(el('p',items.length?'設定や指示ファイルの痕跡です。実際の利用状況は不明です。':'対応する設定・指示ファイルは見つかりませんでした。','note'))
      for(const item of items)section.append(card(item,'https://github.com/'+slug+'/blob/'+data.sha+'/'))
      $('results').append(section)
    }
    $('warnings').textContent=data.warnings.join(' ')
    $('warnings').hidden=!data.warnings.length
  } catch(e) { $('status').textContent=e.message || '解析に失敗しました。' }
  finally{$('retry').hidden=false}
}
$('retry').addEventListener('click',run)
run()
