// A cena é sempre derivada do terreno em jogo, inclusive na primeira rodada do chefe.
function scene(side,id){
 const picture=id==null?'--sky':'--realm'+id;
 return '<div class="panorama '+(id>=88?'era'+cards[id].row+cards[id].slot:'')+' " aria-hidden="true" style="background-image:var('+picture+')"></div>'
}
function socket(front,place){
 const sign=place?'<path fill="currentColor" d="M10 5h4v5h5v4h-5v5h-4v-5H5v-4h5z"/>':
  front?'<path fill="currentColor" d="M12 4l7 3v5l-2 5-5 4-5-4-2-5V7zm0 3L8 9v3l1 3 3 2z" fill-rule="evenodd"/>':
   '<path fill="none" stroke="currentColor" stroke-width="2" d="M4 13l7-7 7 7M4 18l7-7 7 7"/>';
 return '<span class="brackets"></span><svg class="socket" aria-hidden="true" viewBox="0 0 24 24">'+sign+'</svg>'
}
const cellKey=(side,index)=>index<0?'#leader'+side:'#cell'+side+'-'+index;
// Capture as casas antes da resolução, pois até os alvos eliminados precisam receber o efeito.
function describeCue(g,kind,i,j){
 const side=g.state.active,player=g.p[side],enemy=g.p[1-side];
 const c=cards[kind===0?player.hand[i]:player.field[i]?.id];
 if(kind===3||!c)return null;
 const type=kind===2?'move':kind===1?'attack':c.h?'summon':c.type==='Terreno'?'land':c.fx;
 const source=kind!==0?cellKey(side,i):side?'#leader1':'.hand .card:nth-child('+(i+1)+')';
 const targets=type==='wave'?enemy.field.flatMap((u,k)=>u?[cellKey(1-side,k)]:[]):
   [type==='land'?'#land'+side:type==='heal'?'#leader'+side:
   cellKey(['summon','move','buff'].includes(type)?side:1-side,j)];
 return {side,type,c,source,targets,previous:player.land}
}
function prepareCue(kind,i,j){
 if(!app.animate||window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)return;
 const cue=describeCue(game,kind,i,j);
 if(cue)cue.start=$(cue.source)?.getBoundingClientRect();
 return cue
}
function showCue(cue){
 if(!cue)return;
 const {side,type,c,targets,start,previous}=cue;
 const field=$('.battle'),el=c.origin??c.el,color=colors[el];
 const run=(node,frames,duration,delay=0)=>node.animate(frames,{duration,delay,easing:'cubic-bezier(.24,.64,.34,1)',fill:'backwards'});
 function spark(parent,cls,content,frames,duration,delay){
   const node=document.createElement('span');
   node.className='vfx '+cls;node.setAttribute('aria-hidden','true');
   node.style.setProperty('--ink',color);node.innerHTML=content;
   parent.appendChild(node);
   run(node,frames,duration,delay).onfinish=()=>node.remove()
 }
 function point(r){return [r.left+r.width/2,r.top+r.height/2]}
 const origin=start?point(start):point($('#leader'+side).getBoundingClientRect());
 if(type==='land'){
   const half=$('#half'+side);
   spark(half,'oldRealm',scene(side,previous),[{opacity:1},{opacity:0}],490,0);
   spark(half,'landSweep','',[{transform:'translateX(110%)'},{transform:'translateX(-110%)'}],590,0)
 }
 if(c.type==='Feitiço'){
   // A prévia do feitiço identifica de imediato a jogada da máquina.
   spark($('.divider'),'spellName',art(c.id)+'<strong>'+c.name+'</strong>',
    [{opacity:0,transform:'translateY(8px)'},{opacity:1,transform:'translateY(0)',offset:.18},
     {opacity:1,offset:.82},{opacity:0,transform:'translateY(-6px)'}],660,0)
 }
 if(type==='wave'){
   const half=$('#half'+(1-side));
   spark(half,'waveFront',Array.from({length:9},(_,i)=>'<i style="top:'+(i%3*9)+'%">'+icon(el,30)+'</i>').join(''),
    [{transform:'translateY('+(side?-125:125)+'%)',opacity:.1},{opacity:.88,offset:.48},{transform:'translateY('+(side?125:-125)+'%)',opacity:0}],535,0)
 }
 targets.forEach((key,k)=>{
   const node=$(key);if(!node)return;
   const rect=node.getBoundingClientRect(),[x,y]=point(rect),dx=origin[0]-x,dy=origin[1]-y;
   const impact=(cls,body,frames,duration,delay=0)=>spark(node,cls,body,frames,duration,delay);
   const unit=type==='summon'||type==='move',support=type==='heal'||type==='buff';
   const delay=type==='wave'?120+24*k:type==='blast'?236:type==='attack'?95:unit?145:190;
   if(unit||type==='land'){
     // A carta viaja da posição selecionada até o encaixe, sem alterar a área de clique.
     const ghost=document.createElement('div');
     ghost.className='arrival';ghost.setAttribute('aria-hidden','true');ghost.innerHTML=art(c.id);
     const size=Math.min(rect.height,rect.width);
     Object.assign(ghost.style,{width:size+'px',height:size+'px',top:y-size/2+'px',left:x-size/2+'px',borderColor:color});
     field.appendChild(ghost);
     run(ghost,[{transform:'translate('+dx+'px,'+dy+'px) scale(.66) rotate(-9deg)',opacity:.87},
       {transform:'scale(1.1)',opacity:1,offset:.78},{transform:'scale(1)',opacity:0}],280).onfinish=()=>ghost.remove();
     run(node,[{opacity:.14,scale:'.8'},{opacity:1,scale:'1.075',offset:.69},{opacity:1,scale:'1'}],340)
   }else if(type==='attack'){
     const from=$(cue.source);
     if(from)run(from,[{translate:'0 0'},{translate:(-dx*.14)+'px '+(-dy*.14)+'px',offset:.4},{translate:'0 0'}],205);
     impact('slash','',[{transform:'rotate(-43deg) scaleX(0)'},{transform:'rotate(-43deg) scaleX(1.3)',opacity:1,offset:.35},{transform:'rotate(-43deg) scaleX(.7)',opacity:0}],220,75)
   }else if(type!=='wave'){
     const rise=type==='blast',sx=rise?45:dx,sy=rise?-Math.min(192,y):dy;
     impact('projectile '+type,art(c.id),[
      {transform:'translate('+sx+'px,'+sy+'px) scale(.52) rotate(-100deg)',opacity:.75},
      {transform:'translate('+(sx*.48)+'px,'+(sy*.5-26)+'px) scale(1.1) rotate(-28deg)',opacity:1,offset:.5},
      {transform:'scale(.72)',opacity:.85}],delay)
   }
   if(!unit&&type!=='land'&&!support){
     run(node,[{translate:'0 0'},{translate:'-3px 2px',filter:'brightness(1.55)'},{translate:'3px -2px'},{translate:'0 0',filter:'brightness(1)'}],212,delay)
   }
   const emblem=support?icon(type==='heal'?'life':'sword',30,'#fff'):type==='attack'?'':icon(el,26);
   impact('rune '+type,emblem,[{opacity:0,transform:'scale(.24)'},{opacity:1,transform:'scale(.96)',offset:.28},{opacity:0,transform:'scale(1.55)'}],355,delay);
   const count=type==='blast'?14:type==='wave'?5:8;
   for(let n=0;n<count;n++){
     const a=n*Math.PI*2/count,r=(n%2?.55:.78)*Math.min(110,rect.height);
     const px=Math.round(Math.cos(a)*r),py=Math.round(Math.sin(a)*r);
     const dest=support?'translate('+px+'px,-'+(50+n*4)+'px)':'translate('+px+'px,'+py+'px) rotate(130deg)';
     impact('fleck '+(support?'plus':''),'',[{opacity:1,transform:'scale(.6)'},{opacity:1,offset:.35},{opacity:0,transform:dest+' scale(.42)'}],335,delay)
   }
 })
}

