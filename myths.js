const mythNames=[
 [
  "Robô Pingo|Engrenauta|Arco de Íon|Autômata|Dédalo|Talos|Hefesto|Deus Ex",
  "Fio Vivo|Mecânico|Lince Laser|Carapaça|Ariadne|Minotauro|Ícaro|Labirinto",
  "Nanita|Sentinela X|Androide|Piloto|Pigmalião|Argos|Pandora|Vulcano",
  "Feixe de Íons|Colapso|Manopla|Reparo|Rede Neural|Pulso EMP|Neópolis|Fundição",
  "Salamita|Chacal Solar|Piromante|Ifrit|Brigid|Cérbero|Surtr|Bennu",
  "Dardo Solar|Supernova|Machado Solar|Tônico Rubro|Chuva Ígnea|Torvelinho|Altar de Agni|Pirâmide"
 ],
 [
  "Tique|Ampulheta|Vigia da Era|Pêndulo|Cloto|Láquesis|Átropos|Cronos",
  "Segundo|Lêmure|Mensageira|Carcereiro|Kairós|Janus|Norna|Zervan",
  "Grão de Areia|Atalaia|Arqueira|Relicário|Oráculo Antigo|Anciã|Ouroboros|Aion",
  "Ponteiro|Ruptura|Égide do Tempo|Recomeço|Areia Eterna|Salto Temporal|Meridiano|Ruína das Eras",
  "Peixe Lua|Tritão|Náiade|Hipocampo|Anfitrite|Hidra|Cila|Poseidon",
  "Jato de Maré|Bomba Azul|Tridente|Pérola Viva|Ressaca|Vórtice|Atlântida|Gruta Marinha"
 ],
 [
  "Lampejo|Escudeiro|Arco Solar|Paladino|Eos|Hórus|Amaterasu|Rá",
  "Vaga-lume|Íbis|Flecha Clara|Grifo Aurífero|Íris|Apolo|Heimdall|Hélio",
  "Facho|Leoa|Vidente|Bastião|Balder|Lugh|Atena|Deméter",
  "Raio de Sol|Alvorada|Gládio|Graal|Solstício|Halo|Heliópolis|Capela",
  "Musguinho|Javali|Caçadora|Treant|Pã|Medusa|Atlas|Gaia",
  "Espinho|Pedrada|Escudo Folha|Seiva|Avalanche Verde|Vendaval Verde|Jardim de Pan|Círculo Rúnico"
 ],
 [
  "Breuzinho|Chacal|Caça-almas|Carrasco|Hécate|Anúbis|Hel|Hades",
  "Morcego|Máscara|Feiticeira|Cão Negro|Perséfone|Caronte|Tânatos|Nix",
  "Corvo|Assombração|Bruxa|Espectro|Érebo|Morrigan|Fenrir|Valquíria Negra",
  "Adaga Vazia|Orbe Negro|Lâmina Sombria|Caldeirão|Réquiem|Abismo|Necrópole|Castelo Obscuro",
  "Pisco|Gavião|Ninfa|Guardião Alado|Zéfiro|Hermes|Garuda|Éolo",
  "Navalha|Rajada|Lança Alada|Pena de Garuda|Ciclone|Furacão|Moinho Alto|Santuário"
 ],
 [
  "Faísca|Besouro Volt|Mira Elétrica|Condutor|Iansã|Raijin|Thor|Zeus",
  "Pilhas|Falcão Volt|Arco Azul|Bisão|Electra|Perun|Indra|Taranis",
  "Nuvita|Raia|Mensageiro|Trovoada|Astrape|Xangô|Dragão Volt|Skadi",
  "Descarga|Sobrecarga|Mjölnir|Carga Viva|Tormenta|Plasma|Fulgor|Pico da Ira",
  "Floco Azul|Pinguim|Caçador Polar|Morsa|Yuki-onna|Ullr|Jotun|Ymir",
  "Adaga Fria|Granizo|Machado Glacial|Cálice Polar|Avalanche|Nevasca Real|Portão Ártico|Bosque Gelado"
 ],
 [
  "Cometa|Satélite|Caçador Celeste|Cavaleira Lunar|Selene|Órion|Nut|Urano",
  "Estrelinha|Lebre Lunar|Astromante|Ursa Maior|Andrômeda|Perseu|Quíron|Caos",
  "Asteroide|Lobo Lunar|Nebulosa|Titã Lunar|Astéria|Héracles|Pégaso|Tifão",
  "Estrela Cadente|Big Bang|Zodíaco|Pó Estelar|Perseidas|Galáxia|Zênite|Anéis de Gelo",
  "Escória|Tatu de Lava|Arco Fundido|Gárgula|Pele|Ciclope|Equidna|Etna",
  "Piche|Vesúvio|Obsidiana|Néctar de Lava|Dilúvio Rubro|Turbilhão|Caldeira Real|Ponte Negra"
 ]
];
const mythLabels=[
 [
  "Embalo|Rotor|Precisão a Laser|Liga Leve|Oficina|Armadura Viva|Bigorna|Motor Divino",
  "Recarga|Soldagem|Mira Óptica|Blindagem|Fio Guia|Fúria Mecânica|Asas de Cera|Muralhas",
  "Cópia de Segurança|Ronda|Aprendizado|Restauração|Escultura Viva|Mil Olhos|Caixa Proibida|Forja Celeste",
  "Barreira de Íons|Curto-circuito|Revestimento|Reforço Tático|Sincronia|Invasão de Rede|Montagem|Linha de Produção",
  "Última Brasa|Mordida Solar|Canto Ígneo|Vingança Quente|Lareira|Três Presas|Ragnarök|Novo Sol",
  "Seta Ardente|Clarão Final|Frenesi|Sangue Rubro|Terra Queimada|Ardor|Sacrifício Solar|Câmara Quente"
 ],
 [
  "Atraso|Reserva de Areia|Ponto Exato|Tempo Selado|Fio da Vida|Medida do Destino|Último Corte|Século Roubado",
  "Minuto Perdido|Memória|Ida e Volta|Pausa|Momento Certo|Duas Faces|Fio das Eras|Ciclo Ímpar",
  "Ampulheta Vazia|Posto Fixo|Mira Temporal|Horas Extras|Amanhã|Recordação|Retorno Eterno|Roda das Eras",
  "Descompasso|Fragmento do Tempo|Segunda Chance|Destino Tecido|Eco da Areia|Paradoxo|Hora Marcada|Passado Distante",
  "Maré Baixa|Concha|Brilho da Fonte|Passo de Espuma|Benção do Mar|Sete Cabeças|Fome do Estreito|Cetro das Marés",
  "Espuma Azul|Canto das Ondas|Favores do Rei|Águas Limpas|Chuva Serena|Corrente Viva|Submersão|Lago Oculto"
 ],
 [
  "Claridade|Reflexo do Sol|Olhar Límpido|Voto de Luz|Aurora Dourada|Olho de Hórus|Espelho Sagrado|Disco Solar",
  "Farol|Bico de Ouro|Flecha do Dia|Plumas de Sol|Ponte de Cores|Tiro Perfeito|Bifröst|Carruagem",
  "Luz Derradeira|Juba Clara|Visão Branca|Juramento|Imortal|Lança Luminosa|Égide de Atena|Colheita",
  "Facho Quente|Purificação|Lustre|Milagre|Luz Quente|Coroa Clara|Zênite Solar|Vitral",
  "Brotação|Investida Feral|Grão Fértil|Raiz Antiga|Flauta de Pã|Olhar Pétreo|Peso do Céu|Terra Mãe",
  "Fecundidade|Rocha Viva|Casca Dura|Primavera|Enraizar|Ramos Altos|Frutificação|Círculo de Pedra"
 ],
 [
  "Último Sopro|Dente Noturno|Ceifa|Retribuição|Encruzilhada|Balança das Almas|Metade Morta|Reino dos Mortos",
  "Sede|Falso Rosto|Pacto Sombrio|Guarda Negra|Romã|Óbolo|Sono Eterno|Manto Noturno",
  "Agouro|Susto|Olho do Breu|Véu Negro|Escuridão|Grito da Guerra|Correntes Partidas|Asa da Noite",
  "Corte Profano|Poço de Almas|Fio Sombrio|Elixir Negro|Eco Fúnebre|Vazio Faminto|Catacumba|Portão Negro",
  "Pulo|Voo Rasante|Sopro Leve|Penas de Aço|Vento Oeste|Correio Divino|Bater de Asas|Saco dos Ventos",
  "Ar Afiado|Sopro Forte|Asa Afiada|Levitante|Giro Livre|Vento Cruzado|Vela Alta|Ar Puro"
 ],
 [
  "Curto Final|Centelha Azul|Condutividade|Aterramento|Céu em Fúria|Tambores|Golpe de Trovão|Olimpo",
  "Pilha Cheia|Garra de Raio|Deslocamento|Carga Estática|Cintilação|Machado do Céu|Vajra|Roda Trovejante",
  "Nuvem Negra|Eletrochoque|Correio de Plasma|Rugido Azul|Flash|Justiça|Sopro Elétrico|Caçada Invernal",
  "Alta Tensão|Arco Voltaico|Força de Asgard|Bateria|Reação em Cadeia|Nuvem de Plasma|Para-raios|Tempestade Alta",
  "Patas Frias|Deslize|Flecha Fria|Marfim|Vento Gelado|Caçada Polar|Escudo de Gelo|Gelo Primordial",
  "Frio Agudo|Pedras de Gelo|Aço Gelado|Taça de Inverno|Sepultamento|Véu de Neve|Sopro do Norte|Raiz de Gelo"
 ],
 [
  "Cauda Celeste|Gravidade|Pontaria Astral|Guarda Lunar|Luar|Cinturão de Órion|Firmamento|Céu Primordial",
  "Piscar|Salto Lunar|Maré Lunar|Estrela Polar|Mapa Estelar|Cabeça da Górgona|Sabedoria|Vazio Original",
  "Meteorito|Uivo Astral|Poeira Cósmica|Pedra Lunar|Chuva de Luz|Doze Trabalhos|Voo Estelar|Fúria Celeste",
  "Trajetória|Expansão|Doze Signos|Luz Lunar|Chuva Estelar|Via Láctea|Órbita Alta|Gelo Espacial",
  "Resíduo|Casco Quente|Seta de Lava|Pele de Pedra|Fogo Insular|Um Só Olho|Ninho de Feras|Fúria do Monte",
  "Alcatrão|Lava Antiga|Vidro Negro|Néctar Ardente|Cascata Quente|Cinza Viva|Poço de Lava|Passo de Brasas"
 ]
];
// Cada linha corresponde a oito sprites. A primeira palavra determina o gatilho.
// As demais são efeitos aplicados em ordem. Os mesmos dados geram o texto da carta.
const mythRules=[
[
'fall guard|hit repair|rear gear|front plate|enter link|kill alloy|enter line|enter wall gear',
'cycle charge|enter repair|kill hunt|start shell|move line|hit grow|move rush|enter line guard',
'fall bank|front guard|rear bank|cycle repair|tech alloy|kill link|enter find|enter plate',
'cast guard|cast gear|cast plateAlly|cast wall|cast line|cast frontMark|tech guard|cycle gear',
'fall burn|hit spark|rear spark|hurt spark|enter cure spark|kill burn|enter blaze|fall phoenix',
'cast spark|cast burn|cast rage|cast blaze|cast scorch|cast spark blaze|tech spark|cycle blaze'
],
[
'fall delay|move bank|rear charge|front seal|enter thread|hit delay|enter rewind|enter bank reset',
'cycle delay|fall thread|move reset|start repair|enter ready|enter reset focus|turnEven thread|turnOdd rewind',
'fall foresee|front bank|rear focus|cycle bank|enter foresee|hurt thread|kill rewind|enter delay',
'cast delay|cast bank|cast reset|cast thread|cast rewind|cast delay reset|tech bank|cycle thread',
'fall heal clean|hit mend|rear mend|move heal|enter tide|kill tide|enter markAll|enter tide mend',
'cast mend|cast tide|cast heal|cast clean|cast rearMark|cast tide clean|tech mend|cycle tide'
],
[
'fall clean|front mend|rear clean guard|hurt cure|enter sun|hit clean gear|enter sun guard|enter radiance',
'cycle clean|start mend|kill sun|front wall|move clean|enter aim|enter line clean|turnOdd sun',
'fall cure|hurt clean|rear cure|start guard|enter revive|hit cure|enter wall clean|enter harvest',
'cast cure|cast sun|cast guard clean|cast radiance|cast clean mend|cast sun guard|tech clean|cycle sun',
'fall seed|front grow|rear seed|start root|enter grove|hit root|enter fort|enter harvest wall',
'cast seed|cast growAlly|cast fort|cast grove|cast root|cast seed wall|tech seed|cycle fort'
],
[
'fall leech|hit leech|kill drain|hurt leech|enter shade shell|hit grave grow|enter haunt|enter abyss',
'cycle leech|fall shade|rear shade|front shade|enter bloom|kill haunt|enter drain|turnEven haunt',
'fall grave|hurt grave|rear grave|front grave|enter veil|hit haunt|kill abyss|enter leech',
'cast leech|cast drain|cast shade|cast bloom|cast haunt|cast grave leech|tech leech|cycle shade',
'move charge|hit charge|rear breeze|move plate|enter breeze|move draw|enter gust|enter gale',
'cast charge|cast breeze|cast rushAlly|cast gust|cast gale|cast breeze charge|tech charge|cycle gust'
],
[
'fall spark|hurt bolt|rear voltage|front voltage shell|enter thunder line|hit voltage shock|enter chain|enter storm',
'cycle spark|kill charge|move voltage|start bolt|enter voltage|kill thunder|hit thunder|enter storm charge',
'fall voltage|hit shock|rear shock|hurt voltage|enter bolt|kill chain|enter thunder chain|enter shock',
'cast voltage|cast thunder|cast charge guard|cast charge bank|cast chain|cast storm|tech voltage|cycle thunder',
'fall frost|front frost|rear frost|hurt frost|enter winter|hit frost|enter iceWall|enter winter wall',
'cast frost|cast winter|cast plateAlly frost|cast iceWall|cast freeze|cast frost clean|tech frost|cycle winter'
],
[
'fall orbit|move orbit|rear orbit gear|front orbit seed|enter moon|hit orbit|enter stars|enter nova',
'cycle orbit|fall moon|rear moon|start orbit|enter starMap|kill moon|enter constellation|turnEven stars',
'fall stars|hurt orbit|rear stars|front stars|enter comet|kill nova|move stars|enter orbit',
'cast orbit|cast comet|cast stars|cast moon|cast nova|cast constellation|tech orbit|cycle stars',
'fall lava|hurt lava|rear lava|front lava|enter eruption|kill lava|enter ash|enter eruption ash',
'cast lava|cast eruption|cast plateAlly lava|cast ash|cast burst|cast lava spark|tech lava|cycle ash'
]
];
const mythEvents={
 enter:'Ao entrar',front:'Ao entrar na frente',rear:'Ao entrar atrás',fall:'Ao cair',hit:'Ao atacar uma unidade',kill:'Ao abater uma unidade',hurt:'Ao sofrer dano e sobreviver',move:'Ao mudar de linha',cycle:'Quando você cicla uma carta',start:'No início do seu turno',turnEven:'No início do seu turno em rodada par',turnOdd:'No início do seu turno em rodada ímpar',cast:'Após o feitiço',tech:'Na primeira invocação posterior de {e} a cada turno'
};
const mythEffects={
 guard:'proteja o primeiro aliado sem barreira com 1 de barreira',repair:'restaure 3 de vida ao primeiro aliado ferido',gear:'dê +1 de ataque ao primeiro aliado da frente',plate:'ganhe 2 de barreira',link:'dê 1 de barreira a outro aliado de Tecnologia',alloy:'ganhe +1/+1',line:'dê +1 de ataque neste turno a toda a frente aliada',wall:'dê 1 de barreira a toda a frente aliada',
 charge:'recupere 1 de energia',hunt:'compre uma unidade do deck',shell:'ganhe 1 de barreira',grow:'ganhe +1 de ataque',rush:'fique pronta para atacar',bank:'reserve 1 de energia para o próximo turno, sem acumular',find:'compre um feitiço do deck',plateAlly:'dê 2 de barreira ao alvo',frontMark:'aplique {m} aos inimigos sem marca na frente',
 burn:'cause 2 de dano ao líder rival',spark:'cause 1 de dano ao líder rival',cure:'cure seu líder em 1 PV',blaze:'aplique Brasa aos dois primeiros inimigos sem marca',phoenix:'se for a primeira queda de Bennu na partida do seu lado, devolva-o à mão',rage:'o alvo ganha +2 de ataque neste turno',scorch:'aplique Brasa aos sobreviventes sem marca',
 delay:'reduza em 1 o ataque do primeiro inimigo até o fim do turno dele, atual ou seguinte',seal:'reduza em 1 o ataque da frente inimiga até o fim do turno dela, atual ou seguinte',thread:'recupere 2 de vida do primeiro aliado ferido e remova a marca dele',rewind:'devolva a última unidade do descarte à mão',reset:'recupere um movimento já usado, até uma vez por turno',ready:'prepare o primeiro outro aliado em repouso',focus:'libere outra ciclagem se já usou a sua',foresee:'compre um terreno do deck',
 heal:'cure seu líder em 2 PV',mend:'restaure 1 de vida a cada aliado',tide:'restaure 2 de vida a cada aliado da frente',markAll:'aplique Umidade a todos os inimigos sem marca',clean:'remova todas as marcas aliadas',rearMark:'aplique {m} aos inimigos sem marca da retaguarda',
 sun:'remova a primeira marca aliada e cure seu líder em 2 PV se a removeu',radiance:'dê 1 de barreira a cada aliado e cure seu líder em 2 PV',aim:'dê +1 de ataque aos aliados da retaguarda',revive:'devolva a última unidade de custo até 3 do descarte à mão',harvest:'dê +1 de vida permanente a cada aliado',
 seed:'dê +1 de vida ao primeiro aliado da frente',root:'aplique Raiz ao primeiro inimigo sem marca',grove:'restaure 2 de vida a todos os aliados',fort:'dê +1 de vida à frente aliada',growAlly:'dê +2 de vida ao primeiro aliado da retaguarda',
 leech:'cause 1 de dano ao líder rival e cure seu líder em 1 PV',drain:'cause 2 de dano ao líder rival e cure seu líder em 2 PV',shade:'aplique Penumbra ao primeiro inimigo sem marca',grave:'com ao menos 3 cartas no descarte, cause 1 de dano ao líder rival',haunt:'cause 1 de dano ao líder rival por inimigo marcado, até 3',abyss:'cause 1 de dano ao líder rival a cada 2 cartas no seu descarte, até 4',bloom:'cure seu líder em 1 PV por unidade no descarte, até 4',veil:'aplique Penumbra aos inimigos sem marca e remova as marcas aliadas',
 breeze:'dê +1 de ataque neste turno ao primeiro aliado da retaguarda',draw:'compre uma carta se houver no deck',gust:'dê +1 de ataque neste turno aos aliados da retaguarda',gale:'recupere um movimento usado, até uma vez por turno, e 1 de energia',rushAlly:'prepare o alvo para atacar',
 voltage:'aplique Carga ao primeiro inimigo sem marca',thunder:'com um inimigo marcado, recupere 1 de energia',chain:'cause 1 de dano ao líder rival e aplique Carga aos dois primeiros inimigos sem marca',storm:'cause 1 de dano ao líder rival por unidade na frente dele',shock:'se houver Carga no campo rival, cause 2 de dano ao líder rival',bolt:'aplique Carga à frente inimiga sem marca',
 frost:'aplique Geada ao primeiro inimigo sem marca',winter:'aplique Geada à frente inimiga sem marca e cure seu líder em 1 PV',iceWall:'dê 2 de barreira ao primeiro aliado da frente',freeze:'reduza em 1 o ataque de cada inimigo com Geada até o fim do turno dele, atual ou seguinte',
 orbit:'em rodada par, cure seu líder em 2 PV. Em rodada ímpar, marque o primeiro inimigo sem marca com Eclipse',moon:'cure seu líder em 1 PV por elemento aliado em campo, até 4',stars:'com dois elementos aliados em campo, dê +1 de ataque ao primeiro aliado da frente',nova:'cause 1 de dano ao líder rival por elemento aliado em campo, até 3',starMap:'compre a primeira carta do deck de outro elemento',constellation:'com dois elementos aliados em campo, dê 1 de barreira a todos os aliados',comet:'se o rival tiver mais unidades, cause 3 de dano ao líder rival',
 lava:'aplique Lava ao primeiro inimigo sem marca',eruption:'cause 1 de dano ao líder rival por inimigo ferido, até 3',ash:'dê +1 de ataque aos aliados feridos',burst:'aplique Lava a todos os inimigos feridos sem marca'
};
const fusionOps=[['wall','gear'],['rewind','bank'],['radiance','clean'],['drain','gust'],['chain','iceWall'],['nova','stars']];
function installMyths({cards,skills,tags,elements,marks,schools}){
 const stats=[
  [[1,2,1,'plain'],[2,2,2,'mark'],[2,2,2,'reach'],[3,2,5,'plain'],[3,2,3,'snipe'],[4,4,4,'rush'],[5,4,5,'draw'],[6,6,6,'reach']],
  [[1,1,2,'mark'],[2,2,3,'plain'],[2,2,2,'reach'],[3,2,4,'plain'],[3,3,3,'reach'],[4,4,4,'mark'],[5,5,5,'rush'],[6,6,7,'snipe']],
  [[1,1,2,'plain'],[2,2,3,'plain'],[2,2,2,'reach'],[3,3,4,'plain'],[3,3,3,'mark'],[4,4,4,'rush'],[5,5,5,'reach'],[4,4,4,'snipe']]
 ];
 const magic=[[1,'bolt',0],[2,'blast',1],[2,'buff',1],[3,'heal',1],[4,'wave',2],[4,'wave',2],[2,'power',1],[1,'discount',1]];
 for(let sheet=0;sheet<6;sheet++)for(let row=0;row<6;row++)for(let slot=0;slot<8;slot++){
   const el=schools[row>=4?sheet:sheet+6],alt=row===2&&slot===7?schools[sheet]:null;
   const name=mythNames[sheet][row].split('|')[slot],passive=mythLabels[sheet][row].split('|')[slot];
   const [event,...ops]=mythRules[sheet][row].split('|')[slot].split(' ');
   const words=keys=>keys.map(k=>mythEffects[k]).join(' e ').replaceAll('{m}',marks[el])+'.';
   const effect=mythEvents[event].replace('{e}',elements[el])+', '+words(ops);
   const combo=alt!=null?fusionOps[sheet]:null;
   const fusion=combo?'Ao entrar, '+words(combo):undefined;
   let cost,a,h,fx,rar=[0,0,0,0,1,1,1,2][slot];
   if(row===3||row===5)[cost,fx,rar]=magic[slot];
   else [cost,a,h,fx]=stats[row===4?0:row][slot];
   // Perfis de combate dos guardiões. O restante das famílias usa a curva de custo acima.
   if(row===0){
     const custom={
       7:{3:[2,4],4:[1,4],5:[3,5]},
       8:{2:[1,3],3:[2,4]},
       9:{4:[3,3],6:[5,5]},
       10:{1:[2,3],6:[5,5]},
       11:{4:[3,3],6:[5,5]},
       12:{1:[2,3],6:[5,5]}
     };
     if(custom[el]?.[slot])[a,h]=custom[el][slot]
   }
   if(event==='rear'&&h&&fx!=='snipe')fx='reach';
   if(event==='move'&&slot===6)fx='reach';
   const type=h?'Unidade':slot>=6?'Terreno':'Feitiço';
   const desc=(fx==='plain'?'':skills[fx])+(combo?' Requer '+elements[el]+' ou '+elements[alt]+' no seu campo.':'');
   cards.push({id:cards.length,name,el,alt,a,h,cost,fx,rar,passive,effect,desc,tag:tags[fx],type,event,ops,combo,fusion,sheet,row,slot})
 }
}
if(typeof module!=='undefined')module.exports=installMyths;

