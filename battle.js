let game=null,bossFight,foe,sel=null,swaps=[],timer;
function begin(campaignMode,isDraft=false,training=null){
 practiceId=training;
 usingDraft=isDraft;
 if(training==null&&!isDraft&&deckList().length<modes[save.m].min){selectDeck();toast('Escolha um deck completo.');return}
 bossFight=campaignMode;foe=campaignMode?region:rival;
 game=match(save.m,training!=null?trainingDeck(training,save.m):isDraft?drafted():deckList(),starter(schools[foe],save.m),campaignMode?schools[foe]:-1);
 if(training!=null)prepareTraining(game.p[0],training);
 swaps=[];sel=null;game.autoMull(1);tone([247,330,494],.13);mulligan()
}
function mulligan(){
 app.innerHTML='<main class="prep"><section class="panel"><div class="eyebrow gold">'+(practiceId!=null?'Treino • ':'')+modes[save.m].name+' • '+game.state.config.life+' PV</div><h2>Sua mão inicial</h2><p>Marque as cartas que deseja trocar. Você começa com 2 de energia.</p><div class="spread">'+game.p[0].hand.map((id,i)=>card(id,'swap('+i+')',swaps.includes(i)?'chosen':'',swaps.includes(i)?'<span class="swap">TROCAR</span>':'')).join('')+'</div>'+effectNotes(game.p[0].hand)+btn(swaps.length?'Trocar '+swaps.length+' e começar':'Manter e começar','startPlay()','cta')+btn('Voltar','leave()','secondary')+'</section></main>'
}
function swap(i){if(swaps.includes(i))swaps.splice(swaps.indexOf(i),1);else swaps.push(i);tone();mulligan()}
function startPlay(){game.mull(0,swaps);game.start();tone([392,523,785]);board()}
function leave(){clearTimeout(timer);game=null;sel=null;usingDraft=false;practiceId=null;pop.close();render()}
function surrender(){modal('<h2>Deixar a batalha?</h2><p>O duelo atual será encerrado sem recompensa.</p>'+btn('Continuar jogando','closePop()','cta')+btn('Sair da batalha','leave()','secondary'))}
function historyBox(){modal('<h2>Histórico</h2>'+game.state.log.slice().reverse().map(s=>'<p>'+s+'</p>').join(''),'manual')}
function pile(side){let pl=game.p[side];modal('<h2>Descarte • '+(side?'Rival':'Você')+'</h2><p>'+pl.grave.length+' cartas descartadas. Restam '+pl.deck.length+' no deck.</p><div class="spread">'+pl.grave.map(id=>card(id,'closePop()')).join('')+'</div>','wide')}
function choice(k,i){
 if(!game||game.state.active||game.state.over)return;
 if(sel&&sel.k===k&&sel.i===i)sel=null;else sel={k,i};tone([470]);board()
}
function selection(){
 let pl=game.p[0],hand=sel?.k===0,i=sel?.i,c=sel?cards[hand?pl.hand[i]:pl.field[i]?.id]:null;
 let ally=[],enemy=[],direct=false,msg='',cycle='',u=pl.field[i];
 if(!c){msg=game.state.active?'O oponente está jogando…':'Selecione uma carta ou uma unidade pronta.'}
 else if(hand){
 let t=game.targets(i);
 if(game.need(c))msg=c.desc.slice(c.desc.indexOf('Requer'));
 else if(pl.mana<game.cost(c))msg='Energia insuficiente para '+c.name+'.';
 else if(!t.length)msg=c.h?'Campo cheio.':'Sem alvo válido.';
 else if(t[0]===-1){direct=true;msg=c.desc;if(c.type==='Terreno')msg=pl.land==null?'Encaixe o terreno no espaço azul ou escolha Jogar.':'Substitua '+cards[pl.land].name+' no espaço azul ou escolha Jogar.';if(c.fx==='wave')msg+=' '+game.p[1].field.filter(Boolean).map(u=>{let d=game.preview(c,2,u);return cards[u.id].name+' −'+d.n+(d.react?' (reação)':'')}).join(' • ')}
 else if(c.h||c.fx==='buff'){ally=t;msg=c.h?'Escolha um espaço. '+((reach(c)||[24,62].includes(c.id)||c.id===63&&game.affinity(c)===2||c.id===30&&cards[pl.land]?.el===3)?'Pode atacar de trás.':'Ataca pela frente.'):'Escolha um aliado.'}
 else{enemy=t;msg='Escolha um alvo. '+c.desc}
 if(!pl.cycled&&pl.deck.length)cycle=btn('Ciclar','action(3)','secondary','title="Descartar esta carta e comprar outra"')
 }else{
 ally=game.moves(i);enemy=game.attacks(i);
 msg=(enemy.length?'Ataque um alvo dourado.':!u.ready?'Unidade em repouso.':'Avance para atacar.')+(ally.length?' Mova para um espaço azul.':'')
 }
 return {c,ally,enemy,hand,msg,direct,cycle,i}
}
function action(kind,j){
 if(!game||!sel||game.state.active||game.state.over)return;
 const cue=prepareCue(kind,sel.i,j);
 let n=game.state.log.length;if(![game.play,game.attack,game.move,game.cycle][kind](sel.i,j))return;
 sel=null;board();showCue(cue);feedback(n);if(game.state.over)finish()
}
function feedback(n){
 let info=game.state.log.slice(n).join(' '),rx=info.includes('Reação!'),crit=info.includes('Crítico!');
 if(rx||crit){tone(rx?[330,660,990,1320]:[620,932],.1);toast((crit?'Crítico +2 ':'')+(rx?'Reação +2':''))}
 else if(info.includes('✦ Confluência'))toast('✦ Confluência ativa');else tone(info.includes('→')?[144,90]:[330,440]);
 let el=$('.latest');if(el)el.classList.add('logPulse')
}
function pass(){if(!game||game.state.active||game.state.over)return;sel=null;game.next();board();if(game.state.over)return finish();timer=setTimeout(aiTurn,530)}
function aiTurn(){
 if(!game||game.state.over||!game.state.active)return;
 let n=game.state.log.length;
 let cue;
 if(game.bot((k,i,j)=>{cue=prepareCue(k,i,j)})){board();showCue(cue);feedback(n);if(game.state.over)return finish();timer=setTimeout(aiTurn,700)}
 else{game.next();board();if(game.state.over)return finish();tone([392,523]);toast('Seu turno')}
}
function bonusMet(){let p=game.p[0];return [p.crit>=2,p.reactions>0,p.land!=null,p.hp>=15,p.field.filter(Boolean).length>=2,p.reactions>=2,p.field.filter(Boolean).length>=3,p.hp>=10,p.land!=null,p.crit>=3,p.reactions>=1,p.field.filter(Boolean).length>=2][foe]}
function finish(){
 let won=game.state.win===0,bonus=bossFight&&bonusMet(),money=won&&practiceId==null?(bossFight?(bonus?90:60):30):0,pl=game.p[0];
 save.coin+=money;if(won&&bossFight){save.won=Math.max(save.won,foe+1);region=Math.min(save.won,regions.length-1)}persist();
 tone(won?[392,494,587,784,988]:[349,294,220,147],.16);
 modal('<div class="eyebrow gold">'+game.state.round+' RODADAS</div><h2>'+pixel(won?'Vitória':'Derrota',24)+'</h2><p>'+pl.crit+' críticos • '+pl.reactions+' reações</p>'+(practiceId!=null?'<p>Treino de '+cards[practiceId].name+' concluído. Sem recompensa.</p>':won?'<h3>Recompensa '+coin(money)+'</h3>'+(bossFight?'<p>'+(bonus?'Objetivo cumprido! ':'Objetivo pendente • ')+quests[foe]+'.</p>'+(foe===3?'<p>As quatro chaves estão reunidas. Duas novas ilhas surgiram no horizonte.</p>':foe===5?'<p>Rota dos Mitos liberada! Visite Neópolis.</p>':foe===11?'<p>Você reuniu as doze ilhas de Lumera!</p>':''):''):'<p>Use '+elements[counter(foe)]+' para causar críticos contra '+elements[schools[foe]]+'.</p>')+btn(bossFight?'Voltar ao mapa':page===2?'Voltar à coleção':'Voltar aos duelos','leave()','cta')+btn('Revanche','rematch()','secondary'),'result')
}
function rematch(){pop.close();if(bossFight)region=foe;begin(bossFight,usingDraft,practiceId)}
function inspectUnit(id,mark,stage=null){let c=cards[id];modal('<div class="detail">'+card(id,'closePop()')+'<div><small>'+(c.origin?elements[c.origin]:elements[c.el])+' • '+rare[c.rar]+'</small><h2>'+c.name+'</h2>'+(c.desc?'<p>'+c.desc+'</p>':'')+(mark!=null?'<p>Marca de '+marks[mark]+'.</p>':'')+'</div></div>'+passiveBox(c,stage),'manual')}
function board(){
 let scrollX=$('.hand')?.scrollLeft||0;
 let {p,state:s}=game,pl=p[0],v=selection(),last=s.log.slice(-2);
 function fighter(side){
 let a=p[side],can=!!side&&v.enemy.includes(-1);
 return '<div id="leader'+side+'" class="fighter '+(s.active===side?'turn':'')+'">'+btn(art(side?faces[foe]:57)+'<div><strong>'+(side?bosses[foe].split(',')[0]:'Você')+'</strong><div class="hp">'+icon('life',15,'#ff6982')+Math.max(0,a.hp)+' / '+s.config.life+'</div><div class="bar"><i style="width:'+Math.max(0,a.hp/s.config.life*100)+'%"></i></div></div>',can?'action(1,-1)':'pile('+side+')','hero '+(can?'target':''),'title="'+(can?'Atacar líder':'Ver descarte')+'"')+
 '<div class="mana" title="Energia">'+icon('bolt',16,'#7ddaff')+a.mana+' / '+(a.limit||0)+'<span class="gems">'+Array.from({length:a.limit||0},(_,i)=>'<i class="'+(i<a.mana?'lit':'')+'"></i>').join('')+'</span></div>'+btn(icon('deck',16)+a.deck.length+' <span>Descarte '+a.grave.length+'</span>','pile('+side+')','pile','title="Deck e descarte"')+'</div>'
 }
 function land(side){
   const id=p[side].land,c=cards[id],place=!side&&v.direct&&v.c.type==='Terreno';
   const label=place?(c?'Substituir':'Encaixar'):c?c.tag:'Terreno';
   const face=place?v.c:c;
   const contents=face?'<span class="landFrame">'+art(face.id)+'</span><b>'+face.name+'</b>':icon('land',30);
   return btn(contents+'<small>'+label+'</small>',place?'action(0,-1)':c?'inspectUnit('+id+')':'guide()',
    'terrain '+(place?'dropLand':c?'equipped':'vacant'),'id="land'+side+'" style="--el:'+colors[face?.el??4]+'" title="'+(place?label+' '+face.name:c?passiveLabel(c):'Guia de terrenos')+'"')
 }
 function unit(side,i){
 let player=p[side],u=player.field[i],c=cards[u?.id],can=(side?v.enemy:v.ally).includes(i),fromHand=v.hand,ready=!side&&!s.active&&game.attacks(i).length,selected=!side&&!fromHand&&sel?.i===i;
 let fn=can?'action('+(fromHand?0:side?1:2)+','+i+')':!u?'':side||s.active?'inspectUnit('+u.id+','+u.mark+','+(u.dual?2:1)+')':'choice(1,'+i+')';
 let attrs='id="cell'+side+'-'+i+'" style="--el:'+colors[c?.origin??c?.el??4]+'" ';
 let cls='slot '+(can?(side?'target':'place'):selected?'chosen':ready?'ready':'');
 if(!c)return btn(socket(i<3,can),fn,cls+' empty',attrs+'aria-label="Espaço '+(i<3?'da frente':'de trás')+' '+(i%3+1)+'" '+(!can?'disabled':''));
 let d=can&&side?game.preview(v.c,fromHand?v.c.fx==='bolt'?2:4:game.atk(pl,pl.field[v.i]),u):null;
 return btn('<span class="portrait">'+art(u.id)+'</span><span class="brackets"></span>'+ '<span class="unitEl">'+icon(c.el,16)+(c.alt!=null?icon(c.alt,15):'')+'</span>'+(u.mark!=null?'<span class="mark" title="Marca de '+marks[u.mark]+'">'+icon(u.mark,15)+'</span>':'')+unitStatus(u)+'<span class="unitName '+(u.dual?'dual':'')+'">'+(u.dual?'✦ ':'')+c.name+'</span><span class="numbers"><b>'+icon('sword',12)+' '+game.atk(player,u)+'</b><b>'+icon('life',12)+' '+u.hp+'</b></span>'+(d?'<span class="damage">−'+d.n+(d.crit?' CRÍT':'')+(d.react?' REAÇÃO':'')+(d.revive?' ↻':'')+(d.blocked?' ◈':'')+'</span>':''),fn,cls,attrs+'title="'+c.name+' • '+passiveLabel(c)+(u.mark!=null?' Marca de '+marks[u.mark]:'')+'"')
 }
 function row(side,back){return '<div class="line"><small>'+(back?'Trás':'Frente')+'</small>'+[0,1,2].map(n=>unit(side,n+3*back)).join('')+'</div>'}
 function half(side){return '<div id="half'+side+'" class="half team'+side+'">'+scene(side,p[side].land)+fighter(side)+'<div class="lanes">'+row(side,side)+row(side,1-side)+'</div>'+land(side)+'</div>'}
 app.innerHTML='<main class="battle"><div class="battleHead">'+btn('‹ Sair','surrender()','secondary')+'<b>'+s.config.name+' • Rodada '+s.round+'</b><div class="objective">'+(bossFight?(bonusMet()?icon('tick',14,'#8aea9e'):icon('star',14,'#ffcd75'))+quests[foe]:practiceId!=null?'Treino • '+cards[practiceId].name:usingDraft?'Draft elemental':'Duelo livre')+'</div>'+btn('Histórico','historyBox()','secondary')+utilities()+'</div><div class="board">'+half(1)+'<div class="divider"><b>'+icon('sword',15)+(s.active?'Turno rival':'Seu turno')+'</b><div class="latest" role="status">'+last.join('　')+'</div></div>'+half(0)+'</div><div class="consoleBar"><div class="commands">'+inspectStrip(v)+'<div class="tip">'+v.msg+'</div></div><div class="actionBar">'+v.cycle+(v.direct?btn('Jogar','action(0,-1)','cta'):'')+(sel?btn('×','sel=null;board()','secondary','aria-label="Cancelar seleção"'):'')+btn(s.active?'Aguarde':'Fim do turno','pass()','cta',s.active?'disabled':'')+'</div></div><div class="hand" aria-label="Sua mão">'+pl.hand.map((id,i)=>card(id,'choice(0,'+i+')',sel?.k===0&&sel.i===i?'chosen':!s.active&&game.targets(i).length?(game.affinity(cards[id])===2?'playable charged':'playable'):'dark','',game.cost(cards[id],pl))).join('')+'</div></main>';$('.hand').scrollLeft=scrollX;
}
pop.addEventListener('cancel',ev=>{if(pop.classList.contains('result')){ev.preventDefault();leave()}});
pop.addEventListener('click',ev=>{if(ev.target===pop){let r=pop.getBoundingClientRect();if(ev.clientX<r.left||ev.clientX>r.right||ev.clientY<r.top||ev.clientY>r.bottom)closePop()}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!pop.open&&game&&sel){sel=null;board()}});
render();

