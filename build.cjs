const fs=require("fs"),sharp=require('sharp');
(async()=>{
const read=p=>fs.readFileSync(p,'utf8');
const rows=[0,157,314,470,627,765,907,1058,1254],sprites=[];
for(let i=0;i<64;i++){
 let x=i%8,y=i>>3;
 sprites.push({input:await sharp('cards.png').extract({left:Math.round(x*156.75)+4,top:rows[y]+4,width:149,height:rows[y+1]-rows[y]-8}).resize(128,128,{fit:'cover',kernel:'nearest'}).png().toBuffer(),left:x*128,top:y*128})
}
let art=await sharp({create:{width:1024,height:1024,channels:3,background:'#000'}}).composite(sprites).webp({quality:95}).toBuffer(),map=await sharp('map.png').webp({quality:96}).toBuffer();
let html='<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Lumera | Ilhas Partidas</title><style>:root{--map:url(data:image/webp;base64,'+map.toString('base64')+');--art:url(data:image/webp;base64,'+art.toString('base64')+')}'+read('style.css')+read('more.css')+read('passives.css')+'</style></head><body><div id="app"></div><dialog id="pop"></dialog><div id="toast" role="status"></div><script>'+['passives.js','engine.js','icons.js','draft.js','ui.js','preview.js','battle.js'].map(read).join('\n')+'</script></body></html>';
fs.writeFileSync('index.html',html);console.log(html.length)
})()



