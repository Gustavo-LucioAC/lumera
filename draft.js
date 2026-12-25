let draft=null,offers=[],usingDraft=false;
function draftStart(){
 draft=[];usingDraft=false;draftRound()
}
function draftRound(){
 if(draft.length===10){usingDraft=true;begin(false,true);return}
 let pool=shuffle(cards.filter(c=>!draft.includes(c.id)&&(c.alt==null||draft.some(id=>cards[id].type!=='Feitiço'&&(has(cards[id],c.el)||has(cards[id],c.alt)||has(cards[id],c.origin))))).map(c=>c.id),Math.random);
 let a=pool.find(id=>cards[id].h&&cards[id].cost<= (draft.length<3?2:6))??pool.find(id=>cards[id].h);
 offers=[a,...pool.filter(id=>id!==a).slice(0,2)];
 app.innerHTML='<main class="prep"><section class="panel"><div class="eyebrow gold">DRAFT ELEMENTAL • '+modes[save.m].name+'</div><h2>Escolha '+(draft.length+1)+' de 10</h2><p>Escolha uma das três cartas. Cada escolha adiciona '+(save.m+2)+' cópias ao deck deste duelo contra '+bosses[rival].split(',')[0]+'.</p><div class="spread">'+offers.map((id,i)=>card(id,'draftTake('+i+')')).join('')+'</div>'+effectNotes(offers)+'<p>'+draft.map(id=>cards[id].name).join(' • ')+'</p>'+btn('Voltar ao duelo livre','leave()','secondary')+'</section></main>'
}
function draftTake(i){draft.push(offers[i]);tone();draftRound()}
function drafted(){return Array.from({length:save.m+2},()=>draft).flat()}
function cardWindow(id){let c=cards[id];return '<span class="crop">'+art(id)+'</span>'}

