const {match,starter,schools,elements,cards}=require('./engine.js'),assert=require('node:assert/strict');
const random=seed=>()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
const rows=[];
for(const m of [0,1])for(const e of schools){
 let wins=0,rounds=0,games=0;
 for(const opp of schools)for(let k=0;k<100;k++){
  const a=starter(e,m),b=starter(opp,m),seat=k%2;
  const g=match(m,seat?b:a,seat?a:b,-1,random(541+e*5000+opp*100+k));
  g.autoMull(0);g.autoMull(1);g.start();
  while(!g.state.over){
   let i=0;while(!g.state.over&&g.bot())assert(++i<55);
   g.next();assert(g.state.round<100)
  }
  games++;rounds+=g.state.round;wins+=Number(g.state.win===seat);
  for(const p of g.p){
   const ids=[...p.deck,...p.hand,...p.field.filter(Boolean).map(u=>u.id),...p.grave,...(p.land==null?[]:[p.land])];
   assert.equal(ids.length,m?30:20);assert(ids.every(id=>cards[id]));
   assert(Number.isFinite(p.hp));assert(Number.isFinite(p.mana));
  }
  assert(!g.state.log.some(s=>/undefined|NaN/.test(s)))
 }
 rows.push({mode:m?'Padrão':'Blitz',deck:elements[e],games,wins,rounds});
 console.log(m,e,wins,games,Math.round(wins/games*1000)/10+'%')
}
require('fs').writeFileSync('elements-results.json',JSON.stringify(rows,null,2)+'\n')

