import {analyze} from '../extension/github.mjs'
// 評価単位は「リポジトリ × 下記の候補技術」。対象は開発依存も含む。
const cases=[
  {owner:'expressjs',repo:'express',sha:'43fca52d28a422c8be48fd489cbd4f2d6152bab6',
   expected:['JavaScript','Mocha','ESLint','Supertest'],absent:['Express','React','Prisma']},
  {owner:'vuejs',repo:'pinia',sha:'6a42c76b9535055cc9e7564c15a1bf4a18075703',
   expected:['JavaScript','TypeScript','Vue','Vite','Vitest','Rollup','Nuxt','VitePress'],absent:['React','Prisma']}
]
let tp=0,fp=0,fn=0,tn=0
for(const c of cases){
  const result=await analyze(c.owner,c.repo,c.sha)
  if(result.warnings.length)throw Error(result.warnings.join('\n'))
  const found=new Set(result.results.map(r=>r.name))
  const hits=c.expected.filter(n=>found.has(n))
  const missed=c.expected.filter(n=>!found.has(n))
  const extra=c.absent.filter(n=>found.has(n))
  tp+=hits.length;fn+=missed.length;fp+=extra.length;tn+=c.absent.length-extra.length
  console.log(c.repo,{hits,missed,extra})
}
console.log({tp,fp,fn,tn,precision:tp/(tp+fp),recall:tp/(tp+fn)})
