const glyphs={
A:'0e11111f111111',B:'1e11111e11111e',C:'0f10101010100f',D:'1e11111111111e',E:'1f10101e10101f',F:'1f10101e101010',G:'0f10101711110f',H:'1111111f111111',I:'0e04040404040e',J:'0702020212120c',K:'11121418141211',L:'1010101010101f',M:'111b1515111111',N:'11191515131111',O:'0e11111111110e',P:'1e11111e101010',Q:'0e11111115120d',R:'1e11111e141211',S:'0f10100e01011e',T:'1f040404040404',U:'1111111111110e',V:'11111111110a04',W:'1111111515150a',X:'11110a040a1111',Y:'11110a04040404',Z:'1f01020408101f',' ':'00000000000000',
0:'0e11131519110e',1:'040c040404040e',2:'0e11010204081f',3:'1e01010e01011e',4:'02060a121f0202',5:'1f10101e01011e',6:'0e10101e11110e',7:'1f010204080808',8:'0e11110e11110e',9:'0e11110f01010e'};
function pixel(s,h=20){
 let path='',x=0;for(let ch of s.toUpperCase()){
 let l=ch.normalize('NFD')[0],g=glyphs[l]||glyphs[' '];
 for(let y=0;y<7;y++)for(let j=0;j<5;j++)if(parseInt(g.slice(y*2,y*2+2),16)&(16>>j))path+='M'+(x+j-(l==='I'?1:0))+' '+y+'h1.22v1h-1.22z';
 if(l!==ch)path+=ch==='Ã'?'M'+x+' -1h1v-1h2v1h2v-1h-1v2h-2v-1h-1v1h-1z':'M'+(x+2)+' -1h2v-1h-2z';
 x+=l==='I'||ch===' '?4:6}
 return '<svg class="pix" aria-label="'+s+'" role="img" viewBox="0 0 '+(x-.6)+' 7" style="height:'+h+'px;max-width:100%;aspect-ratio:'+(x-.6)+'/7" fill="currentColor"><title>'+s+'</title><path d="'+path+'"/></svg>'
}
const paths={
map:'M1 3h3V2h3v1h3v1h3V3h2v10h-3v1H9v-1H6v-1H4v1H1z M3 5v6h1v-1h1V4H4v1z M7 5v6h2v1h1V6H9V5z M12 6v6h1V6z',
sword:'M1 1h4v1h1v1h1v1h1v1H7v1H6v1H5V6H4V5H3V4H2V3H1z M15 1v4h-2v2h-2v2H9v1h1v1h1v-1h1V9h1v2h-1v1h1v1h2v2h-3v-1h-1v-1h-1v1H8v-1h1v-1H7v1h1v1H6v-1H5v1H4v1H1v-2h2v-1h1v-1H3V9h1v1h1v1h1V9H5V8h2V6h2V4h2V2h2V1z',
deck:'M1 3h3v2H3v6h1v2H2V9H1z M5 1h8v2H7v8H5z M8 4h7v11H8z M10 6v7h3V6z',
bag:'M2 2h12v2h1v2h1v2h-1v6H1V8H0V6h1V4h1z M3 9v3h5V9z M10 9v3h3V9z M4 4v3h2V4z M10 4v3h2V4z',
book:'M1 2h5v1h4V2h5v12h-5v1H6v-1H1z M3 4v8h3v1h1V5H6V4z M9 5v8h1v-1h3V4h-3v1z',
sound:'M1 6h3V5h1V4h1V3h1V2h2v12H7v-1H6v-1H5v-1H4v-1H1z M11 5h1v1h1v4h-1v1h-1z M13 2h1v2h1v2h1v4h-1v2h-1v2h-1v-3h1V5h-1z',
mute:'M1 6h3V5h1V4h1V3h2v10H6v-1H5v-1H4v-1H1z M10 5h2v2h2V5h2v2h-2v2h2v2h-2V9h-2v2h-2V9h2V7h-2z',
lock:'M5 1h6v1h1v1h1v4h2v8H1V7h2V3h1V2h1z M6 3v1H5v3h6V4h-1V3z M7 9v4h2V9z',
tick:'M1 8h3v1h1v1h1V9h1V8h1V7h1V6h1V5h1V4h1V3h3v3h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H8v1H7v1H5v-1H4v-1H3v-1H2v-1H1z',
star:'M7 0h2v4h2v2h4v2h-1v1h-2v4h1v2h-3v-1H9v-1H7v1H6v1H3v-2h1V9H2V8H1V6h4V4h2z',
life:'M2 2h4v1h1v1h2V3h1V2h4v1h1v1h1v5h-2v2h-2v2h-2v2H6v-2H4v-2H2V9H0V4h1V3h1z',
bolt:'M8 0h5v2h-1v2h-1v2h4v1h-1v1h-1v1h-1v1h-1v1h-1v1H9v1H8v1H7v1H6v1H4v-2h1v-2h1v-2H1V9h1V8h1V7h1V6h1V5h1V3h1V2h1z',
flag:'M2 1h2v1h5v1h5v7H9V9H4v6H2z',
down:'M2 5h3v2h2v2h2V7h2V5h3v3h-2v2h-2v2H6v-2H4V8H2z',
land:'M0 14v-2h2v-2h1V8h2V6h1V4h2v2h1v2h2V6h2v3h1v2h2v3z',
0:'M7 0h2v2h2v2h1v3h1V5h1v3h1v5h-2v2H4v-1H2v-2H1V8h1V6h2v3h1V5h2z',
1:'M7 0h2v2h1v2h2v2h1v2h1v5h-2v2H4v-2H2V8h1V6h1V4h2V2h1z',
2:'M1 12V8h2V6h2V4h3V3h4V2h3v5h-1v3h-2v2h-2v1H5v-2h2v-1h2V8h2V7H8v1H6v1H4v2H3v3H1z',
3:'M0 5h8V3H7v1H5V2h1V1h4v1h1v4h-1v1H0z M2 8h10V7h1V6h-1V4h3v1h1v4h-1v1H2z M5 11h7v1h1v3H9v-2H5z',
7:'M5 0h2v3h2V0h2v3h2v2h3v2h-3v2h3v2h-3v2h-2v3H9v-3H7v3H5v-3H3v-2H0V9h3V7H0V5h3V3h2zm0 5v6h6V5zM7 7h2v2H7z',
8:'M2 0h12v2h-1v3l-3 3 3 3v3h1v2H2v-2h1v-3l3-3-3-3V2H2zm3 2v2h6V2zm3 7-3 4h6z',
9:'M7 0h2v3H7zM7 13h2v3H7zM0 7h3v2H0zM13 7h3v2h-3zM4 6h2V4h4v2h2v4h-2v2H6v-2H4zM2 2h2v2H2zM12 2h2v2h-2zM2 12h2v2H2zM12 12h2v2h-2z',
10:'M10 0L6 5v5l4 2 6-2-3 4-4 2-5-1-4-5V6l3-4zM12 2h2v2h2v1h-2v2h-2V5h-2V4h2z',
11:'M8 0h6L9 6h5L3 16l3-7H1z',
12:'M0 11l5-6 5-2h3l2-2 1 3-2 2v4l-4 4H5l-2 1H0zm2 1 5-2 6-5 1-2-5 5zM2 1h2v2H2z',
5:'M7 0h2v3l3-2v2L9 6v1h1l3-2v2h3v2h-3v2l-3-2H9v1l3 3v2l-3-2v3H7v-3l-3 2v-2l3-3V9H6l-3 2V9H0V7h3V5l3 2h1V6L4 3V1l3 2z',
6:'M0 15l5-9h6l5 9H9l-1-5-2 5zM7 4V0h2v4zM4 5L1 2h3l2 3zM10 5l2-3h3l-3 3z',
4:'M7 0h2v3h2v2h2v2h3v2h-3v2h-2v2H9v3H7v-3H5v-2H3V9H0V7h3V5h2V3h2z'};
function icon(k,size=20,color='currentColor'){
 let html='<path fill-rule="evenodd" d="'+paths[k]+'"/>';
 if(k===0)html+='<path fill="#ffdf72" d="M7 7h2v2h2v4H9v2H6v-2H5v-3h2z"/>';
 if(k===1)html+='<path fill="#cafbff" d="M4 8h2v3h2v2H5v-1H4z"/>';
 if(k==='coin')html='<path fill="#c57527" d="M4 1h8v2h2v2h2v7h-2v2h-2v2H4v-2H2v-2H0V5h2V3h2z"/><path fill="#ffdb54" d="M4 1h8v2h2v2h1v6h-2v2h-2v1H4v-2H2v-2H1V5h1V3h2z"/><path fill="#ef9e30" d="M6 4h5v1h1v6H6z"/><path fill="#fff49b" d="M3 4h3v2H4v3H2V6h1zM7 5h2v6H7z"/>';
 return '<svg aria-hidden="true" width="'+size+'" height="'+size+'" viewBox="0 0 16 16" fill="'+(colors[k]||color)+'" shape-rendering="crispEdges">'+html+'</svg>'
}
const logo='<svg viewBox="0 0 22 24" height="46" shape-rendering="crispEdges"><path fill="#f7b455" d="M11 0l10 12-10 12L1 12z"/><path fill="#2b2143" d="M11 3l8 9-8 9-8-9z"/><path fill="#ffa659" d="M11 5l4 5h-8z"/><path fill="#65e5ff" d="M4 12l6-1v7z"/><path fill="#ba8aff" d="M18 12l-6-1v7z"/><path fill="#fff0a1" d="M11 7l2 4-2 4-2-4zM0 11h4v2H0zM18 11h4v2h-4z"/></svg>'+pixel('Lumera',23);
