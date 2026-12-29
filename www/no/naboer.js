// Naboene i «Si hei». 48 figurer, tegnet for viewBox 0 0 100 120.
const NABOER = [
  {navn:"Oddrun", sier:"Jeg har med katten. Eller, det er hun som har med meg."},
  {navn:"Abdirahman", sier:"Trombonen er bare til pynt. Etter klokka åtte, altså."},
  {navn:"Máret", sier:"Jeg kom for utsikten. Den går visst rett inn i bakgården."},
  {navn:"Wojciech", sier:"Jeg bestilte én pizza og fikk tre. Det må være meningen."},
  {navn:"Linh", sier:"Planten heter Roger. Han liker best å bli hilst på først."},
  {navn:"Elgen Storm", sier:"Jeg tok trappa. Heisen og jeg er uenige om bredden min."},
  {navn:"Fatima", sier:"Det begynte som en sokk. Nå er det snart et telt."},
  {navn:"Bjørnar", sier:"Jeg eier sju ostehøvler og kan ikke forklare det."},
  {navn:"Hodan", sier:"Jeg har talt trappetrinnene. Det er 61, og det siste knirker."},
  {navn:"Gamle-Grim", sier:"Jeg bodde under en bru før. Her er det mindre trafikk."},
  {navn:"Harpreet", sier:"Sofaen og jeg møttes i trappa. Sofaen vant."},
  {navn:"Ingeborg", sier:"Papegøyen snakker trøndersk. Jeg forstår omtrent halvparten."},
  {navn:"Kacper", sier:"Jeg kan stå på én fot helt til noen ser på."},
  {navn:"Amina", sier:"Jeg danser når vaskemaskinen sentrifugerer. Den fører."},
  {navn:"Frøken Hegre", sier:"Jeg står bare litt stille her. Det er en hobby."},
  {navn:"Rolf", sier:"Jeg fisker fra balkongen. Så langt har jeg fått én vott."},
  {navn:"Thuy", sier:"Døra mi står på gløtt. Det er bollene som vil ut."},
  {navn:"Jonas", sier:"Jeg sykler overalt. Til postkassa også, hvis det er medvind."},
  {navn:"Samira", sier:"Jeg maler bare skyer. De klager aldri på likheten."},
  {navn:"Ánte", sier:"Jeg har egen dørmatte. Det står «nesten hjemme» på den."},
  {navn:"Gunvor", sier:"Jeg har kjøpt solhatt, så nå er resten opp til været."},
  {navn:"Yusuf", sier:"Jeg leser siste side først. Så later jeg som jeg blir overrasket."},
  {navn:"Solveig", sier:"Fint å bo et sted der kaffen blir værende i koppen."},
  {navn:"Agnieszka", sier:"Jeg prater med gardinene. De henger godt med."},
  {navn:"Leif Arne", sier:"Jeg kjenner en som kjenner han som malte oppgangen."},
  {navn:"Nasra", sier:"Jeg samler på ord. Denne uka er det «pålegg» som leder."},
  {navn:"Duc", sier:"Gullfisken heter Hval. Vi siktet høyt."},
  {navn:"Ragnhild", sier:"Jeg har ikke bursdag. Kaka er helt ekte likevel."},
  {navn:"Nattgrevlingen", sier:"Jeg er mest våken om natta. Men jeg har tykke sokker."},
  {navn:"Imran", sier:"Jeg har pyntet meg for å hente posten. Man vet aldri."},
  {navn:"Synnøve", sier:"Jeg har tegnet kart over alle de gode benkene i nabolaget."},
  {navn:"Mohamed", sier:"Jeg fant en nøkkel på loftet. Nå leter jeg etter noe låst."},
  {navn:"Zofia", sier:"Jeg øver med paraplyen inne, så jeg er klar når det gjelder."},
  {navn:"Elif", sier:"Hører du bass, er det meg. Hører du måker, er det også meg."},
  {navn:"Kjell", sier:"Jeg reparerer klokker. Derfor kommer jeg nesten presis."},
  {navn:"Åttar", sier:"Jeg tar alle posene i én tur. Bare si hvilken etasje."},
  {navn:"Tekle", sier:"Jeg øver på å vente på bussen uten å se etter den."},
  {navn:"Selma", sier:"Ballongen vil bo i taket. Vi har snakket om det."},
  {navn:"Omar", sier:"Jeg skifter lyspærer uten stige. Det er min greie."},
  {navn:"Marit", sier:"Jeg klipper meg selv. Baksiden er en overraskelse for alle."},
  {navn:"Ji-ho", sier:"Jeg spiller piano med to fingre. De andre åtte heier."},
  {navn:"Blessing", sier:"Jeg ler høyt på kino. Mest under reklamen."},
  {navn:"Per Olav", sier:"Hunden lufter meg klokka sju. Jeg får sjelden velge rute."},
  {navn:"Leila", sier:"Håret skulle bli blondt. Vi ble enige om rosa."},
  {navn:"Tor-Egil", sier:"Sydvesten er for sikkerhets skyld. Dusjen er uforutsigbar."},
  {navn:"Anjali", sier:"Jeg har vaffeljern og dårlig tidssans. Det går som regel bra."},
  {navn:"Goran", sier:"Jeg skulle bare se på leiligheten. Det var i mars."},
  {navn:"Alfhild", sier:"Pinnsvinet er bare på besøk. Det er fjerde året nå."}
];

function naboSVG(i) {
const K={t:'#0f5c63',b:'#e4572e',y:'#f2b705',p:'#f4a6b8',i:'#2b2d42',c:'#fff7e8',u:'#3a86c8',m:'#7a9e3a'};
const HC={k:'#211d29',n:'#5a3825',a:'#b0492a',l:'#dd9f2f',g:'#8f96a3',w:'#fffdf8',p:'#ee7fa0',t:'#0f7c80'};
const SK=['#f9cbb3','#f0b48f','#dfa074','#c58353','#a4683f','#83502f','#643b26','#4a2c20'];
// h hode,s hud,hr hår,hc hårfarge,W skulderbredde,c/d klær,pt mønster,n hals,e øyne,m munn,no nese,
// g briller,ha hatt,bd skjegg,br bryn,old alder,er øredobb,fr fregner,pr rekvisitt,x y r k plassering
const S=[
{h:'round',s:0,hr:'bun',hc:'g',c:'t',d:'p',pt:'dots',n:'collar',e:'happy',m:'smile',no:'btn',g:'cat',old:1,pr:'cat',x:7},
{h:'long',s:6,hr:'crop',hc:'k',c:'y',d:'i',n:'hood',e:'dot',m:'grin',no:'wide',pr:'trombone',y:-3},
{h:'wide',s:1,hr:'sidebraid',hc:'n',c:'u',d:'y',pt:'hem',n:'crew',e:'side',m:'smirk',no:'btn',pr:'coffee',x:-5},
{h:'square',s:1,hr:'high',hc:'n',W:38,c:'b',d:'c',pt:'check',n:'collar',e:'dot',m:'none',no:'big',bd:'stache',br:1,pr:'pizza',x:-6},
{h:'heart',s:1,hr:'bob',hc:'k',W:31,c:'p',d:'b',n:'dung',e:'dot',m:'smile',no:'tiny',pr:'plant',x:9,y:3},
{x0:'moose'},
{h:'round',s:3,hr:'hijab',hc:'b',c:'i',d:'b',n:'0',e:'dot',m:'grin',no:'long',g:'round',pr:'knit',y:-3},
{h:'square',s:0,hr:'short',hc:'a',W:43,c:'m',d:'c',pt:'nordic',n:'crew',e:'happy',m:'none',no:'big',ha:'beanie',bd:'full',y:2},
{h:'heart',s:6,hr:'hijab',hc:'y',W:33,c:'t',d:'c',pt:'stripes',n:'0',e:'wink',m:'smile',no:'btn',r:-6,y:4},
{x0:'troll'},
{h:'long',s:4,hr:'turban',hc:'u',W:40,c:'c',d:'i',n:'lapel',e:'dot',m:'smile',no:'long',bd:'full',bc:'k',br:1,y:2},
{h:'wide',s:0,hr:'curls',hc:'w',W:33,c:'b',d:'y',pt:'dots',n:'turtle',e:'wide',m:'smile',no:'btn',old:1,g:'half',pr:'parrot',x:-9,y:7,k:.94},
{h:'wide',s:1,hr:'spiky',hc:'l',W:26,c:'u',d:'c',pt:'stripes',n:'crew',e:'wide',m:'gap',no:'tiny',fr:1,y:14,k:.94},
{h:'heart',s:5,hr:'afro',hc:'k',W:34,c:'b',d:'y',pt:'zig',n:'v',e:'happy',m:'grin',no:'wide',er:'y',y:3},
{x0:'heron'},
{h:'egg',s:1,hr:'tufts',hc:'g',c:'m',d:'y',n:'vest',e:'sleepy',m:'smirk',no:'big',old:1,br:1,pr:'fish',x:-8,y:4},
{h:'round',s:1,hr:'bob',hc:'g',W:32,c:'i',d:'p',pt:'flower',n:'crew',e:'happy',m:'smile',no:'tiny',old:1,y:7},
{h:'long',s:0,hr:'short',hc:'n',c:'y',d:'u',pt:'half',n:'zip',e:'dot',m:'grin',no:'long',ha:'helmet',y:4,r:5},
{h:'heart',s:3,hr:'wavy',hc:'n',c:'m',d:'c',pt:'dots',n:'crew',e:'side',m:'smirk',no:'long',ha:'beret',er:'b',y:3},
{h:'square',s:2,hr:'shag',hc:'k',c:'b',d:'t',n:'scarf',e:'dot',m:'smile',no:'btn',br:1,y:3,r:-4},
{h:'egg',s:0,hr:'bob',hc:'w',W:40,c:'p',d:'t',pt:'flower',n:'v',e:'shades',m:'smile',no:'btn',old:1,ha:'sun',y:5},
{h:'egg',s:4,hr:'short',hc:'k',c:'t',d:'y',n:'turtle',e:'down',m:'small',no:'long',bd:'chin',g:'square',pr:'book',y:-2},
{x0:'astro'},
{h:'long',s:0,hr:'long',hc:'a',W:33,c:'m',d:'p',n:'v',e:'wide',m:'o',no:'tiny',fr:1,r:7},
{h:'square',s:1,hr:'tufts',hc:'w',c:'i',d:'b',pt:'argyle',n:'v2',e:'wink',m:'none',no:'big',ha:'cap',bd:'walrus',bc:'w',old:1,y:4},
{h:'round',s:6,hr:'braids',hc:'k',W:30,c:'p',d:'y',pt:'half',n:'crew',e:'dot',m:'gap',no:'wide',y:8},
{h:'round',s:2,hr:'bowl',hc:'k',W:34,c:'c',d:'u',pt:'vert',n:'collar',e:'dot',m:'small',no:'tiny',g:'big',pr:'bowl',x:-8,y:2},
{h:'heart',s:0,hr:'pixie',hc:'g',W:33,c:'b',d:'y',n:'beads',e:'happy',m:'grin',no:'long',old:1,er:'t',pr:'cake',x:-6,y:-1},
{x0:'badger'},
{h:'long',s:3,hr:'quiff',hc:'k',c:'p',d:'t',n:'bow',e:'dot',m:'smirk',no:'long',br:1,y:6},
{h:'round',s:0,hr:'crown',hc:'l',c:'u',d:'c',pt:'nordic',n:'crew',e:'dot',m:'smile',no:'btn',fr:1,y:4},
{h:'egg',s:5,hr:'crop',hc:'k',W:29,c:'b',d:'c',pt:'big',n:'crew',e:'wide',m:'smirk',no:'wide',ha:'bucket',y:9},
{h:'long',s:0,hr:'long',hc:'w',W:32,c:'t',d:'m',n:'turtle',e:'side',m:'smile',no:'long',old:1,pr:'umbrella',x:-6,y:13,k:.9},
{h:'heart',s:2,hr:'curls',hc:'n',c:'m',d:'c',pt:'check',n:'v',e:'closed',m:'smile',no:'long',ha:'phones',y:4,r:-5},
{h:'wide',s:1,hr:'tufts',hc:'w',W:42,c:'c',d:'u',pt:'stripes',n:'dung',e:'dot',m:'none',no:'big',bd:'long',bc:'w',g:'round',old:1,y:-3},
{x0:'octo'},
{h:'round',s:5,hr:'bald',hc:'g',c:'m',d:'c',n:'hood',e:'closed',m:'smile',no:'wide',bd:'chin',W:38,y:3},
{h:'round',s:2,hr:'pigtails',hc:'n',W:25,c:'t',d:'p',n:'dung',e:'wide',m:'gap',no:'tiny',pr:'balloon',x:-10.5,y:15,k:.85},
{h:'long',s:7,hr:'locs',hc:'k',c:'u',d:'y',pt:'big',n:'crew',e:'dot',m:'grin',no:'wide',bd:'goat',y:-6},
{h:'square',s:1,hr:'mullet',hc:'l',c:'i',d:'p',pt:'zig',n:'v',e:'wink',m:'grin',no:'big',er:'u',y:2},
{h:'egg',s:1,hr:'curtain',hc:'k',c:'p',d:'t',pt:'hem',n:'hood',e:'side',m:'smile',no:'btn',y:5,r:4},
{h:'wide',s:7,hr:'topbun',hc:'k',c:'y',d:'t',pt:'flower',n:'v',e:'happy',m:'grin',no:'wide',er:'y',y:7},
{h:'long',s:0,hr:'comb',hc:'n',c:'t',d:'y',n:'tie',e:'wide',m:'small',no:'big',g:'square',old:1,pr:'dog',x:-8,y:4},
{h:'heart',s:4,hr:'asym',hc:'p',W:32,c:'i',d:'u',n:'lapel',e:'side',m:'smirk',no:'btn',er:'y',y:1,r:5},
{h:'square',s:2,hr:'bald',hc:'g',W:41,c:'y',d:'i',n:'rain',e:'dot',m:'grin',no:'big',ha:'souwester',bd:'stubble',y:6},
{h:'egg',s:4,hr:'mid',hc:'k',W:33,c:'t',d:'p',pt:'dots',n:'v',e:'dot',m:'smile',no:'btn',pr:'waffle',x:-7,y:1,r:-5},
{h:'egg',s:2,hr:'bald',hc:'k',W:43,c:'c',d:'t',pt:'half',n:'crew',e:'wink',m:'none',no:'big',bd:'stache',br:2,y:3},
{h:'wide',s:0,hr:'curls',hc:'g',W:30,c:'u',d:'b',pt:'argyle',n:'turtle',e:'dot',m:'gap',no:'long',g:'huge',old:1,pr:'hedgehog',y:-1,k:.9}
];

const n=v=>+(+v).toFixed(1);
const D=(q,...v)=>q.reduce((a,s,j)=>a+s+(j<v.length?(typeof v[j]==='number'?n(v[j]):v[j]):''),'');
const P=(d,f,o)=>`<path d="${d}" fill="${f}"${o?` opacity="${o}"`:''}/>`;
const C=(x,y,r,f)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"/>`;
const E=(x,y,a,b,f,r)=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(a)}" ry="${n(b)}" fill="${f}"${r?` transform="rotate(${r} ${n(x)} ${n(y)})"`:''}/>`;
const R=(x,y,w,h,f,r)=>`<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${f}"${r?` rx="${r}"`:''}/>`;
const L=(d,c,w)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w||2}" stroke-linecap="round" stroke-linejoin="round"/>`;
const SH=d=>P(d,'#2b2d42','.15');
const seq=(k,f)=>Array.from({length: k},(_,j)=>f(j)).join('');
const INK=K.i;

/* ---------- kropp ---------- */
const top=86;
const body=(W,c,d,pt)=>{
const a=.35*W,b=.65*W;
const hw=y=>a+b*Math.sqrt(Math.max(0,1-((120-y)/34) ** 2));
const ty=x=>Math.abs(x)<=a?top:120-34*Math.sqrt(Math.max(0,1-((Math.abs(x)-a)/b) ** 2));
const band=(y1,y2,f)=>P(D`M${50-hw(y1)} ${y1}A${b} 34 0 0 0 ${50-hw(y2)} ${y2}L${50+hw(y2)} ${y2}A${b} 34 0 0 0 ${50+hw(y1)} ${y1}Z`,f);
const bar=(x1,x2,f)=>P(D`M${50+x1} 120L${50+x1} ${ty(x1)+.3}L${50+(x1+x2)/2} ${ty((x1+x2)/2)+.1}L${50+x2} ${ty(x2)+.3}L${50+x2} 120Z`,f);
const grid=(sx,sy,r,f)=>{let o='';for(let j=0,y=94;y<124;y += sy,j++) for(let x=-44+(j % 2)*sx/2;x<45;x += sx) if(Math.abs(x)+r<hw(y-r)-.5) o += f(50+x,y);return o;};
let o=band(top,120,c);
if(pt==='stripes') o += band(93,98,d)+band(104,109,d)+band(115,120,d);
if(pt==='half') o += band(103,120,d);
if(pt==='hem') o += band(98,102,d)+band(105,107,d);
if(pt==='vert') for(let x=-W+5;x<W-4;x += 8) o += bar(x,x+3,d);
if(pt==='check') {for(let x=-W+6;x<W-6;x += 13) o += bar(x,x+4,d);o += band(95,98.5,d)+band(108,111.5,d);}
if(pt==='dots') o += grid(12,8,2.4,(x,y)=>C(x,y,2.4,d));
if(pt==='flower') o += grid(19,11,3.5,(x,y)=>C(x-2.4,y,2.5,d)+C(x+2.4,y,2.5,d)+C(x,y-2.4,2.5,d)+C(x,y+2.4,2.5,d)+C(x,y,1.6,K.y===d?K.b:K.y));
if(pt==='big') o += C(50,108,9.5,d)+P('M50 101L52.4 105.5L57 106L53.6 109.4L54.6 114L50 111.8L45.4 114L46.4 109.4L43 106L47.6 105.5Z',c);
if(pt==='zig'||pt==='nordic') {
const zz=y=>{const w=hw(y-4)-1,k=Math.floor(w/4.5);let q='';for(let j=-k;j<=k;j++) q += `${q?'L':'M'}${n(50+j*4.5)} ${(j+k) % 2?y-3:y+3}`;return L(q,d,2.6);};
o += pt==='zig'?zz(100)+zz(112):band(91,93.5,d)+zz(101)+band(107,109,d)+grid(9,40,1.8,(x)=>C(x,114.5,1.9,d));
}
if(pt==='argyle') for(const x of [-24,-8,8,24]) if(Math.abs(x)+7<W) o += P(D`M${50+x} 95L${50+x+7} 107L${50+x} 119L${50+x-7} 107Z`,x % 3?d:K.y);
return {o,sh: SH(D`M${50+a} ${top}A${b} 34 0 0 1 ${50+W} 120L${50+W*.5} 120Q${50+W*.3} 100 ${50+a} ${top}Z`),bar,band,hw};
};
const collar=(t,c,d,B,skin,v,W)=>{
let o='';
const V=P('M41 85L59 85L50 100Z',skin);
if(t==='crew') o=P('M40.5 85Q50 97 59.5 85L63 86.5Q50 103 37 86.5Z',d);
if(t==='v') o=V;
if(t==='v2') o=P('M39 85L61 85L50 106Z',K.c)+P('M46 90L54 90L52 96L53 103L50 106L47 103L48 96Z',d);
if(t==='collar') o=P('M43 85L57 85L50 95Z',skin)+P('M41 83L50 95L41 101L33 88Z',K.c===c?d:K.c)+P('M59 83L50 95L59 101L67 88Z',K.c===c?d:K.c);
if(t==='turtle') o=P('M38 80Q50 86 62 80L64 92Q50 99 36 92Z',d)+SH('M55 83.5Q60 82 62 80L64 92Q60 95 54 96Z');
if(t==='scarf') o=P('M34 82Q50 91 66 82L69 92Q50 104 31 92Z',d)+P('M36 94L48 97L45 119L33 118Z',d)+P('M34.6 106L46.6 107L46 112L34 111Z',K.y)+SH('M58 86.6Q64 84.6 66 82L69 92Q64 96 56 98Z');
if(t==='hood') o=P('M31 90Q34 78 50 84Q66 78 69 90Q60 104 50 98Q40 104 31 90Z',c)+SH('M31 90Q34 78 50 84Q66 78 69 90Q60 104 50 98Q40 104 31 90Z')+P('M41 85Q50 90 59 85Q56 95 50 96Q44 95 41 85Z',skin)+L('M43 97L42 109M57 97L58 107',d,2);
if(t==='bow') o=V+P('M41 83L50 96L41 101L34 88Z',K.c)+P('M59 83L50 96L59 101L66 88Z',K.c)+P('M50 95L38 89L38 102ZM50 95L62 89L62 102Z',d)+C(50,95.3,3,K.y);
if(t==='tie') o=P('M41 85L59 85L50 104Z',K.c)+P('M46.5 89L53.5 89L52 94L55 114L50 119L45 114L48 94Z',d)+P('M41 84L49 92L40 100L34 88Z',K.c)+P('M59 84L51 92L60 100L66 88Z',K.c);
if(t==='lapel') o=P('M39 85L61 85L51 120L49 120Z',d===K.i?K.b:d)+P('M42 84L58 84L50 95Z',skin)+P('M39 84L49 120L40 120L30 98L36 97L32 90Z',c===K.c?K.y:K.t)+P('M61 84L51 120L60 120L70 98L64 97L68 90Z',c===K.c?K.y:K.t);
if(t==='zip') o=P('M39 83L50 92L61 83L63 91L52 98L52 120L48 120L48 98L37 91Z',K.i);
if(t==='vest') o=P('M41 85L59 85L50 97Z',K.c)+L('M50 98L50 120',K.i,2)+R(28,104,14,11,d,2)+R(58,104,14,11,d,2)+R(28,104,14,4,K.b)+R(58,104,14,4,K.b);
if(t==='beads') o=V+[[37,88],[40,94],[45,98.5],[51,100],[57,97.5],[61,93],[63.5,87]].map((q,j)=>C(q[0],q[1],3.3,j % 2?K.t:d)).join('');
if(t==='dung') o=P('M41 85Q50 93 59 85Q58 90 50 92Q42 90 41 85Z',skin)+v.bar(-19,-13,d)+v.bar(13,19,d)+P('M31 103L69 103L71 120L29 120Z',d)+C(34,105,2.4,K.y===d?K.i:K.y)+C(66,105,2.4,K.y===d?K.i:K.y)+SH('M42 109L58 109L56 117L44 117Z');
if(t==='rain') o=P('M38 82Q50 90 62 82L66 92Q50 101 34 92Z',K.c)+L('M50 97L50 120',K.t,2)+C(56,105,2.6,INK)+C(56,114,2.6,INK);
return o;
};

/* ---------- hode ---------- */
const HD={round:[21,32,76,54,.58,.58],long:[17,28,80,52,.66,.7],square:[21,33,77,56,.92,.95],egg:[22,32,77,61,.5,.78],heart:[21,32,79,48,.8,.22],wide:[25.5,37,76,57,.7,.72]};

const person=s=>{
const skin=SK[s.s],c=K[s.c],d=K[s.d],W=s.W||36,hc=HC[s.hc]||K[s.hc],dark=s.s>4;
const [w,T,B,M,ku,kl]=HD[s.h];
const ey=(T+B)/2,H=T+(ey-T)*.52,my=T+(B-T)*.79,ex=w*.42,l=50-w,r=50+w;
const line=dark?'#1b1016':INK;
const headP=o=>D`M50 ${T-o}C${50+(w+o)*ku} ${T-o} ${r+o} ${M-(M-T+o)*.6} ${r+o} ${M}C${r+o} ${M+(B-M+o)*.6} ${50+(w+o)*kl} ${B+o} 50 ${B+o}C${50-(w+o)*kl} ${B+o} ${l-o} ${M+(B-M+o)*.6} ${l-o} ${M}C${l-o} ${M-(M-T+o)*.6} ${50-(w+o)*ku} ${T-o} 50 ${T-o}Z`;
const fr={
str: D`L${r-2} ${M}Q${r-1} ${H} ${r-6} ${H}L${l+6} ${H}Q${l+1} ${H} ${l+2} ${M}`,
side: D`L${r-2} ${M}Q${r-3} ${H+1} ${50-w*.35} ${H-7}Q${l+3} ${H} ${l+2} ${M}`,
mid: D`L${r-2} ${M}Q${50+w*.85} ${H-1} 50 ${T+3}Q${50-w*.85} ${H-1} ${l+2} ${M}`,
high: D`L${r-2} ${M}L${r-3} ${H-1}Q${50+w*.55} ${H-9} ${50+w*.3} ${H-7}Q50 ${H} ${50-w*.3} ${H-7}Q${50-w*.55} ${H-9} ${l+3} ${H-1}L${l+2} ${M}`,
zig: D`L${r-2} ${M}L${r-4} ${H-1}L${50+w*.5} ${H+4}L${50+w*.25} ${H-3}L${50-w*.05} ${H+4}L${50-w*.35} ${H-3}L${50-w*.6} ${H+3}L${l+4} ${H-2}L${l+2} ${M}`,
swoop: D`L${r-2} ${M}Q${r-2} ${H-5} ${50+w*.45} ${H-6}Q${50-w*.2} ${H+7} ${l+1} ${M}`,
round: D`L${r-2} ${M}Q${r-5} ${H-3} 50 ${H-4}Q${l+5} ${H-3} ${l+2} ${M}`
};
const cap=(o,f)=>{const t=T-o;return P(D`M${l-o} ${M}C${l-o} ${M-(M-t)*.6} ${50-(w+o)*ku} ${t} 50 ${t}C${50+(w+o)*ku} ${t} ${r+o} ${M-(M-t)*.6} ${r+o} ${M}`+fr[f]+'Z',hc);};
const braid=(x,y,k,dx,tie)=>seq(k,j=>E(x+dx*j,y+j*7,5.4-j*.35,5,hc,j % 2?18:-18))+C(x+dx*k,y+k*7-2,2.8,tie)+E(x+dx*(k+.4),y+k*7+2.5,2.6,4,hc);
const lobes=(y,k)=>P(D`M${l+2} ${M-10}Q${l-9} ${M+8} ${l-7} ${y}Q${l+k} ${y+6} ${l+5} ${y-14}Q${l+1} ${M+14} ${l+2} ${M-10}Z`,hc)+P(D`M${r-2} ${M-10}Q${r+9} ${M+8} ${r+7} ${y}Q${r-k} ${y+6} ${r-5} ${y-14}Q${r-1} ${M+14} ${r-2} ${M-10}Z`,hc);
const backBox=(o,y)=>P(D`M${l-o} ${M}C${l-o} ${T+4} ${50-w*.8} ${T-4} 50 ${T-4}C${50+w*.8} ${T-4} ${r+o} ${T+4} ${r+o} ${M}L${r+o+1} ${y-5}Q${r+o+1} ${y} ${r+o-5} ${y}L${l-o+5} ${y}Q${l-o-1} ${y} ${l-o-1} ${y-5}Z`,hc);
const ring=(k,rr,a0,a1,rad,f)=>seq(k,j=>{const a=(a0+(a1-a0)*j/(k-1))*Math.PI/180;return C(50+(w+rad)*Math.cos(a),M-2-(M-T+rad)*Math.sin(a),rr,f||hc);});
const tufts=C(l-1,M-5,5.5,hc)+C(l-2.5,M+2,5,hc)+C(r+1,M-5,5.5,hc)+C(r+2.5,M+2,5,hc);
// [bak kroppen,foran ansiktet,ører skjult]
const HR={
bald: ()=>['',''],
crop: ()=>['',cap(1.5,'str')],
short: ()=>['',cap(3,'side')],
high: ()=>['',cap(2.5,'high')],
mid: ()=>[C(l-3,M+8,8,hc)+C(l-6,M+18,7,hc)+C(l-7,M+27,5,hc)+C(l-5,M+12.5,3,K.y),cap(3,'mid')],
bun: ()=>[C(50,T-6,9.5,hc),cap(3,'mid')],
topbun: ()=>[E(50,T-9,14,12,hc),cap(2,'round')+P(D`M36 ${T-1}Q50 ${T+4} 64 ${T-1}L63 ${T+4}Q50 ${T+8} 37 ${T+4}Z`,K.b)],
sidebraid: ()=>['',cap(3,'side')+braid(l-1,M+8,6,1.6,K.b),1],
bob: ()=>[backBox(6,B-1),cap(4,'str'),1],
bowl: ()=>[backBox(2,M+5),cap(5,'str')],
long: ()=>[backBox(5,92),cap(4,'mid')+lobes(108,6),1],
wavy: ()=>[backBox(5,92),cap(4,'side')+[0,1,2,3].map(j=>C(l-4+(j % 2)*3,M+6+j*11,8,hc)+C(r+4-(j % 2)*3,M+6+j*11,8,hc)).join(''),1],
hijab: ()=>['','',1],
turban: ()=>['',P(D`M${l-5} ${M-6}C${l-11} ${T-10} ${50-14} ${T-16} 50 ${T-14}C${50+14} ${T-16} ${r+11} ${T-10} ${r+5} ${M-6}Q${r} ${H+1} 50 ${H-7}Q${l} ${H+1} ${l-5} ${M-6}Z`,hc)+SH(D`M52 ${T-14}C${50+16} ${T-15} ${r+11} ${T-10} ${r+5} ${M-6}Q${r} ${H+1} 50 ${H-7}Q${r-2} ${T+2} 52 ${T-14}Z`)+L(D`M${l-4} ${M-14}Q50 ${T+2} ${50+8} ${T-13}M${l-1} ${T-4}Q${46} ${T-2} ${50} ${T-13}`,'#2b6aa3',1.8)],
curls: ()=>[ring(9,8.5,-12,192,3),ring(7,6.5,28,152,-2)],
afro: ()=>[E(50,M-5,34,30.5,hc),cap(1.5,'round')],
spiky: ()=>['',P(D`M${l-2} ${M}L${l-6} ${H}L${l+1} ${H-2}L${l-1} ${T-6}L${50-w*.45} ${T-1}L${50-6} ${T-13}L${50+3} ${T-3}L${50+w*.55} ${T-12}L${50+w*.72} ${T}L${r+4} ${T-3}L${r+1} ${H-1}L${r+6} ${H+2}L${r+2} ${M}`+fr.zig+'Z',hc)],
shag: ()=>[backBox(5,M+12),cap(6,'zig')+P(D`M${50-10} ${T-4}L${50-14} ${T-11}L${50-2} ${T-6}L${50+5} ${T-13}L${50+9} ${T-4}Z`,hc)],
braids: ()=>['',cap(2.5,'mid')+braid(l-4,M+5,5,-1,K.y)+braid(r+4,M+5,5,1,K.b),1],
crown: ()=>['',cap(2,'mid')+seq(9,j=>{const a=Math.PI*(j+.5)/9;return E(50-(w-1)*Math.cos(a),H-1-(H-T+5)*Math.sin(a),5.6,4.6,hc,j % 2?35:-35);})+seq(4,j=>{const a=Math.PI*(j*2+1.5)/9;return C(50-(w-1)*Math.cos(a),H-2-(H-T+5)*Math.sin(a),1.9,[K.b,K.c,K.p,K.c][j]);})],
pigtails: ()=>[E(l-9,M-5,8,12,hc,28)+E(r+9,M-5,8,12,hc,-28),cap(2.5,'str')+C(l-2,M-11,3.2,K.b)+C(r+2,M-11,3.2,K.b)],
tufts: ()=>[tufts,''],
comb: ()=>[tufts,L(D`M${l+1} ${H-4}Q${50-6} ${T-8} ${r-3} ${H-5}M${l+1} ${H-1}Q${50-2} ${T-1} ${r-4} ${H-2}`,hc,3)],
mullet: ()=>[backBox(5,97),cap(3,'zig')+C(50,T-1,6,hc)+C(41,T+1,5.5,hc)+C(59,T+1,5.5,hc)],
quiff: ()=>['',cap(2,'high')+P(D`M${l-1} ${H-1}Q${l-4} ${T-8} ${50-4} ${T-14}Q${r+8} ${T-20} ${r+6} ${T-4}Q${r+4} ${H-4} ${50+4} ${H-6}Q${l+8} ${H-8} ${l-1} ${H-1}Z`,hc)+L(D`M${l+6} ${T+1}Q50 ${T-8} ${r-1} ${T-7}`,'#4b4456',1.8)],
curtain: ()=>['',cap(5,'mid')+P(D`M50 ${T-4}Q${l+1} ${T+2} ${l-1} ${ey+1}Q${l+9} ${ey-3} 50 ${T+4}Q${r-9} ${ey-3} ${r+1} ${ey+1}Q${r-1} ${T+2} 50 ${T-4}Z`,hc)],
pixie: ()=>['',cap(4,'swoop')+P(D`M${r-4} ${T+4}Q${r+8} ${T-6} ${50+2} ${T-9}Q${l+2} ${T-6} ${l} ${T+8}Z`,hc)],
locs: ()=>[seq(6,j=>L(D`M${l+3-j*.3} ${T+8}Q${l-5-(j % 3)*2} ${M} ${l-5+(j % 3)*3.4} ${M+22+(j*7) % 9}M${r-3+j*.3} ${T+8}Q${r+5+(j % 3)*2} ${M} ${r+5-(j % 3)*3.4} ${M+22+(j*5) % 9}`,hc,3.8)),cap(4,'round')+seq(5,j=>L(D`M50 ${T-4}Q${36+j*7} ${T-4} ${32+j*9} ${T+7}`,hc,4))+C(l-6,M+20,2.2,K.y)+C(r+6,M+24,2.2,K.b)],
asym: ()=>['',cap(1,'round')+P(D`M${50+8} ${T-5}Q${l-10} ${T-8} ${l-8} ${M+6}Q${l-9} ${B-4} ${l-2} ${B+8}Q${l+8} ${B} ${l+5} ${M+8}Q${l+6} ${H+2} ${r-2} ${H-4}Q${r} ${T-3} ${50+8} ${T-5}Z`,hc)]
};
const hair=HR[s.hr]();

/* ansikt */
const eye=(x,sg)=>{
const e=s.e==='wink'?(sg<0?'dot':'happy'):s.e,y=ey;
if(e==='happy') return L(D`M${x-3.6} ${y+1.4}Q${x} ${y-4} ${x+3.6} ${y+1.4}`,line,2.4);
if(e==='closed'||e==='down') return L(D`M${x-3.6} ${y-.6}Q${x} ${y+3.6} ${x+3.6} ${y-.6}`,line,2.4);
if(e==='wide') return C(x,y,5,'#fff')+C(x+.6,y+.4,2.6,INK);
if(e==='side') return E(x,y,4.8,3.9,'#fff')+C(x+1.9,y,2.6,INK);
if(e==='sleepy') return P(D`M${x-4.8} ${y-.6}L${x+4.8} ${y-.6}Q${x+4} ${y+4} ${x} ${y+4}Q${x-4} ${y+4} ${x-4.8} ${y-.6}Z`,'#fff')+C(x,y+1.3,2.3,INK)+L(D`M${x-5} ${y-.8}L${x+5} ${y-.8}`,line,2);
if(e==='shades') return P(D`M${x-7} ${y-4}L${x+7} ${y-4}Q${x+7} ${y+6} ${x} ${y+6}Q${x-7} ${y+6} ${x-7} ${y-4}Z`,INK)+(sg<0?L(D`M${x} ${y-3}L${x+16} ${y-3}`,INK,2.4):'')+L(D`M${x-3} ${y+1}L${x} ${y-2}`,'#fff',1.4);
return C(x,y,2.9,line)+(dark?C(x+1,y-1,.9,'#fff'):'');
};
const eyes=eye(50-ex,-1)+eye(50+ex,1);
const bcol=s.hc&&!['hijab','turban'].includes(s.hr)&&s.hc !== 'w'?hc:s.hc==='w'?'#cfcac4':HC.k;
const brow=s.br?[-1,1].map(q=>L(D`M${50+q*(ex+4.6)} ${ey-6.2}Q${50+q*ex} ${ey-10} ${50+q*(ex-4)} ${ey-7}`,bcol,s.br>1?4.2:3)).join(''):'';
const cheekC=dark?'#a2452f':s.s>2?'#c9603f':'#ee8570';
const cheek=`<g opacity="${dark?.5:.55}">`+C(50-w*.64,ey+9,w*.19,cheekC)+C(50+w*.64,ey+9,w*.19,cheekC)+'</g>';
const nc=['#ee9c85','#dd8a68','#c67c50','#a8653a','#844d2c','#673b22','#482719','#33190f'][s.s],ny=ey+6;
const nose={btn: C(50,ny,3.3,nc),tiny: E(50,ny,2.4,1.9,nc),big: E(50,ny,5.6,5.2,nc),wide: E(50,ny+.5,5,3,nc),long: P(D`M49.5 ${ey-3}Q56 ${ny+1} 54 ${ny+3.4}Q50 ${ny+5.4} 46.6 ${ny+2.6}Q49.6 ${ny} 49.5 ${ey-3}Z`,nc)}[s.no];
const mc=dark?'#2a0f12':'#8c2b2b';
const mouth={
none: '',
smile: L(D`M43.5 ${my-1}Q50 ${my+5.5} 56.5 ${my-1}`,mc,2.4),
smirk: L(D`M45 ${my+.8}Q52 ${my+3.6} 57 ${my-2.4}`,mc,2.4),
small: L(D`M46.5 ${my}Q50 ${my+3} 53.5 ${my}`,mc,2.4),
grin: P(D`M41.5 ${my-2.5}L58.5 ${my-2.5}Q57.5 ${my+7} 50 ${my+7}Q42.5 ${my+7} 41.5 ${my-2.5}Z`,mc)+P(D`M43 ${my-2.5}L57 ${my-2.5}L56 ${my+.6}L44 ${my+.6}Z`,'#fff'),
gap: P(D`M42.5 ${my-2.5}L57.5 ${my-2.5}Q57 ${my+6} 50 ${my+6}Q43 ${my+6} 42.5 ${my-2.5}Z`,mc)+R(45.2,my-2.5,3.6,3.6,'#fff')+R(51.2,my-2.5,3.6,3.6,'#fff'),
o: E(50,my+1,3.4,4,mc)
}[s.m];
const bc=s.bc?HC[s.bc]:s.hr==='turban'?HC.k:hc;
const stache=P(D`M50 ${my-5}Q${50+12} ${my-8} ${50+13.5} ${my+1}Q${50+6} ${my+3} 50 ${my-.5}Q${50-6} ${my+3} ${50-13.5} ${my+1}Q${50-12} ${my-8} 50 ${my-5}Z`,bc);
const jaw=(y,x)=>P(D`M${l-.6} ${M}Q${l+1} ${my-9} ${50-8} ${my-6}Q50 ${my-8} ${50+8} ${my-6}Q${r-1} ${my-9} ${r+.6} ${M}Q${r+2} ${B+x} 50 ${y}Q${l-2} ${B+x} ${l-.6} ${M}Z`,bc);
const lip=L(D`M44.5 ${my}Q50 ${my+4.6} 55.5 ${my}`,bc===HC.w?mc:'#fff',2.4);
const beard={
stache,
walrus: P(D`M50 ${my-6}Q${50+14} ${my-9} ${50+17} ${my+9}Q${50+8} ${my+7} 50 ${my+1}Q${50-8} ${my+7} ${50-17} ${my+9}Q${50-14} ${my-9} 50 ${my-6}Z`,bc),
goat: P(D`M44 ${my+7}L56 ${my+7}Q56 ${B+6} 50 ${B+7}Q44 ${B+6} 44 ${my+7}Z`,bc),
stubble: `<g opacity=".22">${P(D`M${l+1} ${M+5}Q${50-9} ${my-8} 50 ${my-7}Q${50+9} ${my-8} ${r-1} ${M+5}Q${r-1} ${B-.5} 50 ${B-.4}Q${l+1} ${B-.5} ${l+1} ${M+5}Z`,INK)}</g>`
}[s.bd];
const beardO=!s.bd?'':s.bd==='full'?jaw(B+9,2)+lip:s.bd==='chin'?jaw(B+4,-3)+lip:s.bd==='long'?jaw(B+36,14)+lip:beard;

const g=s.g,gl=!g?'':({
round: q=>`<circle cx="${n(50+q*(ex+.6))}" cy="${n(ey)}" r="7" fill="#fff" fill-opacity=".35" stroke="${dark||s.s>2?K.y:INK}" stroke-width="2"/>`,
big: q=>`<circle cx="${n(50+q*(ex+1))}" cy="${n(ey)}" r="8.2" fill="#fff" fill-opacity=".5" stroke="${K.b}" stroke-width="2.6"/>`,
huge: q=>`<circle cx="${n(50+q*(ex+.8))}" cy="${n(ey+1)}" r="10" fill="#fff" fill-opacity=".7" stroke="${K.t}" stroke-width="3"/>`,
square: q=>`<rect x="${n(50+q*(ex+.8)-7)}" y="${n(ey-5.5)}" width="14" height="11.5" rx="2.5" fill="#fff" fill-opacity=".3" stroke="${INK}" stroke-width="2.4"/>`,
half: q=>L(D`M${50+q*ex-6} ${ey+4}Q${50+q*ex} ${ey+13} ${50+q*ex+6} ${ey+4}Z`,K.t,2),
cat: q=>`<path d="${D`M${50+q*3} ${ey-4}L${50+q*(ex+9)} ${ey-8}Q${50+q*(ex+8)} ${ey+6} ${50+q*ex} ${ey+6}Q${50+q*3} ${ey+5} ${50+q*3} ${ey-4}Z`}" fill="#fff" fill-opacity=".35" stroke="${K.b}" stroke-width="2.4" stroke-linejoin="round"/>`
})[g];
const glO=gl?gl(-1)+gl(1)+(g==='cat'?'':L(D`M48 ${ey+(g==='half'?4:-.5)}L52 ${ey+(g==='half'?4:-.5)}`,g==='big'?K.b:g==='huge'||g==='half'?K.t:g==='round'&&s.s>2?K.y:INK,2)):'';

/* hatter */
const hx=w+4,hat=!s.ha?'':{
beanie: ()=>C(50,T-11,6.5,K.y)+P(D`M${50-hx} ${H}Q${50-hx} ${T-8} 50 ${T-8}Q${50+hx} ${T-8} ${50+hx} ${H}Z`,K.b)+SH(D`M${50+6} ${T-7.5}Q${50+hx} ${T-6} ${50+hx} ${H}L${50+13} ${H}Q${50+14} ${T} ${50+6} ${T-7.5}Z`)+R(50-hx-1,H-6,hx*2+2,8,K.y,3),
helmet: ()=>P(D`M${50-hx-2} ${H}Q${50-hx-3} ${T-11} 50 ${T-11}Q${50+hx+3} ${T-11} ${50+hx+2} ${H}Z`,K.b)+P(D`M46.5 ${H-4}L46.5 ${T-5}Q50 ${T-7} 53.5 ${T-5}L53.5 ${H-4}Z`,INK)+P(D`M${50-15} ${H-4}Q${50-15} ${T} ${50-9} ${T-4}L${50-9} ${H-4}Z`,INK)+P(D`M${50+15} ${H-4}Q${50+15} ${T} ${50+9} ${T-4}L${50+9} ${H-4}Z`,INK)+L(D`M${l} ${M}L${l+5} ${B-4}Q50 ${B+7} ${r-5} ${B-4}L${r} ${M}`,INK,2),
beret: ()=>P(D`M${l-1} ${H-3}C${l-20} ${H-6} ${l-6} ${T-14} ${50+3} ${T-11}C${r+6} ${T-9} ${r+6} ${H-8} ${r+1} ${H-4}Q50 ${H-14} ${l-1} ${H-3}Z`,K.b)+L(D`M${50+3} ${T-10}L${50+5} ${T-15}`,K.b,3),
sun: ()=>P(D`M${50-17} ${H-3}Q${50-18} ${T-14} 50 ${T-14}Q${50+18} ${T-14} ${50+17} ${H-3}Z`,K.y)+P(D`M${50-18} ${H-9}L${50+18} ${H-9}L${50+18} ${H-2}L${50-18} ${H-2}Z`,K.b)+E(50,H,41,6.5,K.y)+SH(D`M50 ${H+6.5}Q${50+40} ${H+6} ${50+41} ${H}Q${50+20} ${H+4} 50 ${H+6.5}Z`),
cap: ()=>P(D`M${50-hx-1} ${H-1}Q${50-hx-3} ${T-9} ${50+4} ${T-9}Q${50+hx+1} ${T-7} ${50+hx+2} ${H-1}Z`,K.m)+P(D`M${50-hx-4} ${H+1}Q${50-14} ${H-12} ${50+16} ${H-5}L${50+14} ${H+1}Q${50-8} ${H-3} ${50-hx-4} ${H+1}Z`,'#5b7a28')+C(50+3,T-9,2.4,'#5b7a28'),
bucket: ()=>P(D`M${50-17} ${H-6}L${50-14} ${T-11}Q50 ${T-14} ${50+14} ${T-11}L${50+17} ${H-6}Z`,K.p)+P(D`M${50-17.5} ${H-8}L${50+17.5} ${H-8}L${50+30} ${H+5}Q50 ${H-3} ${50-30} ${H+5}Z`,K.p)+SH(D`M${50-17.5} ${H-8}L${50+17.5} ${H-8}L${50+30} ${H+5}Q50 ${H-3} ${50-30} ${H+5}Z`)+C(43,T-5,2.6,K.b)+C(55,T-7,2.6,K.b)+C(51,T+1,2.6,K.b),
phones: ()=>L(D`M${l-4} ${M}C${l-6} ${T-12} ${r+6} ${T-12} ${r+4} ${M}`,K.u,4.5)+R(l-10,M-7,10,18,K.u,5)+R(r,M-7,10,18,K.u,5)+R(l-3,M-5,4,14,INK,2)+R(r-1,M-5,4,14,INK,2),
souwester: ()=>P(D`M${l-13} ${M+7}Q${l-1} ${H-4} ${l+2} ${H-3}Q${l} ${T-12} 50 ${T-12}Q${r} ${T-12} ${r-2} ${H-3}Q${r+1} ${H-4} ${r+13} ${M+7}Q${r-2} ${H+1} 50 ${H+1}Q${l+2} ${H+1} ${l-13} ${M+7}Z`,K.b)+SH(D`M${l+2} ${H-3}Q50 ${H-8} ${r-2} ${H-3}Q${r+1} ${H-4} ${r+13} ${M+7}Q${r-2} ${H+1} 50 ${H+1}Q${l+2} ${H+1} ${l+2} ${H-3}Z`)
}[s.ha]();

const isHij=s.hr==='hijab',v=body(W,c,d,s.pt);
const old=s.old?L(D`M${50-w*.82} ${ey+1}L${50-w*.92} ${ey-1.4}M${50-w*.8} ${ey+4}L${50-w*.93} ${ey+4.4}M${50+w*.82} ${ey+1}L${50+w*.92} ${ey-1.4}M${50+w*.8} ${ey+4}L${50+w*.93} ${ey+4.4}`+(s.ha||s.hr==='curls'||s.hr==='bob'?'':D`M44 ${H+1}Q50 ${H-1} 56 ${H+1}`),nc,1.4):'';
const freck=s.fr?[[-.7,5],[-.5,7],[-.85,8],[.7,5],[.5,7],[.85,8]].map(q=>C(50+q[0]*w*.8,ey+q[1],1,'#c8693f')).join(''):'';
const er=s.er?(s.hr==='afro'||s.hr==='topbun'?[-1,1].map(q=>`<circle cx="${n(50+q*(w+1))}" cy="${n(M+15)}" r="5.5" fill="none" stroke="${K[s.er]}" stroke-width="2.4"/>`).join(''):C(l-1,M+11,3,K[s.er])+C(r+1,M+11,3,K[s.er])):'';
const face=P(headP(0),skin)+SH(D`M50 ${T}C${50+w*ku} ${T} ${r} ${M-(M-T)*.6} ${r} ${M}C${r} ${M+(B-M)*.6} ${50+w*kl} ${B} 50 ${B}Q${50+w*.95} ${M+9} ${50+w*.62} ${M-8}Q${50+w*.5} ${T+5} 50 ${T}Z`);
const tr=o=>s.x||s.y||s.r||s.k?`<g transform="translate(${s.x||0} ${s.y||0})${s.r?` rotate(${s.r} 50 80)`:''}${s.k?` translate(50 80) scale(${s.k}) translate(-50 -80)`:''}">${o}</g>`:o;
const mv=o=>s.x?`<g transform="translate(${s.x} 0)">${o}</g>`:o;
const nb=90;
const neck=P(D`M42.5 66L57.5 66L59 ${nb-3}Q50 ${nb+6} 41 ${nb-3}Z`,skin)+SH(D`M42.5 66L57.5 66L58.6 82Q50 ${B+10} 41.6 ${B}Z`);
const hij=isHij?P(D`M50 ${T-7}C${r+8} ${T-8} ${r+9} ${M} ${r+6} ${M+14}Q${r+5} ${B+4} ${r+13} 98Q50 118 ${l-12} 100Q${l-4} ${B+4} ${l-6} ${M+14}C${l-9} ${M} ${l-8} ${T-8} 50 ${T-7}Z`,hc)+SH(D`M54 ${T-7}C${r+9} ${T-6} ${r+9} ${M} ${r+6} ${M+14}Q${r+5} ${B+4} ${r+13} 98Q66 109 56 109Q${r+4} ${B-4} ${r-2} ${M}Q${r-4} ${T} 54 ${T-7}Z`)+L(D`M${l+2} ${B+2}Q50 ${B+16} ${r+4} ${B-5}`,s.hc==='y'?'#d39c00':'#bd4122',2):'';
const hijIn=isHij?P(D`M${l-1} ${M}Q${l-1} ${T-2} 50 ${T-2}Q${r+1} ${T-2} ${r+1} ${M}Q${r-2} ${H-2} 50 ${H-3}Q${l+2} ${H-2} ${l-1} ${M}Z`,hc)+P(D`M${l-1} ${M}Q${l} ${B-6} 50 ${B+3}Q${r} ${B-6} ${r+1} ${M}L${r+4} ${B}L50 ${B+8}L${l-4} ${B}Z`,hc):'';
const ears=hair[2]?'':C(l,M+3,5,skin)+C(r,M+3,5,skin)+C(l,M+3,2.3,nc)+C(r,M+3,2.3,nc);

const pr=props(s.pr,skin);
return pr[0]+tr(hair[0])+mv(v.o+v.sh+(isHij?'':neck+collar(s.n,c,d,B,skin,v,W)))+tr(hij+ears+face+cheek+freck+old+(s.bd&&s.bd !== 'goat'?'':mouth)+(s.bd?(s.bd==='goat'||s.bd==='stubble'?beardO+mouth:beardO):'')+nose+(hijIn)+hair[1]+brow+glO+eyes+er+hat)+pr[1];
};

/* ---------- rekvisitter: [bak,foran] ---------- */
const props=(p,skin)=>{
const hand=(x,y,r)=>C(x,y,r||5.5,skin)+SH(D`M${x} ${y-(r||5.5)}a${r||5.5} ${r||5.5} 0 0 1 0 ${2*(r||5.5)}q3 -5.5 0 ${-2*(r||5.5)}Z`);
const O='#e98a1f',WD='#8a5433';
return {
cat: ()=>['',L('M10.5 116Q6.5 92 14 88',K.b,6)+P('M8 120Q8 98 24 98Q42 98 43 120Z',K.b)+P('M12 92L13 75L22 82L30 82L38 74L40 92Q38 103 26 103Q14 103 12 92Z',K.b)+P('M20 120Q21 106 26 106Q32 106 33 120Z',K.c)+E(26,97,6.5,4.6,K.c)+P('M23.5 93.5L28.5 93.5L26 96.6Z',K.i)+C(20,89,2.2,K.i)+C(32,89,2.2,K.i)+L('M24 82L24 86M28 82L28 86','#a83a1b',2)+hand(41,113)],
trombone: ()=>['',L('M22 90L84 106Q90 109 87 114Q84 117 79 115L30 102','#a87c00',4)+L('M22 90L84 106Q90 109 87 114Q84 117 79 115L30 102',K.y,3)+P('M34 98L20 94Q14 88 16 76L7 100Q16 102 32 103Z',K.y)+E(12.4,87.6,4.2,13.2,'#c89200',21)+hand(48,100)+hand(74,107)],
coffee: ()=>['',L('M75 85Q70 79 75 74Q80 69 75 63M83 85Q79 80 83 75Q87 71 84 66','#fff',2.6)+L('M86 95Q93.5 95 92 101Q90.5 107 85 106',K.b,3.6)+P('M67 89L88 89L86 111Q77.5 115 69 111Z',K.b)+E(77.5,89.5,10.5,2.8,'#4a2b1c')+R(67.8,97,19.4,4.4,K.c)+hand(70,108,6)],
pizza: ()=>['',P('M63 74L94 80L74 117Z',K.y)+P('M61 76Q60 69 66 70L91 75Q96 77 93 83Z','#b5682c')+C(72,85,4.2,K.b)+C(82.5,88,4,K.b)+C(75,98,3.8,K.b)+C(80,80.6,1.6,K.m)+C(76,91.6,1.5,K.m)+hand(70,113,6.5)],
plant: ()=>['',L('M23 100Q24 78 22 60M23 92Q14 84 13 76M23 92Q32 84 34 78',K.t,2.6)+E(22,57,6.5,11,K.m)+E(12.5,72,5.5,10,K.m,-28)+E(34,75,5.5,10,K.m,30)+E(15,88,4.5,8,'#5b7a28',-55)+E(31,89,4.5,8,'#5b7a28',55)+P('M10 97L36 97L33 120L13 120Z',K.b)+R(8,95,30,6.5,'#c04421',2)+C(19,109,1.6,K.i)+C(27,109,1.6,K.i)+L('M20 113Q23 116 26 113',K.i,1.8)+hand(36,113,6)],
knit: ()=>['',L('M24 84L52 110M78 82L48 110','#fff',3)+C(24,84,3.4,K.t)+C(78,82,3.4,K.t)+P('M30 103L72 103L75 120L27 120Z',K.p)+L('M31 108L73 108M29.5 114L74 114',K.c,2.6)+C(86,112,8,K.p)+L('M80 109Q87 106 92 112M80 114Q87 110 91 117','#d97f95',1.8)+hand(35,98)+hand(67,98)],
parrot: ()=>['',P('M80 84L93 112L85 114L74 90Z',K.u)+L('M57 116Q72 119 77 104',K.b,9)+hand(78,98,6)+P('M70 66Q68 48 80 48Q92 49 91 66Q90 90 79 92Q70 88 70 66Z',K.m)+P('M82 64Q92 66 90 78Q88 90 80 91Q88 78 82 64Z',K.t)+C(77.5,56,5.8,'#fff')+C(76.5,56,2.5,K.i)+P('M72 53Q62 54 64 66Q70 66 73 61Z',K.y)+P('M78 49Q80 40 88 40Q86 46 84 50Z',K.b)+L('M75.5 92L75.5 95M80.5 92L80.5 95',K.y,2.6)],
fish: ()=>['',L('M68 118L80 18',WD,3)+L('M80 18Q86 17 87 24L87 50',K.i,1.2)+P('M81 52L92 52L92.5 58Q95 71 87 72Q80 72 80.6 63Q75 63 76 58.6Q78 56 81 58Z',K.b)+R(80.4,49,12.2,5,K.c,2)+C(74,104,4,K.i)+hand(70,111,6)],
bowl: ()=>['',C(79,101,14.5,'#cfeaf5')+P('M64.8 98Q72 95 79 98Q86 101 93.2 98A14.5 14.5 0 1 1 64.8 98Z','#7cc0e2')+R(70,85.5,18,4,'#fff',2)+P('M88 105L93 100L93 110Z',K.b)+E(81,105,7.6,5.2,K.b)+C(77.5,104,1.6,'#fff')+C(77.3,104,.9,K.i)+C(74,98.6,1.2,'#fff')+hand(66,111,6)],
cake: ()=>['',E(77,114,17,3.4,'#fff')+R(63,97,28,16,WD,2)+R(63,103,28,3.6,K.p)+P('M62 98Q62 90 77 90Q92 90 92 98Q91 104 87.6 100Q84 105 80 100Q76 105 72 100Q68 105 66 100Q63 103 62 98Z',K.c)+R(75.5,78,3,13,K.u)+P('M77 66Q82 73 77 77Q72 73 77 66Z',O)+C(68,93,1.9,K.b)+C(86,93,1.9,K.b)+hand(63,115,5)],
umbrella: ()=>[P('M6 50Q8 15 50 14Q92 15 94 50Q87 43 79.5 50Q72 43 64.5 50Q57 43 50 50Q43 43 35.5 50Q28 43 20.5 50Q13 43 6 50Z',K.b)+P('M50 14Q34 24 35.5 50Q28 43 20.5 50Q22 24 50 14ZM50 14Q66 24 64.5 50Q72 43 79.5 50Q78 24 50 14Z',K.c)+L('M78 48L78 118',K.i,3),L('M78 100L78 112Q78 118 84 118Q89 118 89 112',WD,4)+hand(78,101,6)],
balloon: ()=>[L('M78 50Q74 74 78 104',K.i,1.4),E(78,32,14.5,17,K.u)+P('M78 49L74 53L82 53Z',K.u)+E(73,25,3,5,'#fff',25)+SH('M78 15Q92.5 16 92.5 32Q92 48 78 49Q90 34 78 15Z')+L('M56 114Q74 121 77 106',K.t,9)+hand(78,101,5.5)],
dog: ()=>['',P('M62 120Q62 104 77 104Q92 104 92 120Z',K.c)+P('M66 92Q66 78 77 78Q89 78 89 92Q89 109 77.5 109Q66 109 66 92Z',K.c)+P('M69 80Q58 80 60 98Q62 104 67 100Q69 90 69 80ZM86 80Q96 81 93.5 98Q92 104 88 100Q86 90 86 80Z',WD)+P('M77 78Q89 78 89 90Q85 95 80 91Q77 86 77 78Z',WD)+C(73,90,2.2,K.i)+C(82.5,89.6,2.2,K.i)+E(77.6,97,4,3,K.i)+P('M75 102L81 102Q81 109 78 109Q75 109 75 102Z',K.p)+R(66,109,23,4,K.b,2)],
waffle: ()=>['',E(76,111,18,5,'#fff')+seq(5,j=>`<g transform="rotate(${j*72} 77 94)">`+P('M77 94Q66 85 70 79Q74 76 77 80Q80 76 84 79Q88 85 77 94Z','#d99a3c')+L('M74 82L80 88M80 82L74 88','#a9691d',1.5)+'</g>')+P('M71 93Q76 89 83 92Q86 99 79 98Q77 104 74 98Q69 98 71 93Z',K.b)+hand(62,112,5.5)],
book: ()=>['',P('M22 94L50 99L78 94L80 120L20 120Z',K.b)+P('M25 91Q40 90 50 97L50 120L24 120Z','#fff')+P('M75 91Q60 90 50 97L50 120L76 120Z','#e9e2d3')+L('M31 99Q39 99 45 102M30 105Q39 105 45 108M30 111Q39 111 45 114M55 102Q61 99 69 99M55 108Q61 105 70 105','#9aa0a8',1.8)+hand(22,110,6)+hand(78,110,6)],
hedgehog: ()=>['',P('M30 118L28 110L33 109L32 101L39 102L40 95L46 98L50 91L54 97L61 94L62 101L69 100L68 108L74 109L72 118Z','#5a3825')+P('M38 120Q30 119 26 114Q34 101 43 104Q51 108 50 120Z','#e6bd8d')+C(27,113.6,2.8,K.i)+C(37.5,109.5,2.1,K.i)+L('M32 116.4Q36 118 39 115',K.i,1.6)+C(47,105,3.4,'#c98f5b')+hand(72,115,6)],
undefined: ()=>['','']
}[p]();
};

/* ---------- de som ikke er helt mennesker ---------- */
const mirror=o=>o+`<g transform="translate(100 0) scale(-1 1)">${o}</g>`;
const SP={
moose: ()=>{
const v=body(42,K.b,K.c,'nordic'),f='#7d5136',a='#d9a566';
return mirror(P('M42 44Q34 42 27 40Q14 42 7 31L9 17L15 28L18 15L24 28L28 16L32 30Q36 36 44 38Z',a)+E(27,49,9.5,4.6,f,18)+E(27,49,5.5,2.2,K.p,18))+v.o+v.sh+P('M37 74L63 74L66 88Q50 98 34 88Z',K.y)+P('M36 40Q50 32 64 40Q67 56 67 70Q74 78 71 88Q66 99 50 99Q34 99 29 88Q26 78 33 70Q33 56 36 40Z',f)+P('M33 71Q50 62 67 71Q74 78 71 88Q66 99 50 99Q34 99 29 88Q26 78 33 71Z','#a87650')+SH('M50 36Q58 36 64 40Q67 56 67 70Q74 78 71 88Q66 99 50 99Q66 88 60 70Q60 48 50 36Z')+E(40,80,3,4,K.i,14)+E(60,80,3,4,K.i,-14)+L('M41 90Q50 95 59 89',K.i,2.4)+C(42,55,5,'#fff')+C(58,55,5,'#fff')+C(43,55.6,2.7,K.i)+C(57,55.6,2.7,K.i)+P('M43 39Q50 46 57 39L54 31L50 36L46 30Z','#5a3825');
},
troll: ()=>{
const v=body(43,K.i,K.m,'plain'),f='#9aa66b',h='#4d3b2a';
return P('M20 74L10 82L15 66L6 64L15 54L9 43L21 42L20 29L32 32L38 21L47 28L58 20L64 30L77 26L77 39L90 41L84 52L94 62L84 67L90 81L79 74Z',h)+L('M41 24L41 15','#8a5433',2.4)+P('M41 14L48 26L34 26Z',K.t)+v.o+P('M26 97L36 92L34 106L25 108Z',K.b)+L('M27 100L35 98M27 104L34 102',K.y,1.4)+v.sh+E(19,60,10,5.5,f,28)+E(81,60,10,5.5,'#808b56',-28)+P('M50 34Q74 34 76 58Q80 88 62 94Q50 98 38 94Q20 88 24 58Q26 34 50 34Z',f)+SH('M56 34.4Q74 36 76 58Q80 88 62 94Q56 96 50 96Q70 82 66 60Q66 42 56 34.4Z')+P('M26 48L30 35L40 42L48 33L56 42L66 33L74 48Q50 38 26 48Z',h)+C(38,54,4.6,'#fff')+C(62,54,4.6,'#fff')+C(39,55,2.5,K.i)+C(61,55,2.5,K.i)+L('M31 47Q37 42 43 47M57 47Q63 42 69 47',h,3.6)+L('M34 82Q50 93 66 80','#4a2320',2.6)+P('M57 85.6L63 82.6L61 77Z','#fff')+E(50,69,10.5,12,'#c98a6a')+C(55,74,1.8,'#a8674a')+[-1,1].map(q=>`<rect x="${50+q*12.5-9}" y="57" width="18" height="11" rx="5" fill="#fff" fill-opacity=".45" stroke="${K.y}" stroke-width="2.4"/>`).join('')+L('M47 61L53 61M28.5 60L20 57M71.5 60L80 57',K.y,2.2);
},
heron: ()=>{
const v=body(28,'#8fa3b5',K.i,'plain'),f='#b9c6d2';
return P('M44 25Q26 23 14 34Q30 30 40 35Z',K.i)+v.o+v.sh+P('M30 97L36 93L38 119L32 119ZM64 93L70 97L68 119L62 119Z',K.i)+P('M37 92Q30 74 46 62Q54 55 44 44Q34 30 46 23Q62 16 68 30Q70 40 63 47Q70 62 58 72Q50 80 62 94Q50 102 37 92Z',f)+SH('M58 21Q67 24 68 32Q69 41 63 47Q70 62 58 72Q50 80 62 94Q58 97 53 97Q42 78 55 68Q62 58 55 46Q64 34 58 21Z')+P('M64 28L94 40L64 42Z',K.y)+P('M65 36L94 40L64 42Z','#d08f00')+P('M44 27Q54 18 63 25Q54 26 44 33Z',K.i)+C(57,33,4.8,'#fff')+C(58.4,33.4,2.6,K.i)+P('M35 79Q48 87 61 77L65 86Q49 97 33 88Z',K.b)+P('M36 88L47 91L43 112L32 109Z',K.b)+L('M35 96L45 98.6M34 102L44 104.6',K.c,2.4);
},
astro: ()=>{
const v=body(43,'#fff',K.b,'plain');
return R(18,70,64,50,'#8f96a3',9)+v.o+v.band(112,116,K.b)+v.sh+R(29,97,17,11,K.u,2)+C(33.5,102.5,2,K.y)+C(38,102.5,2,K.b)+C(42,102.5,2,K.c)+C(64,103,6,K.t)+P('M64 98.4L65.4 101.6L68.6 102L66.2 104.2L67 107.4L64 105.8L61 107.4L61.8 104.2L59.4 102L62.6 101.6Z',K.y)+L('M76 32L82 20','#8f96a3',2.6)+C(82,19,4,K.b)+C(50,54,34,'#fff')+SH('M58 21A34 34 0 0 1 58 87Q88 56 58 21Z')+R(12,47,7,17,K.b,3)+R(81,47,7,17,K.b,3)+P('M50 29Q76 29 76 54Q76 78 50 78Q24 78 24 54Q24 29 50 29Z',K.i)+P('M50 36Q64 36 65 52Q66 77 50 77.6Q34 77 35 52Q36 36 50 36Z',SK[2])+SH('M50 36Q64 36 65 52Q66 77 50 77.6Q64 66 60 52Q60 40 50 36Z')+P('M35 54Q32 34 50 34Q68 34 65 54Q62 44 54 41Q46 47 38 46Q36 49 35 54Z',HC.a)+C(44,56,2.6,K.i)+C(56,56,2.6,K.i)+E(50,61,2.6,2,'#c67c50')+P('M43 66L57 66Q56 74 50 74Q44 74 43 66Z','#8c2b2b')+R(45,66,10,2.6,'#fff')+L('M29 48Q31 37 40 33.4','#fff',3.4)+P('M28 84Q50 95 72 84L74 91Q50 103 26 91Z','#8f96a3');
},
badger: ()=>{
const v=body(40,K.u,K.c,'vert');
return C(24,45,8,K.i)+C(76,45,8,K.i)+C(24,45,4,'#fff')+C(76,45,4,'#fff')+v.o+v.sh+P('M50 87L35 86L31 97L46 101ZM50 87L65 86L69 97L54 101Z',K.c)+C(50,107,2.4,K.y)+C(50,116,2.4,K.y)+P('M50 32Q74 32 79 55Q81 68 68 77Q60 94 50 94Q40 94 32 77Q19 68 21 55Q26 32 50 32Z','#fff')+P('M33 36Q43 40 43 58Q43 72 38 82Q32 78 28 73Q24 52 33 36ZM67 36Q57 40 57 58Q57 72 62 82Q68 78 72 73Q76 52 67 36Z',K.i)+SH('M50 32Q74 32 79 55Q81 68 68 77Q60 94 50 94Q68 72 64 52Q62 38 50 32Z')+C(36.5,59,4.8,'#fff')+C(63.5,59,4.8,'#fff')+C(37.4,59.6,2.5,K.i)+C(62.6,59.6,2.5,K.i)+E(50,79,6.5,4.8,K.i)+L('M43 86Q50 91 57 86',K.i,2.2)+P('M29 41Q34 20 58 17Q80 16 87 36Q78 27 70 31L71 41Q50 31 29 41Z',K.m)+P('M45 20.6L58 17L69 31L55 33ZM71 18.6Q83 23 87 36L77 29Z',K.t)+P('M27 38Q50 26 73 38L73 45Q50 34 27 45Z',K.t)+C(87,39,5.4,K.y);
},
octo: ()=>{
const f='#ea7f97',g='#c95f7a';
return L('M30 98Q14 104 14 86Q14 78 20 76',f,9)+L('M70 98Q86 104 87 88Q88 80 80 76',g,9)+L('M34 110Q16 121 10.5 108',g,8)+L('M66 110Q86 121 89.5 109',f,8)+P('M12 62L28 62L26 78Q20 80 14 78Z',K.t)+R(12,66,15.6,4,K.y)+L('M80 78L80 60',K.i,2.4)+P('M74 46L86 46L92 62L68 62Z',K.y)+P('M50 16Q80 16 80 46Q80 60 72 70Q68 80 74 98L78 120L22 120L26 98Q32 80 28 70Q20 60 20 46Q20 16 50 16Z',f)+SH('M56 16.4Q80 19 80 46Q80 60 72 70Q68 80 74 98L78 120L60 120Q58 90 64 70Q76 42 56 16.4Z')+P('M29 80Q50 91 71 80L72 90Q50 102 28 90Z',K.i)+P('M50 92L36 85L36 100ZM50 92L64 85L64 100Z',K.y)+C(50,92.5,3.4,K.b)+C(39,52,8,'#fff')+C(61,52,8,'#fff')+C(41,53,4,K.i)+C(59,53,4,K.i)+L('M42 66Q50 73 58 66',K.i,2.6)+C(31,64,3.6,K.b)+C(69,64,3.6,K.b)+C(37,29,3.4,g)+C(47,24,2.4,g)+C(32,37,2.2,g)+[[34,108],[34,116],[46,108],[46,116],[58,108],[58,116]].map(q=>C(q[0],q[1],2.4,K.c)).join('');
}
};
const s=S[i];
return '<g>'+(s.x0?SP[s.x0]():person(s))+'</g>';
}
