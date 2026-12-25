const $=s=>document.querySelector(s),app=$('#app'),pop=$('#pop');
const regions=['Forja Rubra','Fontes de Lira','Bosque Antigo','Torre do Céu','Palácio Nival','Cidadela'],bosses=['Kael, o Incandescente','Neris, o Guardião','Orun, o Eterno','Lyra, a Tecelã','Iska, a Rainha Polar','Caldera, a Fundidora'],faces=[3,12,23,28,68,80],quests=['Cause 2 críticos','Ative uma reação','Vença com terreno ativo','Termine com 15 PV ou mais','Vença com 2 unidades','Ative 2 reações'],stories=['A forja voltou a arder. Derrote Kael para abrir o caminho até as fontes.','Neris guarda as águas que sustentam as ilhas. Recupere a segunda chave.','Orun prendeu a terceira chave entre as raízes da árvore mais antiga.','Lyra rompeu os laços entre as ilhas. Reúna as quatro chaves e restaure o céu.','Água e Vento ergueram o Palácio Nival. Desafie Iska para atravessar o gelo.','Fogo e Terra alimentam a forja de Caldera. Vença a rainha e abra a rota dos mitos.'];
regions.push('Neópolis','Meridiano','Heliópolis','Necrópole','Fulgor','Zênite');
bosses.push('Hefesto, o Artífice','Cronos, o Eterno','Rá, o Sol Vivo','Hades, o Regente','Zeus, o Trovejante','Urano, o Céu');
faces.push(94,143,191,239,287,335);
quests.push('Vença com 3 unidades','Termine com 10 PV','Vença com terreno ativo','Cause 3 críticos','Ative uma reação','Termine com 2 unidades');
stories.push('Hefesto desperta os guardiões de bronze. Rompa as barreiras da cidade mecânica.','O relógio de Cronos parou entre duas eras. Recupere a hora perdida.','Os portões de Rá só se abrem ao meio-dia. Resista à luz do disco solar.','Hades cobra uma lembrança de cada viajante. Vença antes que o descarte o fortaleça.','Zeus lançou uma tempestade sobre a passagem celeste. Atravesse os raios.','Urano guarda o mapa das constelações. Reúna os dois arquipélagos sob o mesmo céu.');
let save={coin:150,won:0,sound:true,m:0,deck:1,custom:[[],[]],owned:cards.map(c=>c.id<32||c.id<52&&(c.id>=48||c.id%4===0)?3:c.id>=56&&c.id<60?1:0)};
const starterOwned=save.owned;
for(const e of schools.slice(4))for(const id of base(e))starterOwned[id]=3;
try{save={...save,...JSON.parse(localStorage.lumera1||localStorage.lumeraPreview2||'{}')}}catch{}
save.owned=starterOwned.map((n,i)=>save.owned?.[i]??n);
function persist(){try{localStorage.lumera1=JSON.stringify(save)}catch{toast('O navegador bloqueou o salvamento local.')}}
let page=0,region=Math.min(save.won,regions.length-1),rival=0,filter=-1,ctx,timeout;
function tone(seq=[480,630],duration=.07){
 if(!save.sound)return;try{ctx??=new AudioContext();if(ctx.state==='suspended')ctx.resume();
 seq.forEach((hz,i)=>{let o=ctx.createOscillator(),v=ctx.createGain(),t=ctx.currentTime+i*duration;o.type='triangle';o.frequency.value=hz;v.gain.setValueAtTime(.085,t);v.gain.exponentialRampToValueAtTime(.001,t+duration*1.7);o.connect(v).connect(ctx.destination);o.start(t);o.stop(t+duration*2)})}catch{}
}
function toast(s){clearTimeout(timeout);$('#toast').innerHTML=s;$('#toast').className='show';timeout=setTimeout(()=>$('#toast').className='',2800)}
function btn(s,fn,cls='',attrs=''){return '<button class="'+cls+'" onclick="'+fn+'" '+attrs+'>'+s+'</button>'}
function modal(body,cls=''){pop.className=cls;pop.innerHTML=btn('×','closePop()','close','aria-label="Fechar"')+body;if(!pop.open)pop.showModal();pop.scrollTop=0}
function closePop(){if(pop.open&&pop.classList.contains("result"))return leave();pop.close()}
const art=(id,cls='')=>id>=88?'<span class="art '+cls+'" style="background-image:var(--myth'+cards[id].sheet+');background-size:800% 600%;background-position:'+cards[id].slot*100/7+'% '+cards[id].row*20+'%"></span>':id>=64?'<span class="art '+cls+'" style="background-image:var(--extra);background-size:600% 400%;background-position:'+((id-64)%6*20)+'% '+(Math.floor((id-64)/6)*100/3)+'%"></span>':'<span class="art '+cls+'" style="background-position:'+(id%8*100/7)+'% '+((id>>3)*100/7)+'%"></span>';
const coin=n=>'<span class="money">'+icon('coin',18)+n+'</span>';
const deckTitle=['Chamas de Kael','Maré Azul','Raízes Ancestrais','Céu Violeta','Meu deck','Aurora Polar','Coração de Lava','Forja Digital','Fios do Destino','Disco Solar','Submundo','Céu Trovejante','Via Láctea'];
function deckList(e=save.deck){return e===4?save.custom[save.m]:starter(e,save.m)}
function audioToggle(){save.sound=!save.sound;persist();tone();$('#sound').innerHTML=icon(save.sound?'sound':'mute',21);$('#sound').title=save.sound?'Silenciar':'Ativar som'}
function utilities(){return btn(icon(save.sound?'sound':'mute',21),'audioToggle()','util','id="sound" aria-label="Som" title="'+(save.sound?'Silenciar':'Ativar som')+'"')+btn(icon('book',21),'guide()','util','aria-label="Guia" title="Guia de jogo"')}
function header(){return '<header><div class="brand">'+logo+'</div><nav>'+['Campanha','Duelo','Coleção','Loja'].map((n,i)=>btn(icon(['map','sword','deck','bag'][i],22)+n,'go('+i+')',page===i?'on':'')).join('')+'</nav><div class="tools">'+coin(save.coin)+utilities()+'</div></header>'}
function go(i){page=i;closePop();tone();render()}
function render(){
 app.innerHTML=header()+(page===0?campaign():'<main class="sub">'+[null,duel,collection,shop][page]()+'</main>')
}
function regionBox(){
 let i=region,locked=i>save.won;
 return '<section class="panel quest"><div class="eyebrow" style="color:'+colors[schools[i]]+'">'+icon(schools[i],20)+' '+elements[schools[i]]+' • '+String(i+1).padStart(2,'0')+weakness(i)+'</div><h2>'+regions[i]+'</h2><div class="boss">'+art(faces[i])+'<div><small>CHEFE</small><strong>'+bosses[i]+'</strong></div></div><p>'+stories[i]+'</p><div class="loot"><div>'+icon('flag',16,'#ffda83')+'Vitória'+coin(60)+'</div><div>'+icon('star',16,'#ffda83')+quests[i]+coin(30)+'</div></div>'+
 (locked?'<div class="hint">'+icon('lock',16)+' Vença em '+regions[i-1]+' para liberar.</div>'+btn('Duelo livre contra '+bosses[i].split(',')[0],'rival='+i+';go(1)','secondary')+btn('Ir à região atual','choose('+save.won+')','cta'):deckButton()+btn(icon('sword',22)+(i<save.won?'Jogar novamente':'Iniciar batalha'),'begin(true)','cta'))+'</section>'
}
function deckButton(){return btn(icon(save.deck,23)+'<span>'+deckTitle[save.deck]+'</span><small>'+modes[save.m].name+'</small>'+icon('down',14),'selectDeck()','deckSelect','title="Escolher deck e modo"')}
function switchMode(m){save.m=m;if(deckList().length<modes[m].min)save.deck=1;persist();render();if(pop.open)selectDeck()}
function modeTabs(){return '<div class="tabs">'+modes.map((m,i)=>btn(m.name+' • '+m.life+' PV','switchMode('+i+')',save.m===i?'on':'')).join('')+'</div>'}
function selectDeck(){
 let m=modes[save.m];modal('<h2>Deck e modo</h2>'+modeTabs()+'<p>Mínimo de '+m.min+' cartas. Até '+m.cap+' de energia. Meta de '+m.time+'.</p>'+deckTitle.map((s,i)=>btn(icon(i,24)+s+'<small>'+deckList(i).length+' cartas</small>'+(save.deck===i?icon('tick',16):''),'pickDeck('+i+')','choice '+(i===save.deck?'on':''))).join('')+btn('Editar meu deck','go(2)','secondary'))
}
function pickDeck(i){if(deckList(i).length<modes[save.m].min){go(2);toast('Complete o deck para selecioná-lo.');return}save.deck=i;persist();closePop();render();tone()}
function duel(){
 return '<section class="panel arena"><div class="eyebrow gold">DUELO LIVRE</div><h2>Escolha o oponente</h2><div class="rivals">'+faces.map((id,i)=>btn(art(id)+'<b>'+bosses[i].split(',')[0]+'</b>'+icon(schools[i],20),'rival='+i+';render()','rival '+(i===rival?'on':''))).join('')+'</div><p>Enfrente um deck de '+elements[schools[rival]]+' sem terreno inicial. Ganhe '+coin(30)+' por vitória.</p>'+deckButton()+btn(icon('sword',23)+'Iniciar duelo','begin(false)','cta')+btn('Draft elemental','draftStart()','secondary draftBtn','title="Escolha 10 cartas para um deck temporário"')+btn('✦ Treinar com híbridas','trainingMenu()','trainingBtn')+'</section>'
}
function card(id,fn='',cls='',extra='',price){
 let c=cards[id];if(c.fusion)cls+=' hybrid';
 return btn('<div class="pic">'+cardWindow(id)+'<b class="cost">'+(price??c.cost)+'</b><span class="element">'+icon(c.el,18)+(c.alt!=null?icon(c.alt,16):'')+'</span><span class="rar">'+(c.h?'':icon(c.type==='Terreno'?'land':'bolt',11))+['◆','◆◆','◆◆◆'][c.rar]+'</span></div><strong>'+c.name+'</strong><small>'+c.tag+'</small>'+(c.h?'<div class="stats">'+icon('sword',14,'#ffcd7a')+c.a+icon('life',14,'#ff7689')+c.h+'</div>':'<div class="stats">'+c.type+'</div>')+'<span class="talent">✦ '+c.passive+'</span>'+extra,fn,'card '+cls,'style="--el:'+colors[c.el]+'" title="'+[c.name,c.type,rare[c.rar],passiveLabel(c)].join(' • ')+'"')
}
function counts(id){return save.custom[save.m].filter(n=>n===id).length}
function collection(){
 let list=save.custom[save.m],min=modes[save.m].min;
 return '<div class="library"><div><div class="row"><h2>Coleção</h2><small>'+save.owned.filter(Boolean).length+' / '+cards.length+' cartas</small></div>'+catalogTools()+'</div>'+
 '<section class="panel edit"><h3>Meu deck <small>'+list.length+' / '+min+' mín.</small></h3>'+modeTabs()+'<p>Escolha uma carta ou copie um deck para começar. Até 3 cópias por carta.</p><div class="row">'+btn('Copiar deck','copyMenu()','secondary')+btn('Limpar','clearMenu()','secondary')+'</div><div class="deckRows">'+[...new Set(list)].sort((a,b)=>cards[a].cost-cards[b].cost).map(id=>'<div>'+art(id)+cards[id].name+btn('−','edit('+id+',-1)')+counts(id)+btn('+','edit('+id+',1)')+'</div>').join('')+'</div>'+btn('Usar deck','useCustom()','cta',list.length<min?'disabled':'')+'</section></div>'
}
function copyMenu(){modal('<h2>Substituir meu deck</h2><p>Escolha uma base para o modo '+modes[save.m].name+'.</p>'+schools.map(i=>btn(icon(i,22)+deckTitle[i],'replaceDeck('+i+')','choice')).join(''))}
function replaceDeck(i){if(i===4&&save.deck===4)save.deck=1;save.custom[save.m]=i===4?[]:starter(i,save.m);persist();closePop();render()}
function clearMenu(){modal('<h2>Limpar meu deck?</h2><p>Suas cartas continuam na coleção.</p>'+btn('Limpar deck','replaceDeck(4)','cta'))}
function useCustom(){save.deck=4;persist();go(0);toast('Deck selecionado • '+modes[save.m].name)}
function edit(id,n){let list=save.custom[save.m];if(n>0){if(counts(id)>=Math.min(3,save.owned[id]))return toast('Limite de cópias atingido.');list.push(id)}else if(list.includes(id))list.splice(list.indexOf(id),1);
 if(save.deck===4&&list.length<modes[save.m].min)save.deck=1;let y=$('.deckRows').scrollTop;persist();closePop();render();$('.deckRows').scrollTop=y;tone()}
function detail(id){
 let c=cards[id];modal('<div class="detail">'+card(id,'closePop()')+'<div><small>'+c.type+' • '+rare[c.rar]+(c.origin?' • '+elements[c.origin]:'')+'</small><h2>'+c.name+'</h2>'+(c.desc?'<p>'+c.desc+'</p>':'')+'<p>'+save.owned[id]+' na coleção • '+counts(id)+' no deck</p></div></div>'+passiveBox(c)+btn('Testar em duelo','previewTraining('+id+')','trainingBtn')+btn('Adicionar ao deck','edit('+id+',1)','cta',counts(id)>=Math.min(3,save.owned[id])?'disabled':'')+(counts(id)?btn('Remover do deck','edit('+id+',-1)','secondary'):''),'manual')
}
function guide(){modal('<div class="eyebrow gold">GUIA DE JOGO</div><h2>Como duelar</h2><p>Reduza os PV do líder rival a zero. Comece com 5 cartas e troque quantas quiser uma vez. Quem começa recebe 2 de energia e pula a primeira compra. O segundo recebe +1 de energia nas duas primeiras rodadas.</p><p>A cada turno, compre 1 carta e recarregue a energia. O limite cresce em 1 por rodada até 6 no Blitz ou 10 no Padrão. Sem deck, a compra causa 1 de dano, depois 2, 3 e assim por diante.</p><h3>Campo</h3><p>O número azul é o custo. A espada mostra o ataque e o coração indica a vida. Um, dois ou três losangos indicam raridade comum, rara ou épica. Na mesa, as unidades prontas brilham em verde. Os alvos de ataque aparecem em dourado. Os espaços azuis recebem a carta ou o movimento escolhido. Ao selecionar um terreno, clique no espaço de terreno ou em Jogar. O cenário muda apenas do seu lado.</p><p>Selecione uma carta e um espaço destacado. Em regra, unidades atacam uma vez por turno, a partir do próximo, sem contra-ataque. As passivas podem abrir exceções. Mova uma unidade entre linhas por turno, sem custo. Só a frente bloqueia ataques ao líder. Feitiços podem atingir ambas as linhas. Cada terreno substitui o anterior do seu lado.</p>'+elementGuide()+'<p><b>Marca</b> fica na unidade atingida até ser substituída ou consumida. <b>Reação</b> acontece ao causar dano com outro elemento, consome a marca e soma 2 de dano. Pode acumular com crítico.</p><p><b>Alcance</b> permite atacar da retaguarda e atingir a linha de trás. <b>Ímpeto</b> permite atacar assim que a unidade entra.</p><h3>Passivas</h3><p>O símbolo ✦ identifica efeitos automáticos. Selecione uma carta ou unidade e use Detalhes para consultar a regra. Os efeitos de feitiços acontecem durante a resolução. Os terrenos só valem enquanto equipados. O histórico registra ativações e bloqueios.</p><p><b>Híbrida</b> exige uma unidade ou terreno de um dos dois elementos em campo. Conta como ambos para vantagens, marcas e terrenos. Vapor pode reagir até às próprias marcas.</p><p><b>Confluência</b> é o bônus extra concedido se os dois elementos já estiverem representados na mesa quando a híbrida entrar. Um terreno ou outra híbrida também conta. A própria carta não conta para sua entrada. O bônus não é ativado depois e não depende da permanência dos aliados.</p><p><b>Gelo e Magma</b> aplicam Geada e Lava. Iska combina Água e Vento e também conta como Gelo. Caldera une Fogo e Terra e também conta como Magma. Cada rainha pode entrar com seu elemento derivado. Um terreno e uma unidade desse elemento juntos também ativam a Confluência.</p><p><b>Ciclagem</b> descarta uma carta da mão para comprar outra, uma vez por turno. Selecione a carta e use Ciclar.</p><p>No draft, cada uma das 10 escolhas rende 2 cópias no Blitz ou 3 no Padrão. As cartas ficam disponíveis apenas nesse duelo.</p><p>Vitórias na campanha rendem 60 moedas e mais 30 pelo objetivo. Os chefes começam com o terreno da região. O progresso fica salvo neste navegador.</p>','manual')}


