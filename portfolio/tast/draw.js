/* TAST: original monochrome product drawings (shared) */
(function(){
var COL={Carbon:'#161616',Bone:'#e8e3d8',Concrete:'#8f8d88',Fog:'#c9c7c1',Moss:'#3f4a35',Clay:'#a2785a'};
var ACC={Carbon:'#2a2a2a',Bone:'#d4cec1',Concrete:'#777570',Fog:'#b3b0a9',Moss:'#2c3426',Clay:'#86614a'};
function hl(c){return (c==='Carbon'||c==='Moss'||c==='Clay')?'#e8e3d8':'#161616'}
// ---------- product drawings (original, monochrome) ----------
var GID=0;function wrap(inner,alt,bg){var g='sh'+(++GID);
  var t=alt?' transform="translate(200 200) scale(1.75) translate(-200 -205)"':'';
  return '<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">'+(bg?'<rect width="400" height="500" fill="'+bg+'"/>':'')+
  '<defs><linearGradient id="'+g+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset=".55" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".18"/></linearGradient></defs>'+
  '<ellipse cx="200" cy="372" rx="150" ry="14" fill="#000" opacity=".12"/><g'+t+'>'+inner.split('url(#sh)').join('url(#'+g+')')+'</g></svg>';
}
var D={
 pad:function(c){var f=COL[c],a=ACC[c],h=hl(c);return '<g transform="translate(0 40)">'+
  '<path d="M84 172C82 132 122 118 152 124H248C278 118 318 132 316 172L338 262C348 306 318 326 292 308L262 272H138L108 308C82 326 52 306 62 262Z" fill="'+f+'"/>'+
  '<path d="M84 172C82 132 122 118 152 124H248C278 118 318 132 316 172L338 262C348 306 318 326 292 308L262 272H138L108 308C82 326 52 306 62 262Z" fill="url(#sh)"/>'+
  '<g fill="'+a+'"><rect x="122" y="162" width="14" height="42" rx="3"/><rect x="108" y="176" width="42" height="14" rx="3"/></g>'+
  '<g fill="'+a+'"><circle cx="280" cy="160" r="9"/><circle cx="280" cy="200" r="9"/><circle cx="260" cy="180" r="9"/><circle cx="300" cy="180" r="9"/></g>'+
  '<circle cx="280" cy="160" r="3" fill="'+h+'" opacity=".6"/>'+
  '<g><circle cx="168" cy="232" r="24" fill="'+a+'"/><circle cx="168" cy="232" r="15" fill="'+f+'" stroke="'+a+'" stroke-width="3"/><circle cx="232" cy="232" r="24" fill="'+a+'"/><circle cx="232" cy="232" r="15" fill="'+f+'" stroke="'+a+'" stroke-width="3"/></g>'+
  '<rect x="184" y="152" width="32" height="4" rx="2" fill="'+h+'" opacity=".55"/>'+
  '<text x="200" y="185" text-anchor="middle" font-family="Anton,Impact" font-size="13" fill="'+h+'" opacity=".5" letter-spacing="2">TAST</text></g>';},
 kb:function(c,o){var f=COL[c],a=ACC[c],h=hl(c),cols=o&&o.tkl?18:15,w=o&&o.tkl?360:320,x0=200-w/2,y0=190,kw=(w-24-(cols-1)*3)/cols,s='';
  s+='<rect x="'+x0+'" y="'+(y0-14)+'" width="'+w+'" height="'+(5*(kw+3)+24)+'" rx="10" fill="'+f+'"/><rect x="'+x0+'" y="'+(y0-14)+'" width="'+w+'" height="'+(5*(kw+3)+24)+'" rx="10" fill="url(#sh)"/>';
  for(var r=0;r<5;r++){var x=x0+12;for(var k=0;k<cols;k++){var ww=kw;if(r===4&&k===4){ww=kw*6+15;}if(r===4&&k>4&&k<10)continue;
   var acc=(r===0&&k===0)||(r===2&&k===cols-1);s+='<rect x="'+x.toFixed(1)+'" y="'+(y0+r*(kw+3)-2).toFixed(1)+'" width="'+ww.toFixed(1)+'" height="'+kw.toFixed(1)+'" rx="3" fill="'+(acc?h:a)+'"/>';x+=ww+3;}}
  return '<g transform="translate(0 10)">'+s+'</g>';},
 box:function(c){var f=COL[c],a=ACC[c],h=hl(c);return '<g transform="translate(0 30)">'+
  '<polygon points="58,212 214,150 346,190 190,252" fill="'+f+'"/><polygon points="58,212 214,150 346,190 190,252" fill="#fff" opacity=".12"/>'+
  '<polygon points="58,212 190,252 190,292 58,252" fill="'+f+'"/><polygon points="58,212 190,252 190,292 58,252" fill="#000" opacity=".12"/>'+
  '<polygon points="190,252 346,190 346,230 190,292" fill="'+f+'"/><polygon points="190,252 346,190 346,230 190,292" fill="#000" opacity=".28"/>'+
  '<line x1="76" y1="236" x2="172" y2="265" stroke="'+h+'" stroke-width="2" opacity=".8"/>'+
  '<g stroke="'+a+'" stroke-width="3" stroke-linecap="round">'+[0,1,2,3,4,5].map(function(i){return '<line x1="'+(232+i*14)+'" y1="'+(176+i*4)+'" x2="'+(170+i*14)+'" y2="'+(200+i*4)+'"/>'}).join('')+'</g>'+
  '<circle cx="110" cy="246" r="4" fill="'+h+'"/></g>';},
 core:function(c){var f=c==='Carbon'?'#1d2a20':'#22382a',a='#0f1712',h='#d9d4c7',s='<g transform="translate(0 30)">';
  s+='<rect x="70" y="140" width="260" height="170" rx="10" fill="'+f+'"/><rect x="70" y="140" width="260" height="170" rx="10" fill="url(#sh)"/>';
  for(var i=0;i<20;i++){s+='<rect x="'+(98+i*10)+'" y="150" width="6" height="6" fill="#c8b27a"/><rect x="'+(98+i*10)+'" y="160" width="6" height="6" fill="#c8b27a"/>';}
  s+='<rect x="150" y="196" width="56" height="56" rx="3" fill="#111"/><rect x="156" y="202" width="44" height="44" rx="2" fill="#1a1a1a" stroke="#333"/>';
  s+='<rect x="226" y="206" width="30" height="40" rx="2" fill="#111"/>';
  s+='<rect x="300" y="182" width="44" height="36" rx="2" fill="#b9b6ae"/><rect x="300" y="226" width="44" height="36" rx="2" fill="#b9b6ae"/><rect x="304" y="270" width="38" height="28" rx="2" fill="#9c998f"/>';
  s+='<rect x="100" y="296" width="26" height="18" rx="2" fill="#b9b6ae"/><rect x="140" y="296" width="20" height="16" rx="2" fill="#b9b6ae"/><rect x="172" y="296" width="20" height="16" rx="2" fill="#b9b6ae"/>';
  [[84,154],[316,154],[84,296],[316,296]].forEach(function(p){s+='<circle cx="'+p[0]+'" cy="'+p[1]+'" r="6" fill="'+a+'" stroke="#c8b27a" stroke-width="2"/>'});
  s+='<text x="96" y="272" font-family="Anton,Impact" font-size="14" fill="'+h+'" opacity=".7" letter-spacing="2">TAST CORE</text></g>';return s;},
 shell:function(c){var f=COL[c],a=ACC[c],h=hl(c),s='<g transform="translate(0 30)"><rect x="80" y="150" width="240" height="160" rx="26" fill="'+f+'"/><rect x="80" y="150" width="240" height="160" rx="26" fill="url(#sh)"/>';
  for(var i=0;i<9;i++)s+='<rect x="'+(112+i*20)+'" y="176" width="8" height="58" rx="4" fill="'+a+'"/>';
  s+='<text x="112" y="286" font-family="Anton,Impact" font-size="22" fill="'+h+'" opacity=".75" letter-spacing="3">TAST</text><circle cx="290" cy="278" r="5" fill="'+h+'"/></g>';return s;},
 pocket:function(c){var f=COL[c],a=ACC[c],h=hl(c);return '<g transform="translate(0 10)"><rect x="118" y="90" width="164" height="270" rx="26" fill="'+f+'"/><rect x="118" y="90" width="164" height="270" rx="26" fill="url(#sh)"/>'+
  '<rect x="136" y="110" width="128" height="104" rx="6" fill="#0b0b0b"/><rect x="144" y="118" width="112" height="88" fill="#2b2f2c"/><path d="M150 190 L180 160 L198 176 L222 148 L250 190Z" fill="#4a514c"/>'+
  '<g fill="'+a+'"><rect x="152" y="252" width="12" height="38" rx="3"/><rect x="139" y="265" width="38" height="12" rx="3"/><circle cx="240" cy="258" r="11"/><circle cx="216" cy="282" r="11"/></g>'+
  '<rect x="172" y="320" width="22" height="6" rx="3" fill="'+a+'"/><rect x="206" y="320" width="22" height="6" rx="3" fill="'+a+'"/>'+
  '<text x="200" y="236" text-anchor="middle" font-family="Anton,Impact" font-size="12" fill="'+h+'" opacity=".55" letter-spacing="3">TAST POCKET</text></g>';},
 caps:function(c){var f=COL[c],a=ACC[c],h=hl(c),L='TASTPLAY',s='<g transform="translate(0 20)">';
  for(var i=0;i<8;i++){var x=86+(i%4)*60,y=160+Math.floor(i/4)*72;s+='<rect x="'+x+'" y="'+(y+8)+'" width="52" height="52" rx="8" fill="'+a+'"/><rect x="'+(x+5)+'" y="'+y+'" width="42" height="44" rx="7" fill="'+(i===0?h:f)+'"/><rect x="'+(x+5)+'" y="'+y+'" width="42" height="44" rx="7" fill="url(#sh)"/><text x="'+(x+26)+'" y="'+(y+29)+'" text-anchor="middle" font-family="Inter,Arial" font-weight="600" font-size="14" fill="'+(i===0?f:h)+'" opacity=".8">'+L[i]+'</text>';}
  return s+'</g>';},
 cable:function(c){var f=COL[c],h=hl(c),s='<g transform="translate(0 30)" fill="none" stroke="'+f+'" stroke-width="9" stroke-linecap="round">';
  for(var i=0;i<9;i++)s+='<ellipse cx="'+(140+i*14)+'" cy="230" rx="14" ry="40"/>';
  s+='<path d="M140 270 C100 310 90 330 70 300"/><path d="M252 190 C290 150 320 160 330 120"/></g><g transform="translate(0 30)"><rect x="52" y="292" width="26" height="40" rx="5" fill="'+f+'" transform="rotate(-30 65 312)"/><rect x="318" y="96" width="24" height="34" rx="5" fill="'+f+'"/><rect x="324" y="88" width="12" height="10" fill="#b9b6ae"/></g>';return s;},
 sleeve:function(c){var f=COL[c],a=ACC[c],h=hl(c);return '<g transform="translate(0 30)"><rect x="70" y="150" width="260" height="170" rx="22" fill="'+f+'"/><rect x="70" y="150" width="260" height="170" rx="22" fill="url(#sh)"/><path d="M70 196 H330" stroke="'+a+'" stroke-width="3" stroke-dasharray="2 6"/><rect x="184" y="140" width="32" height="22" rx="6" fill="'+a+'"/><rect x="96" y="276" width="70" height="20" rx="3" fill="'+h+'" opacity=".85"/><text x="131" y="291" text-anchor="middle" font-family="Anton,Impact" font-size="12" fill="'+f+'" letter-spacing="1.5">TAST×NV</text></g>';},
 mat:function(c){var f=COL[c],a=ACC[c],h=hl(c),s='<g transform="translate(0 40)"><polygon points="40,250 250,170 370,215 160,300" fill="'+f+'"/><polygon points="40,250 250,170 370,215 160,300" fill="url(#sh)"/>';for(var i=1;i<6;i++)s+='<path d="M'+(40+i*20)+' '+(250+i*8.5)+' L'+(250+i*20)+' '+(170+i*7.5)+'" stroke="'+a+'" stroke-width="1.5" opacity=".7" fill="none"/>';return s+'<polygon points="40,250 160,300 160,306 40,256" fill="#000" opacity=".25"/></g>';},
 dock:function(c){var f=COL[c],a=ACC[c],h=hl(c);return '<g transform="translate(0 30)"><path d="M90 300 L120 200 H280 L310 300Z" fill="'+f+'"/><path d="M90 300 L120 200 H280 L310 300Z" fill="url(#sh)"/><rect x="140" y="214" width="120" height="10" rx="5" fill="'+a+'"/><rect x="104" y="296" width="192" height="12" rx="4" fill="'+a+'"/><circle cx="200" cy="270" r="4" fill="'+h+'"/></g>';}
};
function draw(p,c,alt,bg){return wrap(D[p.d](c,p.o),alt,bg)}
window.TAST={COL:COL,ACC:ACC,D:D,wrap:wrap,draw:draw};
})();
