export const groups = ['言語', 'フレームワーク・ライブラリ', 'データベース・サービス', '開発ツール', '開発環境・AIツール', 'インフラ・デプロイ', 'CI/CD']
const catalog = [
  ['JavaScript',0,[],/\.(?:js|mjs|cjs|jsx)$/], ['TypeScript',0,[],/\.(?:ts|mts|cts|tsx)$/],
  ['Java',0,[],/\.java$/], ['Python',0,[],/\.py$/], ['Rust',0,[],/\.rs$/], ['Go',0,[],/\.go$/],
  ['C',0,[],/\.c$/], ['C++',0,[],/\.(?:cpp|cc|cxx|hpp)$/],
  ['C#',0,[],/\.cs$/], ['Kotlin',0,[],/\.kt$/], ['Swift',0,[],/\.swift$/],
  ['PHP',0,[],/\.php$/], ['Ruby',0,[],/\.rb$/], ['Dart',0,[],/\.dart$/],
  ['HTML',0,[],/\.html?$/], ['CSS',0,[],/\.css$/],
  ['React',1,['react']], ['Vue',1,['vue']], ['Next.js',1,['next'],/(?:^|\/)next\.config\.[cm]?[jt]s$/],
  ['Svelte',1,['svelte']], ['Astro',1,['astro'],/(?:^|\/)astro\.config\.[cm]?[jt]s$/],
  ['Express',1,['express']], ['Tailwind CSS',1,['tailwindcss']], ['Spring Boot',1,[],null, /\borg\.springframework\.boot\b/],
  ['Supabase',2,['@supabase/supabase-js'],/(?:^|\/)supabase\//], ['Prisma',2,['prisma','@prisma/client'],/(?:^|\/)prisma\//],
  ['PostgreSQL',2,['pg','postgres']], ['MongoDB',2,['mongodb','mongoose']], ['Redis',2,['redis','ioredis']],
  ['Vite',3,['vite']], ['Vitest',3,['vitest']], ['Mocha',3,['mocha']], ['ESLint',3,['eslint']],
  ['Nuxt',1,['nuxt'],/(?:^|\/)nuxt\.config\.[cm]?[jt]s$/],
  ['VitePress',1,['vitepress'],/(?:^|\/)\.vitepress\//],
  ['Angular',1,['@angular/core'],/(?:^|\/)angular\.json$/],
  ['SvelteKit',1,['@sveltejs/kit']],
  ['NestJS',1,['@nestjs/core'],/(?:^|\/)nest-cli\.json$/],
  ['Fastify',1,['fastify']], ['Redux',1,['redux','@reduxjs/toolkit']],
  ['Axios',1,['axios']], ['React Native',1,['react-native']], ['Electron',1,['electron']],
  ['Flutter',1,[],/(?:^|\/)(?:\.flutter-plugins-dependencies|flutter_export_environment\.sh)$/],
  ['Unity',1,[],/(?:^|\/)ProjectSettings\/ProjectVersion\.txt$/],
  ['Godot',1,[],/(?:^|\/)project\.godot$/],
  ['Laravel',1,[],/(?:^|\/)artisan$/], ['Rails',1,[],/(?:^|\/)bin\/rails$/],
  ['MySQL',2,['mysql','mysql2']], ['SQLite',2,['sqlite3','better-sqlite3']],
  ['Sequelize',2,['sequelize']], ['Mongoose',2,['mongoose']],
  ['Firebase',2,['firebase','firebase-admin'],/(?:^|\/)(?:firebase\.json|\.firebaserc)$/],
  ['Rollup',3,['rollup'],/(?:^|\/)rollup\.config\.[cm]?[jt]s$/],
  ['Webpack',3,['webpack'],/(?:^|\/)webpack\.config\.[cm]?[jt]s$/],
  ['Supertest',3,['supertest']], ['Jest',3,['jest'],/(?:^|\/)jest\.config\.(?:[cm]?[jt]s|json)$/],
  ['Playwright',3,['playwright','@playwright/test'],/(?:^|\/)playwright\.config\.[cm]?[jt]s$/],
  ['Cypress',3,['cypress'],/(?:^|\/)cypress\.config\.[cm]?[jt]s$/],
  ['Husky',3,['husky'],/(?:^|\/)\.husky\//],
  ['Prettier',3,['prettier'],/(?:^|\/)(?:\.prettierrc(?:\.(?:json5?|ya?ml|toml|[cm]?[jt]s))?|prettier\.config\.[cm]?[jt]s)$/],
  ['Storybook',3,['storybook','@storybook/react'],/(?:^|\/)\.storybook\//],
  ['npm',3,[],/(?:^|\/)(?:package-lock|npm-shrinkwrap)\.json$/],
  ['pnpm',3,[],/(?:^|\/)pnpm-(?:lock|workspace)\.yaml$/],
  ['Yarn',3,[],/(?:^|\/)(?:yarn\.lock|\.yarnrc\.yml)$/],
  ['Bun',3,[],/(?:^|\/)(?:bun\.lockb?|bunfig\.toml)$/],
  ['Composer',3,[],/(?:^|\/)composer\.(?:json|lock)$/],
  ['Gradle',3,[],/(?:^|\/)(?:gradlew|(?:settings|build)\.gradle(?:\.kts)?)$/],
  ['Maven',3,[],/(?:^|\/)(?:mvnw|pom\.xml)$/],
  ['CMake',3,[],/(?:^|\/)CMakeLists\.txt$/],
  ['Docker',5,[],/(?:^|\/)(?:Dockerfile(?!.*\.(?:md|txt|example)$)(?:\.[\w-]+)*|[^/]+\.dockerfile)$/i],
  ['Docker Compose',5,[],/(?:^|\/)(?:docker-)?compose(?:\.[\w-]+)*\.ya?ml$/],
  ['Terraform',5,[],/\.tf(?:\.json)?$/], ['Helm',5,[],/(?:^|\/)Chart\.yaml$/],
  ['Nginx',5,[],/(?:^|\/)nginx\.conf$/],
  ['Vercel',5,[],/(?:^|\/)vercel\.json$/], ['Netlify',5,[],/(?:^|\/)netlify\.toml$/],
  ['Cloudflare',5,['wrangler'],/(?:^|\/)wrangler\.(?:toml|jsonc?)$/],
  ['GitHub Actions',6,[],/^\.github\/workflows\/[^/]+\.ya?ml$/],
  ['GitLab CI',6,[],/^\.gitlab-ci\.yml$/],
  ['CircleCI',6,[],/^\.circleci\/config\.yml$/], ['Jenkins',6,[],/(?:^|\/)Jenkinsfile$/],
  ['Dependabot',6,[],/^\.github\/dependabot\.ya?ml$/],
  ['Renovate',6,[],/^(?:\.github\/|\.gitlab\/)?(?:renovate\.json5?|\.renovaterc(?:\.json5?)?)$/],
  ['VS Code',4,[],/(?:^|\/)\.vscode\//], ['JetBrains IDE',4,[],/(?:^|\/)\.idea\//],
  ['Dev Containers',4,[],/(?:^|\/)(?:\.devcontainer\/(?:[^/]+\/)?devcontainer|\.devcontainer)\.json$/],
  ['Cursor',4,[],/(?:^|\/)(?:\.cursor\/rules\/|\.cursorrules$)/],
  ['Windsurf',4,[],/(?:^|\/)(?:\.windsurf\/rules\/|\.windsurfrules$)/],
  ['Gemini CLI',4,[],/(?:^|\/)(?:\.gemini\/|GEMINI\.md$)/],
  ['Cline',4,[],/(?:^|\/)\.clinerules(?:\/|$)/],
  ['Roo Code',4,[],/(?:^|\/)(?:\.roo\/|\.roorules(?:\/|$))/],
  ['Aider',4,[],/(?:^|\/)\.aider\.conf\.yml$/],
  ['Kiro',4,[],/(?:^|\/)\.kiro\//],
  ['OpenCode',4,[],/(?:^|\/)(?:\.opencode\/|opencode\.jsonc?$)/],
  ['MCP',4,[],/(?:^|\/)\.mcp\.json$/],
  ['Codex',4,[],/(?:^|\/)\.codex\//], ['Claude Code',4,[],/(?:^|\/)(?:CLAUDE\.md$|\.claude\/)/],
  ['GitHub Copilot',4,[],/(?:^|\/)\.github\/copilot-instructions\.md$/],
  ['エージェント向け指示',4,[],/(?:^|\/)AGENTS\.md$/]
]
export const relevant = p => !/(?:^|\/)(?:node_modules|vendor|dist|fixtures|__fixtures__|examples|__tests__|test|tests)\//i.test(p)
export const isManifest = p => /(?:^|\/)(?:package\.json|pom\.xml|build\.gradle(?:\.kts)?)$/.test(p)
// 汎用語やツール名の単なる言及による誤検出を避ける。
const readmeNames = new Set([
  'React','Vue','Next.js','Svelte','Astro','Express','Tailwind CSS','Spring Boot',
  'Supabase','Prisma','PostgreSQL','MongoDB','Redis','Vite','Vitest','Mocha','ESLint'
])

export function detect(paths, documents) {
  const rows = new Map()
  function add(name, group, level, path, reason) {
    const row = rows.get(name) || {name, group, level, evidence:[]}
    row.level = Math.max(row.level, level)
    if (!row.evidence.some(e => e.path === path && e.reason === reason)) row.evidence.push({level,path,reason})
    rows.set(name,row)
  }
  const files = paths.filter(relevant)
  const docs = []
  for (const [path,content] of Object.entries(documents)) {
    if (!relevant(path)) continue
    if (path.split('/').pop() === 'package.json') {
      try { docs.push({path,pkg:JSON.parse(content)}) } catch { continue }
    } else {
      docs.push({path,content})
    }
  }
  for (const [name,group,deps,pattern,java] of catalog) {
    const hit = pattern && files.find(p => pattern.test(p))
    if (hit) add(name,group,group===0?3:2,hit,group===0?'ソースファイル':'設定・ディレクトリ')
    for (const {path,content,pkg} of docs) {
      if (pkg) {
        for (const section of ['dependencies','devDependencies','peerDependencies','optionalDependencies']) {
          for (const dep of deps) if (Object.hasOwn(pkg?.[section] || {},dep)) add(name,group,3,path,section+' / '+dep)
        }
      } else if (java && isManifest(path) && java.test(content)) add(name,group,3,path,'Spring Boot のビルド宣言')
      else if (/^README(?:\.md)?$/i.test(path) && readmeNames.has(name)) {
        const term = name.replaceAll('.', '\\.').replaceAll(' ', '[ -]?')
        if (new RegExp('(?<![A-Za-z0-9])'+term+'(?![A-Za-z0-9])','i').test(content)) add(name,group,1,path,'README に名称あり')
      }
    }
  }
  return [...rows.values()].map(r=>({...r,evidence:r.evidence.sort((a,b)=>b.level-a.level)})).sort((a,b)=>a.group-b.group || b.level-a.level || a.name.localeCompare(b.name))
}
