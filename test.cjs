const fs=require('fs'),vm=require('vm'),assert=require('assert/strict');
const nodes={},node=q=>nodes[q]??={scrollTop:0,innerHTML:'',open:false,showModal(){this.open=true},close(){this.open=false},addEventListener(){},classList:{add(){},contains(){return false}}};
let todo=[];
const context=vm.createContext({console,assert,document:{querySelector:node,addEventListener(){}},localStorage:{},setTimeout:f=>todo.push(f),clearTimeout(){},flush:()=>{while(todo.length)todo.shift()()}});
const run=src=>vm.runInContext(src,context);
run(fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0]);
run(`
save.sound=false;
assert(app.innerHTML.includes('Forja Rubra'));assert(app.innerHTML.includes('Iniciar batalha'));
for(let i=0;i<4;i++){go(i);assert(!app.innerHTML.includes('undefined'));assert(!app.innerHTML.includes('NaN'));console.log('page',i,app.innerHTML.length);for(let [,src] of app.innerHTML.matchAll(/onclick="([^"]*)"/g))new Function(src)}
for(let i=0;i<5;i++){save.coin=100;buy(i);assert(pop.innerHTML.includes('Pacote aberto'));assert(save.owned.every(x=>x<=3));closePop()}
for(let m of [0,1]){go(2);switchMode(m);replaceDeck(1);edit(8,-1);assert.equal(counts(8),m+1);edit(0,1);useCustom();assert.equal(deckList().length,modes[m].min);assert.equal(save.deck,4);
selectDeck();pickDeck(1);begin(true);swap(0);swap(1);startPlay();assert(app.innerHTML.includes('Fim do turno'));assert.equal(game.p[1].land,48);
game.p[0].hand=[8,9,10,11,12];choice(0,0);assert.equal(selection().ally.length,6);action(0,0);assert(game.p[0].field[0]);choice(1,0);action(2,3);assert(game.p[0].field[3]);choice(0,1);action(3);assert(game.p[0].cycled);pass();flush();assert.equal(game.state.round,2);assert.equal(game.state.active,0);leave()}
for(let i=0;i<4;i++){
 region=i;pickDeck(beats.indexOf(i));let won=false;
 for(let k=0;k<60&&!won;k++){
 begin(true);startPlay();let counter=0;
 while(!game.state.over){while(!game.state.over&&game.bot()){board();assert(++counter<400)}if(!game.state.over){pass();flush()}else finish()}
 won=game.state.win===0;assert(pop.open);leave()}
 assert(won);assert.equal(save.won,i+1);console.log('Won',i)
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
click('go(0)');click('choose(0)');click('selectDeck()');click('switchMode(0)',pop);click('pickDeck(1)',pop);
click('begin(true)');click('startPlay()');game.p[0].hand=[8,8,11,12];board();
click('choice(0,0)');click('action(0,1)');assert.equal(game.p[0].field[1].id,8);
click('choice(1,1)');click('action(2,3)');assert(game.p[0].field[3]);
click('choice(0,1)');click('action(3)');assert(game.p[0].cycled);
click('pass()');flush();assert.equal(game.state.round,2);
game.p[1].field.fill(null);game.p[1].hp=1;game.p[0].field.fill(null);game.p[0].field[0]={id:8,hp:1,ready:true,buff:0,mark:null};board();
click('choice(1,0)');click('action(1,-1)');assert(game.state.over);assert.equal(game.state.win,0);click('rematch()',pop);assert(!game.state.over);click('leave()');
click('go(2)');click('copyMenu()');click('replaceDeck(2)',pop);click('useCustom()');assert.equal(deckList().length,20);
click('go(3)');save.coin=150;render();click('buy(4)');assert(pop.innerHTML.includes('Pacote aberto'));click('go(2)',pop);
closePop();go(1);
for(const c of cards){detail(c.id);assert(pop.innerHTML.includes(c.passive));assert(pop.innerHTML.includes(c.effect));closePop()}
for(const c of cards.slice(60)){
 const prev=JSON.stringify(save);
 click('trainingMenu()');click('previewTraining('+c.id+')',pop);click('practice('+c.id+')',pop);
 click('startPlay()');click('choice(0,0)');click('inspectSelection()');assert(pop.innerHTML.includes(c.fusion));closePop();
 game.p[0].mana=10;
 click('choice(0,1)');click('action(0,0)');click('choice(0,1)');click('action(0,-1)');
 click('choice(0,0)');assert(app.innerHTML.includes('Confluência pronta'));click('action(0,1)');assert(game.p[0].field[1].dual);
 game.state.win=0;game.state.over=true;finish();click('rematch()',pop);assert.equal(practiceId,c.id);leave();assert.equal(JSON.stringify(save),prev)
}
assert(localStorage.lumera1);assert.equal(localStorage.lumeraPreview2,undefined);console.log('Handlers OK')

`)




const htmlScript=fs.readFileSync('index.html','utf8').split('<script>')[1].split('</script>')[0];
const oldSave=JSON.stringify({coin:49,won:2,deck:3}),trialSave=JSON.stringify({coin:38,won:1,deck:2});
for(const [old,expected] of [[oldSave,49],[undefined,38]]){
 const localStorage={lumera1:old,lumeraPreview2:trialSave};
 vm.runInNewContext(htmlScript+'\npersist()', {document:context.document,localStorage,console});
 assert.equal(JSON.parse(localStorage.lumera1).coin,expected);
 assert.equal(localStorage.lumeraPreview2,trialSave)
}
console.log('Perfis da versão publicada e da prévia OK');
