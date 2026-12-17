(function(){
"use strict";
var $=function(s,r){return (r||document).querySelector(s)},$$=function(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s))};
var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]})};
var app=$("#app");
var state={cat:"All",concerns:{},q:"",interest:{}};
var reduce=window.matchMedia&&matchMedia("(prefers-reduced-motion: reduce)").matches;
var FULLM=window.matchMedia("(hover:hover) and (pointer:fine) and (min-width:810px)");
var PHOTOS={"0":"/img/skin-consultation.webp","hero":"/img/hero-treatment-room.webp","1":"/img/clinical-facial.webp","2":"/img/chemical-peel.webp","3":"/img/microneedling.webp","4":"/img/led-light-therapy.webp","5":"/img/laser-resurfacing.webp","6":"/img/neuromodulator.webp","7":"/img/dermal-filler.webp","8":"/img/about-treatment-room.webp","9":"/img/skincare-shelves.webp","10":"/img/cream-texture.webp","11":"/img/olive-branches-vase.webp","12":"/img/towels-river-stones.webp","13":"/img/architectural-corridor.webp"};

/* ---------- lit still-life renders ---------- */
var PAL=[
 {bg:"#D9CFBE",fl:"#C4B7A1",a:"#5F6340",b:"#EFE8DA",c:"#8A7C6A",d:"#5A5046"},
 {bg:"#E5DDCD",fl:"#D3C7B1",a:"#8A7C6A",b:"#F4EFE6",c:"#5F6340",d:"#5A5046"},
 {bg:"#C9C3AA",fl:"#B5AD91",a:"#F1EADB",b:"#5A5046",c:"#5F6340",d:"#3D372F"},
 {bg:"#D8CCBA",fl:"#C3B5A0",a:"#5A5046",b:"#EFE8DA",c:"#8A7C6A",d:"#3D372F"},
 {bg:"#E2DAC8",fl:"#CFC3AC",a:"#F4EFE6",b:"#5F6340",c:"#8A7C6A",d:"#5A5046"},
 {bg:"#CDC6B0",fl:"#BAB197",a:"#EFE8DA",b:"#8A7C6A",c:"#5A5046",d:"#3D372F"},
 {bg:"#DBD0BE",fl:"#C8BCA5",a:"#5F6340",b:"#F4EFE6",c:"#5A5046",d:"#3D372F"},
 {bg:"#E8E0D0",fl:"#D6CAB3",a:"#8A7C6A",b:"#5F6340",c:"#F4EFE6",d:"#5A5046"}
];
var G; // current filter ids
function sh(x,y,w,l){return '<polygon points="'+x+','+y+' '+(x+w)+','+y+' '+(x+w+l)+','+(y+11)+' '+(x+l*.8)+','+(y+15)+'" fill="#2A2621" opacity=".24" filter="url(#'+G.b8+')"/><ellipse cx="'+(x+w/2)+'" cy="'+(y+1)+'" rx="'+(w*.62)+'" ry="4" fill="#2A2621" opacity=".4" filter="url(#'+G.b3+')"/>'}
function hl(x,y,w,h){return '<rect x="'+(x+w*.13)+'" y="'+(y+5)+'" width="'+(w*.09)+'" height="'+(h-10)+'" fill="#fff" opacity=".3" rx="2"/><rect x="'+(x+w*.7)+'" y="'+y+'" width="'+(w*.3)+'" height="'+h+'" fill="#1a1612" opacity=".15"/>'}
function bottle(x,y,w,h,f,cap,lab){var nh=h*.11,ch=h*.13;return sh(x,y,w,w*1.2)+'<rect x="'+x+'" y="'+(y-h)+'" width="'+w+'" height="'+h+'" rx="3" fill="'+f+'"/><rect x="'+(x+w*.3)+'" y="'+(y-h-nh)+'" width="'+(w*.4)+'" height="'+nh+'" fill="'+f+'"/><rect x="'+(x+w*.22)+'" y="'+(y-h-nh-ch)+'" width="'+(w*.56)+'" height="'+ch+'" rx="2" fill="'+cap+'"/>'+hl(x,y-h,w,h)+'<rect x="'+(x+w*.15)+'" y="'+(y-h*.62)+'" width="'+(w*.7)+'" height="'+(h*.3)+'" fill="'+lab+'" opacity=".93"/><rect x="'+(x+w*.25)+'" y="'+(y-h*.52)+'" width="'+(w*.5)+'" height="1.2" fill="'+f+'" opacity=".7"/><rect x="'+(x+w*.25)+'" y="'+(y-h*.45)+'" width="'+(w*.3)+'" height="1.2" fill="'+f+'" opacity=".5"/>'}
function dropper(x,y,w,h,f,cap,lab){var bulb=h*.3;return sh(x,y,w,w*1.2)+'<rect x="'+x+'" y="'+(y-h)+'" width="'+w+'" height="'+h+'" rx="4" fill="'+f+'"/>'+hl(x,y-h,w,h)+'<rect x="'+(x+w*.25)+'" y="'+(y-h-9)+'" width="'+(w*.5)+'" height="11" fill="'+cap+'"/><rect x="'+(x+w*.36)+'" y="'+(y-h-9-bulb)+'" width="'+(w*.28)+'" height="'+bulb+'" rx="'+(w*.14)+'" fill="'+cap+'"/><rect x="'+(x+w*.18)+'" y="'+(y-h*.6)+'" width="'+(w*.64)+'" height="'+(h*.26)+'" fill="'+lab+'" opacity=".93"/>'}
function jar(x,y,w,h,f,lid){return sh(x,y,w,w*.9)+'<rect x="'+x+'" y="'+(y-h)+'" width="'+w+'" height="'+h+'" rx="4" fill="'+f+'"/>'+hl(x,y-h,w,h)+'<rect x="'+(x-3)+'" y="'+(y-h-h*.28)+'" width="'+(w+6)+'" height="'+(h*.28)+'" rx="3" fill="'+lid+'"/><rect x="'+(x-3)+'" y="'+(y-h-h*.28)+'" width="'+(w+6)+'" height="2" fill="#fff" opacity=".3"/>'}
function sphere(cx,cy,r,f){return '<ellipse cx="'+(cx+r*.55)+'" cy="'+(cy+r+3)+'" rx="'+(r*1.4)+'" ry="'+(r*.16)+'" fill="#2A2621" opacity=".3" filter="url(#'+G.b8+')"/><circle cx="'+cx+'" cy="'+cy+'" r="'+r+'" fill="'+f+'"/><circle cx="'+(cx+r*.32)+'" cy="'+(cy+r*.1)+'" r="'+(r*.95)+'" fill="#1a1612" opacity=".16" filter="url(#'+G.b8+')" clip-path="circle('+r+'px at '+(r)+'px '+(r)+'px)" style="display:none"/><path d="M'+(cx+r*.25)+' '+(cy-r*.97)+'A'+r+' '+r+' 0 0 1 '+(cx+r*.25)+' '+(cy+r*.97)+'A'+(r*.8)+' '+r+' 0 0 0 '+(cx+r*.25)+' '+(cy-r*.97)+'Z" fill="#1a1612" opacity=".2"/><ellipse cx="'+(cx-r*.38)+'" cy="'+(cy-r*.42)+'" rx="'+(r*.22)+'" ry="'+(r*.14)+'" fill="#fff" opacity=".4" filter="url(#'+G.b3+')"/>'}
function stone(cx,cy,rx,ry,f){return '<ellipse cx="'+(cx+rx*.5)+'" cy="'+(cy+ry*.85)+'" rx="'+(rx*1.3)+'" ry="'+(ry*.3)+'" fill="#2A2621" opacity=".3" filter="url(#'+G.b8+')"/><ellipse cx="'+cx+'" cy="'+cy+'" rx="'+rx+'" ry="'+ry+'" fill="'+f+'"/><ellipse cx="'+(cx-rx*.3)+'" cy="'+(cy-ry*.35)+'" rx="'+(rx*.4)+'" ry="'+(ry*.25)+'" fill="#fff" opacity=".22" filter="url(#'+G.b3+')"/>'}
function arch(x,y,w,h,f){var r=w/2;return '<path d="M'+x+' '+y+'V'+(y-h+r)+'A'+r+' '+r+' 0 0 1 '+(x+w)+' '+(y-h+r)+'V'+y+'Z" fill="'+f+'"/>'}
function branch(x,y,len,ang,f){var rad=ang*Math.PI/180,ex=x+Math.cos(rad)*len,ey=y-Math.sin(rad)*len,s='<path d="M'+x+' '+y+'Q'+((x+ex)/2)+' '+(y-Math.sin(rad)*len*.7)+' '+ex+' '+ey+'" stroke="'+f+'" stroke-width="2" fill="none"/>';for(var i=1;i<=8;i++){var t=i/8.5,px=x+(ex-x)*t,py=y+(ey-y)*t-Math.sin(t*3)*8,side=i%2?-1:1;s+='<ellipse cx="'+(px+side*10)+'" cy="'+(py-4)+'" rx="13" ry="3.6" transform="rotate('+(side*-28-ang*.4)+' '+(px+side*10)+' '+(py-4)+')" fill="'+f+'"/>'}return s}
function plinth(x,y,w,h,f){return sh(x,y,w,w*.7)+'<rect x="'+x+'" y="'+(y-h)+'" width="'+w+'" height="'+h+'" fill="'+f+'"/><rect x="'+(x+w*.74)+'" y="'+(y-h)+'" width="'+(w*.26)+'" height="'+h+'" fill="#1a1612" opacity=".16"/><polygon points="'+x+','+(y-h)+' '+(x+w)+','+(y-h)+' '+(x+w-9)+','+(y-h-13)+' '+(x+9)+','+(y-h-13)+'" fill="#fff" opacity=".28"/>'}
function vase(x,y,w,h){return sh(x,y,w,w*1.1)+'<rect x="'+x+'" y="'+(y-h)+'" width="'+w+'" height="'+h+'" rx="'+(w*.3)+'" fill="#F8F3E8" opacity=".5" stroke="#8A7C6A" stroke-width="1"/><rect x="'+(x+w*.14)+'" y="'+(y-h+8)+'" width="'+(w*.1)+'" height="'+(h*.6)+'" fill="#fff" opacity=".55"/>'}
function bed(x,y,w,p){return sh(x,y,w,40)+'<rect x="'+(x+8)+'" y="'+(y-30)+'" width="'+(w-16)+'" height="30" fill="'+p.d+'"/><rect x="'+x+'" y="'+(y-54)+'" width="'+w+'" height="26" rx="8" fill="#F1EADB"/><rect x="'+x+'" y="'+(y-54)+'" width="'+w+'" height="5" rx="3" fill="#fff" opacity=".5"/><ellipse cx="'+(x+w*.16)+'" cy="'+(y-62)+'" rx="'+(w*.14)+'" ry="9" fill="#F8F3E8"/><rect x="'+(x+w*.55)+'" y="'+(y-60)+'" width="'+(w*.3)+'" height="8" rx="2" fill="'+p.a+'"/>'}
function stool(cx,y,p){return sh(cx-20,y,40,26)+'<ellipse cx="'+cx+'" cy="'+(y-62)+'" rx="30" ry="8" fill="'+p.c+'"/><rect x="'+(cx-30)+'" y="'+(y-62)+'" width="60" height="9" fill="'+p.d+'"/><rect x="'+(cx-22)+'" y="'+(y-54)+'" width="4" height="54" fill="'+p.d+'"/><rect x="'+(cx+18)+'" y="'+(y-54)+'" width="4" height="54" fill="'+p.d+'"/>'}
function towels(x,y,w,n,p){var s=sh(x,y,w,30);for(var i=0;i<n;i++){s+='<rect x="'+(x+(i%2)*3)+'" y="'+(y-(i+1)*14)+'" width="'+(w-(i%2)*3)+'" height="14" rx="3" fill="'+(i%2?"#EFE8DA":"#F8F3E8")+'"/><rect x="'+(x+(i%2)*3)+'" y="'+(y-(i+1)*14+12)+'" width="'+(w-(i%2)*3)+'" height="2" fill="#2A2621" opacity=".12"/>'}return s}
function bowl(cx,y,w,f){return sh(cx-w/2,y,w,w*.4)+'<path d="M'+(cx-w/2)+' '+(y-w*.3)+'A'+(w/2)+' '+(w*.34)+' 0 0 0 '+(cx+w/2)+' '+(y-w*.3)+'Z" fill="'+f+'"/><ellipse cx="'+cx+'" cy="'+(y-w*.3)+'" rx="'+(w/2)+'" ry="'+(w*.07)+'" fill="#fff" opacity=".35"/><ellipse cx="'+cx+'" cy="'+(y-w*.3)+'" rx="'+(w*.44)+'" ry="'+(w*.05)+'" fill="#2A2621" opacity=".3"/>'}
function shelf(x,y,w,p){return '<rect x="'+x+'" y="'+(y+6)+'" width="'+w+'" height="10" fill="#2A2621" opacity=".2" filter="url(#'+G.b8+')"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="6" fill="'+p.c+'"/><rect x="'+x+'" y="'+y+'" width="'+w+'" height="2" fill="#fff" opacity=".3"/>'}
function windowArch(x,y,w,h,p,lit){var r=w/2;return arch(x-8,y+8,w+16,h+8,p.c)+arch(x,y,w,h,lit||"#FBF4E2")+'<rect x="'+(x+w/2-1)+'" y="'+(y-h+r)+'" width="2" height="'+(h-r)+'" fill="'+p.c+'" opacity=".7"/><rect x="'+x+'" y="'+(y-h*.45)+'" width="'+w+'" height="2" fill="'+p.c+'" opacity=".7"/>'}
function smear(x,y,p){return '<path d="M'+x+' '+y+'c30 -26 90 -34 150 -12c26 10 40 24 10 34c-50 16 -120 10 -160 -22z" fill="#F6F0E2"/><path d="M'+(x+10)+' '+(y-2)+'c40 -14 90 -18 130 -4" stroke="#fff" stroke-width="3" fill="none" opacity=".6"/><rect x="'+(x+130)+'" y="'+(y-30)+'" width="90" height="7" rx="3" transform="rotate(-18 '+(x+130)+' '+(y-30)+')" fill="'+p.d+'"/>'}
function lightpool(x1,x2,fy){return '<polygon points="'+x1+',0 '+(x1+90)+',0 '+x2+','+fy+' '+(x2-150)+','+fy+'" fill="#FFF7E4" opacity=".3" filter="url(#'+G.b16+')"/><polygon points="'+(x2-150)+','+fy+' '+x2+','+fy+' '+(x2+60)+',500 '+(x2-120)+',500" fill="#FFF7E4" opacity=".2" filter="url(#'+G.b16+')"/>'}
var SC=[
 function(p){return {fy:352,s:windowArch(36,330,118,250,p)+lightpool(40,250,352)+plinth(236,420,100,92,p.c)+vase(268,328,36,62)+branch(286,330,120,84,p.a)+stone(360,396,24,10,p.b)}},
 function(p){return {fy:330,s:lightpool(200,330,330)+'<rect x="0" y="330" width="400" height="170" fill="#F1EADB"/><rect y="330" width="400" height="6" fill="#2A2621" opacity=".1"/>'+jar(70,420,118,60,p.a,p.c)+bottle(236,424,60,150,p.c,p.a,p.b)+towels(300,440,78,3,p)}},
 function(p){return {fy:350,s:lightpool(220,300,350)+dropper(140,392,66,126,p.b,p.d,p.a)+sphere(284,342,52,p.a)+bowl(78,420,110,p.c)}},
 function(p){return {fy:350,s:windowArch(240,310,110,230,p,"#F6EEDA")+lightpool(200,200,350)+plinth(44,430,120,110,p.c)+bottle(76,320,54,150,p.a,p.b,p.b)+bottle(226,424,52,110,p.b,p.d,p.a)+stone(340,420,30,12,p.c)}},
 function(p){return {fy:360,s:'<circle cx="200" cy="215" r="128" fill="#FBF4E2" opacity=".85"/><circle cx="200" cy="215" r="128" fill="none" stroke="'+p.b+'" stroke-width="22"/><circle cx="200" cy="215" r="150" fill="#FFF7E4" opacity=".25" filter="url(#'+G.b16+')"/>'+stool(120,430,p)+stone(310,420,34,13,p.a)}},
 function(p){return {fy:352,s:lightpool(60,170,352)+'<rect x="156" y="60" width="92" height="292" fill="'+p.a+'"/><rect x="156" y="60" width="92" height="292" fill="#fff" opacity=".12"/><rect x="226" y="60" width="22" height="292" fill="#1a1612" opacity=".18"/>'+sphere(104,336,40,p.b)+jar(282,430,80,44,p.c,p.b)}},
 function(p){return {fy:350,s:plinth(60,430,170,70,p.c)+dropper(82,360,50,100,p.b,p.d,p.a)+dropper(150,360,46,140,p.a,p.d,p.b)+branch(300,430,130,74,p.a)+stone(320,436,26,10,p.c)+lightpool(240,260,350)}},
 function(p){return {fy:350,s:shelf(30,240,170,p)+jar(46,240,58,34,p.c,p.b)+bottle(122,240,36,70,p.b,p.d,p.a)+sphere(150,365,50,p.a)+sphere(240,392,34,p.b)+jar(286,440,84,50,p.c,p.b)+lightpool(250,270,350)}},
 function(p){return {fy:340,s:windowArch(50,320,120,260,p)+lightpool(50,230,340)+bed(176,436,200,p)+stool(110,450,p)+vase(352,340,24,40)+branch(364,300,70,86,p.a)}},
 function(p){return {fy:500,s:shelf(24,170,352,p)+jar(40,170,62,38,p.a,p.c)+bottle(130,170,38,84,p.c,p.d,p.b)+dropper(190,170,38,70,p.b,p.d,p.a)+jar(260,170,76,44,p.d,p.b)+shelf(24,340,352,p)+bottle(60,340,44,96,p.b,p.a,p.c)+jar(140,340,86,46,p.c,p.b)+dropper(262,340,40,80,p.a,p.b,p.b)+bowl(342,340,60,p.d)}},
 function(p){return {fy:300,s:'<rect y="300" width="400" height="200" fill="'+p.c+'"/><rect y="300" width="400" height="200" fill="#fff" opacity=".14"/>'+lightpool(90,260,300)+smear(60,380,p)+stone(330,430,38,14,p.b)+jar(40,330,70,40,p.d,p.b)}},
 function(p){return {fy:360,s:lightpool(240,300,360)+plinth(110,440,180,140,p.c)+vase(170,300,60,120)+branch(200,300,210,80,p.a)+branch(200,300,170,102,p.a)+stone(340,430,30,11,p.d)}},
 function(p){return {fy:350,s:towels(70,440,130,5,p)+bowl(290,440,120,p.c)+stone(250,430,22,9,p.a)+stone(330,396,18,8,p.d)+lightpool(200,240,350)}},
 function(p){return {fy:360,s:windowArch(84,360,232,330,p,"#F9F1DD")+lightpool(100,260,360)+'<rect x="120" y="420" width="170" height="14" fill="'+p.d+'"/><rect x="128" y="434" width="8" height="50" fill="'+p.d+'"/><rect x="274" y="434" width="8" height="50" fill="'+p.d+'"/>'+vase(140,420,26,44)+branch(153,376,70,84,p.a)}}
];
var uid=0;
function svgArt(i,label){var p=PAL[i%PAL.length],id="u"+(++uid),sc;G={b3:id+"a",b8:id+"b",b16:id+"c"};sc=SC[i%SC.length](p);
 return '<svg viewBox="0 0 400 500" preserveAspectRatio="xMidYMid slice" role="img" aria-label="'+esc(label||"Studio still life")+'"><defs><filter id="'+G.b3+'" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="2.5"/></filter><filter id="'+G.b8+'" x="-30%" y="-60%" width="160%" height="220%"><feGaussianBlur stdDeviation="7"/></filter><filter id="'+G.b16+'" x="-40%" y="-40%" width="180%" height="180%"><feGaussianBlur stdDeviation="16"/></filter><filter id="'+id+'g" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".9" numOctaves="2" seed="'+(i+3)+'"/><feColorMatrix values="0 0 0 0 .16 0 0 0 0 .14 0 0 0 0 .12 0 0 0 .2 0"/></filter><filter id="'+id+'m" x="0" y="0" width="100%" height="100%"><feTurbulence type="fractalNoise" baseFrequency=".012 .02" numOctaves="3" seed="'+(i+11)+'"/><feColorMatrix values="0 0 0 0 1 0 0 0 0 .97 0 0 0 0 .9 0 0 0 .9 -.28"/></filter></defs><rect width="400" height="500" fill="'+p.bg+'"/><rect width="400" height="500" filter="url(#'+id+'m)" opacity=".45"/><rect y="'+sc.fy+'" width="400" height="'+(500-sc.fy)+'" fill="'+p.fl+'"/><rect y="'+(sc.fy-2)+'" width="400" height="5" fill="#2A2621" opacity=".08"/>'+sc.s+'<rect width="400" height="500" filter="url(#'+id+'g)" opacity=".5"/></svg>'}
var ALT={
 hero:"Sunlit treatment room with an arched window onto palms, a linen-draped treatment bed and a travertine stool",
 0:"Olive branches in a stone vase beside a river pebble on a travertine plinth, dappled with leaf shadows",
 1:"Serum dropper, frosted cream jar and folded towel on a travertine tray beside a stone vase",
 2:"Golden serum dropper bottle between a stone sphere and a travertine bowl in warm sunlight",
 3:"Serum bottles and a microneedling roller on a travertine block beside a folded towel, olive branch and arched window",
 4:"Treatment bed with an LED light therapy panel above it, an arched niche with products and a round stool",
 5:"Laser treatment device with a handpiece and screen beside a linen-draped bed and a stone vase with olive branches",
 6:"Two glass vials and a syringe on a travertine slab beside a stone bowl and olive branches",
 7:"Shelves holding serum bottles, a cream jar, glass vials, a syringe and a stone sphere beneath olive leaves",
 8:"Treatment room with a linen-draped bed, a lit arched niche of skincare products, a stool and a tall window onto trees",
 9:"Lit arched shelves of ÉLAN skincare: cleanser, toner, serums, creams, a stone bowl and folded towels",
 10:"Close-up of ivory cream with glossy swirls and soft leaf shadows",
 11:"Olive branches with green olives in a round glass vase of water, casting leaf shadows on a warm wall",
 12:"Folded cream towels, a pump bottle, a jar and a pumice stone on a travertine tray, with olive leaves above",
 13:"Sunlit arched corridor with a large olive tree in a stone urn, a travertine bench, sheer curtains and a glowing alcove"
};
/* focal points: desktop, tablet, mobile (object-position) per photo */
var FP={hero:["60% 52%","56% 52%","58% 55%"],0:["50% 55%"],1:["50% 62%"],2:["42% 58%"],3:["50% 62%"],4:["56% 46%"],5:["62% 52%"],6:["46% 62%"],7:["40% 62%"],8:["50% 50%"],9:["50% 50%"],10:["50% 50%"],11:["50% 50%"],12:["45% 58%"],13:["57% 50%","57% 50%","60% 50%"]};
/* wide-band (21:9) focal point for the slots used there */
var FPW={9:"50% 36%",11:"50% 36%",13:"50% 52%"};
function ph(key,alt,eager){var src=PHOTOS[key];if(!src)return null;var f=FP[key]||["50% 50%"];
 return '<img src="'+src+'" alt="'+esc(alt||ALT[key]||"")+'" decoding="async"'+(eager?'':' loading="lazy"')+' style="--fp:'+f[0]+';--fpt:'+(f[1]||f[0])+';--fpm:'+(f[2]||f[1]||f[0])+(FPW[key]?';--fpw:'+FPW[key]:'')+'">'}
/* image frame: photo if provided, else lit render; reveal + optional parallax */
function pic(i,o){o=o||{};var key=o.key!=null?o.key:i,src=PHOTOS[key];
 var inner=src?ph(key,ALT[key],o.eager):svgArt(i,o.label);
 return '<div class="art'+(o.cls?" "+o.cls:"")+(o.noreveal?"":" ir"+(o.side?" side":""))+'"'+(o.par?' data-par="1"':"")+(o.style?' style="'+o.style+'"':"")+'><div class="px"><div class="in">'+inner+'</div></div></div>'}
function thumb(i){return '<div class="th art"><div class="px"><div class="in">'+(ph(i,"",0)||svgArt(i,""))+'</div></div></div>'}

/* ---------- shared ---------- */
var FAMS=[
 {k:"Skin",t:"Skin",d:"Hands-on care for the surface of the skin: cleansing, exfoliation and measured peels, chosen after a skin check.",tx:["clinical-facial","chemical-peel"]},
 {k:"Light and Energy",t:"Light and energy",d:"Treatments that use fine needles, light or laser energy. Each is planned after assessment, with recovery explained in advance.",tx:["microneedling","led-light-therapy","laser-resurfacing"]},
 {k:"Injectables",t:"Injectables",d:"Prescription and medical-device treatments placed by a licensed clinician, with risks and alternatives discussed first.",tx:["neuromodulator-treatment","dermal-filler"]}
];
function T(slug){return TREATMENTS.filter(function(t){return t.slug===slug})[0]}
function tIndex(t){return TREATMENTS.indexOf(t)}
function other(i,k){return k===0?i:8+((i*2+k*2+1)%6)}
function words(html){var n=0;return html.replace(/(<em>)?([^<\s]+)(<\/em>)?/g,function(m,a,w,b){return (a||"")+'<span class="wd" style="--i:'+(n++)+'">'+w+'</span>'+(b||"")}).replace(/<\/span>\s+<span/g,"</span> <span")}
function faqItem(f,i){var id="q"+f.q.length+"x"+(i||0)+"r"+Math.floor(Math.random()*9999);return '<div class="qa"><button type="button" aria-expanded="false" aria-controls="'+id+'">'+esc(f.q)+'<span class="pm" aria-hidden="true"></span></button><div class="ans" id="'+id+'" role="region"><div><p>'+esc(f.a)+'</p></div></div></div>'}
function contactList(){return '<dl class="dl2"><dt>Studio</dt><dd>Brickell, Miami, Florida<br><span style="color:var(--taupe-deep)">Placeholder location, not a real address</span></dd><dt>Telephone</dt><dd>(305) 555-0142</dd><dt>Email</dt><dd>hello@elan-aesthetics.example</dd><dt>Hours</dt><dd>Tuesday to Saturday, by appointment<br><span style="color:var(--taupe-deep)">Illustrative hours</span></dd></dl>'}

/* ---------- views ---------- */
function viewHome(){
 var fam=FAMS.map(function(f,k){var list=f.tx.map(function(s){var t=T(s);return '<li><a href="#t-'+s+'">'+esc(t.name)+'<span>'+esc(t.session.replace("Typically ",""))+'</span></a></li>'}).join("");
  return '<div class="chap rv'+(k%2?" flip":"")+'"><div class="ph">'+pic(tIndex(T(f.tx[0])),{label:f.t,par:1})+'</div><div><p class="eyebrow">Family '+String(k+1).padStart(2,"0")+'</p><h3>'+f.t+'</h3><p>'+f.d+'</p><ul>'+list+'</ul><button class="link" type="button" data-fam="'+f.k+'">Browse '+f.t.toLowerCase()+' <span aria-hidden="true">→</span></button></div></div>'}).join("");
 var faq=FAQS.filter(function(f,i){return [0,5,11].indexOf(i)>-1}).map(faqItem).join("");
 return '<section class="hero-split"><div class="hero-l"><p class="eyebrow wd" style="--i:0">Medical aesthetics · Miami, Florida</p><h1>'+words("Skin care that begins with a <em>conversation.</em>")+'</h1><p class="lead rv">ÉLAN is a quiet studio for considered skin and aesthetic treatments. Every plan starts with an assessment, plain language and the freedom to decide slowly.</p><div class="cta rv"><a class="btn solid" href="#consultation">Request a consultation</a><a class="link" href="#treatments">View treatments <span aria-hidden="true">→</span></a></div><div class="foot rv"><span><i></i>Consultation first</span><span><i></i>Plain-language plans</span></div></div><div class="hero-r">'+pic(8,{label:"Treatment room with arched window, bed and stool",side:1,par:1,key:"hero",eager:1})+'<div class="tag">Treatment room · Plate 01</div></div></section>'+
 '<section class="statement olive"><div class="wrap"><p class="eyebrow rv">Our approach</p><div class="row"><h2 class="rv">We would rather you look <em>rested</em> than changed.</h2><p class="rv">Gradual, modest change, explained in writing, with the freedom to say no at every step.</p></div></div></section>'+
 '<section class="blk"><div class="wrap"><div class="pr-grid"><div class="stick rv">'+pic(11,{label:"Olive branch in a glass vase on a stone plinth",par:1})+'</div><div><p class="eyebrow rv" style="margin-bottom:18px">How we work</p><h2 class="rv" style="font-size:clamp(34px,4.6vw,60px);margin-bottom:34px">Three habits we keep.</h2>'+
 [["01","Assessment first","No treatment is chosen before a clinician has reviewed your history and examined your skin. Some visits end with a plan and nothing else."],["02","Plain language","Options, risks, recovery and what cannot be promised are explained in writing, so you can read them again at home."],["03","Restraint","We favour gradual, modest change and say so when a treatment is not the right fit, or when waiting is the better choice."]].map(function(r){return '<div class="prow rv"><span class="n">'+r[0]+'</span><h3>'+r[1]+'</h3><p>'+r[2]+'</p></div>'}).join("")+'</div></div></div></section>'+
 '<section class="blk band"><div class="wrap"><div class="sec-head rv"><div><p class="eyebrow">Treatments</p></div><div><h2>Eight treatments, in three families.</h2></div></div>'+fam+'</div></section>'+
 '<section class="blk"><div class="wrap"><div class="sec-head rv"><div><p class="eyebrow">The consultation</p></div><div><h2>What happens before any treatment.</h2></div></div>'+
 '<div class="steps rv">'+[["i","Conversation","You describe your goals and what you want to leave alone."],["ii","Assessment","A clinician reviews your history and examines your skin."],["iii","Written plan","Options, risks, timing and cost, set out clearly."],["iv","Your decision","Treatment is booked only when you are ready."]].map(function(s){return '<div class="step"><span class="n">'+s[0]+'</span><h3>'+s[1]+'</h3><p>'+s[2]+'</p></div>'}).join("")+'</div>'+
 '<div class="collage">'+pic(10,{label:"Cream on stone surface",par:1})+pic(1,{label:"Linen, jar and bottle",par:1})+pic(12,{label:"Towels, bowl and stones",par:1})+'</div>'+
 '<p class="rv" style="margin-top:44px"><a class="btn solid" href="#consultation">Request a consultation</a></p></div></section>'+
 '<section class="wide rv">'+pic(13,{label:"Arched window and bench",par:1})+'<div class="card"><p class="eyebrow">The studio</p><h2>A calm room, a slower appointment.</h2><p>Imagined as a small studio in Miami, with natural materials, soft daylight and appointments long enough to ask every question.</p><p style="margin-top:20px"><a class="link" href="#about">About the studio <span aria-hidden="true">→</span></a></p></div></section>'+
 '<section class="blk band" style="margin-top:0"><div class="wrap"><div class="sec-head rv"><div><p class="eyebrow">Questions</p></div><div><h2>Before you ask.</h2></div></div><div class="faq-wrap rv">'+faq+'<p style="margin-top:30px"><a class="link" href="#faq">All questions <span aria-hidden="true">→</span></a></p></div></div></section>'+
 '<section class="blk"><div class="wrap"><div class="c-grid" style="padding-bottom:0"><div class="rv"><p class="eyebrow">Contact</p><h2 style="font-size:clamp(34px,4.6vw,60px);margin:16px 0 22px">Find the studio.</h2><p style="color:var(--taupe-deep);max-width:44ch;margin-bottom:28px">Contact details are placeholders for the fictional studio.</p><a class="btn solid" href="#consultation">Request a consultation</a></div><div class="rv">'+contactList()+'<p style="margin-top:28px"><a class="link" href="#contact">Contact page <span aria-hidden="true">→</span></a></p></div></div></div></section>';
}
function filtered(){var q=state.q.trim().toLowerCase(),cs=Object.keys(state.concerns).filter(function(k){return state.concerns[k]});return TREATMENTS.filter(function(t){if(state.cat!=="All"&&t.cat!==state.cat)return false;if(cs.length&&!cs.every(function(c){return t.concerns.indexOf(c)>-1}))return false;if(q&&(t.name+" "+t.tag+" "+t.cat+" "+t.concerns.join(" ")).toLowerCase().indexOf(q)<0)return false;return true})}
function viewTreatments(){
 return '<div class="wrap"><div class="page-head rv"><p class="eyebrow">Treatment catalog</p><h1 style="margin-top:18px">Treatments</h1><p>Browse by family or by concern. Every page explains what a treatment involves and what to consider. Suitability is always decided at a consultation.</p></div>'+
 '<div class="tools"><div class="chips" id="cats" role="group" aria-label="Filter by family"></div><label class="search" for="q"><span aria-hidden="true">⌕</span><input id="q" type="text" placeholder="Search treatments" value="'+esc(state.q)+'" autocomplete="off"></label></div>'+
 '<div class="tools" style="border-top:0"><span class="eyebrow">Concern</span><div class="chips" id="cons" role="group" aria-label="Filter by concern" style="flex:1"></div></div>'+
 '<div class="cat-grid"><div><p class="eyebrow" id="count" aria-live="polite" style="padding:14px 0"></p><ol class="rows" id="rows" style="padding:0"></ol></div><aside class="pane" aria-hidden="true"><div class="art" id="pane">'+TREATMENTS.map(function(t,i){return '<div class="layer'+(i===0?" on":"")+'" data-i="'+i+'"><div class="px"><div class="in">'+(ph(i,"",0)||svgArt(i,""))+'</div></div></div>'}).join("")+'</div><div class="cap"><span id="paneName">'+esc(TREATMENTS[0].name)+'</span><span>Preview</span></div></aside></div></div>';
}
function bindTreatments(){
 var cats=$("#cats"),cons=$("#cons"),rows=$("#rows");
 function draw(){
  cats.innerHTML=CATS.map(function(c){return '<button class="chip" type="button" aria-pressed="'+(state.cat===c)+'" data-c="'+esc(c)+'">'+esc(c)+'</button>'}).join("");
  cons.innerHTML=CONCERNS.map(function(c){return '<button class="chip o" type="button" aria-pressed="'+(!!state.concerns[c])+'" data-k="'+esc(c)+'">'+esc(c)+'</button>'}).join("")+'<button class="chip" type="button" id="clr" style="border-style:dashed">Clear all</button>';
  var list=filtered();$("#count").textContent=list.length+(list.length===1?" treatment":" treatments");
  rows.innerHTML=list.length?list.map(function(t){var i=tIndex(t);return '<li><a class="row" href="#t-'+t.slug+'" data-i="'+i+'"><span class="n">'+String(i+1).padStart(2,"0")+'</span><div><h3>'+esc(t.name)+'</h3><p class="tg">'+esc(t.tag)+'</p><p class="meta">'+esc(t.cat)+' · '+esc(t.concerns.join(", "))+'</p></div><span class="go" aria-hidden="true">→</span>'+thumb(i)+'</a></li>'}).join(""):'<li class="empty">No treatments match these filters. Use “Clear all” to see every treatment.</li>';
 }
 draw();
 cats.addEventListener("click",function(e){var b=e.target.closest("[data-c]");if(!b)return;state.cat=b.getAttribute("data-c");draw()});
 cons.addEventListener("click",function(e){var b=e.target.closest("button");if(!b)return;if(b.id==="clr"){state.concerns={};state.cat="All";state.q="";$("#q").value=""}else{var k=b.getAttribute("data-k");state.concerns[k]=!state.concerns[k]}draw()});
 $("#q").addEventListener("input",function(e){state.q=e.target.value;draw()});
 function show(i){$$(".layer").forEach(function(l){l.classList.toggle("on",l.getAttribute("data-i")==i)});$("#paneName").textContent=TREATMENTS[i].name;$$(".row").forEach(function(r){r.classList.toggle("act",r.getAttribute("data-i")==i)})}
 rows.addEventListener("mouseover",function(e){var r=e.target.closest(".row");if(r)show(r.getAttribute("data-i"))});
 rows.addEventListener("focusin",function(e){var r=e.target.closest(".row");if(r)show(r.getAttribute("data-i"))});
}
function viewTreatment(t){
 var i=tIndex(t),nx=TREATMENTS[(i+1)%TREATMENTS.length],ni=tIndex(nx),n2=String(i+1).padStart(2,"0");
 return '<div class="wrap"><p class="crumb"><a href="#treatments">Treatments</a> / '+esc(t.cat)+' / '+esc(t.name)+'</p>'+
 '<div class="t-hero"><div><span class="num wd" style="--i:0" aria-hidden="true">'+n2+'</span><p class="eyebrow">'+esc(t.cat)+(t.rx?' · Prescription product':'')+'</p><h1>'+esc(t.name)+'</h1><p class="lead rv">'+esc(t.tag)+'</p><p class="rv" style="margin-top:32px"><button class="btn solid" type="button" data-ask="'+t.slug+'">Ask about this treatment</button></p></div>'+pic(i,{label:t.name,side:1,par:1,cls:"hov"})+'</div>'+
 '<dl class="glance rv"><div><dt>Typical visit</dt><dd>'+esc(t.session.replace("Typically ",""))+'</dd></div><div><dt>Recovery</dt><dd>'+esc(t.down)+'</dd></div><div><dt>Family</dt><dd>'+esc(t.cat)+'</dd></div><div><dt>Concerns discussed</dt><dd>'+esc(t.concerns.join(", "))+'</dd></div></dl>'+
 '<div class="cp rv"><div class="lab"><b>i.</b>Overview</div><div><p class="drop">'+esc(t.overview)+'</p></div></div></div>'+
 '<section class="wide rv" style="margin:0 0 clamp(20px,4vw,56px)">'+pic(other(i,1),{label:"Studio detail",par:1,cls:"band-img"})+'</section>'+
 '<div class="wrap"><div class="cp rv" style="padding-top:0"><div class="lab"><b>ii.</b>How it works</div><div class="cp-img"><p class="txt">'+esc(t.how)+'</p>'+pic(other(i,2),{label:"Studio still life",par:1})+'</div></div></div>'+
 '<section class="blk band"><div class="wrap"><div class="sec-head rv" style="margin-bottom:30px"><div><p class="eyebrow">iii. Your visit</p></div><div><h2>What a visit involves.</h2></div></div><div class="tl rv">'+t.visit.map(function(v,k){return '<div><b>'+["i","ii","iii","iv"][k]+'</b><p>'+esc(v)+'</p></div>'}).join("")+'</div></div></section>'+
 '<div class="wrap"><div class="cp rv"><div class="lab"><b>iv.</b>Suitability and risk</div><div class="two-col"><div><h3>Who it may suit</h3><ul class="ul">'+t.suits.map(function(v){return '<li>'+esc(v)+'</li>'}).join("")+'</ul></div><div class="olive panel"><h3>Considerations and risks</h3><ul class="ul">'+t.cons.map(function(v){return '<li>'+esc(v)+'</li>'}).join("")+'</ul></div></div></div>'+
 '<p class="notice rv">'+(t.rx?'This treatment involves a prescription product. It is only offered after an in-person assessment by a licensed clinician who decides whether it is appropriate for you. ':'')+'ÉLAN is a fictional studio, so this page shows the kind of information a real studio would provide. It is general information, not medical advice.</p>'+
 '<div style="display:flex;gap:18px 28px;flex-wrap:wrap;align-items:center;margin:40px 0 70px" class="rv"><button class="btn solid" type="button" data-ask="'+t.slug+'">Request a consultation</button><a class="link" href="#treatments">All treatments <span aria-hidden="true">→</span></a></div></div>'+
 '<a class="next rv" href="#t-'+nx.slug+'" aria-label="Next treatment: '+esc(nx.name)+'"><div class="tx"><div><p class="eyebrow">Next treatment · '+String(ni+1).padStart(2,"0")+'</p><h2>'+esc(nx.name)+'</h2></div><span class="link" style="align-self:flex-start">Read on <span aria-hidden="true">→</span></span></div>'+pic(ni,{label:nx.name,cls:"hov",noreveal:1})+'</a>';
}
function viewAbout(){
 return '<div class="wrap"><div class="page-head rv"><p class="eyebrow">The studio</p><h1 style="margin-top:18px">Unhurried, exact, honest.</h1><p>ÉLAN is imagined as an independent studio in Miami where a consultation is treated as the most important appointment.</p></div>'+
 '<div class="split" style="padding:24px 0 80px"><div class="rv hov">'+pic(8,{label:"Treatment room",par:1})+'</div><div class="rv"><h2>Why this studio exists.</h2><p>Aesthetic care can feel rushed and promotional. This studio takes the opposite view: that people decide better with time, clear information and a clinician who is comfortable saying no.</p><p>Spaces are designed around natural materials and daylight, with ivory walls, stone and olive tones that keep attention on the conversation rather than on the room.</p><p>This is a demonstration project. The studio, its philosophy and its people are fictional, written to show how a trustworthy clinic site can read.</p></div></div></div>'+
 '<section class="blk band"><div class="wrap"><div class="sec-head rv"><div><p class="eyebrow">Principles</p></div><div><h2>What patients can expect.</h2></div></div><div class="facts rv"><div><h3>Clear consent</h3><p>Risks and alternatives are explained before you decide, never after.</p></div><div><h3>No pressure</h3><p>No limited-time offers, and no treatment on the day of a first consultation unless you choose it.</p></div><div><h3>Honest limits</h3><p>Results vary, and we describe what a treatment can and cannot be expected to do.</p></div></div></div></section>'+
 '<section class="blk"><div class="wrap"><div class="sec-head rv"><div><p class="eyebrow">The team</p></div><div><h2>Clinicians, to be named.</h2><p style="margin-top:14px">A real studio would introduce its licensed clinicians here, with verified qualifications and licence details. As ÉLAN is fictional, these are placeholders and no people or credentials are represented.</p></div></div><div class="team rv">'+["Medical director","Lead clinician","Client coordinator"].map(function(r,k){return '<div><div class="art" style="position:relative"><div class="phd">Portrait placeholder</div></div><h3>'+r+'</h3><p>Name and credentials to be added by a real practice</p></div>'}).join("")+'</div></div></section>'+
 '<section class="statement olive"><div class="wrap"><div class="row"><h2 class="rv" style="font-size:clamp(32px,4.6vw,64px)">Start with a conversation.</h2><a class="btn light rv" href="#consultation">Request a consultation</a></div></div></section>';
}
function viewFaq(){var groups=[];FAQS.forEach(function(f){if(groups.indexOf(f.g)<0)groups.push(f.g)});
 return '<div class="wrap"><div class="page-head rv"><p class="eyebrow">Questions</p><h1 style="margin-top:18px">Frequently asked questions</h1><p>General answers for a fictional studio. A real practice would confirm specifics, including prices and policies, in writing.</p></div><div class="faq-wrap" style="padding-bottom:96px">'+groups.map(function(g){return '<div class="qgroup rv"><h2>'+esc(g)+'</h2>'+FAQS.filter(function(f){return f.g===g}).map(faqItem).join("")+'</div>'}).join("")+'<p style="margin-top:48px;color:var(--taupe-deep)">Still unsure? <a class="link" href="#consultation">Request a consultation <span aria-hidden="true">→</span></a></p></div></div>';
}
function viewDemo(){
 return '<div class="wrap"><div class="page-head rv"><p class="eyebrow">About this demo</p><h1 style="margin-top:18px">A fictional studio, built as a concept</h1><p>ÉLAN Aesthetics is a self-initiated concept project by Forma Digital. Everything here is designed to feel real and is deliberately not.</p></div>'+
 '<div class="faq-wrap" style="padding-bottom:96px">'+
 '<div class="qgroup rv"><h2>A fictional studio</h2><p style="color:var(--taupe-deep);max-width:62ch">ÉLAN Aesthetics does not exist. This website demonstrates a luxury medical aesthetics site. Its people, address, phone numbers, email addresses and services are invented placeholders, and no clinicians, licences or credentials are represented.</p></div>'+
 '<div class="qgroup rv"><h2>AI-generated imagery</h2><p style="color:var(--taupe-deep);max-width:62ch">All photography is custom AI-generated concept imagery created for this demonstration. It shows no real clinic, product, device or person.</p></div>'+
 '<div class="qgroup rv"><h2>Demonstration website</h2><p style="color:var(--taupe-deep);max-width:62ch">Forms check your entries in your browser only. Nothing is sent, saved or read by anyone, so please do not enter real personal or health information. Treatment text is general information, not medical advice, and describes no guaranteed results.</p></div>'+
 '<div class="qgroup rv"><h2>Credit</h2><p style="color:var(--taupe-deep);max-width:62ch">A concept project by <a class="link" href="https://formadigital.design" target="_blank" rel="noopener">Forma Digital</a>: art direction, web design and development.</p></div>'+
 '<p style="margin-top:48px"><a class="link" href="#home"><span aria-hidden="true">←</span> Back to the studio</a></p></div></div>';
}
function viewConsult(){
 return '<div class="wrap"><div class="page-head rv"><p class="eyebrow">Consultation</p><h1 style="margin-top:18px">Request a consultation</h1><p>Tell us a little about what you have in mind. A consultation is a conversation, not a commitment.</p></div>'+
 '<div class="form-grid"><div class="rv"><div class="demo-note"><b>Demonstration only.</b> This form is a working example. It checks your entries in your browser and shows a confirmation. Nothing is sent, saved or read by anyone, so please do not enter real personal or health information.</div><dl class="dl2" style="margin-top:32px"><dt>Reply</dt><dd>A real studio would reply within an agreed time</dd><dt>Cost</dt><dd>Confirmed in writing after the consultation</dd><dt>Privacy</dt><dd>Nothing is collected here</dd></dl></div>'+
 '<div class="rv" id="formHost"><form id="cf" novalidate>'+
 '<div class="two"><div class="f" data-f="name"><label for="name">Full name</label><input id="name" name="name" type="text" autocomplete="name" aria-describedby="e-name"><p class="err" id="e-name">Enter your name.</p></div><div class="f" data-f="email"><label for="email">Email</label><input id="email" name="email" type="email" autocomplete="email" aria-describedby="e-email"><p class="err" id="e-email">Enter an email address such as name@example.com.</p></div></div>'+
 '<div class="two"><div class="f"><label for="phone">Telephone (optional)</label><input id="phone" name="phone" type="tel" autocomplete="tel"></div><div class="f"><label for="when">Preferred time</label><select id="when" name="when"><option>Weekday mornings</option><option>Weekday afternoons</option><option>Saturdays</option><option>Flexible</option></select></div></div>'+
 '<div class="f"><span class="lbl" id="lblT">Treatments of interest</span><div class="chips" id="interest" role="group" aria-labelledby="lblT">'+TREATMENTS.map(function(t){return '<button type="button" class="chip o" aria-pressed="'+(!!state.interest[t.slug])+'" data-s="'+t.slug+'">'+esc(t.name)+'</button>'}).join("")+'</div><p style="font-size:14px;color:var(--taupe-deep);margin-top:10px">Optional. Select any that you would like to discuss, or leave blank if unsure.</p></div>'+
 '<div class="f" data-f="goals"><label for="goals">What would you like to talk about?</label><textarea id="goals" name="goals" aria-describedby="e-goals"></textarea><p class="err" id="e-goals">Add a sentence or two about your goals.</p></div>'+
 '<div class="f"><span class="lbl" id="lblC">Preferred way to be contacted</span><div class="radios" role="radiogroup" aria-labelledby="lblC"><label><input type="radio" name="contact" value="Email" checked> Email</label><label><input type="radio" name="contact" value="Telephone"> Telephone</label></div></div>'+
 '<div class="f ack" data-f="ack"><label for="ack"><input id="ack" type="checkbox"><span>I understand this is a demonstration and my details are not sent or stored.</span></label><p class="err" id="e-ack">Please confirm to continue.</p></div>'+
 '<button class="btn solid" type="submit">Submit demonstration request</button></form></div></div></div>';
}
function bindConsult(){
 var form=$("#cf");
 $("#interest").addEventListener("click",function(e){var b=e.target.closest("[data-s]");if(!b)return;var s=b.getAttribute("data-s");state.interest[s]=!state.interest[s];b.setAttribute("aria-pressed",!!state.interest[s])});
 form.addEventListener("submit",function(e){
  e.preventDefault();
  var v={name:$("#name").value.trim(),email:$("#email").value.trim(),goals:$("#goals").value.trim(),ack:$("#ack").checked};
  var bad={name:!v.name,email:!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email),goals:!v.goals,ack:!v.ack},first=null;
  ["name","email","goals","ack"].forEach(function(k){var f=$('[data-f="'+k+'"]');f.classList.toggle("bad",bad[k]);var inp=$("input,textarea",f);if(inp)inp.setAttribute("aria-invalid",bad[k]);if(bad[k]&&!first)first=inp});
  if(first){first.focus();return}
  var when=$("#when").value,cm=$('input[name=contact]:checked').value;
  var ts=TREATMENTS.filter(function(t){return state.interest[t.slug]}).map(function(t){return t.name});
  var ref="DEMO-"+Math.random().toString(36).slice(2,7).toUpperCase();
  $("#formHost").innerHTML='<div class="confirm" tabindex="-1" id="conf"><p class="eyebrow">Demonstration confirmation</p><h2>Thank you, '+esc(v.name.split(" ")[0])+'.</h2><p style="color:var(--taupe-deep);max-width:52ch">This was a demonstration. Your request was <b>not sent</b> and nothing was stored. A real studio would reply by '+esc(cm.toLowerCase())+'.</p><dl><dt>Reference</dt><dd>'+ref+' (demo)</dd><dt>Name</dt><dd>'+esc(v.name)+'</dd><dt>Email</dt><dd>'+esc(v.email)+'</dd><dt>Interest</dt><dd>'+esc(ts.length?ts.join(", "):"Not specified")+'</dd><dt>Preferred time</dt><dd>'+esc(when)+'</dd></dl><button class="btn" type="button" id="again">Start over</button></div>';
  state.interest={};$("#conf").focus();$("#conf").scrollIntoView({block:"center"});
  $("#again").addEventListener("click",function(){route()});
 });
}
function viewContact(){
 var s='<svg viewBox="0 0 400 300" role="img" aria-label="Abstract street grid, not a real map"><rect width="400" height="300" fill="#E4DCCB"/>';
 for(var i=0;i<9;i++)s+='<rect x="'+(i*50+8)+'" width="12" height="300" fill="#F4EFE6"/>';
 for(var j=0;j<6;j++)s+='<rect y="'+(j*52+14)+'" width="400" height="10" fill="#F4EFE6"/>';
 s+='<rect x="258" y="136" width="86" height="56" fill="#C9C3AA"/><circle cx="251" cy="150" r="9" fill="#5F6340"/><circle cx="251" cy="150" r="3" fill="#F4EFE6"/></svg>';
 return '<div class="wrap"><div class="page-head rv"><p class="eyebrow">Contact</p><h1 style="margin-top:18px">Find the studio</h1><p>These details belong to a fictional studio and are placeholders. Please do not call or write to them.</p></div><div class="c-grid"><div class="rv">'+contactList()+
 '<div id="mHost" style="margin-top:40px"><p class="eyebrow" style="margin-bottom:16px">Send a message (demonstration)</p><form id="mf" novalidate><div class="f" data-f="mname"><label for="mname">Name</label><input id="mname" type="text" autocomplete="name"><p class="err">Enter your name.</p></div><div class="f" data-f="mmsg"><label for="mmsg">Message</label><textarea id="mmsg"></textarea><p class="err">Write a short message.</p></div><button class="btn" type="submit">Send demonstration message</button></form></div>'+
 '<p style="margin-top:34px"><a class="btn solid" href="#consultation">Request a consultation</a></p></div><div class="rv"><div class="art map" style="position:relative"><div class="px"><div class="in">'+s+'</div></div></div><p style="font-size:13px;color:var(--taupe-deep);margin-top:10px;letter-spacing:.04em">Abstract street grid for illustration. Not a real location.</p></div></div></div>';
}
function bindContact(){
 $("#mf").addEventListener("submit",function(e){e.preventDefault();var n=$("#mname").value.trim(),m=$("#mmsg").value.trim();$('[data-f="mname"]').classList.toggle("bad",!n);$('[data-f="mmsg"]').classList.toggle("bad",!m);if(!n||!m){($("#mname").value?$("#mmsg"):$("#mname")).focus();return}
  $("#mHost").innerHTML='<div class="confirm" tabindex="-1" id="mconf"><p class="eyebrow">Demonstration</p><h2 style="font-size:32px">Thank you, '+esc(n.split(" ")[0])+'.</h2><p style="color:var(--taupe-deep)">This was a demonstration. Your message was not sent and nothing was stored.</p><p style="margin-top:20px"><button class="btn" type="button" id="mAgain">Write another</button></p></div>';$("#mconf").focus();$("#mAgain").addEventListener("click",route)});
}

/* ---------- navigation ---------- */
function buildNav(){
 var mega='<div class="mega" id="mega"><div class="wrap"><div class="mega-in"><div><h4>Assessment and skin</h4><ul><li><a href="#t-skin-consultation">Skin Consultation</a></li><li><a href="#t-clinical-facial">Clinical Facial</a></li><li><a href="#t-chemical-peel">Chemical Peel</a></li></ul><p class="all"><a class="link" href="#treatments">All treatments <span aria-hidden="true">→</span></a></p></div><div><h4>Light and energy</h4><ul><li><a href="#t-microneedling">Microneedling</a></li><li><a href="#t-led-light-therapy">LED Light Therapy</a></li><li><a href="#t-laser-resurfacing">Laser Skin Resurfacing</a></li></ul></div><div><h4>Injectables</h4><ul><li><a href="#t-neuromodulator-treatment">Neuromodulator Treatment</a></li><li><a href="#t-dermal-filler">Dermal Filler</a></li></ul></div><div class="mp art" id="megaPic" aria-hidden="true"><div class="px"><div class="in">'+(ph(2,"",1)||svgArt(2,""))+'</div></div></div></div></div></div>';
 $("#nav").innerHTML='<span class="it"><a class="nl" href="#home" data-r="home">Home</a></span><span class="it" id="megaIt"><a class="nl" href="#treatments" data-r="treatments" aria-haspopup="true" aria-expanded="false">Treatments<span class="chev" aria-hidden="true">▾</span></a>'+mega+'</span><span class="it"><a class="nl" href="#about" data-r="about">The studio</a></span><span class="it"><a class="nl" href="#faq" data-r="faq">Questions</a></span><span class="it"><a class="nl" href="#contact" data-r="contact">Contact</a></span><a class="btn sm solid" href="#consultation">Book a consultation</a>';
 $("#sheet").innerHTML='<a class="sl" href="#home">Home</a><a class="sl" href="#treatments">Treatments</a><div class="sub">'+TREATMENTS.map(function(t){return '<a href="#t-'+t.slug+'">'+esc(t.name)+'</a>'}).join("")+'</div><a class="sl" href="#about">The studio</a><a class="sl" href="#faq">Questions</a><a class="sl" href="#contact">Contact</a><a class="btn solid" href="#consultation">Book a consultation</a>';
 var it=$("#megaIt"),lnk=$("a.nl",it),tm;
 function open(){clearTimeout(tm);it.classList.add("open");lnk.setAttribute("aria-expanded","true")}
 function close(){clearTimeout(tm);it.classList.remove("open");lnk.setAttribute("aria-expanded","false")}
 it.addEventListener("mouseenter",open);it.addEventListener("mouseleave",function(){tm=setTimeout(close,140)});
 it.addEventListener("focusin",open);it.addEventListener("focusout",function(e){if(!it.contains(e.relatedTarget))close()});
 it.addEventListener("click",function(e){if(e.target.closest("a")){close();if(document.activeElement&&document.activeElement.blur)document.activeElement.blur()}});
 document.addEventListener("keydown",function(e){if(e.key==="Escape")close()});
 $(".mega",it).addEventListener("mouseover",function(e){var a=e.target.closest("li a");if(!a)return;var s=a.getAttribute("href").replace("#t-",""),t=T(s);if(t)$("#megaPic .in").innerHTML=ph(tIndex(t),"",1)||svgArt(tIndex(t),"")});
}
/* ---------- router ---------- */
function route(){
 var h=(location.hash||"#home").slice(1),html,cur=h,bind=null;
 if(h.indexOf("t-")===0&&T(h.slice(2))){html=viewTreatment(T(h.slice(2)));cur="treatments"}
 else if(h==="treatments"){html=viewTreatments();bind=bindTreatments}
 else if(h==="about")html=viewAbout();
 else if(h==="faq")html=viewFaq();
 else if(h==="demo"){html=viewDemo();cur="demo"}
 else if(h==="consultation"){html=viewConsult();bind=bindConsult}
 else if(h==="contact"){html=viewContact();bind=bindContact}
 else{html=viewHome();cur="home"}
 app.innerHTML=html;
 window.scrollTo({top:0,behavior:"auto"});
 $$("nav.main a.nl").forEach(function(a){a.setAttribute("aria-current",a.getAttribute("data-r")===cur?"page":"false")});
 closeMenu();wire();if(bind)bind();
}
function wire(){
 $$(".qa button",app).forEach(function(b){b.addEventListener("click",function(){b.setAttribute("aria-expanded",b.getAttribute("aria-expanded")!=="true")})});
 $$("[data-ask]",app).forEach(function(b){b.addEventListener("click",function(){state.interest={};state.interest[b.getAttribute("data-ask")]=true;if(b.tagName==="BUTTON")location.hash="consultation"})});
 $$("[data-fam]",app).forEach(function(b){b.addEventListener("click",function(){state.cat=b.getAttribute("data-fam");state.concerns={};state.q="";if(location.hash==="#treatments")route();else location.hash="treatments"})});
 if(!("IntersectionObserver" in window)||reduce)return;
 var els=$$(".rv,.ir",app),H=window.innerHeight;
 var io=new IntersectionObserver(function(es){es.forEach(function(en){if(en.isIntersecting){en.target.classList.remove("pre");io.unobserve(en.target)}})},{threshold:.1,rootMargin:"0px 0px -6% 0px"});
 els.forEach(function(el){if(el.getBoundingClientRect().top>H*.92){el.classList.add("pre");io.observe(el)}});
 setTimeout(function(){$$(".pre",app).forEach(function(e){if(e.getBoundingClientRect().top<window.innerHeight*1.2)e.classList.remove("pre")})},2500);
 /* Scroll work is batched into one rAF per frame: all reads first, then all writes (the old handler interleaved getBoundingClientRect reads with
  style writes on every scroll event, forcing a layout each time). Parallax is desktop-only; touch and narrow screens keep native scrolling. */
 var par=FULLM.matches?$$("[data-par]",app):[],tick=0;
 function frame(){tick=0;var H2=window.innerHeight,l=$$(".pre",app),rel=[],w=[];
  l.forEach(function(e){if(e.getBoundingClientRect().top<H2*.9)rel.push(e)});
  par.forEach(function(a){var r=a.getBoundingClientRect();if(r.bottom<0||r.top>H2)return;var px=a.firstElementChild;if(px)w.push([px,(((r.top+r.height/2-H2/2)/H2)*-5).toFixed(2)])});
  rel.forEach(function(e){e.classList.remove("pre")});
  w.forEach(function(x){x[0].style.transform="translateY("+x[1]+"%)"})}
 function onScroll(){if(!tick)tick=requestAnimationFrame(frame)}
 if(wire.h)window.removeEventListener("scroll",wire.h);wire.h=onScroll;window.addEventListener("scroll",onScroll,{passive:true});frame();
 /* touch / narrow: decode lazy photographs one and a half screens before they arrive so Safari never decodes a large image mid-scroll */
 if(!FULLM.matches){if(wire.d)wire.d.disconnect();wire.d=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;var im=e.target;wire.d.unobserve(im);im.loading="eager";if(im.decode)im.decode().catch(function(){})})},{rootMargin:"0px 0px 150% 0px"});
  $$("img[loading=lazy]",app).forEach(function(im){wire.d.observe(im)})}
}
/* menu, header */
var mb=$("#menuBtn"),sheet=$("#sheet");
function closeMenu(){mb.setAttribute("aria-expanded","false");sheet.classList.remove("open");sheet.setAttribute("aria-hidden","true");document.body.style.overflow=""}
mb.addEventListener("click",function(){var o=mb.getAttribute("aria-expanded")!=="true";mb.setAttribute("aria-expanded",o);sheet.classList.toggle("open",o);sheet.setAttribute("aria-hidden",!o);document.body.style.overflow=o?"hidden":""});
document.addEventListener("keydown",function(e){if(e.key==="Escape"){closeMenu()}});
window.addEventListener("resize",function(){if(window.innerWidth>980)closeMenu()});
var hdr=$("header.site"),prog=$("#prog"),pt=0,pmax=0;
function measure(){pmax=document.documentElement.scrollHeight-window.innerHeight}
/* progress bar: transform (compositor) instead of width (layout); one write per frame, scroll height cached */
function pframe(){pt=0;var y=window.scrollY;hdr.classList.toggle("scrolled",y>10);prog.style.transform="scaleX("+(pmax>0?Math.min(1,y/pmax):0).toFixed(4)+")"}
window.addEventListener("scroll",function(){if(!pt)pt=requestAnimationFrame(pframe)},{passive:true});
window.addEventListener("resize",function(){measure();pframe()});window.addEventListener("load",function(){measure();pframe()});
if(window.ResizeObserver)new ResizeObserver(function(){measure()}).observe(document.body);
buildNav();window.addEventListener("hashchange",route);route();measure();pframe();
})();
