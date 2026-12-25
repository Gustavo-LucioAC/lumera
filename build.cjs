const fs=require("fs"),sharp=require('sharp');
(async()=>{
const read=p=>fs.readFileSync(p,'utf8');
const rows=[0,157,314,470,627,765,907,1058,1254],sprites=[];
for(let i=0;i<64;i++){
 let x=i%8,y=i>>3;
 sprites.push({input:await sharp('cards.png').extract({left:Math.round(x*156.75)+4,top:rows[y]+4,width:149,height:rows[y+1]-rows[y]-8}).resize(128,128,{fit:'cover',kernel:'nearest'}).png().toBuffer(),left:x*128,top:y*128})
}
let art=await sharp({create:{width:1024,height:1024,channels:3,background:'#000'}}).composite(sprites).webp({quality:95}).toBuffer(),map=await sharp('map.png').webp({quality:96}).toBuffer();
const vars=[];
async function embed(key,s){
 const data=await s.webp({quality:93}).toBuffer();
 vars.push('--'+key+':url(data:image/webp;base64,'+data.toString('base64')+')')
}
await embed('sky',sharp('sky.png'));
await embed('covers',sharp('covers.png'));
for(let i=0;i<6;i++){
 const split=[496,503,502][i%3],top=i<3?0:split,left=i%3*512;
 await embed('isle'+i,sharp('islands.png').extract({left,top,width:512,height:i<3?split:1024-split}).resize(416,416,{fit:"contain",background:"#00000000"}))
}
// Cinco panoramas por imagem. A margem evita a mistura entre faixas.
for(const [sheet,ids] of [[48,49,50,51,75],[52,53,54,55,87]].entries()){
 const src='realms'+sheet+'.png', {width,height}=await sharp(src).metadata();
 for(const [row,id] of ids.entries()){
  const top=Math.round(row*height/5)+4;
  await embed('realm'+id,sharp(src).extract({left:0,top,width,height:Math.floor(height/5)-8}))
 }
}
const extra=[];
for(let i=0;i<24;i++){
 const x=i%6,y=Math.floor(i/6);
 extra.push({input:await sharp('elements.png').extract({left:x*256+6,top:y*256+6,width:244,height:244}).resize(160,160).png().toBuffer(),left:x*160,top:y*160})
}
await embed('extra',sharp({create:{width:960,height:640,channels:3,background:'#000'}}).composite(extra));
let html='<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Lumera | Ilhas Partidas</title><style>:root{'+vars.join(';')+';--map:url(data:image/webp;base64,'+map.toString('base64')+');--art:url(data:image/webp;base64,'+art.toString('base64')+')}'+read('style.css')+read('more.css')+read('passives.css')+read('expansion.css')+read('arena.css')+'</style></head><body><div id="app"></div><dialog id="pop"></dialog><div id="toast" role="status"></div><script>'+['passives.js','engine.js','icons.js','draft.js','ui.js','preview.js','world.js','arena.js','battle.js'].map(read).join('\n')+'</script></body></html>';
fs.writeFileSync('index.html',html);console.log(html.length)
})()



