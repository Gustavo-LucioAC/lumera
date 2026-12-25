'use strict';
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const html=fs.readFileSync('index.html','utf8'),script=html.split('<script>')[1].split('</script>')[0];
const scenes=[...html.matchAll(/--realm(\d+):url\(data:image\/webp;base64,([^)]+)\)/g)];
assert.equal(scenes.length,16);assert.equal(new Set(scenes.map(x=>x[2])).size,16);
const nodes=new Map(),effects=[],transient=new Set();
let reduced=false;
function makeNode(key){
 return {key,scrollTop:0,scrollLeft:0,innerHTML:'',classList:{contains(){return false},add(){}},
   style:{setProperty(){}},setAttribute(){},addEventListener(){},close(){},showModal(){},
   getBoundingClientRect(){return {left:key.includes('1')?110:280,top:key.includes('hand')?550:110,width:120,height:90}},
   animate(frames,options){
    assert(!/undefined|NaN/.test(JSON.stringify(frames)));
    assert(options.duration>0&&options.duration+options.delay<=700);
    const effect={key,frames,options};effects.push(effect);return effect
   },
   appendChild(node){node.parent=this;transient.add(node)},remove(){transient.delete(this)}
 }
}
const document={
 querySelector(key){
   if(/^#(leader|cell|land|half)/.test(key))assert(nodes.get('#app').innerHTML.includes('id="'+key.slice(1)+'"'),key);
   if(!nodes.has(key))nodes.set(key,makeNode(key));
   return nodes.get(key)
 },
 addEventListener(){},createElement:makeNode
};
function settle(){
 for(const e of effects)e.onfinish?.();
 effects.length=0;assert.equal(transient.size,0)
}
const ctx=vm.createContext({document,window:{matchMedia:()=>({matches:reduced})},localStorage:{},assert,
 console,effects,settle,reduce:n=>{reduced=n},setTimeout(){},clearTimeout(){}});
vm.runInContext(script,ctx);
vm.runInContext(`
save.sound=false;foe=1;
function setup(side){
 game=match(1,starter(0,1),starter(1,1));game.state.active=side;game.start();
 const a=game.me(),b=game.opp();a.mana=a.limit=10;
 const unit=id=>({id,hp:1,maxHp:3,buff:0,mark:null,ready:true});
 a.field[0]=unit(56);b.field[1]=unit(56);b.field[5]=unit(56);
 a.land=51;b.land=48;sel=null;board()
}
for(let side of [0,1]){
 for(const c of cards.filter(c=>!c.h)){
   setup(side);
   game.me().hand=[c.id];board();
   let j=game.targets(0)[0];assert(j!=null,c.name);
   const cue=prepareCue(0,0,j);
   const ally=game.me(),other=game.opp();
   if(!side&&c.type==='Terreno'){
    choice(0,0);assert(app.innerHTML.includes('class="terrain dropLand" onclick="action(0,-1)"'));
    assert(app.innerHTML.includes('--realm51'));sel=null
   }
   assert(game.play(0,j),c.name);board();showCue(cue);
   assert(effects.length>1);
   if(c.type==='Terreno'){
    assert.equal(ally.land,c.id);assert.equal(other.land,48);
    assert(app.innerHTML.includes('--realm'+c.id+')'));
    assert.equal(cue.targets[0],'#land'+side)
   }else if(c.fx==='wave'){
    assert.equal(cue.targets.length,2);assert.equal(other.field.filter(Boolean).length,0);
    assert(cue.targets.includes('#cell'+(1-side)+'-5'))
   }else if(c.fx==='buff')assert.equal(cue.targets[0],'#cell'+side+'-0');
   else if(c.fx==='heal')assert.equal(cue.targets[0],'#leader'+side);
   else assert.equal(cue.targets[0],'#cell'+(1-side)+'-1');
   assert(!app.innerHTML.includes('undefined'));settle()
 }
 setup(side);game.me().hand=[1];board();
 for(const [kind,i,j] of [[0,0,1],[2,1,4],[1,0,1]]){
   const cue=prepareCue(kind,i,j);
   assert([game.play,game.attack,game.move][kind](i,j));board();showCue(cue);
   assert(effects.length>0);settle()
 }
}
setup(1);let captured;assert(game.bot((k,i,j)=>captured=prepareCue(k,i,j)));assert(captured);board();showCue(captured);settle();
setup(0);game.me().hand=[75,87,1];choice(0,0);action(0,-1);assert.equal(game.me().land,75);assert(effects.length);settle();
reduce(true);choice(0,0);action(0,-1);assert.equal(game.me().land,87);assert.equal(effects.length,0);
assert(app.innerHTML.includes('--realm87)'));assert(app.innerHTML.includes('--realm48)'));
choice(0,0);action(0,1);assert(game.me().field[1]);assert.equal(effects.length,0);
console.log('Mesa OK • '+cards.filter(c=>c.type==='Feitiço').length+' feitiços, 34 terrenos, entrada, movimento, ataque, IA e movimento reduzido')
`,ctx)

