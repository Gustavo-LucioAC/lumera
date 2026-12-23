'use strict';
const elements=['Fogo','Água','Terra','Vento','Neutro'], colors=['#ff855c','#65d7ff','#a4e76c','#cab0ff','#ffdb88'], rare=['Comum','Rara','Épica'], beats=[2,0,3,1], marks=['Brasa','Umidade','Raiz','Brisa'];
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
 const desc=skills[fx]+(alt==null?'':' Requer '+elements[el]+' ou '+elements[alt]+' no seu campo.');
 return {name,id,el,alt,type,rar,cost,a,h,fx,desc,tag:tags[fx]};
});
const modes=[{name:'Blitz',life:30,cap:6,min:20,time:'5–8 min'},{name:'Padrão',life:50,cap:10,min:30,time:'12–20 min'}];
const base=e=>[0,1,2,3,4,5,6,7].map(n=>e*8+n).concat(32+4*e,48+e);
function starter(e,m){return Array.from({length:m+2},()=>base(e)).flat()}
function mixed(e,m){return [...base(e),...base((e+1)%4),...(m?[...base(e).slice(0,5),...base((e+1)%4).slice(0,5)]:[])]}
function shuffle(a,r){for(let i=a.length-1;i>0;i--){let j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function has(c,e){return c&&(c.el===e||c.alt===e)}
function reach(c){return ['reach','snipe'].includes(c.fx)}
function match(mode,d1,d2,boss=-1,r=Math.random,critical=2){
 const config=modes[mode],state={mode,config,active:0,round:1,log:[],over:false,critical};
 const p=state.p=[d1,d2].map((d,i)=>{
 let deck=shuffle(d.slice(),r),land=null;if(i&&boss>=0){land=48+boss;deck.splice(deck.indexOf(land),1)}
 return {deck,hand:deck.splice(0,5),field:Array(6).fill(null),grave:[],hp:config.life,land,mana:0,crit:0,reactions:0,dead:0,turns:0,fatigue:0}
 });
 const me=()=>p[state.active],opp=()=>p[1-state.active],log=s=>state.log.push(s);
 function mull(i,ids){let pl=p[i],out=pl.hand.filter((_,j)=>ids.includes(j));pl.hand=pl.hand.filter((_,j)=>!ids.includes(j)).concat(pl.deck.splice(0,out.length));pl.deck=shuffle(pl.deck.concat(out),r)}
 function autoMull(i){mull(i,p[i].hand.map((id,j)=>cards[id].cost>3||cards[id].alt!=null?j:-1))}
 function draw(pl){if(pl.deck.length){pl.hand.push(pl.deck.pop())}else{pl.hp-=++pl.fatigue;log('Fadiga • −'+pl.fatigue+' PV');check()}}
 function check(){if(p.some(x=>x.hp<=0)){state.over=true;state.win=p[1].hp<=0?0:1}}
 function start(){
 let pl=me();pl.limit=pl.mana=Math.min(config.cap,state.round+1+(state.round<=2?state.active:0));pl.moved=pl.cycled=pl.used=false;
 pl.field.forEach(u=>{if(u)u.ready=true});log('Rodada '+state.round+' • '+(state.active?'Oponente':'Você'));
 if(state.round>1||state.active)draw(pl);
 pl.turns++;if(!pl.hand.some((_,i)=>targets(i).length))pl.dead++
 }
 function next(){if(state.over)return;state.active=1-state.active;if(!state.active)state.round++;start()}
 function cost(c,pl=me()){let land=cards[pl.land];return c.h&&land?.fx==='discount'&&!pl.used&&has(c,land.el)?c.cost-1:c.cost}
 function atk(pl,u){let land=cards[pl.land];return cards[u.id].a+u.buff+Number(land?.fx==='power'&&has(cards[u.id],land.el))}
 function need(c,pl=me()){return c.alt!=null&&![pl.land,...pl.field.map(u=>u?.id)].some(id=>has(cards[id],c.el)||has(cards[id],c.alt))}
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
 let long=reach(cards[u.id]);if(i>=3&&!long)return [];
 let list=slots(opp(),true).filter(x=>x<3||long);
 if(!opp().field.slice(0,3).some(Boolean))list.push(-1);return list
 }
 function moves(i){if(!me().field[i]||me().moved||state.over)return [];return slots(me(),false).filter(x=>(i>=3)!==(x>=3))}
 function move(i,j){if(!moves(i).includes(j))return false;let pl=me();pl.field[j]=pl.field[i];pl.field[i]=null;pl.moved=true;log(cards[pl.field[j].id].name+' mudou de linha.');return true}
 function preview(c,n,u){
 if(!u)return {n};let defender=cards[u.id],crit=[c.el,c.alt].some(e=>e!=null&&e<4&&has(defender,beats[e])),react=u.mark!=null&&c.el!==4&&!has(c,u.mark);
 return {n:n+(crit?critical:0)+(react?2:0),crit,react}
 }
 function hit(c,n,j){
 let enemy=opp(),u=enemy.field[j],d=preview(c,n,u);
 if(j===-1){enemy.hp-=n;log(c.name+' → líder −'+n+' PV');check();return}
 if(d.crit)me().crit++;if(d.react){me().reactions++;u.mark=null}
 u.hp-=d.n;log(c.name+' → '+cards[u.id].name+' −'+d.n+(d.crit?' • Crítico!':'')+(d.react?' • Reação!':'')+(u.hp<=0?' • Caiu':''));
 if(u.hp<=0){enemy.grave.push(u.id);enemy.field[j]=null}
 else if(!d.react&&['mark','bolt','snipe'].includes(c.fx))u.mark=c.el
 }
 function attack(i,j){if(!attacks(i).includes(j))return false;let pl=me(),u=pl.field[i];u.ready=false;hit(cards[u.id],atk(pl,u),j);return true}
 function play(i,j){
 if(!targets(i).includes(j))return false;
 let pl=me(),c=cards[pl.hand.splice(i,1)[0]],price=cost(c);pl.mana-=price;if(price<c.cost)pl.used=true;
 log((state.active?'Oponente':'Você')+' jogou '+c.name+'.');
 if(c.h){pl.field[j]={id:c.id,hp:c.h,buff:0,ready:c.fx==='rush',mark:null}}
 else if(c.type==='Terreno'){if(pl.land!=null)pl.grave.push(pl.land);pl.land=c.id;pl.used=false}
 else pl.grave.push(c.id);
 if(c.fx==='heal'||c.fx==='mend')pl.hp=Math.min(config.life,pl.hp+(c.fx==='heal'?5:3));
 if(c.fx==='heal'||c.fx==='draw')draw(pl);
 if(c.fx==='buff'){pl.field[j].buff+=2;pl.field[j].hp+=2}
 if(['bolt','blast'].includes(c.fx))hit(c,c.fx==='bolt'?2:4,j);
 if(c.fx==='wave')slots(opp(),true).forEach(x=>hit(c,2,x));return true
 }
 function cycle(i){let pl=me();if(pl.cycled||!pl.deck.length||pl.hand[i]==null||state.over)return false;pl.cycled=true;pl.grave.push(pl.hand.splice(i,1)[0]);draw(pl);log('Ciclagem • 1 carta trocada.');return true}
 function bot(){
 let pl=me(),en=opp(),choices=[];
 function add(score,fn,i,j){choices.push({score,fn,i,j})}
 const aim=(c,n,j)=>{
 if(j===-1)return en.hp<=n?1000:6+n;
 let u=en.field[j],d=preview(c,n,u),kill=d.n>=u.hp;
 return (kill?11+atk(en,u):4)+Math.min(u.hp,d.n)+(d.react?1:0)};
 pl.hand.forEach((id,i)=>{let c=cards[id];for(let j of targets(i)){
 let score=c.cost+3;
 if(c.h)score+=(!pl.field.slice(0,3).some(Boolean)&&j<3?4:0)+(reach(c)?(j>=3?4:0):j>=3?-20:2);
 else if(c.type==='Terreno')score=pl.land==null?8:0;
 else if(c.fx==='wave')score=slots(en,true).length*6;
 else if(c.fx==='buff')score=pl.field[j].ready?12:6;
 else if(c.fx==='heal')score=pl.hp<=config.life-4?10:1;
 else score=aim(c,c.fx==='bolt'?2:4,j)-2;
 if(score>0)add(score,play,i,j)
 }});
 pl.field.forEach((u,i)=>{if(!u)return;for(let j of attacks(i))add(aim(cards[u.id],atk(pl,u),j),attack,i,j);
 if(i>=3&&!reach(cards[u.id])&&moves(i).length)add(20,move,i,moves(i)[0])});
 if(!choices.length&&!pl.cycled&&pl.deck.length>4&&pl.hand.length){
 let i=pl.hand.findIndex(id=>cards[id].type==='Terreno'&&pl.land!=null||need(cards[id]));
 if(i<0&&pl.mana>=2)i=pl.hand.findIndex(id=>cards[id].cost>pl.mana||!cards[id].h);
 if(i>=0)add(1,cycle,i)
 }
 let a=choices.sort((a,b)=>b.score-a.score)[0];return a?a.fn(a.i,a.j):false
 }
 return {state,p,me,opp,start,next,autoMull,mull,play,attack,cycle,move,moves,targets,attacks,need,atk,cost,preview,bot}
}
if(typeof module!=='undefined')module.exports={cards,elements,rare,modes,base,starter,mixed,match};



