const assert = require('node:assert/strict')
const html = require('node:fs').readFileSync('index.html','utf8')
const optimize = require('node:vm').runInNewContext('(' + html.slice(html.indexOf('function optimize('),html.indexOf('const esc=')) + ')')
let seed=4711
const rand=n=> (seed=seed*16807%2147483647)%n
for(let t=0;t<200;t++){
  const n=1+rand(22)
  const orders=Array.from({length:9},()=>({q:1+rand(12),p:1+rand(160),time:['19:00','20:00','21:00'][rand(3)]}))
  const r=optimize(n,10,'20:00',orders)
  const valid=orders.filter(x=>x.p>=10*x.q && x.time<='20:00')
  let sum=0,used=0
  for(let mask=0;mask<2**valid.length;mask++){
    let pieces=0,total=0
    valid.forEach((x,i)=>{if(mask&(1<<i)){pieces+=x.q;total+=x.p}})
    if(pieces<=n && (total>sum || (total===sum && pieces>used))){sum=total;used=pieces}
  }
  assert.deepEqual([r.sum,r.used],[sum,used])
  assert.ok(r.first<=sum)
  assert.equal(new Set(r.ids).size,r.ids.length)
}
console.log('200 cases passed')
