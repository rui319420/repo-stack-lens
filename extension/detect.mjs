export const groups = ['言語', 'フレームワーク・ライブラリ', 'データベース・サービス', '開発ツール', '開発環境・AIツール']
const catalog = [
  ['JavaScript',0,[],/\.(?:js|mjs|cjs|jsx)$/], ['TypeScript',0,[],/\.(?:ts|mts|cts|tsx)$/],
  ['Java',0,[],/\.java$/], ['Python',0,[],/\.py$/], ['Rust',0,[],/\.rs$/], ['Go',0,[],/\.go$/],
  ['React',1,['react']], ['Vue',1,['vue']], ['Next.js',1,['next'],/(?:^|\/)next\.config\.[cm]?[jt]s$/],
  ['Svelte',1,['svelte']], ['Astro',1,['astro'],/(?:^|\/)astro\.config\.[cm]?[jt]s$/],
  ['Express',1,['express']], ['Tailwind CSS',1,['tailwindcss']], ['Spring Boot',1,[],null, /\borg\.springframework\.boot\b/],
  ['Supabase',2,['@supabase/supabase-js'],/(?:^|\/)supabase\//], ['Prisma',2,['prisma','@prisma/client'],/(?:^|\/)prisma\//],
  ['PostgreSQL',2,['pg','postgres']], ['MongoDB',2,['mongodb','mongoose']], ['Redis',2,['redis','ioredis']],
  ['Vite',3,['vite']], ['Vitest',3,['vitest']], ['Mocha',3,['mocha']], ['ESLint',3,['eslint']],
  ['Codex',4,[],/(?:^|\/)\.codex\//], ['Claude Code',4,[],/(?:^|\/)(?:CLAUDE\.md$|\.claude\/)/],
  ['GitHub Copilot',4,[],/(?:^|\/)\.github\/copilot-instructions\.md$/],
  ['エージェント向け指示',4,[],/(?:^|\/)AGENTS\.md$/]
]
export const relevant = p => !/(?:^|\/)(?:node_modules|vendor|dist|fixtures|__fixtures__|examples|__tests__|test|tests)\//i.test(p)
export const isManifest = p => /(?:^|\/)(?:package\.json|pom\.xml|build\.gradle(?:\.kts)?)$/.test(p)
export function detect(paths, documents) {
  const rows = new Map()
  function add(name, group, level, path, reason) {
    const row = rows.get(name) || {name, group, level, evidence:[]}
    row.level = Math.max(row.level, level)
    if (!row.evidence.some(e => e.path === path && e.reason === reason)) row.evidence.push({level,path,reason})
    rows.set(name,row)
  }
  const files = paths.filter(relevant)
  for (const [name,group,deps,pattern,java] of catalog) {
    const hit = pattern && files.find(p => pattern.test(p))
    if (hit) add(name,group,group===0?3:2,hit,group===0?'ソースファイル':'設定・ディレクトリ')
    for (const [path,content] of Object.entries(documents).filter(([p]) => relevant(p))) {
      if (/(?:^|\/)package\.json$/.test(path)) {
        let pkg
        try { pkg = JSON.parse(content) } catch { continue }
        for (const section of ['dependencies','devDependencies','peerDependencies','optionalDependencies']) {
          for (const dep of deps) if (Object.hasOwn(pkg?.[section] || {},dep)) add(name,group,3,path,section+' / '+dep)
        }
      } else if (java && isManifest(path) && java.test(content)) add(name,group,3,path,'Spring Boot のビルド宣言')
      else if (/^README(?:\.md)?$/i.test(path) && group!==0 && group!==4) {
        const term = name.replaceAll('.', '\\.').replaceAll(' ', '[ -]?')
        if (new RegExp('(?<![A-Za-z0-9])'+term+'(?![A-Za-z0-9])','i').test(content)) add(name,group,1,path,'README に名称あり')
      }
    }
  }
  return [...rows.values()].map(r=>({...r,evidence:r.evidence.sort((a,b)=>b.level-a.level)})).sort((a,b)=>a.group-b.group || b.level-a.level || a.name.localeCompare(b.name))
}
