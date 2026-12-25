// As ilhas de cada mapa mantêm o índice global da campanha.
function weakness(i){
 const weak=schools.filter(e=>advantage(e,{el:schools[i]}));
 return btn('<span>Fraco a</span>'+weak.map(e=>icon(e,15)).join(''),'showElements()','weakness','title="Crítico com '+weak.map(e=>elements[e]).join(' ou ')+'"')
}
function atlasTabs(chapter){
 return '<div class="atlasTabs" role="group" aria-label="Arquipélagos">'+['Ilhas Partidas','Rota dos Mitos'].map((name,i)=>{
  const completed=Math.max(0,Math.min(6,save.won-i*6));
  const key=i===chapter?region:Math.min(6*i+5,Math.max(i*6,save.won));
  return btn(icon(i?12:'map',19)+name+'<small>'+completed+'/6</small>','choose('+key+')','','aria-pressed="'+(chapter===i)+'"')
 }).join('')+'</div>'
}
function atlasFooter(chapter){
 return '<div class="atlasFooter">'+btn(icon('flag',16)+save.won+'/12 ilhas','routeList()')+
 btn(icon('sword',16)+'Vantagens','showElements()')+
 btn(icon('deck',17)+'Duelo livre','rival=region;go(1)')+'</div>'
}
function routeList(){
 modal('<div class="eyebrow gold">Campanha • '+save.won+'/12</div><h2>Rotas de Lumera</h2><div class="routeList">'+regions.map((n,i)=>
  btn(icon(schools[i],17)+n+icon(i>save.won?'lock':i<save.won?'tick':'flag',15),'closePop();choose('+i+')','choice '+(region===i?'on':''))).join('')+'</div>','manual')
}
function showElements(){modal('<div class="eyebrow gold">Guia elemental</div><h2>Vantagens e marcas</h2>'+elementGuide(),'manual')}
function elementGuide(){
 return '<p>Um crítico acrescenta 2 de dano contra as unidades indicadas. A vantagem só conta uma vez por golpe. Líderes e neutros não têm fraqueza.</p><div class="matchups"><b>Elemento</b><b>Marca</b><b>Crítico contra</b>'+
 schools.map(e=>'<strong>'+icon(e,16)+elements[e]+'</strong><span>'+marks[e]+'</span><span>'+schools.filter(d=>advantage(e,{el:d})).map(d=>elements[d]).join(', ')+'</span>').join('')+'</div>'+
 '<p><b>Barreira</b> acumula até 3 pontos por unidade e absorve dano após os bloqueios. O escudo azul mostra quanto resta.</p><p><b>Atraso</b> reduz o ataque em 1, sem acumular, até o fim do turno do dono, atual ou seguinte. A reserva de Tempo acrescenta 1 de energia só no turno seguinte, mesmo acima do limite comum.</p><p><b>Cosmos</b> conta elementos diferentes de unidades e terreno. Híbridas podem contribuir com vários elementos. A órbita alterna entre aplicar Eclipse nas rodadas ímpares e curar nas pares.</p>'
}
function unitStatus(u){
 return (u.ward||u.slow)?'<span class="statusBadge">'+(u.ward?'<b title="Barreira restante">⬡ '+u.ward+'</b>':'')+(u.slow?'<b title="Atraso">−1 '+icon('sword',10)+'</b>':'')+'</span>':''
}
let query='',typeFilter='',stock='',sheetPage=0;
const cleanQuery=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().trim();
const searchIndex=cards.map(c=>cleanQuery([c.name,c.passive,c.effect,c.desc,c.fusion,c.type,elements[c.el],elements[c.alt],elements[c.origin],marks[c.el],rare[c.rar]].join(' ')));
function visibleCards(){
 const terms=cleanQuery(query).split(/\s+/);
 return cards.filter(c=>(filter===-1||has(c,filter))&&(!typeFilter||(typeFilter==='Híbrida'?c.alt!=null:typeFilter==='Novas'?c.id>=88:typeFilter===c.type))&&(!stock||(stock==='owned'?save.owned[c.id]>0:!save.owned[c.id]))&&terms.every(t=>searchIndex[c.id].includes(t)))
}
function catalogTools(){
 const select=(label,options,active,expr)=>'<select aria-label="'+label+'" onchange="'+expr+';refreshShelf(0)">'+options.map(([value,title])=>'<option value="'+value+'" '+(value===active?'selected':'')+'>'+title+'</option>').join('')+'</select>';
 const escaped=query.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
 return '<div class="catalogControls"><input type="search" placeholder="Buscar carta, passiva ou efeito" aria-label="Buscar carta, passiva ou efeito" value="'+escaped+'" oninput="query=this.value;refreshShelf(0)">'+
 select('Elemento',[[-1,'Elementos'],...elements.map((e,i)=>[i,e])],filter,'filter=Number(this.value)')+
 select('Tipo',[['','Todos os tipos'],['Novas','Novas da 2.0'],...['Unidade','Feitiço','Terreno','Híbrida'].map(t=>[t,t])],typeFilter,'typeFilter=this.value')+
 select('Posse',[['','Todas'],['owned','Obtidas'],['missing','Faltantes']],stock,'stock=this.value')+
 btn('Limpar filtros',"clearSearch()",'secondary')+'</div><div id="shelfResults">'+shelfResults()+'</div>'
}
function clearSearch(){filter=-1;typeFilter=query=stock='';sheetPage=0;render()}
function refreshShelf(n){sheetPage=n;$('#shelfResults').innerHTML=shelfResults()}
function shelfResults(){
 const list=visibleCards(),size=24,count=Math.ceil(list.length/size);
 sheetPage=Math.max(0,Math.min(sheetPage,count-1));
 if(!list.length)return '<p class="noMatches">Nenhuma carta encontrada. Tente outro nome ou remova um filtro.</p>';
 const bar='<div class="pager"><small>'+list.length+' cartas</small>'+btn('‹','refreshShelf('+(sheetPage-1)+')','secondary','aria-label="Página anterior" '+(!sheetPage?'disabled':''))+'<b>'+(sheetPage+1)+' / '+count+'</b>'+btn('›','refreshShelf('+(sheetPage+1)+')','secondary','aria-label="Próxima página" '+(sheetPage===count-1?'disabled':''))+'</div>';
 return bar+'<div class="grid">'+list.slice(sheetPage*size,(sheetPage+1)*size).map(c=>card(c.id,'detail('+c.id+')',save.owned[c.id]?'':'dim','<span class="copies">'+(save.owned[c.id]?'×'+save.owned[c.id]:icon('lock',12))+'</span>')).join('')+'</div>'
}

