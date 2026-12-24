// Pair each case with the same opening seed, opposing deck and seat.
const {match,starter,mixed,cards}=require('./engine.js');
const assert=require('node:assert/strict');
function random(seed){return ()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296)}
function lineup(e,m,withHybrid){
  const common=mixed(e,m),slot=e===3?5:4;
  const which=[slot,10+slot,...(m?[24]:[])];
  if(e===3&&m)common[24]=5+8*e;
  if(withHybrid)for(const index of which)common[index]=60+e;
  return common
}
const data=[];
for(let m=0;m<2;m++)for(let e=0;e<4;e++){
  const stats={mode:m?'Padrão':'Blitz',hybrid:cards[60+e].name,gamesPerCase:0,without:0,with:0,played:0,dual:0};
  for(let opponent=0;opponent<4;opponent++)for(let k=0;k<100;k++){
    stats.gamesPerCase++;
    for(const hybrid of [false,true]){
      const a=lineup(e,m,hybrid),b=starter(opponent,m),seat=k%2;
      const g=match(m,seat?b:a,seat?a:b,-1,random(8000+e*1000+opponent*100+k));
      g.autoMull(0);g.autoMull(1);g.start();
      while(!g.state.over){
        let actions=0;
        while(!g.state.over&&g.bot())assert(++actions<55);
        g.next();assert(g.state.round<100)
      }
      if(g.state.win===seat)stats[hybrid?'with':'without']++;
      if(hybrid){
        if(g.state.log.some(x=>x.includes('jogou '+stats.hybrid+'.')))stats.played++;
        if(g.state.log.some(x=>x.includes('✦ Confluência')))stats.dual++
      }
    }
  }
  data.push(stats);console.log(stats.mode,stats.hybrid,stats.without/4,stats.with/4,stats.played,stats.dual)
}
require('node:fs').writeFileSync('hybrids.json',JSON.stringify(data,null,2)+'\n')

