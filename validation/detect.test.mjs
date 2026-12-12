import test from 'node:test'
import assert from 'node:assert/strict'
import {detect} from '../extension/detect.mjs'
import {getRepo} from '../extension/github.mjs'
test('根拠の強度とAI設定を区別する',()=>{
  const docs={'package.json':'{"dependencies":{"@supabase/supabase-js":"1"}}','README.md':'Supabase and React'}
  const paths=[...Object.keys(docs),'supabase/config.toml','prisma/schema.prisma','.codex/config.toml','AGENTS.md','docs/guide.md','examples/test.java']
  const rows=Object.fromEntries(detect(paths,docs).map(r=>[r.name,r]))
  assert.deepEqual(rows.Supabase.evidence.map(e=>e.level),[3,2,1])
  assert.equal(rows.React.level,1)
  assert.equal(rows.Prisma.level,2)
  assert.equal(rows.Codex.group,4)
  assert.equal(rows['エージェント向け指示'].group,4)
  assert.equal(rows.Java,undefined)
  assert.deepEqual(detect(['docs/guide.md'],{}),[])
})
test('GitHubのリポジトリURLを識別する',()=>{
  assert.deepEqual(getRepo('https://github.com/vuejs/pinia/tree/v3'),{owner:'vuejs',repo:'pinia'})
  assert.equal(getRepo('https://example.org/vuejs/pinia'),null)
})

test('入れ子のCompose設定と隠しフォルダから根拠を取得する',()=>{
  for (const file of ['docker-compose.yml','compose.yaml','compose.override.yml','docker-compose.prod.yaml']) {
    const path = 'apps/api/'+file
    const [row] = detect([path],{})
    assert.equal(row.name,'Docker Compose')
    assert.equal(row.level,2)
    assert.equal(row.evidence[0].path,path)
  }
  const paths = ['Dockerfile.dev','.github/workflows/build.yml','.cursor/rules/style.mdc',
    '.vscode/settings.json','.devcontainer/devcontainer.json','.husky/pre-commit','pnpm-lock.yaml']
  const names = detect(paths,{}).map(row=>row.name)
  for (const name of ['Docker','GitHub Actions','Cursor','VS Code','Dev Containers','Husky','pnpm']) {
    assert.ok(names.includes(name),name)
  }
})
test('類似名、除外ディレクトリ、READMEの一般語を無視する',()=>{
  const paths = ['Dockerfile.md','mycompose.yaml','examples/docker-compose.yml',
    'docs/.github/workflows/demo.yml','vendor/.cursor/rules/demo.mdc','not.vscode/settings.json']
  assert.deepEqual(detect(paths,{'README.md':'Cursor, Yarn, Compose, Unity, C++'}),[])
})
test('依存宣言と設定を同じ候補に集約する',()=>{
  const docs = {'apps/web/package.json':JSON.stringify({devDependencies:{nuxt:'3',rollup:'4',vitepress:'1',supertest:'7'}})}
  const rows = detect(['apps/web/nuxt.config.ts'],docs)
  for (const name of ['Nuxt','Rollup','VitePress','Supertest']) {
    assert.equal(rows.find(row=>row.name===name)?.level,3,name)
  }
  assert.deepEqual(rows.find(r=>r.name==='Nuxt').evidence.map(e=>e.level),[3,2])
})
