const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const nodes={},node=q=>nodes[q]??={scrollTop:0,innerHTML:'',open:false,querySelectorAll(){return []},showModal(){this.open=true},close(){this.open=false},addEventListener(){},classList:{add(){},contains(){return false}}};
let todo=[];
const context=vm.createContext({console,assert,document:{querySelector:node,addEventListener(){}},localStorage:{},setTimeout:f=>todo.push(f),clearTimeout(){},flush:()=>{while(todo.length)todo.shift()()}});
const run=src=>vm.runInContext(src,context);
run(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]);
run(`
save.sound=false;
assert.equal(cards.length,376);
assert.equal(cards.filter(c=>c.fusion).length,12);
assert.equal(regions.length,12);
for(let i=0;i<12;i++){
 const e=schools[i];assert(advantage(counter(i),{el:e}));
 choose(i);assert($('#mission').innerHTML.includes(bosses[i])||app.innerHTML.includes(bosses[i]));
 assert(base(e).every(id=>save.owned[id]===3));
}
region=0;render();
assert(app.innerHTML.includes('Forja Rubra'));assert(app.innerHTML.includes('Iniciar batalha'));
for(let i=0;i<4;i++){go(i);assert(!app.innerHTML.includes('undefined'));assert(!app.innerHTML.includes('NaN'));console.log('page',i,app.innerHTML.length);for(let [,src] of app.innerHTML.matchAll(/onclick="([^"]*)"/g))new Function(src)}
for(let i=0;i<13;i++){save.coin=100;buy(i);assert(pop.innerHTML.includes('Pacote aberto'));assert(save.owned.every(x=>x<=3));closePop()}
for(let m of [0,1]){go(2);switchMode(m);replaceDeck(1);edit(8,-1);assert.equal(counts(8),m+1);edit(0,1);useCustom();assert.equal(deckList().length,modes[m].min);assert.equal(save.deck,4);
selectDeck();pickDeck(1);begin(true);swap(0);swap(1);startPlay();assert(app.innerHTML.includes('Fim do turno'));assert.equal(game.p[1].land,48);
game.p[0].hand=[8,9,10,11,12];choice(0,0);assert.equal(selection().ally.length,6);action(0,0);assert(game.p[0].field[0]);choice(1,0);action(2,3);assert(game.p[0].field[3]);choice(0,1);action(3);assert(game.p[0].cycled);pass();flush();assert.equal(game.state.round,2);assert.equal(game.state.active,0);leave()}
for(let i=0;i<12;i++){
 region=i;pickDeck(counter(i));let won=false;
 for(let k=0;k<60&&!won;k++){
 begin(true);startPlay();let counter=0;
 while(!game.state.over){while(!game.state.over&&game.bot()){board();assert(++counter<400)}if(!game.state.over){pass();flush()}else finish()}
 won=game.state.win===0;assert(pop.open);leave()}
 assert(won);assert.equal(save.won,i+1);console.log('Won',i)
}
for(let e of schools.slice(4))for(let m of [0,1]){
 switchMode(m);replaceDeck(e);useCustom();assert.equal(deckList().length,modes[m].min);
 rival=schools.indexOf(e);begin(false);assert(game.p[1].hand.every(id=>base(e).includes(id)));leave()
}
go(3);
for(let i=0;i<13;i++){
 selectPack(i);let pool=packPool(i);
 assert(pool.length>=12);assert(pool.every(c=>i===4?c.type==='Terreno'||c.el===4||c.fusion:has(c,i)));
 save.coin=99;buy(i);assert(!pop.open);assert.equal(save.coin,99);
 save.owned.fill(3);save.coin=250;buy(i);assert.equal(save.coin,200);
 assert.equal((pop.innerHTML.match(/class="prize"/g)||[]).length,5);
 assert(pop.innerHTML.includes('>Rara<')||pop.innerHTML.includes('>Épica<'));
 const before=JSON.stringify(save);skipReveal();buy(i);assert.equal(JSON.stringify(save),before);
 assert.equal(localStorage.lumera1,before);closePop()
}
let t=match(0,starter(0,0),starter(1,0));t.start();
let [a,b]=t.p;a.mana=10;a.hand=[1,36,60,48,32];b.field[0]={id:3,hp:11,mark:null,buff:0};assert(!t.play(2,0));assert(t.play(0,0));assert(t.play(1,1));assert(!t.attacks(0).length);
assert.equal(b.field[0].mark,1);assert(t.play(2,0));assert.equal(b.field[0].mark,null);assert(t.play(0,0));assert.equal(b.field[0].hp,3);assert.equal(a.reactions,1);assert.equal(a.crit,1);
assert.equal(b.field[0].mark,1);console.log('OK')
function click(code,where=app){
 const re=/onclick="([^"]+)"/g;
 const fn=[...where.innerHTML.matchAll(re)].find(m=>m[1]===code);
 assert(fn,'Missing button: '+code);eval(fn[1])
}
go(0);click('go(1)');click('draftStart()');for(let i=0;i<10;i++)click('draftTake(0)');
assert.equal(new Set(draft).size,10);assert.equal(drafted().length,modes[save.m].min);
click('swap(1)');click('startPlay()');assert(usingDraft);click('surrender()');click('leave()',pop);
click('go(0)');click('choose(5)');click('choose(0)');click('selectDeck()');click('switchMode(0)',pop);click('pickDeck(1)',pop);
click('begin(true)');click('startPlay()');game.p[0].hand=[8,8,11,12];board();
click('choice(0,0)');click('action(0,1)');assert.equal(game.p[0].field[1].id,8);
click('choice(1,1)');click('action(2,3)');assert(game.p[0].field[3]);
click('choice(0,1)');click('action(3)');assert(game.p[0].cycled);
click('pass()');flush();assert.equal(game.state.round,2);
game.p[1].field.fill(null);game.p[1].hp=1;game.p[0].field.fill(null);game.p[0].field[0]={id:8,hp:1,ready:true,buff:0,mark:null};board();
click('choice(1,0)');click('action(1,-1)');assert(game.state.over);assert.equal(game.state.win,0);click('rematch()',pop);assert(!game.state.over);click('leave()');
click('go(2)');click('copyMenu()');click('replaceDeck(2)',pop);click('useCustom()');assert.equal(deckList().length,20);
click('go(3)');save.coin=150;render();click('selectPack(4)');click('buy(4)');assert(pop.innerHTML.includes('Pacote aberto'));click('go(2)',pop);
closePop();go(1);
for(const c of cards){detail(c.id);assert(pop.innerHTML.includes(c.passive));assert(pop.innerHTML.includes(c.effect));closePop()}
for(const c of cards.filter(c=>c.fusion)){
 const prev=JSON.stringify(save);
 click('trainingMenu()');click('previewTraining('+c.id+')',pop);click('practice('+c.id+')',pop);
 click('startPlay()');click('choice(0,0)');click('inspectSelection()');assert(pop.innerHTML.includes(c.fusion));closePop();
 game.p[0].mana=10;
 click('choice(0,1)');click('action(0,0)');click('choice(0,1)');click('action(0,-1)');
 click('choice(0,0)');assert(app.innerHTML.includes('Confluência pronta'));click('action(0,1)');assert(game.p[0].field[1].dual);
 game.state.win=0;game.state.over=true;finish();click('rematch()',pop);assert.equal(practiceId,c.id);leave();assert.equal(JSON.stringify(save),prev)
}
go(2);
for(let m of [0,1])for(const c of cards){
 const temp=trainingDeck(c.id,m);assert.equal(temp.length,modes[m].min);
 assert(temp.every(n=>cards[n]));
 const pl={hand:temp.slice(0,5),deck:temp.slice(5)};
 prepareTraining(pl,c.id);assert.equal(pl.hand[0],c.id);assert.equal(pl.deck.length+pl.hand.length,temp.length)
}
query='hefestO';assert(visibleCards().some(c=>c.name==='Hefesto'));query='barreira';assert(visibleCards().length>5);
query='';filter=8;assert(visibleCards().every(c=>has(c,8)));filter=-1;
typeFilter='Novas';assert.equal(visibleCards().length,288);typeFilter='Híbrida';assert.equal(visibleCards().length,12);
typeFilter='';assert.equal(visibleCards().length,376);
region=6;go(0);assert.equal((app.innerHTML.match(/class="anchor"/g)||[]).length,6);
assert(app.innerHTML.includes('Neópolis'));routeList();assert(pop.innerHTML.includes('Zênite'));closePop();
go(2);detail(94);click('previewTraining(94)',pop);click('practice(94)',pop);assert.equal(game.me().hand[0],94);leave();
assert(localStorage.lumera1);assert.equal(localStorage.lumeraPreview2,undefined);console.log('Handlers OK')

`)




const htmlScript=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const oldSave=JSON.stringify({coin:49,won:4,deck:3,owned:Array(64).fill(1),custom:[[7,2],[4]]}),trialSave=JSON.stringify({coin:38,won:1,deck:2});
for(const [old,expected] of [[oldSave,49],[undefined,38]]){
 const localStorage={lumera1:old,lumeraPreview2:trialSave};
 vm.runInNewContext(htmlScript+'\npersist()', {document:context.document,localStorage,console});
 assert.equal(JSON.parse(localStorage.lumera1).coin,expected);
 assert.equal(localStorage.lumeraPreview2,trialSave);
 const profile=JSON.parse(localStorage.lumera1);assert.equal(profile.owned.length,376);
 if(old){assert.equal(profile.won,4);assert(profile.owned.slice(0,64).every(n=>n===1));assert.equal(profile.owned[64],3);assert.deepEqual(profile.custom,[[7,2],[4]])}
}
const legacy={coin:81,won:6,deck:4,owned:Array(88).fill(2),custom:[Array(20).fill(4),Array(30).fill(9)]};
const migrated={lumera1:JSON.stringify(legacy)};
vm.runInNewContext(htmlScript+'\npersist()', {document:context.document,localStorage:migrated,console});
const result=JSON.parse(migrated.lumera1);assert.deepEqual(result.custom,legacy.custom);assert.equal(result.won,6);
assert.equal(result.coin,81);assert.deepEqual(result.owned.slice(0,88),legacy.owned);assert.equal(result.owned[88],3);
console.log('Migração de perfis e catálogo OK');
