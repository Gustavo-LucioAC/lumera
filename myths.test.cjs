const assert=require('node:assert/strict');
const {cards,match,starter,schools,base,advantage}=require('./engine.js');
for(const key of ['name','passive','effect']){
 assert.equal(new Set(cards.map(c=>c[key])).size,376,key);
 assert(cards.every(c=>c[key]&&!c[key].includes('undefined')))
}
for(const e of schools){
 assert(schools.some(f=>advantage(f,{el:e})));
 assert(!advantage(e,{el:e}));assert(!advantage(e,{el:4}));
 assert.equal(new Set(base(e)).size,10)
}
function put(pl,id,i,extra={}){
 return pl.field[i]={id,hp:1,maxHp:5,ready:true,buff:0,temp:0,mark:null,...extra}
}
function setup(){
 const g=match(1,starter(0,1),starter(1,1),-1,()=>.2);g.start();
 const [a,b]=g.p;
 a.hp=b.hp=16;
 a.mana=8;a.limit=10;a.deck=[48,32,88,0,52,35,1];
 a.grave=[0,56,57,8];a.land=48;
 put(a,89,0,{mark:5,ready:false});put(a,90,3);put(b,56,0,{hp:1});put(b,56,1,{mark:11,hp:2});
 put(b,57,3,{hp:4,mark:5});put(b,59,4,{hp:2});
 return {g,a,b}
}
function play(g,id,j){
 const a=g.me();a.hand=[id];a.mana=8;assert(g.play(0,j),cards[id].name)
}
// Inclui um cenário que ativa cada passiva, além das 6 Confluências.
for(const c of cards.slice(88)){
 const {g,a,b}=setup();
 if(c.event==='cast'){
   a.cycled=a.moved=true;
   if(c.fx==='wave'){b.field[0].hp=7;b.field[4].hp=7;b.field[1].hp=8;b.field[1].mark=c.el}
   if(c.ops.includes('comet'))put(b,56,2);
   if(c.ops.includes('freeze'))put(b,56,4,{hp:6,mark:5});
   if(c.ops.includes('burst')||c.ops.includes('scorch'))b.field[4].hp=5;
   if(c.ops.includes('rearMark'))b.field[4].hp=5;
   if(c.ops.includes('frontMark'))b.field[0].hp=5;
   play(g,c.id,c.fx==='buff'?0:['bolt','blast'].includes(c.fx)?0:-1)
 }else if(c.type==='Terreno'){
   play(g,c.id,-1);a.hand=[8,9];
   if(c.event==='tech')play(g,base(c.el)[1],1);else assert(g.cycle(0))
 }else{
   if(c.alt!=null){a.land=base(c.el)[9];put(a,base(c.alt)[0],2)}
   if(c.ops.includes('reset'))a.moved=true;
   a.cycled=true;
   const pos=c.event==='rear'?4:1;
   play(g,c.id,pos);
   const u=a.field[pos];
   if(c.fusion)assert(u.dual&&g.state.log.some(l=>l.includes('Confluência')));
   if(c.event==='hit'||c.event==='kill'){u.ready=true;assert(g.attack(pos,0))}
   if(c.event==='fall'||c.event==='hurt'){
    u.hp=c.event==='fall'?1:8;u.maxHp=10;g.next();play(g,32,pos)
   }
   if(c.event==='cycle'){a.hand=[56];a.cycled=false;assert(g.cycle(0))}
   if(c.event==='move'){u.ready=false;a.moved=false;assert(g.move(pos,4))}
   if(c.event==='tech')play(g,88,2);
   if(['start','turnEven','turnOdd'].includes(c.event)){g.state.round=c.event==='turnEven'?2:3;g.start()}
 }
 assert(g.state.log.some(l=>l.startsWith('✦ '+c.passive+' • ')),c.id+' '+c.name+' '+c.effect);
 assert(!g.state.log.some(l=>/undefined|NaN/.test(l)));
}
{
 const {g,a,b}=setup();a.land=null;const u=b.field[0];u.ward=3;
 const d=g.preview(cards[32],2,u);assert.equal(d.n,0);assert.equal(u.ward,3);
 play(g,32,0);assert.equal(u.hp,1);assert.equal(u.ward,1);
 play(g,32,0);assert.equal(b.field[0],null)
}
{
 const {g,a,b}=setup();play(g,161,0);play(g,161,1);assert.equal(a.reserve,1);
 g.next();g.next();assert.equal(a.mana,4);assert.equal(a.reserve,0);
 const victim=b.field[3];b.field[0]=b.field[1]=null;
 play(g,136,2);g.next();play(g,33,2);assert(victim.slow);g.next();assert(!victim.slow)
}
console.log('288 novas passivas ativadas, 6 novas Confluências, barreira, reserva e atraso OK')

