'use strict';
const powers=typeof module!=='undefined'?require('./passives.js'):passiveList;
const elements=['Fogo','Água','Terra','Vento','Neutro','Gelo','Magma','Tecnologia','Tempo','Luz','Sombra','Raio','Cosmos'], colors=['#ff855c','#65d7ff','#a4e76c','#cab0ff','#ffdb88','#90f6ff','#ffac50','#57f1d6','#f5bb71','#fff49e','#cc90ff','#ffe154','#ff92dd'], rare=['Comum','Rara','Épica'], beats=[2,0,3,1,null,3,2,8,12,10,11,7,9], marks=['Brasa','Umidade','Raiz','Brisa',null,'Geada','Lava','Circuito','Eco','Clarão','Penumbra','Carga','Eclipse'];
const schools=[0,1,2,3,5,6,7,8,9,10,11,12];
const cross=[10,7,11,12,null,8,9,6,3,5,2,1,0];
function advantage(e,c){return has(c,beats[e])||has(c,cross[e])||e===0&&has(c,5)||e===1&&has(c,6)}
const names=[
'Raposa Rubra','Diabrete','Flecha Ígnea','Sentinela','Pyra','Salamandra','Fênix','Draco Solar',
'Gota Viva','Pinça Azul','Nereida','Casco Real','Oráculo','Tubarão','Kraken','Leviatã',
'Broto','Texugo','Olho Verde','Vigia de Pedra','Druida','Urso Pardo','Colosso','Ancião',
'Pomba','Aurora','Valquíria','Asa de Prata','Sílfide','Lobo Ártico','Grifo','Serpe Celeste',
'Centelha','Círculo Ígneo','Espada Solar','Meteoros','Bolha','Redemoinho','Elixir','Tsunami',
'Estilhaço','Cipós','Esmeralda','Terremoto','Corte de Ar','Tornado','Pluma','Tempestade',
'Forja Rubra','Fontes de Lira','Bosque Antigo','Torre do Céu','Rio de Magma','Recife','Gruta Verde','Palácio do Ar',
'Autômato','Vulto','Coruja','Sacerdotisa','Vapor','Cavaleiro Rã','Dríade','Harpia'];
const skills={plain:'Sem habilidade especial.',reach:'Alcance permite atacar de qualquer linha e atingir a retaguarda.',mark:'Marca o alvo sobrevivente com seu elemento.',rush:'Ímpeto permite atacar no turno em que entra.',draw:'Compre 1 carta ao invocar.',mend:'Recupere 3 PV ao invocar.',snipe:'Alcance e Marca. Ataca de qualquer linha e marca o alvo.',bolt:'Cause 2 de dano a uma unidade e aplique uma marca.',blast:'Cause 4 de dano a uma unidade.',wave:'Cause 2 de dano a cada unidade inimiga.',buff:'Uma unidade aliada ganha +2 de ataque e +2 de vida.',heal:'Recupere 5 PV e compre 1 carta.',power:'Unidades aliadas deste elemento recebem +1 de ataque.',discount:'A primeira unidade deste elemento em cada turno custa 1 a menos.'};
const tags={plain:'Unidade',reach:'Alcance',mark:'Marca',rush:'Ímpeto',draw:'Compra',mend:'Cura',snipe:'Alcance + Marca',bolt:'2 + Marca',blast:'4 de dano',wave:'2 em área',buff:'+2 / +2',heal:'Cura + Compra',power:'+1 ataque',discount:'−1 custo'};
const cards=names.map((name,id)=>{
 let el=Math.floor(id/8),k=id%8,alt=null,type='Unidade',rar=[0,0,0,0,1,1,1,2][k],cost,a,h,fx;
 if(id<32){
  [cost,a,h,fx]=[[1,2,1,'plain'],[2,2,2,'mark'],[2,2,2,'reach'],[3,2,5,'plain'],[3,2,3,'snipe'],[4,4,4,'rush'],[5,5,5,'draw'],[6,7,5,'reach']][k];
  if([0,3].includes(k)&&el===2){a--;h++}
  if(k===6&&el===1){fx='mend';a--;h++}
  if(k===5&&el===3){a++;h--}
 }else if(id<48){
  el=Math.floor((id-32)/4);type='Feitiço';[cost,fx,rar]=[[1,'bolt',0],[2,'blast',1],[2,el%2?'heal':'buff',1],[4,'wave',2]][k%4]
 }else if(id<56){el=id%4;type='Terreno';cost=id<52?2:1;fx=id<52?'power':'discount';rar=1}
 else{[cost,a,h,fx]=[[2,2,3,'plain'],[3,4,2,'rush'],[2,1,3,'draw'],[4,3,5,'mend'],[3,3,2,'snipe'],[3,3,4,'plain'],[3,2,4,'draw'],[4,5,3,'rush']][k];el=4;rar=k<4?0:1;if(k>=4){el=k-4;alt=(el+1)%4}}
 const [passive,effect,fusion]=powers[id];
 const desc=(fx==='plain'?'':skills[fx])+(alt==null?'':' Requer '+elements[el]+' ou '+elements[alt]+' no seu campo.');
 return {name,id,el,alt,type,rar,cost,a,h,fx,desc,passive,effect,fusion,tag:tags[fx]};
});
// Derivados. A posição de cada carta é permanente nos perfis salvos.
const additions=[
 ['Raposa Boreal',1,2,1,'plain',0,'Pegada fria','Ao entrar, aplique Geada ao primeiro inimigo sem marca.'],
 ['Floco Vivo',2,2,2,'mark',0,'Neve fofa','Ao cair, cure seu líder em 2 PV.'],
 ['Mira Polar',2,2,2,'reach',0,'Gume de gelo','Cause +2 de dano a unidades com Geada.'],
 ['Yeti Branco',3,2,5,'plain',0,'Permafrost','Na frente, bloqueie 1 de dano de cada golpe enquanto estiver com vida cheia.'],
 ['Iska',3,2,4,'snipe',1,'Inverno real','Ao entrar, aplique Geada à frente inimiga sem marca.','Remova as marcas aliadas e dê +2 de vida a cada aliado da frente, incluindo Iska se estiver lá.'],
 ['Onça Nevada',4,4,4,'rush',1,'Caça polar','Ao derrubar uma unidade, recupere 3 de vida própria.'],
 ['Cervo Astral',5,4,6,'draw',1,'Aurora fria','No início do seu turno, restaure 1 de vida a todas as suas unidades de Gelo.'],
 ['Serpe Glacial',6,6,6,'reach',2,'Zero absoluto','Após atingir uma unidade, aplique Geada a todos os outros inimigos sem marca.'],
 ['Agulha Fria',1,0,0,'bolt',0,'Refração','Se o alvo sobreviver, aplique Geada também ao primeiro outro inimigo sem marca.'],
 ['Cristal',2,0,0,'blast',1,'Fratura','Cause +2 de dano contra um alvo com Geada.'],
 ['Nevasca',4,0,0,'wave',2,'Cerração','Antes do dano, aplique Geada a todos os inimigos sem marca.'],
 ['Palácio Nival',2,0,0,'power',1,'Muralha fria','No início do seu turno, restaure 2 de vida à primeira unidade ferida na frente.'],
 ['Carvão Vivo',1,2,1,'plain',0,'Fagulha viva','Ao cair, aplique Lava à frente inimiga sem marca.'],
 ['Escaravelho',2,2,2,'mark',0,'Carapaça ígnea','Ao sobreviver a dano de unidade, ganhe +1 de ataque.'],
 ['Arco Vulcão',2,2,2,'reach',0,'Flecha de lava','Cause +1 de dano a unidades feridas.'],
 ['Basalto',3,2,5,'plain',0,'Rocha quente','Enquanto ferido, ganhe +2 de ataque.'],
 ['Caldera',3,3,3,'mark',1,'Coroa de lava','Ao entrar, aplique Lava à retaguarda inimiga sem marca.','Ganhe +1/+1 e cause 2 de dano ao líder rival.'],
 ['Rinoceronte',4,4,4,'rush',1,'Estouro','Ao derrubar uma unidade, ganhe +1/+1.'],
 ['Ferreiro',5,4,6,'draw',1,'Têmpera','Ao entrar, dê +1 de ataque aos outros aliados de Magma.'],
 ['Draco Ígneo',6,7,5,'reach',2,'Erupção','Ao derrubar uma unidade, cause 3 de dano ao líder rival.'],
 ['Bólido',1,0,0,'bolt',0,'Ignição','Cause +1 de dano contra um alvo com vida cheia.'],
 ['Caldeira',2,0,0,'blast',1,'Explosão','Se derrubar o alvo, recupere 1 de energia.'],
 ['Mar de Lava',4,0,0,'wave',2,'Enxurrada','Cause +1 de dano contra cada unidade ferida.'],
 ['Cidadela',2,0,0,'power',1,'Fornalha','A primeira reação que você provocar por turno causa 1 de dano ao líder rival.']
];
for(const [name,cost,a,h,fx,rar,passive,effect,fusion] of additions){
 const id=cards.length,native=id<76?5:6;
 const [el,alt]=fusion?(native===5?[1,3]:[0,2]):[native,null];
 const desc=(fx==='plain'?'':skills[fx])+(fusion?' Requer '+elements[el]+', '+elements[alt]+' ou '+elements[native]+' no seu campo.':'');
 cards.push({id,name,el,alt,origin:fusion?native:null,type:h?'Unidade':fx==='power'?'Terreno':'Feitiço',rar,cost,a:a||undefined,h:h||undefined,fx,passive,effect,fusion,desc,tag:tags[fx]})
}
const addMyths=typeof module!=='undefined'?require('./myths.js'):installMyths;
addMyths({cards,skills,tags,elements,marks,schools});
const modes=[{name:'Blitz',life:30,cap:6,min:20,time:'5–8 min'},{name:'Padrão',life:50,cap:10,min:30,time:'12–20 min'}];
const base=e=>e>=7?[0,1,2,3,e===12?23:4,5,6,7,24,30].map(n=>88+(e-7)*48+n):e>=5?[0,1,2,3,4,5,6,7,8,11].map(n=>(e===5?64:76)+n):[0,1,2,3,4,5,6,7].map(n=>e*8+n).concat(32+4*e,48+e);
function starter(e,m){return Array.from({length:m+2},()=>base(e)).flat()}
function mixed(e,m){return [...base(e),...base((e+1)%4),...(m?[...base(e).slice(0,5),...base((e+1)%4).slice(0,5)]:[])]}
function shuffle(a,r){for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function has(c,e){return !!c&&e!=null&&(c.el===e||c.alt===e||c.origin===e)}
function reach(c){return ['reach','snipe'].includes(c.fx)}
function match(mode,d1,d2,boss=-1,r=Math.random,critical=2){
 const config=modes[mode],state={mode,config,active:0,round:1,log:[],over:false,critical};
 const p=state.p=[d1,d2].map((d,i)=>{
 let deck=shuffle(d.slice(),r),land=null;if(i&&boss>=0){land=base(boss).at(-1);const index=deck.indexOf(land);if(index>=0)deck.splice(index,1)}
 return {deck,hand:deck.splice(0,5),field:Array(6).fill(null),grave:[],hp:config.life,land,mana:0,crit:0,reactions:0,dead:0,turns:0,fatigue:0}
 });
 const me=()=>p[state.active],opp=()=>p[1-state.active],log=s=>state.log.push(s);
 function mull(i,ids){let pl=p[i],out=pl.hand.filter((_,j)=>ids.includes(j));pl.hand=pl.hand.filter((_,j)=>!ids.includes(j)).concat(pl.deck.splice(0,out.length));pl.deck=shuffle(pl.deck.concat(out),r)}
 function autoMull(i){mull(i,p[i].hand.map((id,j)=>cards[id].cost>3||cards[id].alt!=null?j:-1))}
 function draw(pl){if(pl.deck.length){pl.hand.push(pl.deck.pop())}else{pl.hp-=++pl.fatigue;log('Fadiga • −'+pl.fatigue+' PV');check()}}
 function check(){if(p.some(x=>x.hp<=0)){state.over=true;state.win=p[1].hp<=0?0:1}}
 // The board is read before an invocation. A hybrid cannot unlock its own bonus.
 function affinity(c,pl=me()){
   if(c.alt==null)return 0;
   const sources=[cards[pl.land],...pl.field.map(u=>cards[u?.id])];
   const parents=[c.el,c.alt].filter(e=>sources.some(x=>has(x,e))).length;
   if(!c.origin)return parents;
   const native=Number(has(sources[0],c.origin))+Number(sources.slice(1).some(x=>has(x,c.origin)));
   return Math.max(native,parents);
 }
 function need(c,pl=me()){return c.alt!=null&&!affinity(c,pl)}
 function note(id,msg){log('✦ '+cards[id].passive+' • '+msg)}
 function heal(pl,n,id){
   const amount=Math.min(n,config.life-pl.hp);
   if(amount>0){pl.hp+=amount;note(id,(pl===p[0]?'Você':'Oponente')+' +'+amount+' PV')}
 }
 function energy(pl,id){
   if(pl.mana<pl.limit){pl.mana++;note(id,'+1 de energia')}
 }
 function drain(pl,n,id){
   pl.hp-=n;note(id,(pl===p[0]?'Você':'Oponente')+' −'+n+' PV');check()
 }
 function boost(u,a,h,id){
   u.buff+=a;u.hp+=h;u.maxHp=(u.maxHp??cards[u.id].h)+h;
   note(id,cards[u.id].name+' +'+a+'/+'+h)
 }
 function hurt(u){return u.hp<(u.maxHp??cards[u.id].h)}
 function restore(u,n,id){
   if(!hurt(u))return;
   const total=Math.min(n,(u.maxHp??cards[u.id].h)-u.hp);
   u.hp+=total;note(id,cards[u.id].name+' +'+total+' de vida')
 }
 function clearMarks(pl,id){
   let n=0;for(let u of pl.field)if(u?.mark!=null){u.mark=null;n++}
   if(n)note(id,'Marcas removidas • '+n)
 }
 function spread(units,e,id){
   let n=0;for(let u of units)if(u&&u.mark==null){u.mark=e;n++}
   if(n)note(id,marks[e]+' • '+n)
 }
 // Os efeitos usam o lado do dono mesmo quando a criatura cai no turno rival.
 function myth(pl,ref,evt,target=null,combo=false){
   const u=typeof ref==='object'?ref:null,c=cards[u?u.id:ref];
   if(!c||!c.event||state.over||(!combo&&c.event!==evt))return;
   const enemy=p[1-p.indexOf(pl)],id=c.id;
   const allies=pl.field.filter(Boolean),front=pl.field.slice(0,3).filter(Boolean),rear=pl.field.slice(3).filter(Boolean);
   const foes=enemy.field.filter(Boolean),line=enemy.field.slice(0,3).filter(Boolean);
   const diversity=new Set([cards[pl.land],...allies.map(x=>cards[x.id])].filter(Boolean).flatMap(x=>[x.el,x.alt,x.origin]).filter(e=>e!=null&&e!==4)).size;
   function armor(x,n=1){
     if(!x)return;
     const before=x.ward||0;x.ward=Math.min(3,before+n);
     if(x.ward>before)note(id,cards[x.id].name+' • barreira '+x.ward)
   }
   function slow(x){if(x&&!x.slow){x.slow=true;note(id,cards[x.id].name+' • −1 ataque')}}
   function mark(e,n=1){spread(foes.filter(x=>x.mark==null).slice(0,n),e,id)}
   function temp(x,n=1){if(x){x.temp=(x.temp||0)+n;note(id,cards[x.id].name+' • +'+n+' ataque no turno')}}
   function gain(x,a,h){if(x)boost(x,a,h,id)}
   function dmg(n){if(n>0)drain(enemy,n,id)}
   function take(src,index){if(index>=0){let key=src.splice(index,1)[0];pl.hand.push(key);note(id,cards[key].name+' na mão')}}
   function retrieve(max){take(pl.grave,pl.grave.findLastIndex(k=>cards[k].h&&cards[k].cost<=max))}
   function wake(x){if(x&&!x.ready){x.ready=true;note(id,cards[x.id].name+' pronta')}}
   function cleanse(x){if(x?.mark!=null){x.mark=null;note(id,'Marca removida');return true}}
   function reset(){if(pl.moved&&!pl.extraMove){pl.moved=false;pl.extraMove=true;note(id,'Movimento recuperado')}}
   for(const op of combo?c.combo:c.ops){
    if(state.over)break;
    switch(op){
     case 'guard':armor(allies.find(x=>!x.ward));break;
     case 'repair':{let x=allies.find(hurt);if(x)restore(x,3,id);break}
     case 'gear':gain(front[0],1,0);break;
     case 'plate':armor(u,2);break;
     case 'link':armor(allies.find(x=>x!==u&&has(cards[x.id],7)));break;
     case 'alloy':gain(u,1,1);break;
     case 'line':front.forEach(x=>temp(x));break;
     case 'wall':front.forEach(x=>armor(x));break;
     case 'charge':energy(pl,id);break;
     case 'hunt':take(pl.deck,pl.deck.findLastIndex(k=>cards[k].h));break;
     case 'shell':armor(u);break;
     case 'grow':gain(u,1,0);break;
     case 'rush':wake(u);break;
     case 'bank':if(!pl.reserve){pl.reserve=1;note(id,'Energia reservada')};break;
     case 'find':take(pl.deck,pl.deck.findLastIndex(k=>cards[k].type==='Feitiço'));break;
     case 'plateAlly':armor(target,2);break;
     case 'frontMark':spread(line,c.el,id);break;
     case 'burn':dmg(2);break;
     case 'spark':dmg(1);break;
     case 'cure':heal(pl,1,id);break;
     case 'blaze':mark(0,2);break;
     case 'phoenix':if(!pl.phoenix){pl.phoenix=true;take(pl.grave,pl.grave.lastIndexOf(id))}break;
     case 'rage':temp(target,2);break;
     case 'scorch':mark(0,6);break;
     case 'delay':slow(foes[0]);break;
     case 'seal':line.forEach(slow);break;
     case 'thread':{const x=allies.find(hurt);if(x){restore(x,2,id);cleanse(x)}break}
     case 'rewind':retrieve(10);break;
     case 'reset':reset();break;
     case 'ready':wake(allies.find(x=>x!==u&&!x.ready));break;
     case 'focus':if(pl.cycled){pl.cycled=false;note(id,'Ciclagem recuperada')}break;
     case 'foresee':take(pl.deck,pl.deck.findLastIndex(k=>cards[k].type==='Terreno'));break;
     case 'heal':heal(pl,2,id);break;
     case 'mend':allies.forEach(x=>restore(x,1,id));break;
     case 'tide':front.forEach(x=>restore(x,2,id));break;
     case 'markAll':mark(1,6);break;
     case 'clean':clearMarks(pl,id);break;
     case 'rearMark':spread(enemy.field.slice(3),c.el,id);break;
     case 'sun':if(cleanse(allies.find(x=>x.mark!=null)))heal(pl,2,id);break;
     case 'radiance':allies.forEach(x=>armor(x));heal(pl,2,id);break;
     case 'aim':rear.forEach(x=>gain(x,1,0));break;
     case 'revive':retrieve(3);break;
     case 'harvest':allies.forEach(x=>gain(x,0,1));break;
     case 'seed':gain(front[0],0,1);break;
     case 'root':mark(2);break;
     case 'grove':allies.forEach(x=>restore(x,2,id));break;
     case 'fort':front.forEach(x=>gain(x,0,1));break;
     case 'growAlly':gain(rear[0],0,2);break;
     case 'leech':heal(pl,1,id);dmg(1);break;
     case 'drain':heal(pl,2,id);dmg(2);break;
     case 'shade':mark(10);break;
     case 'grave':if(pl.grave.length>=3)dmg(1);break;
     case 'haunt':dmg(Math.min(3,foes.filter(x=>x.mark!=null).length));break;
     case 'abyss':dmg(Math.min(4,Math.floor(pl.grave.length/2)));break;
     case 'bloom':heal(pl,Math.min(4,pl.grave.filter(k=>cards[k].h).length),id);break;
     case 'veil':mark(10,6);clearMarks(pl,id);break;
     case 'breeze':temp(rear[0]);break;
     case 'draw':if(pl.deck.length){draw(pl);note(id,'+1 carta')}break;
     case 'gust':rear.forEach(x=>temp(x));break;
     case 'gale':reset();energy(pl,id);break;
     case 'rushAlly':wake(target);break;
     case 'voltage':mark(11);break;
     case 'thunder':if(foes.some(x=>x.mark!=null))energy(pl,id);break;
     case 'chain':mark(11,2);dmg(1);break;
     case 'storm':dmg(line.length);break;
     case 'shock':if(foes.some(x=>x.mark===11))dmg(2);break;
     case 'bolt':spread(line,11,id);break;
     case 'frost':mark(5);break;
     case 'winter':spread(line,5,id);heal(pl,1,id);break;
     case 'iceWall':armor(front[0],2);break;
     case 'freeze':foes.filter(x=>x.mark===5).forEach(slow);break;
     case 'orbit':if(state.round%2)mark(12);else heal(pl,2,id);break;
     case 'moon':heal(pl,Math.min(4,diversity),id);break;
     case 'stars':if(diversity>=2)gain(front[0],1,0);break;
     case 'nova':dmg(Math.min(3,diversity));break;
     case 'starMap':take(pl.deck,pl.deck.findLastIndex(k=>!has(cards[k],c.el)&&cards[k].el!==4));break;
     case 'constellation':if(diversity>=2)allies.forEach(x=>armor(x));break;
     case 'comet':if(foes.length>allies.length)dmg(3);break;
     case 'lava':mark(6);break;
     case 'eruption':dmg(Math.min(3,foes.filter(hurt).length));break;
     case 'ash':allies.filter(hurt).forEach(x=>gain(x,1,0));break;
     case 'burst':spread(foes.filter(hurt),6,id);break;
     default:throw Error('Efeito desconhecido '+op)
    }
   }
 }
 function firstSummon(pl,ref,unit){
   if(ref==null||ref===unit)return;
   const obj=typeof ref==='object'?ref:pl,c=cards[obj===pl?ref:ref.id];
   if(c?.event==='tech'&&!obj.triggered&&has(cards[unit.id],c.el)){obj.triggered=true;myth(pl,ref,'tech')}
 }


 function ranged(pl,u){
   return reach(cards[u.id])||u.id===62||u.id===63&&u.dual||u.id===30&&cards[pl.land]?.el===3
 }
 function start(){
   const pl=me();
   pl.limit=pl.mana=Math.min(config.cap,state.round+1+(state.round<=2?state.active:0));
   if(pl.reserve){pl.limit++;pl.mana++;pl.reserve=0;log('Tempo • +1 de energia reservada')}
   pl.moved=pl.cycled=pl.used=pl.forge=pl.seed=pl.triggered=pl.extraMove=false;
   log('Rodada '+state.round+' • '+(state.active?'Oponente':'Você'));
   for(const side of p)for(const u of side.field)if(u){u.guarded=false;u.temp=0}
   if(pl.land===75){const first=pl.field.slice(0,3).find(x=>x&&hurt(x));if(first)restore(first,2,75)}
   if(pl.land===49&&pl.field.some(u=>has(cards[u?.id],1)))heal(pl,1,49);
   pl.field.forEach((u,i)=>{
     if(!u||state.over)return;
     u.ready=true;u.second=false;u.triggered=false;
     myth(pl,u,'start');myth(pl,u,state.round%2?'turnOdd':'turnEven');
     if(u.id===11&&i<3)restore(u,1,11);
     if(u.id===16&&(u.growth||0)<2){boost(u,1,0,16);u.growth=(u.growth||0)+1}
     if(u.id===20){
       const other=pl.field.find(x=>x&&x!==u&&hurt(x));
       if(other)restore(other,1,20)
     }
     if(u.id===70)for(const x of pl.field)if(x&&has(cards[x.id],5))restore(x,1,70);
     if(u.id===59)heal(pl,1,59)
   });
   if(!state.over&&(state.round>1||state.active))draw(pl);
   pl.turns++;if(!pl.hand.some((_,i)=>targets(i).length))pl.dead++
 }
 function next(){if(state.over)return;me().field.forEach(x=>{if(x)x.slow=false});state.active=1-state.active;if(!state.active)state.round++;start()}
 function cost(c,pl=me()){let land=cards[pl.land];return c.h&&land?.fx==='discount'&&!pl.used&&has(c,land.el)?c.cost-1:c.cost}
 function atk(pl,u){
   let land=cards[pl.land],front=pl.field.slice(0,3).filter(Boolean);
   let bonus=(u.id===5&&hurt(u))||(u.id===21&&front.length===1&&front[0]===u)||
     (u.id===26&&front.includes(u))||(u.id===56&&pl.land!=null);
   return Math.max(0,cards[u.id].a+u.buff-(u.slow?1:0)+(u.id===79&&hurt(u)?2:0)+(u.temp||0)+Number(bonus)+Number(land?.fx==='power'&&has(cards[u.id],land.el)))
 }
 function slots(pl,full){return pl.field.flatMap((u,i)=>!!u===full?[i]:[])}
 function targets(i){
   const pl=me(),c=cards[pl.hand[i]];if(!c||need(c)||pl.mana<cost(c)||state.over)return [];
   if(c.h)return slots(pl,false);
   if(c.fx==='buff')return slots(pl,true);
   if(['bolt','blast'].includes(c.fx))return slots(opp(),true);
   if(c.fx==='wave'&&!slots(opp(),true).length)return [];
   return [-1]
 }
 function attacks(i){
   const u=me().field[i];if(!u?.ready||state.over)return [];
   const long=ranged(me(),u);
   if(i>=3&&!long&&u.id!==24)return [];
   const list=slots(opp(),true).filter(x=>x<3||long);
   if(!opp().field.slice(0,3).some(Boolean))list.push(-1);
   return list
 }
 function moves(i){if(!me().field[i]||me().moved||state.over)return [];return slots(me(),false).filter(x=>(i>=3)!==(x>=3))}
 function move(i,j){
   if(!moves(i).includes(j))return false;
   const pl=me(),u=pl.field[i];
   pl.field[j]=u;pl.field[i]=null;pl.moved=true;
   log(cards[u.id].name+' mudou de linha.');
   if(u.id===17&&j<3)boost(u,0,1,17);
   if(u.id===25){if(u.mark!=null){u.mark=null;note(25,'Marca removida')}restore(u,2,25)}
   if(u.id===29){u.temp=(u.temp||0)+1;note(29,'+1 de ataque neste turno')}
   myth(pl,u,'move');
   if(pl.land===51&&has(cards[u.id],3))energy(pl,51);
   return true
 }
 // Preview and resolution share the same pure calculation, including mitigation.
 function preview(c,n,u){
   if(!u)return {n};
   const id=c.id,defender=cards[u.id],back=opp().field.indexOf(u)>=3;
   const crit=[c.el,c.alt,c.origin].some(e=>e!=null&&advantage(e,defender));
   const reacts=u.mark!=null&&c.el!==4&&(id===60||!has(c,u.mark));
   let extra=0;
   if((id===66||id===73)&&u.mark===5)extra=2;
   if((id===78||id===86)&&hurt(u)||id===84&&!hurt(u))extra=1;
   if(id===1&&u.mark===0||id===2&&back||id===18&&!back||
      id===32&&me().land!=null&&cards[me().land].el===0||id===37&&u.mark===1||
      id===40&&!hurt(u)||id===43&&!back||id===44&&back||
      id===45&&ranged(opp(),u)||(id===47||id===57)&&u.mark!=null)extra=1;
   if(id===13&&hurt(u)||id===31&&ranged(opp(),u)||id===41&&(defender.fx==='rush'||u.id===60&&u.dual||u.id===61&&u.leap))extra=2;
   let raw=n+(crit?critical:0)+(reacts?2:0)+extra;
   let shield=0;
   if(u.id===67&&!back&&!hurt(u))shield=1;
   if(u.id===9&&!u.shell||u.id===19&&!back&&!c.h)shield=1;
   if(u.id===22&&!back&&c.h)shield=Math.max(0,Math.min(1,raw-1));
   if(u.id===27&&back&&c.h||u.id===61&&!u.guarded)shield=2;
   const ward=Math.min(u.ward||0,Math.max(0,raw-shield));
   const dmg=Math.max(0,raw-shield-ward);
   return {n:dmg,ward,crit,react:reacts,extra,blocked:raw-dmg,revive:u.id===6&&!u.reborn&&dmg>=u.hp}
 }
 function hit(c,n,j,source=null){
   const side=me(),enemy=opp(),u=enemy.field[j];
   if(j===-1){enemy.hp-=n;log(c.name+' → líder −'+n+' PV');check();return}
   const d=preview(c,n,u);
   if(d.ward)u.ward-=d.ward;
   if(d.extra)note(c.id,'+'+d.extra+' de dano');
   if(d.blocked){
     note(u.id,'Bloqueou '+d.blocked);
     if(u.id===9)u.shell=true;
     if(u.id===61){u.guarded=true;heal(enemy,2,61)}
   }
   if(d.crit)side.crit++;
   if(d.react){side.reactions++;u.mark=null}
   u.hp-=d.n;
   const killed=u.hp<=0&&!d.revive;
   log(c.name+' → '+cards[u.id].name+' −'+d.n+(d.crit?' • Crítico!':'')+(d.react?' • Reação!':'')+(killed?' • Caiu':''));
   if(d.revive){
     Object.assign(u,{reborn:true,hp:2,mark:null,ready:false});note(6,'Fênix voltou com 2 de vida')
   }else if(killed){
     enemy.grave.push(u.id);enemy.field[j]=null;
     myth(enemy,u,'fall');
     if(u.id===65)heal(enemy,2,65);
     if(u.id===76)spread(side.field.slice(0,3),6,76);
     if(u.id===8)heal(enemy,1,8);
     if(u.id===0)drain(side,1,0);
   }else if(!d.react&&(['mark','bolt','snipe'].includes(c.fx)||c.id===35)){
     u.mark=c.el;
     if(c.id===4)spread([enemy.field.find(x=>x&&x!==u&&x.mark==null)],0,4);
     if(c.id===12)energy(side,12)
   }
   if(state.over)return;
   if(!killed&&!d.revive&&d.n>0)myth(enemy,u,'hurt');
   if(source){myth(side,source,'hit');if(killed)myth(side,source,'kill')}
   if(state.over)return;
   if(u.id===3&&j<3&&c.h&&d.n>0)drain(side,1,3);
   if(state.over)return;
   if(u.id===77&&!killed&&c.h&&d.n>0)boost(u,1,0,77);
   if(c.id===71)spread(enemy.field.filter(x=>x!==u),5,71);
   if(c.id===72&&!killed)spread([enemy.field.find(x=>x&&x!==u&&x.mark==null)],5,72);
   if(c.id===10)heal(side,1,10);
   if(c.id===15)side.field.forEach(x=>{if(x&&x!==source)restore(x,2,15)});
   if(c.id===36&&!killed)heal(side,2,36);
   if(c.id===39)heal(side,1,39);
   if(killed){
     if(c.id===69)restore(source,3,69);
     if(c.id===81)boost(source,1,1,81);
     if(c.id===83)drain(enemy,3,83);
     if(c.id===85)energy(side,85);
     if(c.id===7||c.id===33)drain(enemy,2,c.id);
     if(c.id===28&&side.deck.length){draw(side);note(28,'+1 carta')}
     if(c.id===63){
       if(!source.second){source.second=true;source.ready=true;note(63,'Harpia pode atacar outra vez')}
       if(source.dual)drain(enemy,1,63)
     }
   }
   if(!state.over&&d.react&&side.land===87&&!side.forge){side.forge=true;drain(enemy,1,87)}
   if(!state.over&&d.crit&&side.land===48&&!side.forge){side.forge=true;drain(enemy,1,48)}
 }
 function attack(i,j){
   if(!attacks(i).includes(j))return false;
   const pl=me(),u=pl.field[i];u.ready=false;hit(cards[u.id],atk(pl,u),j,u);return true
 }
 function summon(pl,c,j,discount){
   const dual=affinity(c,pl)===2;
   const u={id:c.id,hp:c.h,maxHp:c.h,buff:0,temp:0,ready:c.fx==='rush'||c.id===61&&j<3||c.id===60&&dual,mark:null,dual,leap:c.id===61&&j<3};
   pl.field[j]=u;
   if(dual)log('✦ Confluência • '+c.name+' • '+c.fusion);
   if(pl.land===50&&!pl.seed&&has(c,2)){pl.seed=true;boost(u,0,1,50)}
   if(discount&&pl.land===52){u.temp++;note(52,'+1 de ataque neste turno')}
   if(discount&&pl.land===53)boost(u,0,1,53);
   for(const x of pl.field)if(x&&x!==u&&x.id===62)boost(u,0,1,62);
   if(c.id===64)spread([opp().field.find(x=>x&&x.mark==null)],5,64);
   if(c.id===68){
     spread(opp().field.slice(0,3),5,68);
     if(dual){clearMarks(pl,68);for(const x of pl.field.slice(0,3))if(x)boost(x,0,2,68)}
   }
   if(c.id===80){
     spread(opp().field.slice(3),6,80);
     if(dual){boost(u,1,1,80);drain(opp(),2,80)}
   }
   if(c.id===82)for(const x of pl.field)if(x&&x!==u&&has(cards[x.id],6))boost(x,1,0,82);
   if(c.id===14)spread(opp().field.slice(0,3),1,14);
   if(c.id===23)for(const x of pl.field.slice(0,3))if(x&&x!==u)boost(x,0,1,23);
   if(c.id===60){spread(opp().field,1,60);if(dual)boost(u,0,1,60)}
   if(c.id===61&&dual){boost(u,0,2,61);clearMarks(pl,61)}
   myth(pl,u,'enter');myth(pl,u,j<3?'front':'rear');
   if(dual&&c.combo)myth(pl,u,'enter',null,true);
   firstSummon(pl,pl.land,u);
   for(const other of pl.field)if(other)firstSummon(pl,other,u);
   if(c.id===62&&dual)for(const x of pl.field)if(x&&x!==u)boost(x,1,1,62)
 }
 function play(i,j){
   if(!targets(i).includes(j))return false;
   const pl=me(),c=cards[pl.hand.splice(i,1)[0]],price=cost(c);
   pl.mana-=price;if(price<c.cost)pl.used=true;
   log((state.active?'Oponente':'Você')+' jogou '+c.name+'.');
   if(c.h)summon(pl,c,j,price<c.cost);
   else if(c.type==='Terreno'){if(pl.land!=null)pl.grave.push(pl.land);pl.land=c.id;pl.used=false}
   else pl.grave.push(c.id);
   if(c.fx==='heal'||c.fx==='mend')pl.hp=Math.min(config.life,pl.hp+(c.fx==='heal'?5:3));
   if(c.id===38)clearMarks(pl,38);
   if(c.id===46&&pl.moved){pl.moved=false;note(46,'Movimento liberado')}
   if(c.fx==='heal'||c.fx==='draw')draw(pl);
   if(c.fx==='buff'){
     const u=pl.field[j];u.buff+=2;u.hp+=2;u.maxHp=(u.maxHp??cards[u.id].h)+2;
     if(c.id===34&&has(cards[u.id],0))boost(u,1,0,34);
     if(c.id===42&&j<3)boost(u,0,2,42)
   }
   if(['bolt','blast'].includes(c.fx))hit(c,c.fx==='bolt'?2:4,j);
   if(c.id===74)spread(opp().field,5,74);
   if(c.fx==='wave')for(const x of slots(opp(),true)){if(state.over)break;hit(c,2,x)}
   if(c.type==='Feitiço')myth(pl,c.id,'cast',pl.field[j])
   return true
 }
 function cycle(i){
   const pl=me();if(pl.cycled||!pl.deck.length||pl.hand[i]==null||state.over)return false;
   const id=pl.hand.splice(i,1)[0];
   pl.cycled=true;pl.grave.push(id);draw(pl);log('Ciclagem • 1 carta trocada.');
   myth(pl,pl.land,'cycle');for(const x of pl.field)if(x)myth(pl,x,'cycle');
   if(pl.land===54&&has(cards[id],2))heal(pl,2,54);
   if(pl.land===55&&has(cards[id],3))energy(pl,55);
   for(const x of pl.field)if(x?.id===58){x.temp=(x.temp||0)+1;note(58,'+1 de ataque neste turno')}
   return true
 }


 function bot(beforeAction){
 let pl=me(),en=opp(),choices=[];
 function add(score,fn,i,j){choices.push({score,fn,i,j})}
 const aim=(c,n,j)=>{
 if(j===-1)return en.hp<=n?1000:6+n;
 let u=en.field[j],d=preview(c,n,u),kill=d.n>=u.hp&&!d.revive;
 return (kill?11+atk(en,u):4)+Math.min(u.hp,d.n)+(d.react?1:0)};
 pl.hand.forEach((id,i)=>{let c=cards[id];for(let j of targets(i)){
 let score=c.cost+3;
 if(c.h)score+=(c.alt!=null?affinity(c,pl)*2:0)+(!pl.field.slice(0,3).some(Boolean)&&j<3?4:0)+(reach(c)||c.id===62||c.id===24||c.id===30&&cards[pl.land]?.el===3||c.id===63&&affinity(c,pl)===2?(j>=3?4:0):j>=3?-20:2);
 else if(c.type==='Terreno')score=pl.land==null?8:0;
 else if(c.fx==='wave')score=slots(en,true).length*6;
 else if(c.fx==='buff')score=pl.field[j].ready?12:6;
 else if(c.fx==='heal')score=pl.hp<=config.life-4?10:1;
 else score=aim(c,c.fx==='bolt'?2:4,j)-2;
 if(score>0)add(score,play,i,j)
 }});
 pl.field.forEach((u,i)=>{if(!u)return;for(let j of attacks(i))add(aim(cards[u.id],atk(pl,u),j),attack,i,j);
 if(i>=3&&!ranged(pl,u)&&u.id!==24&&moves(i).length)add(20,move,i,moves(i)[0])});
 if(!choices.length&&!pl.cycled&&pl.deck.length>4&&pl.hand.length){
 let i=pl.hand.findIndex(id=>cards[id].type==='Terreno'&&pl.land!=null||need(cards[id]));
 if(i<0&&pl.mana>=2)i=pl.hand.findIndex(id=>cards[id].cost>pl.mana||!cards[id].h);
 if(i>=0)add(1,cycle,i)
 }
 let a=choices.sort((a,b)=>b.score-a.score)[0];if(!a)return false;
 if(beforeAction)beforeAction([play,attack,move,cycle].indexOf(a.fn),a.i,a.j);
 return a.fn(a.i,a.j)
 }
 return {state,p,me,opp,start,next,autoMull,mull,play,attack,cycle,move,moves,targets,attacks,need,affinity,ranged,atk,cost,preview,bot}
}
if(typeof module!=='undefined')module.exports={cards,elements,rare,modes,base,starter,mixed,match,schools,advantage,has};

