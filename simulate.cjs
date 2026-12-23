const {match,starter,mixed,cards}=require('./engine.js'),assert=require('assert');
const random=seed=>()=>((seed=(1664525*seed+1013904223)>>>0)/4294967296);
let rows=[];
for(const c of cards)if(c.h)assert(2*c.cost+1>=c.h+c.a&&2*c.cost+1<=c.h+c.a+2);
for(let m=0;m<2;m++)for(let mix=0;mix<2;mix++)for(let bonus of [2,0]){
 let n=0,round=0,turns=0,dead=0,crit=0,react=0,wins=0,first=0;
 for(let e=0;e<4;e++)for(let b=0;b<4;b++)for(let k=0;k<50;k++){
 let a=(mix?mixed:starter)(e,m),d=starter(b,m),g=match(m,k%2?d:a,k%2?a:d,-1,random(112+e*5000+b*100+k),bonus);
 g.autoMull(0);g.autoMull(1);g.start();
 while(!g.state.over){let i=0;while(!g.state.over&&g.bot())assert(++i<55);g.next();assert(g.state.round<100)}
 n++;round+=g.state.round;wins+=Number(g.state.win===k%2);first+=Number(!g.state.win);
 for(let p of g.p){assert(p.deck.length+p.hand.length+p.field.filter(Boolean).length+p.grave.length+Number(p.land!==null)===(m?30:20));turns+=p.turns;dead+=p.dead;crit+=p.crit;react+=p.reactions}
 }
 console.log(m,mix,bonus,n,round/n,dead/turns,crit/n,react/n,wins/n,first/n);
 rows.push([m?'Padrão':'Blitz',mix?'Misto':'Puro',bonus,n,round,turns,dead,crit,react,wins,first])
}
require('fs').writeFileSync('results.json',JSON.stringify(rows));
