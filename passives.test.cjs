'use strict';
const {match,starter,cards,base}=require('./engine.js');
const assert=require('node:assert/strict'),eq=assert.equal;
let g,a,b;
function reset(){
 g=match(1,starter(0,1),starter(1,1));g.start();[a,b]=g.p;
 a.mana=a.limit=10;a.hp=b.hp=30
}
function unit(side,id,j=0,props={}){
 return side.field[j]={id,hp:cards[id].h,maxHp:cards[id].h,buff:0,ready:true,mark:null,...props}
}
function play(id,j=-1){
 a.hand=[id];assert(g.play(0,j),cards[id].name);return a.field[j]
}
function shoot(id,defender,opts={}){
 const u=unit(b,defender,opts.slot||0,{hp:15,maxHp:15,...opts});
 const d=g.preview(cards[id],cards[id].a??(cards[id].fx==='blast'?4:2),u);
 if(cards[id].h){unit(a,id);assert(g.attack(0,opts.slot||0))}
 else play(id,cards[id].fx==='wave'?-1:opts.slot||0);
 eq(u.hp,(opts.hp||15)-d.n);
 return d
}
const testCases=[
 ()=>{unit(a,56);unit(b,0);g.attack(0,0);eq(a.hp,29)},
 ()=>eq(shoot(1,56,{mark:0}).extra,1),
 ()=>eq(shoot(2,56,{slot:4}).extra,1),
 ()=>{shoot(56,3);eq(a.hp,29)},
 ()=>{const u=unit(b,56,1);shoot(4,56);eq(u.mark,0)},
 ()=>eq(g.atk(a,unit(a,5,0,{hp:2})),5),
 ()=>{const x=unit(b,6);unit(a,7);unit(a,2,1);g.attack(0,0);eq(x.hp,2);eq(b.grave.length,0);eq(b.hp,30);g.attack(1,0);eq(b.grave[0],6)},
 ()=>{unit(a,7);unit(b,56);g.attack(0,0);eq(b.hp,28)},
 ()=>{unit(b,8);unit(a,56);g.attack(0,0);eq(b.hp,31)},
 ()=>{eq(shoot(56,9).blocked,1);eq(g.preview(cards[56],2,b.field[0]).blocked,0)},
 ()=>{shoot(10,56);eq(a.hp,31)},
 ()=>{let x=unit(a,11,0,{hp:2});g.start();eq(x.hp,3)},
 ()=>{a.mana=4;shoot(12,56);eq(a.mana,5)},
 ()=>eq(shoot(13,56,{hp:12}).extra,2),
 ()=>{unit(b,0);unit(b,1,1,{mark:2});unit(b,8,3);play(14,1);eq(b.field[0].mark,1);eq(b.field[1].mark,2);eq(b.field[3].mark,null)},
 ()=>{let x=unit(a,11,1,{hp:2});shoot(15,56);eq(x.hp,4)},
 ()=>{let u=unit(a,16);g.start();g.start();g.start();eq(g.atk(a,u),3)},
 ()=>{let u=unit(a,17,4);g.move(4,0);eq(u.hp,3);eq(u.maxHp,3)},
 ()=>eq(shoot(18,56).extra,1),
 ()=>eq(shoot(36,19).blocked,1),
 ()=>{unit(a,20);let x=unit(a,11,4,{hp:3});g.start();eq(x.hp,4)},
 ()=>{let x=unit(a,21);eq(g.atk(a,x),5);unit(a,21,1);eq(g.atk(a,x),4)},
 ()=>eq(shoot(56,22).blocked,1),
 ()=>{let x=unit(a,16),y=unit(a,16,5);play(23,3);eq(x.hp,3);eq(y.hp,2)},
 ()=>{unit(a,24,4);unit(b,3,3);assert.deepEqual(g.attacks(4),[-1])},
 ()=>{let x=unit(a,25,3,{hp:1,mark:0});g.move(3,0);eq(x.mark,null);eq(x.hp,2)},
 ()=>{let x=unit(a,26);eq(g.atk(a,x),3);g.move(0,3);eq(g.atk(a,x),2)},
 ()=>eq(shoot(2,27,{slot:3}).blocked,2),
 ()=>{unit(a,28);unit(b,8);g.attack(0,0);eq(a.hand.length,6)},
 ()=>{const x=unit(a,29,3);g.move(3,0);eq(g.atk(a,x),6);g.next();eq(g.atk(a,x),5)},
 ()=>{unit(a,30,3);unit(b,1,3);eq(g.attacks(3).length,0);a.land=51;assert(g.attacks(3).includes(3))},
 ()=>eq(shoot(31,2).extra,2),
 ()=>{a.land=52;eq(shoot(32,56).extra,1)},
 ()=>{unit(b,56);play(33,0);eq(b.hp,28)},
 ()=>{let x=unit(a,0);play(34,0);eq(x.buff,3);eq(x.hp,3)},
 ()=>{unit(b,3);let x=unit(b,11,1,{mark:2});play(35);eq(b.field[0].mark,0);eq(x.mark,null)},
 ()=>{shoot(36,56);eq(a.hp,32)},
 ()=>eq(shoot(37,56,{mark:1}).extra,1),
 ()=>{let x=unit(a,8,1,{mark:0});play(38);eq(x.mark,null);eq(a.hp,35)},
 ()=>{unit(b,56);unit(b,56,4);play(39);eq(a.hp,32)},
 ()=>eq(shoot(40,56).extra,1),
 ()=>eq(shoot(41,5).extra,2),
 ()=>{let x=unit(a,0);play(42,0);eq(x.hp,5);eq(x.maxHp,5)},
 ()=>eq(shoot(43,56).extra,1),
 ()=>eq(shoot(44,56,{slot:3}).extra,1),
 ()=>eq(shoot(45,2).extra,1),
 ()=>{unit(a,16);g.move(0,3);play(46);assert(g.move(3,0))},
 ()=>eq(shoot(47,56,{mark:0}).extra,1),
 ()=>{play(48);unit(b,16);unit(b,16,1);play(35);eq(a.crit,2);eq(b.hp,29)},
 ()=>{play(49);unit(a,8);g.start();eq(a.hp,31)},
 ()=>{play(50);eq(play(16,0).hp,3);eq(play(16,1).hp,2)},
 ()=>{play(51);unit(a,24);g.move(0,3);eq(a.mana,9)},
 ()=>{play(52);let x=play(5,0);eq(g.atk(a,x),5);eq(a.mana,6);g.next();eq(g.atk(a,x),4)},
 ()=>{play(53);eq(play(8,0).hp,2);eq(play(8,1).hp,1)},
 ()=>{play(54);a.hand=[16];g.cycle(0);eq(a.hp,32)},
 ()=>{play(55);a.hand=[24];g.cycle(0);eq(a.mana,10)},
 ()=>{a.land=48;eq(g.atk(a,unit(a,56)),3)},
 ()=>eq(shoot(57,56,{mark:2}).extra,1),
 ()=>{let x=unit(a,58,3);g.cycle(0);eq(g.atk(a,x),2);g.next();eq(g.atk(a,x),1)},
 ()=>{unit(a,59);g.start();eq(a.hp,31)},
 ()=>{unit(a,0);a.land=49;let x=unit(b,11);const u=play(60,3);eq(u.hp,3);eq(x.mark,1);assert(g.attack(3,0));eq(a.reactions,1);eq(x.mark,null);eq(x.hp,-1);eq(b.field[0],null)},
 ()=>{unit(a,16,1,{mark:0});a.land=49;let u=play(61,0);eq(u.hp,6);assert(u.ready);eq(a.field[1].mark,null);
   g.next();unit(b,56);unit(b,56,1);g.attack(0,0);eq(u.hp,6);eq(a.hp,32);g.attack(1,0);eq(u.hp,4);eq(a.hp,32);
   g.next();eq(a.hp,33);g.next();g.attack(0,0);eq(u.hp,4);eq(a.hp,35)},
 ()=>{let x=unit(a,16);a.land=51;let u=play(62,3);assert(g.ranged(a,u));eq(x.hp,3);eq(x.buff,1);eq(play(0,1).hp,2)},
 ()=>{unit(a,24);a.land=48;unit(b,56,3);unit(b,56,4);let u=play(63,3);assert(g.attack(3,3));assert(u.ready);assert(g.attack(3,4));assert(!u.ready);eq(b.hp,28);assert(!g.attack(3,-1))}
,
 ()=>{let x=unit(b,2);play(64,0);eq(x.mark,5)},
 ()=>{unit(b,65);play(33,0);eq(b.hp,30)},
 ()=>eq(shoot(66,56,{mark:5}).extra,2),
 ()=>{eq(shoot(56,67).blocked,1);eq(shoot(56,67,{hp:13}).blocked,0)},
 ()=>{let x=unit(a,64,0,{mark:3});a.land=75;let y=unit(b,56);const u=play(68,1);assert(u.dual);eq(x.mark,null);eq(x.hp,3);eq(u.hp,6);eq(y.mark,5)},
 ()=>{const x=unit(a,69,0,{hp:1});unit(b,56);g.attack(0,0);eq(x.hp,4)},
 ()=>{let x=unit(a,67,0,{hp:2});unit(a,70,1);g.start();eq(x.hp,3)},
 ()=>{unit(a,71);unit(b,56);let y=unit(b,56,1);g.attack(0,0);eq(y.mark,5)},
 ()=>{let x=unit(b,56),y=unit(b,56,1);play(72,0);eq(x.mark,5);eq(y.mark,5)},
 ()=>eq(shoot(73,56,{mark:5}).extra,2),
 ()=>{let x=unit(b,56);play(74);eq(x.mark,5)},
 ()=>{let x=unit(a,67,0,{hp:2});play(75);g.start();eq(x.hp,4)},
 ()=>{let x=unit(a,56);unit(b,76);g.attack(0,0);eq(x.mark,6)},
 ()=>{unit(a,58);const x=unit(b,77);g.attack(0,0);eq(x.buff,1)},
 ()=>eq(shoot(78,56,{hp:14}).extra,1),
 ()=>eq(g.atk(a,unit(a,79,0,{hp:3})),4),
 ()=>{unit(a,76);a.land=87;let y=unit(b,56,4);const u=play(80,1);assert(u.dual);eq(u.hp,4);eq(u.buff,1);eq(b.hp,28);eq(y.mark,6)},
 ()=>{let x=unit(a,81);unit(b,56);g.attack(0,0);eq(x.hp,5);eq(x.buff,1)},
 ()=>{let x=unit(a,79);play(82,1);eq(x.buff,1)},
 ()=>{unit(a,83);unit(b,56);g.attack(0,0);eq(b.hp,27)},
 ()=>eq(shoot(84,56).extra,1),
 ()=>{unit(b,56);play(85,0);eq(a.mana,9)},
 ()=>eq(shoot(86,56,{hp:14}).extra,1),
 ()=>{a.land=87;for(let j=0;j<2;j++){unit(b,56,j,{mark:3});play(84,j)}eq(b.hp,29)}
];
eq(testCases.length,88);eq(new Set(cards.map(c=>c.passive)).size,376);
testCases.forEach((test,i)=>{try{reset();test()}catch(err){console.error(i,cards[i].name);throw err}});
for(const c of cards.filter(c=>c.fusion)){
  reset();a.hand=[c.id];assert(!g.play(0,0));eq(a.mana,10);
  a.land=base(c.el)[9];const u=play(c.id,3);assert(!u.dual);assert(!u.ready||c.id===63);
  unit(a,base(c.alt)[0]);assert(!u.dual);
  reset();a.land=base(c.alt)[9];unit(a,base(c.el)[0]);let x=play(c.id,1);assert(x.dual);a.land=null;a.field[0]=null;assert(x.dual)
}
reset();a.hp=1;unit(b,0);unit(a,56);g.attack(0,0);assert(g.state.over);eq(g.state.win,1);
console.log('88 passivas, requisitos das híbridas, Confluência e dano letal OK');



