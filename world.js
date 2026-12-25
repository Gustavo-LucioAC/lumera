// O índice de região segue a campanha. O índice 4 dos elementos continua reservado às neutras.
function counter(i){return schools.find(e=>advantage(e,{el:schools[i]}))}
const coordinates=[[17,71],[18,25],[50,30],[49,77],[82,70],[81,23]];
function campaign(){
 const path='M170 710 C30 560 60 350 180 250 S420 65 500 300 S330 750 490 770 S750 880 820 700 S990 360 810 230';
 const chapter=region>=6?1:0,offset=chapter*6;
 const islands=regions.slice(offset,offset+6).map((n,slot)=>{
   const i=offset+slot;
   const el=schools[i],locked=i>save.won,done=i<save.won,[x,y]=coordinates[slot];
   const dur=[5200,6800,5900,7100,6300,5700][slot];
   const style='left:'+x+'%;top:'+y+'%;--el:'+colors[el]+';--island:var(--isle'+i+');--period:'+dur+'ms;--phase:-'+((Date.now()+i*1331)%dur)+'ms';
   const tag='<span class="islandTag">'+icon(locked?'lock':done?'tick':el,17)+n+'</span>';
   return '<div class="anchor" style="'+style+'">'+btn('<span class="terrainArt"></span>'+tag,'choose('+i+')','island '+(locked?'sealed':''),'aria-pressed="'+(region===i)+'" aria-label="'+n+(locked?', bloqueada':done?', concluída':'')+'"')+'</div>'
 }).join('');
 const chart='<div class="archipelago"><svg class="trail" viewBox="0 0 1000 1000" preserveAspectRatio="none" aria-hidden="true"><path d="'+path+'" vector-effect="non-scaling-stroke"/></svg>'+islands+
   Array.from({length:36},(_,i)=>'<i class="spark" style="left:'+((i*47)%99)+'%;top:'+((i*21.7)%97)+'%;animation-delay:-'+(i*.352)+'s"></i>').join('')+'</div>';
 const progress=regions.slice(offset,offset+6).map((n,i)=>'<i class="'+(i+offset<save.won?'done':'')+'"></i>').join('');
 return '<main class="map atlas act'+chapter+'">'+atlasTabs(chapter)+chart+'<aside class="chapter"><div class="eyebrow gold">Campanha <i class="ruler"></i></div><h1>'+pixel(chapter?'Rota dos Mitos':'Ilhas Partidas',24)+'</h1><div class="progress">'+progress+'<span>'+Math.max(0,Math.min(6,save.won-offset))+'/6 regiões</span></div><div id="mission">'+regionBox()+'</div></aside>'+
 atlasFooter(chapter)+'</main>'
}
function choose(i){
 if(i<0||i>=regions.length)return;
 const oldChapter=region>=6;
 tone();region=i;
 if(oldChapter!==(region>=6)){render();return}
 // Mantenha o céu e as ilhas em movimento durante a troca de missão.
 app.querySelectorAll('.island').forEach((b,j)=>b.setAttribute('aria-pressed',i===j+(i>=6?6:0)));
 $('#mission').innerHTML=regionBox();
 const tab=app.querySelector?.('.atlasTabs [aria-pressed=true]');
 if(tab)tab.setAttribute('onclick','choose('+i+')')
}

const packs=['Fogo','Água','Terra','Vento','Confluência','Gelo','Magma'];
const themes=['Asas solares','Maré da lua','Guardiões do vale','Ventos do alto','Encontro dos astros','Aurora polar','Coração da forja'];
const packText=['Ataques rápidos e dano direto.','Cura e controle das marcas de Umidade.','Defesa e crescimento na linha de frente.','Mobilidade e ataques de longo alcance.','Terrenos, cartas neutras e as doze híbridas.','Espalhe Geada e recupere a vida das suas unidades.','Aplique Lava e pressione adversários feridos.'];
packs.push(...elements.slice(7));
themes.push('Engrenagens','Fios do destino','Coroa solar','Reino dos mortos','Olimpo','Mar de estrelas');
packText.push('Monte uma linha de defesa com barreiras de metal.','Reserve energia e recupere unidades do descarte.','Remova marcas e restaure a vida da sua equipe.','Drene a vida rival e use o poder do descarte.','Marque inimigos com Carga e encadeie descargas.','Combine elementos e alterne poderes a cada rodada.');
let packIndex=0;
function packPool(i){
 return cards.filter(c=>i===4?(c.type==='Terreno'||c.el===4||c.fusion):((c.el===i&&c.alt==null)||c.origin===i))
}
function selectPack(i){packIndex=i;render();app.querySelector?.('.shelf [aria-pressed=true]')?.focus({preventScroll:true})}
function wrapper(i){
 return '<span aria-hidden="true" class="wrapper" style="--ink:'+colors[i]+';'+(i>=7?'--covers:var(--mythPacks);--layout:300% 200%;--cover:'+((i-7)%3*50)+'% '+(i>=10?100:0):'--cover:'+(i%4*100/3)+'% '+(i>=4?100:0))+'%"><span class="seal top"></span><span class="print"><span class="stamp">'+pixel('Lumera',21)+'</span><span class="edition"><i>'+icon(i,22)+'</i><b>'+packs[i]+'</b><small>5 CARTAS</small></span></span><span class="seal bottom"></span></span>'
}
function shop(){
 const i=packIndex,prev=(i+packs.length-1)%packs.length,next=(i+1)%packs.length,pool=packPool(i),known=pool.filter(c=>save.owned[c.id]).length;
 const pick=(e,cls)=>btn(wrapper(e),'selectPack('+e+')','sample '+cls,'aria-label="Pacote de '+packs[e]+'"');
 const tabs=packs.map((s,e)=>btn(icon(e,20)+'<span>'+s+'</span>','selectPack('+e+')','','aria-label="'+s+'" aria-pressed="'+(i===e)+'" style="--ink:'+colors[e]+'"')).join('');
 return '<section class="bazaar" style="--ink:'+colors[i]+'"><div class="eyebrow gold">Loja de pacotes <i class="ruler"></i></div><div class="shelf">'+tabs+'</div>'+
   '<div class="showcase"><div class="displayCase">'+pick(prev,'leftPack')+pick(next,'rightPack')+'<div class="heroPack">'+wrapper(i)+'</div>'+
   btn('‹','selectPack('+prev+')','slide prev','aria-label="Pacote anterior"')+btn('›','selectPack('+next+')','slide next','aria-label="Próximo pacote"')+'</div>'+
   '<div class="panel purchase"><div class="eyebrow">'+icon(i,21)+themes[i]+'</div><h2>'+packs[i]+'</h2><p>'+packText[i]+'</p>'+
   '<div class="packInfo"><b>'+icon('deck',17)+' 5 cartas</b><b>'+icon('star',17,'#ffe893')+' 1 rara ou épica garantida</b><small>Cada cópia além da terceira rende 10 moedas.</small></div>'+
   '<div class="row"><span>Na coleção</span><small>'+known+' / '+pool.length+' cartas</small></div><div class="meter"><i style="width:'+100*known/pool.length+'%"></i></div>'+
   btn('Abrir pacote '+coin(100),'buy('+i+')','cta',save.coin<100?'disabled':'')+
   (save.coin<100?btn('Ganhar moedas em duelo ›','go(1)','earn'):'')+'</div></div></section>'
}
function buy(i){
 if(pop.open||save.coin<100||!packs[i])return;
 const pool=packPool(i),drops=[];
 let refund=0;
 save.coin-=100;
 for(let k=0;k<5;k++){
   let eligible=pool.filter(c=>k||c.rar>0);
   const fresh=eligible.filter(c=>save.owned[c.id]<3);
   if(fresh.length&&(k===0||Math.random()<.6))eligible=fresh;
   const c=eligible[Math.floor(Math.random()*eligible.length)],dup=save.owned[c.id]>=3;
   if(dup)refund+=10;else save.owned[c.id]++;
   drops.push({c,dup})
 }
 // O recibo já está salvo quando a animação começa. Fechar ou pular é seguro.
 save.coin+=refund;persist();render();tone();
 revealPack(i,shuffle(drops,Math.random),refund)
}
function revealPack(i,drops,refund){
 const pieces=Array.from({length:24},(_,k)=>'<i style="--angle:'+k*15+'deg;--reach:'+(98+(k*61)%155)+'px"></i>').join('');
 const art=wrapper(i);
 const opening='<div class="opening" aria-hidden="true"><div class="rip"><div class="lid">'+art+'</div><div class="pouch">'+art+'</div></div><div class="flash"></div><div class="confetti">'+pieces+'</div></div>';
 const prizes=drops.map(({c,dup},k)=>{
   const badge=dup?'<span class="copies">+10 '+icon('coin',12)+'</span>':'';
   return '<div class="prize" style="--rarity:'+['#c9d8ef','#71d9ff','#ef9cff'][c.rar]+';--wait:'+(1080+k*220)+'ms;--from:'+((2-k)*105)+'%"><div class="flip"><div class="reverse"></div>'+card(c.id,'prizeInfo('+c.id+')','',badge)+'</div><small>'+rare[c.rar]+'</small></div>'
 }).join('');
 const receipt='<div class="receipt"><p>Cartas adicionadas à coleção.'+(refund?' Reembolso de '+coin(refund)+'.':'')+'</p><div class="receiptActions">'+btn('Ver coleção','go(2)','secondary')+
   (save.coin>=100?btn('Abrir outro '+coin(100),'closePop();buy('+i+')','cta'):'')+'</div></div>';
 modal('<div class="unpack" style="--ink:'+colors[i]+'">'+opening+btn('Pular ›','skipReveal()','skipReveal')+'<div class="receiptTitle"><div class="eyebrow">'+icon(i,18)+packs[i]+'</div><h2>Pacote aberto</h2></div><div class="prizes">'+prizes+'</div><div id="prizeInfo" aria-live="polite"></div>'+receipt+'</div>','reveal')
}
function skipReveal(){pop.classList.add('skip')}


function prizeInfo(id){
 const c=cards[id],box=$('#prizeInfo');
 box.innerHTML=box.dataset.id===String(id)?'':'<h3>'+c.name+'</h3>'+(c.desc?'<p>'+c.desc+'</p>':'')+passiveBox(c);
 box.dataset.id=box.innerHTML?String(id):'';
 if(box.innerHTML)box.scrollIntoView({block:'nearest'})
}
