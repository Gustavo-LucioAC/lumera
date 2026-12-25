// Free practice uses a temporary deck and never changes the player's collection.
let practiceId=null;
function trainingDeck(id,m){
  const c=cards[id];
  if(!c.fusion){
    const pool=base(c.el===4?0:c.el);
    const picked=[id,...[...pool.slice(0,2),pool[9],...pool.slice(2,9)].filter(n=>n!==id)].slice(0,10);
    return Array.from({length:m+2},()=>picked).flat()
  }
  return Array.from({length:m+2},()=>[id,base(c.el)[0],base(c.alt)[0],base(c.el)[9],base(c.alt)[9],base(c.el)[1],base(c.alt)[2],base(c.alt)[8],base(c.el)[3],base(c.alt)[5]]).flat()
}
function prepareTraining(pl,id){
  const c=cards[id],pool=pl.hand.concat(pl.deck);
  const fixed=c.fusion?[id,base(c.el)[0],base(c.alt)[9]]:trainingDeck(id,0).slice(0,3);
  for(const key of fixed)pool.splice(pool.indexOf(key),1);
  pl.hand=fixed.concat(pool.splice(0,2));pl.deck=pool
}
function trainingMenu(){
  modal('<div class="eyebrow gold">Treino livre</div><h2>Escolha uma híbrida</h2>'+
    '<p>Você recebe um deck temporário e começa com a híbrida e duas cartas para ativar a Confluência. O treino não gasta cartas nem rende moedas.</p>'+
    cards.filter(c=>c.fusion).map(c=>btn(art(c.id)+'<span><b>'+c.name+'</b><small>'+c.passive+'</small></span>'+icon(c.el)+icon(c.alt),'previewTraining('+c.id+')','choice tryRow')).join(''),'manual')
}
function previewTraining(id){
  const c=cards[id];
  if(!c.fusion){
    modal('<div class="eyebrow gold">Treino • '+modes[save.m].name+'</div><h2>'+c.name+'</h2>'+passiveBox(c)+
     '<p>Você começa com esta carta na mão e um deck temporário de '+elements[c.el===4?0:c.el]+'. Treine contra '+bosses[rival].split(',')[0]+' sem gastar moedas nem alterar a coleção.</p>'+btn('Começar treino','practice('+id+')','cta'),'manual');
    return
  }
  modal('<div class="eyebrow gold">Treino • '+modes[save.m].name+'</div><h2>'+c.name+'</h2>'+
    passiveBox(c)+'<p>Comece com '+cards[base(c.el)[0]].name+' e '+cards[base(c.alt)[9]].name+'. Mantenha os dois em campo e invoque '+c.name+' para ativar a Confluência.</p>'+
    '<p>Você enfrenta '+bosses[rival].split(',')[0]+' com um deck temporário. Sem custo ou recompensa.</p>'+
    btn('Começar treino','practice('+id+')','cta')+btn('Ver outras híbridas','trainingMenu()','secondary'),'manual')
}
function practice(id){closePop();begin(false,false,id)}
function passiveLabel(c){
  return [c.desc,c.passive+' — '+c.effect,c.fusion?'Confluência — '+c.fusion:''].filter(Boolean).join(' • ')
}
function passiveBox(c,stage=null){
  const fusion=c.fusion?'<section class="fusionBox '+(stage===2?'lit':'')+'"><b>'+icon(c.el,17)+icon(c.alt,17)+' Confluência'+
     (stage==null?'':stage===2?' ativa':stage===1?' inativa':' bloqueada')+'</b><p>'+c.fusion+'</p>'+
     '<small>Exige '+elements[c.el]+' e '+elements[c.alt]+(c.origin?' ou uma unidade e um terreno de '+elements[c.origin]:'')+' antes da invocação. O bônus permanece se um dos elementos sair.</small></section>':'';
  return '<section class="passiveBox"><b>✦ '+c.passive+'</b><p>'+c.effect+'</p></section>'+fusion
}
function inspectSelection(){
  const v=selection();
  if(!v.c)return;
  const u=v.hand?null:game.p[0].field[v.i];
  inspectUnit(v.c.id,u?.mark,v.hand?game.affinity(v.c):u?.dual?2:1)
}
function inspectStrip(v){
  if(!v.c)return '';
  const c=v.c,stage=v.hand?game.affinity(c):game.p[0].field[v.i].dual?2:1;
  const status=c.fusion?'<strong class="fusionStatus">'+(stage===2?'✦ Confluência '+(v.hand?'pronta':'ativa'):stage===1?(v.hand?'1 de 2 elementos':'Sem Confluência'):'Falta um elemento')+'</strong>':'';
  return btn('<b>✦ '+c.passive+'</b><span>'+c.effect+'</span>'+status+'<em>Detalhes ›</em>','inspectSelection()','effectStrip','title="'+passiveLabel(c)+'"')
}
function effectNotes(ids){
  return '<details class="effectNotes"><summary>Ver passivas das cartas</summary>'+ids.map(id=>{
    const c=cards[id];return '<p><b>'+c.name+' · '+c.passive+'</b> '+c.effect+(c.fusion?' <b>Confluência</b> '+c.fusion:'')+'</p>'
  }).join('')+'</details>'
}

