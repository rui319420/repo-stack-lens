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
