import {detect,isManifest,relevant} from './detect.mjs'
export function getRepo(url) {
  const u = new URL(url)
  const [owner,repo] = u.pathname.split('/').slice(1,3)
  if (u.hostname !== 'github.com' || !owner || !repo || ![owner,repo].every(v=>/^[\w.-]+$/.test(v) && !['.','..'].includes(v))) return null
  return {owner,repo}
}
export async function analyze(owner,repo,ref='HEAD') {
  const base='https://api.github.com/repos/'+encodeURIComponent(owner)+'/'+encodeURIComponent(repo)
  async function request(path) {
    const res=await fetch(base+path,{credentials:'omit',referrerPolicy:'no-referrer'})
    if (!res.ok) throw new Error(res.status===403 || res.status===429?'GitHub API の利用制限またはアクセス制限です。時間を置いて再試行してください。':res.status===404?'公開リポジトリを取得できません。':'GitHub API エラー ('+res.status+')')
    return res.json()
  }
  const commit=await request('/commits/'+encodeURIComponent(ref))
  const tree=await request('/git/trees/'+commit.commit.tree.sha+'?recursive=1')
  const files=tree.tree.filter(e=>e.type==='blob' && relevant(e.path))
  const candidates=files.filter(e=>isManifest(e.path)||/^README(?:\.md)?$/i.test(e.path)).sort((a,b)=>a.path.split('/').length-b.path.split('/').length || a.path.localeCompare(b.path))
  const selected=candidates.filter(e=>e.size<=256000).slice(0,12)
  const docs={}, warnings=[]
  if (tree.truncated) warnings.push('GitHub がファイル一覧を一部省略しました。')
  if (selected.length<candidates.length) warnings.push('容量・件数の上限により一部の文書を省略しました。')
  await Promise.all(selected.map(async e=>{
    try {
      const blob=await request('/git/blobs/'+e.sha)
      docs[e.path]=new TextDecoder().decode(Uint8Array.from(atob(blob.content),c=>c.charCodeAt(0)))
      if (/(^|\/)package\.json$/.test(e.path)) JSON.parse(docs[e.path])
    } catch { delete docs[e.path]; warnings.push(e.path+' を読み取れませんでした。') }
  }))
  return {sha:commit.sha,results:detect(files.map(e=>e.path),docs),warnings,documents:Object.keys(docs).sort()}
}
