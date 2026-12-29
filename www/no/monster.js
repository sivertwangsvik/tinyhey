/* Task monsters. One line each: id~name~when it shows up~hit|hit~defeat */
const MONSTRE = Object.fromEntries(`
generell~Dingsebomsen~Jeg er veldig uklar. Det er hele trikset.~Au. Nå ble du konkret.|Hei, det der var jo et ordentlig steg.~Greit, jeg var mest tåke. Ha det.
litter~Sandslusken~Sanddynene er mine. Her graver ingen.~Spaden. Min gamle fiende.|Sanda mi!~Ny sand. Jeg flytter til en ordentlig strand.
fuel~Tomsingen~Jeg bor mellom E og den lille oransje lampa.~Glugg. Å nei.|Det kiler i måleren.~Full tank. Ikke plass til meg lenger.
movecar~Nektekjegla~Jeg står her. Det er alt jeg gjør.~Har du hatt nøkler hele tida?|Tut. Frekt.~Fint parkert. Jeg går og står et annet sted.
glasses~Fettfingeren~Alt ser mykere ut når jeg er her.~Ikke den myke kluten.|Jeg kjenner at jeg blekner.~Så det er sånn du ser ut. Nydelig. Ha det.
dogwalk~Snusfornuften~Jeg hørte båndet. Jeg hører alltid båndet.~Én busk ferdig. Førti igjen.|Jeg stoppet. Det gjorde ikke du. Tøft.~Ukas beste møte. Samme busk i morgen?
hangup~Hengslengen~Jeg har det fint på stolen. Jeg bor her nå.~En henger? I disse dyrtider?|Ermet mitt!~Greit, skapet er fint. Jeg har venner der.
fine~Gebyrdyret~Jeg ventet under vindusviskeren. Det regnet.~Du leste den lille skrifta. Oi.|Ikke KID-nummeret!~Betalt. Nå er jeg bare papir. Det er fredelig.
photos~Trillingene Uskarp~Vi er 4000 bilder. Ett er av en tommel.~Ikke tommelen!|Det var det beste skjermbildet vårt.~Vi beholdt det fine. Du blunker på det.
settable~Sir Asjett~Middag? På meg? Uten gaffel?~Klirr.|Bestikk. Så det er alvor.~Fullt bord. Jeg har aldri følt meg så rund.
shoplist~Glemmelappen~Du husker alt sammen. Stol på meg.~Du skrev melk. Søren.|Au, et kulepunkt.~Nå er jeg en ekte liste. Ta meg med et fint sted.
thanks~Korthaien~Jeg sirkler til noen finner en penn.~Ett snilt ord. Au, finnen min.|Skrev du under? Med navn og alt?~Det var så hyggelig at jeg glemte å bite.
journal~Dagbokosaurusen~Jeg vokter den blanke siden. Den er veldig blank.~Teller «meh»? Siden når?|Blekk! På siden min!~Kjære dagbok, i dag tapte jeg. Det var deilig.
resume~Curriculum Vrien~Jeg har ført opp «stifting» som hobby.~Du fikset en linje. Slipset mitt!|Et verb. Et sterkt verb, til og med.~Jeg ser ansettbar ut. Jeg går og kjøper en kopp.
interview~Herr Umm~Umm. Altså. Hvor ser jeg meg selv. Umm.~Har du øvd? Høyt?|Umm. Au.~Ingen flere spørsmål. Stilige sokker.
errands~Ærenderkoppen~Åtte bein, åtte stopp, ingen plan.~Én pose mindre. Jeg har flere.|Tok du to ærend på én tur? Oi.~Alle beina er ledige. Kanskje jeg begynner å steppe.
wisdom~Skattemøllen~Jeg spiser kvitteringer. De smaker 2019.~Du fant mappa. Lunsjen min!|Et tall i en rute. Imponerende.~Levert. Da plager jeg heller en lampe.
cancel~Gratisiglen~Vi hadde sju gratis dager. Så hadde vi meg.~Er du sikker? Er du sikker-sikker?|Du fant den bittelille grå knappen.~Avsluttet. Jeg kommer til å savne oss. Mest kortet ditt.
bill~Giroglufseren~Jeg har vindu. Ingen kikker inn.~Du åpnet meg. Så frampå.|Ikke forfallsdatoen!~Den er betalt. Jeg føler meg så lett. Og flat.
budget~Gryntefondet~Nøff. Hvor tok pengene veien på tirsdag?~Du så på tallet. Modig.|Klink. Rett i myntsprekken.~Nå har vi en plan. Jeg er en svært stolt skinke.
forms~Skjemaskinen~Fyll meg ut. Blokkbokstaver. Svart penn.~Du tok den lette ruta først. Lurt.|En underskrift? Allerede?~Alt er krysset av. Jeg har ikke mer å spørre om.
doctor~Ventespøkelset~Jeg har med gamle ukeblader. Ta deg god tid.~Ett lite steg. Veldig bra.|Du fant nummeret. Fint.~Alt i orden. Jeg svever bort til akvariet.
dentist~Jekselbjørnen~Jeg er myk, jeg lover. Mest emalje.~Det var nok det vanskeligste, tror jeg.|Så forsiktig. Det liker jeg.~Godt jobba, du. Jeg går i hi. Med mintsmak.
hair~Gardinluggen~Jeg ser ikke deg, så du ser ikke meg.~Klipp? Hvem sa klipp?|Å. Det er jo et rom her ute.~Jeg har panne! Ses om seks uker.
meds~Kapselknøttet~Hei. Jeg er liten. Ingen hast.~Så fint, du tok med vann.|Det var snilt av deg.~Da er vi ferdige. Takk for at jeg fikk komme.
pharmacy~Apotrollet~Jeg rasler litt. Det er bare nerver.~Du fant posen. Flott.|Åh, en kølapp.~Hentet. Nå hviler jeg i hylla.
return~Bumerangboksen~Du kan ikke sende meg tilbake. Jeg trives jo.~Teip! Det er juks.|En returlapp. Nå er det alvor.~Retur til avsender. Håper jeg får vindusplass.
pickup~Lukelusken~Jeg har pakka di. Og en kode på seks siffer.~Du fant koden. Pip.|Det var den beste luka mi.~Ta den. Jeg bare holdt den varm.
dishwasher~Dampgjesperen~Jeg er full av rene kopper. Jeg bare hviler.~Ikke den øverste kurven!|Klirr. Det var en jeksel.~Tom. Så luftig har jeg ikke følt meg på ukevis.
dishes~Skakkestabelen~Vi heller litt. Det er en livsstil.~Én tallerken mindre. Vi vakler videre.|Varmt vann? Med bobler?~Jeg er bare en ren kopp nå. Unner meg dette.
fold~Skrukketrollet~Jeg var varm på søndag. Nå er jeg bare skrukker.~Det hjørnet ble veldig pent.|Flat! Du gjorde meg flat!~Pene bunker. Jeg kjenner ikke meg selv igjen.
laundry~Sokkehydraen~Mister du én sokk, dukker det opp to nye.~Hei, de to var jo et par!|Det var favoritthodet mitt.~Varm, tørr og hodeløs. For en dag.
bathroom~Tronetussen~Bøy deg for tronen. Se opp for dosugeren.~Ikke dobørsten!|Sitronlukt. Min svakhet.~Jeg skinner. Jeg kan speile meg i meg selv.
kitchen~Smulebaronen~Hver smule er en borger i riket mitt.~Du utslettet en hel landsby.|Pling. Den så jeg ikke komme.~Benken er ren. Jeg er helt ristet.
fridge~Greia bakerst~Overse romkompisen min. Han var suppe en gang.~Du tittet bak sennepen. Dristig.|Det glasset har hatt bursdag.~Innerste hylle er tom. Lyset virker ennå. Ha det.
trash~Posefyrsten~Jeg er ikke full. Bare trykk hardere.~Ikke knyt deg. Å. Du mente knute.|Bananhatten min!~Endelig frisk luft. Jeg burde gått ut før.
bed~Lakenspøkelset~Jeg har fire hjørner. Lykke til med å finne ett.~Det var et hjørne. Flaks.|Bø. Jeg mener au.~Glatt til slutt. Bø. Jeg mener god natt.
floor~Hybelkaninen~Jeg bor under sofaen. Jeg betaler ikke husleie.~Vrom? Hva er vrom?|Søskenbarnet mitt lå i det hjørnet.~Jeg ser gulvet. Det er faktisk ganske fint.
closet~Hettehamstreren~Åpne meg sakte. Ting kan falle ut.~Den skjorta var fra en annen tidsalder.|En ledig henger? Umulig.~Dørene går igjen. Glemte at jeg hadde to.
desk~Skuffelsen~Jeg har ni penner. Én virker.~Du fant pennen som virker.|Den koppen var bærende konstruksjon.~Se, en bordplate. Jeg er nesten et skrivebord.
groceries~Den glupske posen~Du kom for melk. Du går herfra med stearinlys.~Melk funnet. Pokker.|Holdt du deg til lista? Frekt.~Alt på plass. Brett meg. Jeg bor i en skuff nå.
cook~Spagettikraken~Slipp meg løs. Det tar omtrent ni minutter.~Du kokte vann. Da er vi i gang.|Et lokk! Det er mørkt her inne.~Middagen er servert. Jeg er nydelig. Adjø.
email~Innbokssneglen~Følger bare opp denne. Veldig, veldig sakte.~Ett svar. Det kjente jeg i sneglehuset.|Arkivert? Men jeg hadde jo følelser.~Null uleste fra meg. Mvh Sneglen.
room~Roteslottet~Den stolen er et klesskap nå. Min idé.~Du plukket opp en ting. En hel ting.|Er det gulvet? Hei, gulv.~Jeg er et rom igjen. Kom inn, sett deg.
text~Skriveprikkene~... ... ...~Du åpnet chatten. Én prikk nede.|En hel setning? Bare sånn?~Sendt. Nå kan vi slutte å hoppe.
call~Ringeskrekken~Ring ring. Det er meg. Sommerfuglen i magen din.~Du fant nummeret. Klikk.|Du sa hei først. Oi.~Det tok tre minutter. Jeg har øvd i dagevis.
exam~Professor Pugg~Er det A, B, C eller alle sammen?~Riktig. Jeg hater det.|Du bladde om. Med vilje.~Du kan jo ting. Hatten av. Den sitter fast.
essay~Krøllekladden~Jeg er krøllete. Sånn ser du at jeg er dyp.~En setning. En dårlig en. Perfekt.|Du glattet ut et hjørne.~Jeg har midtdel og alt. Adjø.
homework~Blyantpesten~Jeg er spiss. Det er ikke svarene mine.~Du tok den lette først. Lurt.|Spissen min! Nå er jeg butt.~Svaret er fire. Det har alltid vært fire. Ses.
job~Stresskofferten~Jeg inneholder én penn og ei matpakke.~Du åpnet annonsen. Låsen min!|En søknad? Til meg?~Sendt. Stresset er ute. Nå er jeg bare en koffert.
talk~Halsfrosken~Jeg bor i halser. Det er koselig. Kvekk.~Én setning sagt høyt. Kve... au.|Vann? Nå er jeg glatt.~Stemmen din virker fint. Jeg stikker til en dam.
project~Attpålarven~Bare en liten ting. Kan den gjøre alt også?~Det var én lapp mindre.|Du valgte bare én del? Genialt.~Ferdig finnes faktisk. Jeg fikk ingen nye bein.
workout~Grinekula~Jeg veier det samme hver dag. Det er jobben min.~Du tok på deg sko. Det kjente jeg.|Uff. Opp med oss.~Jeg svetter, og jeg er laget av jern. Bra jobba.
walk~Venstreskoen~Lissa er løs. Makkeren min er borte.~Du fant den andre!|Lisser. Stramt. Strengt, men rettferdig.~Vi så en fugl. Det skal alle få høre.
shower~Dusjregnet~Først er jeg iskald. Så er jeg altfor deilig.~Du skrudde på krana. Nå renner det.|Sjampo i dysa mi.~Du lukter blomstereng. Badeanda er enig.
teeth~Mintklemmen~Det er alltid litt igjen i meg. Alltid.~Klemt. Midt på, til og med.|Skum! Overalt!~To minutter, helt skinnende. Jeg er flat, men glad.
sleep~Putemekleren~Én episode til. Greit, en halv. Siste bud.~Du la bort mobilen. Ingen avtale, altså?|Lyset av? Men jeg hadde planer.~Zzz. Hæ, hva? Jeg tapte. God natt.
wake~Slumregåsa~Gakk. Ni minutter til. Gakk.~En fot på gulvet. Gakk?|Dagslys! Fjærene mine!~Du er oppe. Nå må jeg ta en lur. Gakk.
pack~Glidelåsgnageren~Jeg trenger alltid én sokk til.~Brettet? Du er jo proff.|Sett deg på meg. Det går fint. Uff.~Lukket. Vi drar klokka ni. Jeg tar vindusplassen.
gift~Sløyfeslangen~Jeg er helt på rull. Teipenden er borte.~Du fant enden på teipen!|Du krøllet båndet mitt. Rampete.~Jeg er pakket inn. De kommer til å elske det.
party~Konfetti-yetien~Jeg sitter fortsatt i teppet ditt fra sist.~Du sendte en invitasjon. Poff.|Snacks teller som en plan.~God fest. Du finner meg i skoen din i mai.
plants~Sprøbregna~Jeg er ikke dramatisk. Jeg er tørst.~En slurk! Det kjente jeg i tærne.|Du snakket med meg. Jeg vokste litt.~Jeg står! Jeg hadde bein i meg hele tida!
pets~Skålinspektøren~Skåla er halvfull. Altså er den tom.~Tørrfôr. Du forstår meg virkelig.|Litt kos. Greit. Litt til.~Servicen er godkjent. Du får bli.
car~Lampefeberen~Jeg er en liten lampe. Jeg kan bety hva som helst.~Du leste instruksjonsboka? Hvem er du?|Tut. Den der satt løst.~Alle lamper av. Jeg går som en litt gammel drøm.
bike~Slappdekket~Pfff. Det var den siste lufta mi.~Pump. Å. Pump. Å.|Du smurte bort knirket mitt.~Jeg er rund igjen! Pling pling. Bakker, pass dere.
backup~Proppskya~99 prosent. Det har jeg sagt siden i vår.~To uskarpe videoer borte. Ahh.|Nå går det an å puste her inne.~Så mye himmel. Kanskje jeg svever litt.
move~Esketårnet~Det står ROT på meg. Det er alt jeg vet.~Én eske nede. Nå er jeg lavere.|Du fant saksa!~Tårnet er nede. Jeg hadde en lampe i meg hele tida.
fix~Skruen til overs~Jeg ble til overs. Noe der ute mangler meg.~Med klokka. Frekt, men riktig.|Du fant riktig verktøy. Oi.~Jeg passer! Dette har jeg ventet på hele livet.
book~Kalenderkrabben~Jeg har ledig 15.15. Om elleve uker.~Du valgte en dag. Kloa mi!|Bekreftelse på e-post. Klipp.~Bestilt. Da går jeg. Sidelengs, så klart.
read~Bokormen~Jeg har spist meg fram til side 12. Bli med.~Et helt avsnitt. Knasende godt.|Du bladde om siden jeg satt på.~Bokmerket er på plass. For et kapittel. Jeg er mett.
buy~Vognkrypet~Du kom for en lader. Se, en kano.~Kanoen legges tilbake. Greit nok.|Du sammenlignet bare to? Tøft.~Bestilt. Hjulet mitt piper av glede.
visit~Kikkhullet~Jeg ser alt. Mest oppgangen.~Du valgte et tidspunkt. Jeg blunket.|Bank bank. Det er ansiktet mitt.~Kom inn, kom inn. Jeg har vært åpen hele tida.
`.trim().split('\n').map(l=>{const[id,navn,inn,au,ut]=l.split('~');return[id,{navn,inn,au:au.split('|'),ut}]}));
/* Draws one monster. Inner SVG for viewBox "0 0 120 110". skade: 0 fresh, 1 beaten and happy. */
function monsterSVG(id, skade) { return monsterSVG.tegn(id, skade); }
monsterSVG.tegn = (() => {
const I='#14262b',K='#fffdf5',Y='#ffd23f',RD='#d9472b',T='#14525a',TL='#1f8f8f',MI='#8fd0c6',BL='#3a86c8',SK='#8cc4ea',NV='#2f4478',G='#6aa53c',DG='#2f7250',PK='#f28aa8',PU='#7b4fb3',LV='#b9a0e6',OR='#f0803a',BR='#96613d',TN='#d9a867',GR='#97a3ae',DK='#4b5866',SH='rgba(20,38,43,.16)';
const n=v=>+v.toFixed(1);
const D=(c,f=.2)=>'#'+[1,3,5].map((p,i)=>Math.round(parseInt(c.substr(p,2),16)*(1-f)+[20,38,43][i]*f).toString(16).padStart(2,'0')).join('');
const mork=c=>parseInt(c.substr(1,2),16)*.3+parseInt(c.substr(3,2),16)*.59+parseInt(c.substr(5,2),16)*.11<100;
const P=(d,f)=>`<path d="${d}" fill="${f}"/>`,
L=(d,c=I,w=2.5)=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`,
C=(x,y,r,f)=>`<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${f}"/>`,
E=(x,y,a,b,f)=>`<ellipse cx="${n(x)}" cy="${n(y)}" rx="${a}" ry="${b}" fill="${f}"/>`,
R=(x,y,w,h,r,f)=>`<rect x="${n(x)}" y="${n(y)}" width="${w}" height="${h}" rx="${r}" fill="${f}"/>`,
X=(x,y,z,t,f=I)=>`<text x="${x}" y="${y}" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="${z}" text-anchor="middle" fill="${f}">${t}</text>`,
Gr=(t,s)=>`<g transform="${t}">${s}</g>`,
N=(k,f)=>Array.from({length:k},(_,i)=>f(i)).join('');
/* Body types: right half of the outline, a = half width, h = height. The left half is mirrored. */
const KR={
cap:(a,h)=>`M-.5 0A${a+.5} ${a} 0 0 1 ${a} ${a}V${h-a}A${a+.5} ${a} 0 0 1-.5 ${h}z`,
box:(a,h)=>`M-.5 0H${a-7}Q${a} 0 ${a} 7V${h-7}Q${a} ${h} ${a-7} ${h}H-.5z`,
ball:(a,h)=>`M-.5 0C${n(a*.56)} 0 ${a} ${n(h*.22)} ${a} ${h/2}S${n(a*.56)} ${h}-.5 ${h}z`,
dome:(a,h)=>`M-.5 0C${n(a*.62)} 0 ${n(a*.92)} ${n(h*.25)} ${n(a*.94)} ${n(h*.6)}C${a} ${n(h*.8)} ${n(a*1.08)} ${h} ${n(a*.8)} ${h}H-.5z`,
pear:(a,h)=>`M-.5 0C${n(a*.5)} 0 ${n(a*.6)} ${n(h*.2)} ${n(a*.68)} ${n(h*.4)}S${a} ${n(h*.6)} ${a} ${n(h*.78)}Q${a} ${h} ${n(a*.7)} ${h}H-.5z`,
ghost:(a,h)=>{const q=n(a/5);return`M-.5 0C${n(a*.6)} 0 ${n(a*.9)} ${n(h*.25)} ${n(a*.92)} ${n(h*.5)}L${a} ${n(h*.93)}q${-q} ${n(h*.12)} ${-2*q} 0t${-2*q} 0q${-q/2} ${n(h*.07)} ${-q-1} 0z`},
pile:(a,h)=>`M-.5 0Q${n(a*.36)} ${n(-h*.02)} ${n(a*.42)} ${n(h*.2)}Q${n(a*.78)} ${n(h*.2)} ${n(a*.74)} ${n(h*.5)}Q${n(a*1.02)} ${n(h*.54)} ${a} ${n(h*.78)}Q${a} ${h} ${n(a*.84)} ${h}H-.5z`,
tri:(a,h)=>`M-.5 0Q${n(a*.17)} 0 ${n(a*.25)} ${n(h*.12)}L${n(a*.95)} ${n(h*.85)}Q${n(a*1.06)} ${h} ${n(a*.85)} ${h}H-.5z`,
cup:(a,h)=>`M-.5 0H${a}L${n(a*.8)} ${n(h*.9)}Q${n(a*.77)} ${h} ${n(a*.6)} ${h}H-.5z`,
sack:(a,h)=>`M-.5 0H${n(a*.3)}L${n(a*.24)} ${n(h*.14)}C${n(a*.9)} ${n(h*.26)} ${a} ${n(h*.55)} ${a} ${n(h*.78)}Q${a} ${h} ${n(a*.7)} ${h}H-.5z`,
sky:(a,h)=>`M-.5 0A${n(a*.56)} ${n(h*.42)} 0 0 1 ${n(a*.55)} ${n(h*.35)}A${n(h*.33)} ${n(h*.33)} 0 1 1 ${n(a*.62)} ${h}H-.5z`,
crum:(a,h)=>`M-.5 3L${n(a*.35)} 0 ${n(a*.72)} ${n(h*.1)} ${n(a*.8)} ${n(h*.28)} ${a} ${n(h*.42)} ${n(a*.9)} ${n(h*.68)} ${n(a*.74)} ${n(h*.9)} ${n(a*.4)} ${n(h*.92)} ${n(a*.2)} ${h}H-.5z`,
fuzz:(a,h)=>{let d='M-.5 0';for(let i=0;i<=20;i++){const v=i/20*Math.PI,k=i%2?1:.86;d+=`L${n(Math.sin(v)*a*k)} ${n(h/2-Math.cos(v)*h/2*k)}`}return d+'H-.5z'},
tee:(a,h)=>`M-.5 5Q8 5 10 0H17L${a} 11 ${a-7} 27 23 23V${h}H-.5z`,
tooth:(a,h)=>`M-.5 4Q${n(a*.3)} 4 ${n(a*.5)} 1C${a} -4 ${n(a*1.1)} ${n(h*.35)} ${n(a*.86)} ${n(h*.6)}S${n(a*.75)} ${h} ${n(a*.52)} ${h}Q${n(a*.36)} ${h} ${n(a*.32)} ${n(h*.86)}T-.5 ${n(h*.72)}z`
};
const kropp=(t,x,y,a,h,c,d)=>{const p=KR[t](a,h);return Gr(`translate(${x} ${y})`,`<path d="${p}" fill="${c}" transform="scale(-1 1)"/>`+P(p,d||D(c,.17)))};
/* Horns, ears and other things on top. x = middle, y = height, a = distance out. */
const HO={
horn:(x,y,a,c)=>[-1,1].map(k=>Gr(`translate(${x+k*a} ${y})scale(${k} 1)`,P('M-6 4Q-3-5 7-13Q9 0 5 8z',K)+P('M1-7.4Q4-10 7-13Q8-8 7.6-4z',RD))).join(''),
ears:(x,y,a,c)=>[-1,1].map(k=>Gr(`translate(${x+k*a} ${y})scale(${k} 1)`,P('M-9 5L5-14 10 10z',k<0?c:D(c))+P('M-3 3L4-7 6 6z',PK))).join(''),
ant:(x,y,a,c)=>[-1,1].map(k=>L(`M${x+k*a*.5} ${y+4}Q${x+k*a*.6} ${y-6} ${x+k*a} ${y-10}`,D(c,.4),3)+C(x+k*a,y-11,4,k<0?RD:D(RD))).join(''),
spik:(x,y,a,c)=>N(5,i=>Gr(`translate(${x+(i-2)*a/2} ${y+Math.abs(i-2)*Math.abs(i-2)*1.6})rotate(${(i-2)*14})`,P('M-6 4L0-10 6 4z',D(c,.35)))),
nub:(x,y,a,c)=>P(`M${x-6} ${y+4}Q${x-2} ${y-6} ${x+5} ${y-13}Q${x+8} ${y-3} ${x+6} ${y+4}z`,K)+P(`M${x+1.4} ${y-9}L${x+5} ${y-13}Q${x+7} ${y-9} ${x+7} ${y-6}z`,RD),
tuft:(x,y,a,c)=>L(`M${x-2} ${y+3}Q${x-4} ${y-6} ${x-11} ${y-8}M${x} ${y+3}V${y-11}M${x+2} ${y+3}Q${x+4} ${y-6} ${x+11} ${y-7}`,D(c,.4),3.5)
};
const oye=(x,y,r,s,lid,ring,k,st,v,rw)=>{
 if(s>3)return L(`M${n(x-r*.75)} ${n(y+r*.35)}Q${n(x)} ${n(y-r*1.05)} ${n(x+r*.75)} ${n(y+r*.35)}`,st,3.4);
 const q=s==1?r*1.14:r,h=(ring?C(x,y,q+(rw||1.3),ring):'')+C(x,y,q,'#fff');
 if(!s){const d=v%2?1:-1;return h+C(x+d*r*.26,y+r*.2,r*.52,I)+C(x+d*r*.26+r*.16,y+r*.02,r*.17,'#fff')+Gr(`translate(${n(x)} ${n(y-r*(v%3==1?.24:.1))})rotate(${v%3==2?(k<0?-9:3):k*8})`,P(`M${n(-r-.5)} 0A${n(r+.5)} ${n(r+.5)} 0 0 1 ${n(r+.5)} 0z`,lid))}
 if(s==1)return h+C(x,y,r*.34,I);
 if(s==2)return h+Gr(`translate(${n(x)} ${n(y)})scale(${n(r/9*10)/10*(k<0?-1:1)} ${n(r/9*10)/10})`,L('M0 .3a1.8 1.8 0 0 1 3.4.4a3.6 3.6 0 0 1-7 .2A5.6 5.6 0 0 1 7-1.6',I,2));
 return h+C(x,y-r*.02,r*.66,I)+C(x-r*.24,y-r*.28,r*.25,'#fff')+C(x+r*.26,y+r*.24,r*.13,'#fff');
};
const MU=[
 st=>L('M-9 14Q2 21 10 11',st,3)+P('M0 17.6L6.4 15.4 4.6 22.6z','#fff'),
 ()=>P('M-14 11.5Q0 16 14 11.5Q12 26 0 26T-14 11.5z',I)+P('M-5 24.6Q0 19 5 24.6Q0 27-5 24.6z',RD)+P('M-12 12.2L-3.5 14-7.4 19.6zM-1.5 14.2H7L3 19.6zM8.4 13.4L12.6 12 11 17.6z','#fff'),
 st=>L('M-10 18.5Q0 15.5 10 18.5',st,3)+P('M-8.5 18L-6 10.5-3 17z','#fff')+P('M8.5 18L6 10.5 3 17z','#fff'),
 ()=>P('M-11 14Q3 17 13 9.5Q14 25 1 25Q-9 25-11 14z',I)+P('M-9.6 14.3Q3 16.7 12.8 10Q13 15 11.4 18Q2 21.6-8.6 18.6z','#fff')+L('M-3 15.6v4M3.6 14.8v4.6',I,1.2),
 st=>L('M-11 13Q0 20 11 12',st,3)+P('M0 16.6Q5 16 9 13.6Q12 24 6 24.6T0 16.6z','#ff8590')+L('M5 17l1.6 3.4','#c9505c',1.2),
 st=>R(-4.6,14,4.6,6.6,1.2,'#fff')+R(.4,14,4.6,6.6,1.2,'#fff')+L('M-10 13.5Q0 17.5 10 12.5',st,3)
];
const fjes=(x,y,k,s,o,c)=>{
 const st=o.ls||(mork(c)?K:I),lid=D(o.lid||c,.32),v=o.v,r=o.r||(o.e==1?14:9),e=o.e||2,g=o.g||10.5;
 const xs=e==1?[0]:e==3?[-g*1.75,0,g*1.75]:[-g,g];
 let u=xs.map((q,i)=>oye(q,0,e==2&&v%5<2&&!o.r?r+(i^v%5?1:-1):r,s,lid,o.er,e==1?.4:e==3?q/g/2:q<0?1:-1,st,v,o.rw)).join('');
 const b=-r-4;
 if(!o.nb&&e!=3)u+=s==0?L(e==1?`M-9 ${b}Q0 ${b-4} 9 ${b-1}`:[`M${-g-6} ${b-1}L${-g+6} ${b+2}M${g-6} ${b}Q${g} ${b-5} ${g+7} ${b-2}`,`M${-g-6} ${b}Q${-g} ${b-5} ${-g+6} ${b-1}M${g-6} ${b-1}Q${g} ${b-5} ${g+6} ${b}`,`M${-g-7} ${b-3}Q${-g} ${b-7} ${-g+5} ${b-2}M${g-6} ${b+1}H${g+6}`][v%3],st,3):s==1?L(e==1?`M-8 ${b-3}q8-5 16 0`:`M${-g-5} ${b-2}q5-5 10-1M${g-5} ${b-3}q5-4 10 1`,st,2.6):s==3?L(e==1?`M-10 ${b}L-2 ${b-4}M10 ${b}L2 ${b-4}`:`M${-g-6} ${b+3}L${-g+5} ${b-2}M${g+6} ${b+3}L${g-5} ${b-2}`,st,3):'';
 const my=(e==1?r-7:r-9)+(o.my||0);
 u+=Gr(`translate(0 ${my})`,s==0?MU[o.m||[0,4,5][v%7%3]](st):s==1?E(0,18,5.5,7,I)+E(0,21.6,3.4,2.6,RD):s==2?L('M-11 17q3.7-5 7.4 0t7.4 0 7.4 0',st,3):s==3?L('M-7 20Q-3 14 0 16.5T7 20',st,3):P('M-12 11Q0 15 12 11Q11 26 0 26T-12 11z',I)+P('M-7 22.6Q0 16 7 22.6Q4 26 0 26T-7 22.6z',RD)+P('M-10 11.6Q0 14.8 10 11.6L9.4 14.4Q0 17-9.4 14.4z','#fff')+E(-g-7,11,4.5,3,'#ff8f8f')+E(g+7,11,4.5,3,'#ff8f8f'));
 return Gr(`translate(${x} ${y})scale(${k})`,u);
};
const plaster=(x,y)=>Gr(`translate(${x} ${y})rotate(-24)`,R(-10,-4,20,8,4,'#ffd9b8')+R(-3.6,-4,7.2,8,0,'#e9a077'));
const stj=(x,y,r,c)=>P(`M${x} ${y-r}l${n(r*.3)} ${n(r*.7)} ${n(r*.7)} ${n(r*.3)}-${n(r*.7)} ${n(r*.3)}-${n(r*.3)} ${n(r*.7)}-${n(r*.3)}-${n(r*.7)}-${n(r*.7)}-${n(r*.3)} ${n(r*.7)}-${n(r*.3)}z`,c);
const ark=(x,y,w,h,k)=>N(k,i=>L(`M${x} ${y+i*h}h${i==k-1?n(w*.6):w}`,GR,2.2));
/* id:[body, x, y, half width, height, color, options, in front, behind]
   f face [x,y,scale], e eyes, r eye size, g eye gap, m mouth, h on top [type,y,out], a arms [left,right,y], l legs (0 none, 2 table, 3 wheels), er eye ring, lc limb color, s = stage 0-4 */
const F={
generell:['dome',60,26,31,70,OR,{f:[60,52,1.05],m:1,h:['horn',32,17]},s=>C(41,84,3,D(OR,.12))+C(77,80,4,D(OR,.3))+C(70,88,2.5,D(OR,.3))],
litter:['pile',60,30,34,60,TN,{f:[60,52],h:['ears',38,13],l:0,a:[30,90,68],lc:D(TN,.3)},s=>N(6,i=>C([33,40,80,86,36,78][i],[68,62,60,70,72,70][i],1.6,D(TN,.35)))+P('M16 76H104L97 102H23z',BL)+P('M60 76H104L97 102H60z',D(BL))+R(13,73,94,7,3.5,D(BL,.35))+E(60,95,6,4.6,K)+C(52,90,2.5,K)+C(57.4,87,2.5,K)+C(63,87,2.5,K)+C(68,90,2.5,K)],
fuel:['box',54,20,25,78,RD,{f:[54,42],m:2,g:10,lc:I},s=>P('M40 86a14 14 0 0 1 28 0z',K)+X(43.4,85,5,'E')+X(64.8,85,5,'F')+Gr(`rotate(${-46+s*23} 54 86)`,L('M54 85V76',RD,2.4))+R(31,14,46,9,3,I)+R(50,9,8,6,2,I),s=>L('M78 84Q92 90 92 70V44Q92 36 100 34',I,4.5)+P('M88 26h14l8 5v5h-9l-3 10h-9z',DK)],
movecar:['tri',60,10,33,84,OR,{f:[60,52,.95],m:0,a:[37,83,64],l:0},s=>P('M49.6 26h20.8l3.8 9h-28.4z',K)+P('M60 26h10.4l3.8 9h-14.2z',D(K))+P('M31 78h58l2 8h-62z',K)+P('M60 78h29l2 8h-31z',D(K))+R(20,91,80,11,4,D(OR,.12))+P('M60 91h36q4 0 4 4v3q0 4-4 4H60z',D(OR,.32))],
glasses:['ghost',60,18,33,80,'#93b5cc',{f:[60,46,1.1],er:I,rw:2.8,r:10,g:13,nb:1,m:3,lc:D('#93b5cc',.3),l:0},s=>L('M31 42L44 45M89 42L76 45',I,3)+L('M57 44q3-3 6 0',I,3)+L('M38 84q8-9 16 0M42 86q4-4 8 0M34 81q12-15 24 0','#c9dfec',2)+(s<3?L('M70 78l12-7M73 86l12-7','#c9dfec',4):'')],
dogwalk:['ball',42,26,26,52,BR,{f:[42,46],m:0,a:[18,104,60],l:0,na:1,nb:1,lc:BR},s=>P('M20 32Q6 34 8 58Q12 68 20 60Q24 46 26 36z',D(BR,.35))+P('M64 32Q78 34 76 58Q72 68 64 60Q60 46 58 36z',D(BR,.45))+E(42,56,5,3.4,I)+P('M24 73Q42 84 60 73L62 80Q42 92 22 80z',RD)+C(42,86,5.5,Y)+L('M58 78Q86 40 78 6',RD,3.5),s=>R(38,58,70,32,15,BR)+P('M73 58h20q15 0 15 16t-15 16h-20z',D(BR))+N(4,i=>R([34,50,82,96][i],82,10,20,4,D(BR,i%2?.35:.2)))],
hangup:['tee',60,26,38,68,BL,{f:[60,52],m:0,a:[27,93,42],lc:'#f0b48f'},s=>N(3,i=>R(37,[72,80,88][i],46,3.6,0,K))+P('M50 26Q60 38 70 26L68 25Q60 33 52 25z',K),s=>L('M60 24V17Q68 14 65 8T55 9',DK,3.4)+L('M42 30L60 21 78 30',BR,5)],
fine:['box',60,24,29,72,K,{f:[60,56],m:1,er:RD,nb:1,lc:DK,lid:RD},s=>P('M31 42V31Q31 24 38 24H82Q89 24 89 31V42z',RD)+P('M60 24H82Q89 24 89 31V42H60z',D(RD))+X(60,38,13,s>3?'BETALT':'OISANN',K)+N(6,i=>C(35+i*10,96,2.6,'#ffe9a3'))+ark(42,86,36,5,1),s=>L('M14 24L98 12',I,5)+L('M98 12L108 34',DK,4)],
photos:['box',60,20,31,76,K,{f:[60,44,1.02],m:3,lid:OR,lc:DK},s=>R(35,26,50,50,2,OR)+P('M60 26H83q2 0 2 2V74q0 2-2 2H60z',D(OR,.14)),s=>(s<3?Gr('rotate(-17 60 90)',R(28,18,60,72,4,PK)+R(33,23,50,50,2,D(PK))):'')+(s<2?Gr('rotate(15 60 90)',R(32,18,60,72,4,MI)+R(37,23,50,50,2,T)):'')],
settable:['ball',60,24,34,68,K,{f:[60,50],m:0,a:[28,92,62],lc:BL},s=>C(60,58,27.5,D(K,.18))+C(60,58,25.5,K)+P('M60 32.5a25.5 25.5 0 0 1 0 51z',D(K,.1)),s=>L('M14 40V92M106 60V92',GR,5)+P('M7 18h3v16h2.6V18h3v16h2.6V18h3v22q0 6-7 6t-7-6z',GR)+P('M103 18Q114 26 112 62H103z',GR)],
shoplist:['box',60,12,23,82,K,{f:[60,42,.95],m:2,g:9.5,er:G,lid:G,lc:G},s=>P('M37 26V19Q37 12 44 12H76Q83 12 83 19V26z',G)+P('M60 12H76Q83 12 83 19V26H60z',D(G))+N(3,i=>R(42,68+i*8,5,5,1.4,s>i?G:GR)+L(`M51 ${70.5+i*8}h${[24,18,22][i]}`,GR,2.4)),s=>Gr('translate(97 58)rotate(22)',R(-4,-34,8,46,0,Y)+R(-4,-41,8,8,3,PK)+P('M-4 12H4L0 23z',TN)+P('M-1.6 18.6h3.2L0 23z',I))],
thanks:['box',58,32,34,60,'#6fa3cc',{f:[58,50],m:1,a:[26,90,66],lc:NV},s=>P('M25 78Q58 66 91 78V85Q91 92 84 92H32Q25 92 25 85z',K)+P('M58 91C46 84 50 76 58 81C66 76 70 84 58 91z',RD)+L('M31 58v9M36 57v9M85 58v9M80 57v9',NV,2.2),s=>P('M44 34Q50 10 78 8Q66 20 74 34z',NV)+P('M24 90Q10 92 6 78Q14 80 26 74z',NV)],
journal:['box',58,22,29,72,G,{f:[62,46],m:0,lc:DG,ls:I},s=>P('M29 30Q29 22 36 22H42V94H36Q29 94 29 87z',DG)+P('M66 90h10v16l-5-4-5 4z',RD)+R(48,74,28,10,2,K)+ark(52,79,20,4,1),s=>N(5,i=>P(['M34 26L40 8 50 24z','M50 24L58 5 68 24z','M68 24L79 10 84 28z','M84 36L100 34 86 52z','M86 54L102 60 86 70z'][i],OR))+P('M80 82Q104 88 112 66Q116 98 82 96z',DG)],
resume:['box',60,16,29,78,K,{f:[66,40,.9],m:2,er:NV,lid:NV,nb:1,lc:NV,g:10},s=>R(35,22,14,16,2,SK)+C(42,28,3.6,NV)+P('M36 38q6-9 12 0z',NV)+P('M55 64h10l-2 6 5 16-8 8-8-8 5-16z',RD)+P('M60 64h5l-2 6 5 16-8 8z',D(RD))+ark(36,74,14,7,2)+ark(71,74,13,7,2),s=>P('M89 24L98 26 90 100 60 98z',GR)],
interview:['dome',58,28,30,68,'#7fb8a4',{f:[58,52],m:0,lc:I},s=>P('M31 78Q58 70 85 78L87 92Q86 96 80 96H36Q29 96 29 92z',NV)+P('M49 74L58 88 67 74z',K)+P('M55 77h6l3 14-6 5-6-5z',RD)+P('M32 42Q38 20 62 24Q80 26 84 42Q66 40 52 32Q44 40 32 42z',I),s=>s<3?P('M84 6h26q7 0 7 7v10q0 7-7 7H98l-9 8 1-8h-6q-6 0-6-7V13q0-7 6-7z',K)+X(97,22,11,'umm'):''],
errands:['ball',60,26,27,52,PU,{f:[60,48],e:3,r:7.5,g:8.6,m:1,l:0,a:[38,82,58]},0,s=>L('M44 66Q22 48 16 66V80M46 70Q30 66 28 84V102M76 66Q98 48 104 66V80M74 70Q90 66 92 84V102M54 74Q46 84 46 102M66 74Q74 84 74 102',D(PU,.3),5)+(s<4?P('M6 78h20l2 20H4z',RD)+L('M11 78q5-9 10 0',I,2):'')+(s<2?R(94,78,21,15,2,K)+L('M95 80l9.5 7 9.5-7',GR,2):'')],
wisdom:['ball',60,26,19,68,BR,{f:[60,46],r:9.5,m:0,h:['ant',28,13],a:[46,74,72],l:0},s=>N(3,i=>L(`M${45+i} ${74+i*7}Q60 ${80+i*7} ${75-i} ${74+i*7}`,D(BR,.4),3)),s=>P('M54 52L8 22Q2 60 24 66Q12 84 26 96Q44 92 56 74z',K)+P('M66 52L112 22Q118 60 96 66Q108 84 94 96Q76 92 64 74z',D(K,.12))+X(24,54,18,'%',RD)+X(96,54,18,'%',RD)+ark(26,74,18,7,2)+ark(78,74,18,7,2)],
cancel:['pear',56,14,32,84,PK,{f:[56,38,.95],g:9.5,m:1,l:0,lc:D(PK,.25),a:[30,82,66]},s=>N(3,i=>L(`M${[33,29,28][i]} ${66+i*11}Q56 ${74+i*11} ${[79,83,84][i]} ${66+i*11}`,D(PK,.28),3)),s=>L('M80 66L98 74',I,2)+P('M88 72L114 72V92H88L80 82z',Y)+X(102,85,8.5,s<2?'0 KR':s<3?'$9':'HADE')],
bill:['box',60,34,38,58,K,{f:[60,48,1.05],m:1,my:7,a:[25,95,66],er:RD,lid:RD,lc:RD,nb:1},s=>P('M22 40Q22 34 29 34H91Q98 34 98 40L60 66z',D(K,.12))+R(28,76,18,9,2,SK)+Gr('rotate(-9 84 80)',R(74,74,20,11,2,s>3?DG:RD)+X(84,82.4,s>3?7:8,s>3?'OK':'NÅ!',K)),s=>P('M26 38L60 12 94 38z',D(K,.22))+R(36,20,48,24,2,Y)],
budget:['ball',58,30,34,58,PK,{f:[56,52],m:4,my:9,nb:1,h:['ears',36,20],a:[28,90,66],lc:D(PK,.25)},s=>E(56,65,10,6.5,D(PK,.3))+C(52.5,65,2,I)+C(59.5,65,2,I)+R(49,34,16,3.6,1.8,I),s=>L('M90 58q12-2 9-10t-8 2 10 8',D(PK,.25),3)+N(s>3?3:3-s,i=>C(58+[0,-15,16][i],[18,14,12][i],7.5,D(Y,.1))+C(58+[0,-15,16][i],[18,14,12][i],5,Y))],
forms:['box',60,18,30,80,BR,{f:[60,48],m:2,a:[31,89,64],er:T,lid:T,ls:I,lc:D(BR,.4)},s=>R(35,24,50,70,2,K)+P('M60 24H83q2 0 2 2V92q0 2-2 2H60z',D(K,.12))+R(48,11,24,14,4,DK)+C(60,14,2.6,K)+N(3,i=>R(40,75+i*6.6,4.6,4.6,1,s>i?G:GR)+L(`M49 ${77.3+i*6.6}h${[28,22,26][i]}`,GR,2.2)),0],
doctor:['ghost',60,20,31,78,MI,{f:[60,46,1.05],m:0,l:0,lc:D(MI,.25)},s=>L('M34 62L60 80 86 62M60 80V86',T,4)+C(60,88,7,GR)+C(60,88,3.6,K),s=>P('M54 14h4v-4h5v4h4v5h-4v6h-5v-6h-4z',TL)],
dentist:['tooth',60,24,33,76,'#fffefa',{f:[60,50],m:0,l:0,a:[30,90,60],ls:I,er:MI,lid:MI,lc:MI},s=>stj(84,72,8,SK),s=>N(2,i=>C(i?82:38,24,10,i?'#dcdcd6':'#fffefa')+C(i?82:38,24,5,PK))],
hair:['pile',60,18,31,80,'#a5522c',{f:[60,54],m:0,my:4,a:[33,87,70],lc:'#f0b48f',nb:1,ov:s=>s>2?'':P(['M34 30Q60 14 86 30L88 58 80 50 76 64 68 48 64 60 58 44 40 42z','M34 30Q60 14 86 30L88 52 80 44 74 50 66 40 58 44 40 40z','M34 30Q60 14 86 30L87 46 78 40 66 42 54 36 40 40z'][s],'#7a3a1e')},s=>E(60,60,23,24,'#e8a06a')+L('M34 84q4 6 2 12M86 82q-3 8-1 14','#7a3a1e',3),s=>Gr('translate(92 28)rotate(35)',R(-6,-14,9,34,2,TL)+N(6,i=>R(2,-13+i*5.6,8,2.8,1,TL)))],
meds:['cap',56,18,25,80,K,{f:[56,63],m:0,ls:I,er:RD,lid:RD,lc:RD,nb:1},s=>P('M31 50V43A25 25 0 0 1 81 43V50z',RD)+P('M56 18A25 25 0 0 1 81 43V50H56z',D(RD))+L('M38 40Q39 30 47 26','#f0907c',4),s=>R(95,70,18,31,3,'#d6ebf7')+P('M95 80h18v18q0 3-3 3H98q-3 0-3-3z',SK)],
pharmacy:['box',60,30,27,68,OR,{f:[60,52],m:0,lc:D(OR,.35)},s=>R(36,75,48,17,2,K)+ark(41,80,28,6,2)+C(76,84,4,G),s=>R(29,15,62,18,4,K)+R(60,15,31,18,4,D(K))+N(7,i=>L(`M${35+i*8.4} 19v10`,GR,2))],
'return':['box',60,34,34,62,TN,{f:[60,54],m:1,a:[28,92,68],lc:D(TN,.4)},s=>R(54,34,12,8,0,K)+R(72,80,18,11,1.5,K)+L('M85 87q4-5-2-5h-7m2.5-2.5l-3 2.5 3 2.5',RD,1.8),s=>P('M26 36L10 22 40 20 60 36z',D(TN,.1))+P('M94 36L110 22 80 20 60 36z',D(TN,.35))],
pickup:['box',60,12,34,86,NV,{f:[60,46],m:2,lc:D(NV,.4)},s=>N(3,i=>R(30+i*20.6,17,18.4,12,2,D(NV,-.25))+C(45+i*20.6,23,1.4,Y))+N(3,i=>i==1&&s<4?R(50.6,76,18.4,17,2,I)+R(53,82,13,11,1,TN):R(30+i*20.6,76,18.4,17,2,D(NV,-.25))+C(45+i*20.6,84,1.4,Y))],
dishwasher:['box',60,14,31,62,GR,{f:[60,41],m:0,my:-1,l:0,a:[30,90,50]},s=>R(33,17,54,7,2,DK)+C(39,20.5,2,s>3?G:RD)+C(45,20.5,2,Y)+R(33,64,54,14,2,I)+N(5,i=>s>3&&i%2?'':C(39+i*10.5,71,6.4,i%2?SK:K))+P('M26 76H94L104 99Q104 103 99 103H21Q16 103 16 99z',D(GR,.12))+P('M60 76H94L104 99Q104 103 99 103H60z',D(GR,.3))+R(48,90,24,4,2,K)],
dishes:['cup',60,38,28,56,SK,{f:[60,56],m:1,a:[34,86,66],lc:D(SK,.35)},s=>E(43,84,4,2.4,BR),s=>N(5-s>0?5-s:1,i=>Gr(`rotate(${[-2,4,-5,7,-8][i]} 60 38)`,E(60+[0,2,-2,3,-2][i],37-i*6.6,31-i,5.5,[K,RD,K,TL,K][i])+E(60+[0,2,-2,3,-2][i],35.6-i*6.6,22-i,3,D([K,RD,K,TL,K][i],.14))))],
fold:['cup',60,42,35,54,TN,{f:[60,60],m:3,a:[29,91,66],lc:BR},s=>N(4,i=>N(3,j=>i>0&&i<3&&j<2?'':R(33+i*15,50+j*14,8,4,2,D(TN,.3))))+R(22,38,76,9,4.5,BR),s=>P('M30 40Q28 20 46 22Q54 8 68 18Q88 14 92 40z',RD)+P('M66 40Q62 20 78 18Q94 18 92 40z',LV)+P('M32 40Q30 26 42 26T54 40z',TL)+(s<3?P('M88 38Q104 34 104 50L112 52 108 60 95 58Q96 48 86 46z',LV):'')],
laundry:['pile',60,44,40,56,BL,{f:[60,66],m:1,l:0,a:[24,96,78],lc:D(BL,.3)},s=>P('M22 92Q40 82 58 96T98 90V96Q96 100 90 100H28Q21 100 22 92z',RD)+P('M60 96Q80 90 98 90V96Q96 100 90 100H60z',D(RD)),s=>N(3,i=>{if([4,2,3][i]<=s)return'';const c=[RD,G,PU][i];return Gr(`translate(${[28,60,92][i]} ${[60,50,60][i]})rotate(${[-14,0,14][i]})scale(${i==2?-1:1} 1)`,P('M-7 0V-32Q-7-42 4-42H14Q22-41 21-34T12-28H8V0z',c)+R(-7,-20,15,4,0,K)+R(-7,-12,15,4,0,K)+C(4,-35,4,'#fff')+C(5,-34.6,2,I)+P('M14-28l2.5 4.5 2.5-5z','#fff'))})],
bathroom:['cup',60,56,32,40,K,{f:[60,30],m:1,my:13,ls:I,er:TL,lid:TL,a:[30,90,66],l:0,lc:TL},0,s=>R(33,8,54,50,10,'#d8efec')+P('M60 8h17q10 0 10 10v40H60z','#b5d9d5')+R(48,88,24,15,3,D(K,.2))+L('M36 18h8',TL,4)+L('M106 60V92',BR,4)+P('M95 102Q95 88 106 88T117 102z',RD)],
kitchen:['box',60,34,35,60,RD,{f:[60,55],m:3,a:[27,93,66],lc:DK},s=>R(33,38,54,4,2,I)+R(97,62,8,5,2,I)+N(7,i=>C([22,28,40,58,66,84,98][i],[101,98,103,102,104,103,99][i],1.8,BR)),s=>N(2,i=>s>2&&i?'':Gr(`translate(${i?74:46} ${s==1?-6:0})rotate(${i?8:-7} 0 30)`,P('M-13 38V20Q-17 9-6 9H6Q17 9 13 20V38z',BR)+P('M-10 38V21Q-13 12-5 12H5Q13 12 10 21V38z',TN)))],
fridge:['box',54,8,27,88,MI,{f:[54,56],m:2,lc:T,a:[29,79,64]},s=>R(27,32,54,2.6,0,T)+R(32,16,3.6,11,1.8,T)+R(32,38,3.6,9,1.8,T)+R(60,14,13,12,1.5,K)+C(66.5,14.4,2,RD)+C(45,21,3.4,Y),s=>s<4?P('M80 34Q100 30 102 46Q112 48 108 62Q114 74 98 76H80z',G)+C(94,46,5,'#fff')+C(95,47,2.4,I)+L('M90 60q6 4 11-1',I,2.4):''],
trash:['sack',60,16,34,82,'#46566a',{f:[60,54],m:0,l:0,lc:'#2f3c4c',a:[30,90,74]},s=>L('M34 84Q38 76 36 68M86 86Q80 80 82 72','#6d7f95',3)+R(49,25,22,5,2.5,RD)+P('M56 8Q70 0 84 12Q92 20 90 30Q84 22 76 20Q82 28 78 36Q72 24 64 20Q54 24 48 32Q46 16 56 8z',Y)+P('M56 8l-3-6 5-1 3 5z',BR),s=>P('M56 28L38 14 44 8 60 20 76 8 82 14 64 28z','#2f3c4c')],
bed:['ghost',60,20,35,78,'#c7dcf2',{f:[60,48,1.1],m:0,l:0,lc:D('#c7dcf2',.25),a:[29,91,58]},s=>N(7,i=>stj([36,33,45,60,74,86,84][i],[36,68,80,84,78,70,36][i],4.5,BL))+L('M29 92q6 7 12 0t12 0 14 0 12 0 12 0',BL,3),s=>s<3?Gr('rotate(-8 60 12)',R(34,9,52,20,9,K)+R(60,9,26,20,9,D(K))):''],
floor:['fuzz',60,28,35,72,'#a3a1ad',{f:[60,58],m:2,l:0,a:[32,88,74],lc:'#85838f'},s=>L('M36 50l-8-3M38 82l-8 4M84 86l7 3','#c9c7d1',2.5)+C(80,42,2,'#c9c7d1'),s=>N(2,i=>Gr(`translate(${i?74:46} 38)rotate(${i?18:-14})`,P(i&&s!=1?'M-8 0Q-12-30 0-32L18-22 12-16 6-18 8 0z':'M-8 0Q-12-34 0-36T8 0z','#a3a1ad')+P(i&&s!=1?'M-4 0Q-6-22 1-25L4-20 4 0z':'M-4 0Q-6-26 0-29T4 0z',PK)))],
closet:['box',60,12,33,86,BR,{f:[60,42],m:2,a:[29,91,56],lc:TL},s=>L('M60 66V94',D(BR,.5),2)+R(24,9,72,7,3,D(BR,.35))+C(55,78,2.6,Y)+C(65,78,2.6,Y)+(s<4?P('M27 72Q10 74 8 92L18 95Q22 84 30 86z',PK)+N(2,i=>L(`M${11+i*5} ${85-i*5}l8 4`,K,2)):'')+(s<3?P('M92 82Q100 88 97 104H86Q88 92 84 86z',G):'')],
desk:['box',60,44,43,32,BR,{f:[60,22],m:1,my:14,l:2,a:[20,100,54],lc:D(BR,.35),er:Y,lid:RD,nb:1,ls:I},0,s=>R(26,34,28,10,1,K)+L('M28 37h22M28 41h18',GR,1.8)+P('M80 28h16v16H80z',TL)+L('M96 32q7 0 6 5t-6 4',TL,3)+(s<3?L('M84 24q-3-4 0-8M91 24q-3-4 0-8',GR,2):'')+P('M42 32Q42 8 60 8T78 32z',RD)+R(57,30,6,16,0,DK)],
groceries:['box',60,36,30,62,'#c98f55',{f:[60,58],m:0,lc:BR},s=>P('M30 46V38l5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6V46z','#c98f55')+P('M60 46V38l5-6 5 6 5-6 5 6 5-6 5 6V46z',D('#c98f55',.17))+C(78,88,5,RD)+P('M78 84l5-4',G),s=>(s<4?Gr('rotate(14 80 30)',R(70,5,15,41,7,TN)+L('M74 13l7 5M74 22l7 5',D(TN,.35),2.4)):'')+(s<3?P('M36 44L30 8Q38 2 42 12Q44 2 52 6L50 44z',G)+P('M40 44L41 18h7l2 26z',K):'')+R(52,18,16,24,2,SK)+P('M52 18l4-7h8l4 7z',BL)],
cook:['cup',60,44,33,52,DK,{f:[60,62],m:1,a:[29,91,56],lc:Y,g:10.5},s=>R(24,40,72,7,3.5,D(DK,.3))+R(14,50,14,6,3,I)+R(92,50,14,6,3,I),s=>L('M40 44Q28 34 34 24T24 12M52 44Q46 30 52 22T46 6M70 44Q78 32 72 22T80 6M82 44Q94 36 88 24T98 14','#f0c04a',5)+C(62,32,8.5,RD)+C(74,37,6.5,D(RD))+(s<3?L('M60 44Q66 30 60 20T64 8','#e0a92e',5):'')],
email:['box',36,36,20,60,TL,{f:[34,42,.95],g:10,m:0,l:0,a:[18,98,58],h:['ant',36,13],na:1},s=>C(77,64,32,LV)+P('M77 32a32 32 0 0 1 0 64z',D(LV))+L('M85 70A9.5 9.5 0 1 1 86 60V66Q86 74 92 74T98 64A21 21 0 1 0 88 82',NV,5)+(s<3?R(82,24,s<2?32:22,17,8.5,RD)+X(s<2?98:93,36.6,11.5,s<2?'99+':'2',K):''),s=>P('M16 86H106Q114 98 104 102H24Q14 102 16 86z',D(TL,.12))],
room:['box',60,44,32,54,LV,{f:[60,63],m:1,a:[30,90,74],lc:PU},s=>P('M18 48L56 12Q60 9 64 12L102 48Q104 52 98 52H22Q16 52 18 48z',RD)+P('M60 10Q62 10 64 12L102 48Q104 52 98 52H60z',D(RD)),s=>R(76,10,13,24,1,BR)+(s<4?L('M84 10Q88 2 96 6M80 10Q78 2 70 4',TL,5)+C(97,7,4,Y):'')],
text:['box',60,22,42,54,BL,{f:[60,44,1.05],e:3,r:9,g:14,m:0,l:0,a:[21,99,58],lc:D(BL,.3)},s=>P('M34 74H60L30 98Q34 84 34 74z',BL)],
call:['pear',60,30,34,66,RD,{f:[60,48,.95],m:0,a:[29,91,70],lc:I,g:10},s=>N(6,i=>i%2&&s<0?'':C(60+Math.sin(i*1.047)*9.5,83+Math.cos(i*1.047)*8,2.3,K))+C(60,83,3,Y),s=>L('M92 26q9 4 3 9t4 9-4 9 3 9',I,3)+P('M22 22Q24 6 60 6T98 22Q98 34 88 34T78 24Q60 18 42 24Q42 34 32 34T22 22z',I)+(s<2?L('M12 10q-6 8-2 17M108 10q6 8 2 17',RD,3):'')],
exam:['ball',60,28,33,68,PU,{f:[60,50],m:2,lc:D(PU,.35)},s=>N(4,i=>C(42+i*12,83,4.6,i==2&&s>0?Y:LV)+X(42+i*12,85.4,6.5,'ABCD'[i],PU))+P('M60 10L98 23 60 36 22 23z',I)+P('M40 29V36Q60 44 80 36V29L60 36z',D(I,-.3))+L('M92 24V36',Y,2.6)+C(92,39,4,Y)],
essay:['crum',60,24,37,74,K,{f:[60,54],m:0,er:BL,lid:BL,lc:BL,a:[29,91,66]},s=>P('M34 31L47 24 42 40zM24 55L33 45 30 74zM60 98L45 92 58 80 76 91zM96 54L88 44 86 72z','#c9d3da')+L('M42 40L33 45M58 80L30 74M58 80L86 72',GR,1.6),s=>s<3?Gr('translate(18 86)scale(.24)',kropp('crum',0,0,35,72,K))+Gr('translate(104 89)scale(.19)',kropp('crum',0,0,35,72,K)):''],
homework:['box',60,34,20,58,Y,{f:[60,52],m:0,lc:PK,a:[42,78,66],g:11,lid:OR},s=>R(40,84,40,7,0,GR)+P('M40 91h40v3q0 6-6 6H46q-6 0-6-6z',PK)+L('M50 76V83M70 76V83',D(Y,.2),2),s=>P('M40 38L60 4 80 38z','#f3cfa0')+P('M60 4L80 38H60z',D('#f3cfa0',.12))+P('M52.5 17L60 4 67.5 17Q60 21 52.5 17z',I)+Gr('rotate(10 96 84)',R(84,64,28,34,2,K)+X(98,77,9,'2+2')+X(98,92,13,s>3?'4':'?',RD))],
job:['box',60,34,38,60,BR,{f:[60,50],m:0,my:14,a:[24,96,64],lc:D(BR,.4)},s=>R(22,68,76,3,0,D(BR,.5))+R(54,64,12,9,2,Y)+C(29,88,2,Y)+C(91,88,2,Y),s=>L('M46 34V24Q46 18 52 18H68Q74 18 74 24V34',I,6)+(s<3?Gr('rotate(12 86 30)',R(76,14,22,28,1,K)+ark(80,20,13,5,3)):'')],
talk:['dome',58,34,36,62,G,{f:[58,30],r:10,g:17,m:0,my:16,a:[26,90,66],lc:DG,nb:1},s=>L('M17 66V102M10 102h14',DK,3.4)+R(13,54,8,14,2,I)+C(17,49,8,GR)+L('M10.5 47h13M10.5 51h13',DK,1.4)+P('M34 84Q58 100 82 84Q80 96 72 96H44Q36 96 34 84z','#d8e8a0'),s=>C(41,30,14,G)+C(75,30,14,D(G,.17))],
project:['ball',30,24,23,50,TL,{f:[31,44,.95],m:1,g:9.5,l:0,h:['ant',27,14],a:[17,100,58],na:1},0,s=>N(3,i=>C(94-i*20,[70,80,82][i],[14,17,18][i],[OR,TL,OR][i])+L(`M${88-i*20} 90V102M${100-i*20} 90V102`,I,4)+(i<3-s?Gr(`rotate(${[8,-8,6][i]} ${94-i*20} 62)`,R(87-i*20,[46,54,57][i],16,16,1,[PK,Y,MI][i])+L(`M${90-i*20} ${[51,59,62][i]}h9m-9 5h6`,I,1.6)):''))+C(34,76,18,TL)+L('M28 92V102M40 92V102',I,4)],
workout:['ball',60,36,33,62,DK,{f:[60,62],m:1,a:[30,90,72],lc:'#36414c',nb:1},s=>P('M32 50Q60 38 88 50L90 57Q60 46 30 57z',RD)+P('M34 54Q60 43 86 54',Y),s=>L('M42 48L38 20Q38 11 48 11H72Q82 11 82 20L78 48',DK,10)+L('M73 11Q82 11 82 20L78 48',D(DK),10)+P('M88 48l14-5-3 8 8 4-17 3z',RD)],
walk:['box',42,20,22,60,RD,{f:[42,42],m:0,g:10,l:0,a:[24,98,66],na:1},s=>P('M20 62H62Q66 62 70 66Q80 74 98 75Q110 78 109 92H20z',RD)+P('M78 72Q90 74 98 75Q110 78 109 92H84Q86 80 78 72z',K)+P('M16 89H110Q113 101 104 102H22Q14 102 16 89z',K)+R(18,94,93,3,1.5,TL)+N(3,i=>L(`M${62+i*7} ${68+i*4}l8-8`,K,3.4))+(s<3?L('M66 60Q78 40 88 52T76 58Q90 62 98 50',K,3):L('M66 60Q60 50 68 50T72 60Q78 48 82 56T72 62',K,3)),s=>P('M24 24Q28 6 44 10L64 6 62 30z',D(RD,.35))],
shower:['dome',56,16,36,42,GR,{f:[56,37],m:0,my:-2,a:[25,87,44],lc:DK,l:0},s=>R(17,53,78,9,4.5,DK)+N(6,i=>C(27+i*11.6,57.5,1.8,SK))+N(s>3?3:10,i=>P(`M${24+i*7} ${66+i*7%19}q-4 7 0 9q4-2 0-9z`,BL))+E(56,101,36,5,SK)+P('M44 92q12 6 20-2q4 10-6 11H50q-7-2-6-9z',Y)+C(48,88,5.5,Y)+P('M43 87l-5 2 6 2z',OR)+C(47,87,1,I),s=>L('M108 102V18Q108 8 98 8H66Q56 8 56 18',D(GR,.4),7)],
teeth:['cup',60,24,30,62,K,{f:[60,48],m:0,er:TL,lid:TL,lc:TL,l:0,nb:1,a:[34,86,60]},s=>P('M30 24H90L88.6 32H31.4z',TL)+P('M60 24H90L88.6 32H60z',D(TL))+P('M33 70q9-6 18 0t18 0 18-1l-1.8 8H34.8z',RD),s=>R(28,16,64,9,2,D(TL,.3))+R(47,84,26,9,2,RD)+P('M50 92H70Q72 98 82 97Q94 97 92 103H38Q34 97 44 98Q50 98 50 92z',MI)],
sleep:['box',60,34,41,56,LV,{f:[60,62],m:0,l:0,a:[24,96,70],lc:PU},s=>R(28,31,62,9,4.5,K)+L('M24 40l-7-6M96 40l7-6M24 86l-7 6M96 86l7 6',PU,5)+N(3,i=>stj(32+i*28,[82,86,80][i],4,K)),s=>P('M32 36Q42 4 72 6Q104 8 110 42Q96 24 84 36z',NV)+P('M72 6Q104 8 110 42Q96 24 84 36H70z',D(NV))+C(109,45,7,Y)+(s<3?X(13,28,15,'Z',PU)+X(24,14,11,'z',PU):'')],
wake:['ball',60,24,34,72,RD,{f:[60,52],m:0,my:9,er:TL,lid:TL,ls:I,lc:OR,a:[29,91,66]},s=>C(60,60,27,K)+P('M60 33a27 27 0 0 1 0 54z',D(K,.1))+N(12,i=>i<4||i>8?'':C(60+Math.sin(i*.5236)*23,60-Math.cos(i*.5236)*23,1.8,I))+P('M49 63Q60 57 71 63L60 73z',OR)+P('M49 63Q60 66 71 63L60 73z',D(OR)),s=>L('M60 24V10M54 10h12',I,4)+Gr('rotate(-28 40 24)',P('M26 26a14 14 0 0 1 28 0z',Y))+Gr('rotate(28 80 24)',P('M66 26a14 14 0 0 1 28 0z',D(Y,.12)))+(s<2?L('M20 10l-6-5M14 20l-8-2M100 10l6-5M106 20l8-2',RD,3):'')],
pack:['box',60,26,37,68,TL,{f:[60,48],m:1,my:5,a:[25,95,62],l:3},s=>R(23,74,74,3.4,0,I)+N(12,i=>R(26+i*5.9,73,3,5.4,1,Y))+C(33,86,5,RD)+P('M80 82h12v8H80z',PK)+(s<4?P('M84 76h9v12q6 0 7 5t-6 4q-10 1-10-8z',K)+R(84,81,9,3,0,RD):''),s=>L('M48 26V12H72V26',I,5)],
gift:['box',60,42,33,54,PU,{f:[60,62],m:0,a:[29,91,72],lc:Y},s=>R(23,34,74,13,4,D(PU,-.12))+P('M60 34H93Q97 34 97 38V43Q97 47 93 47H60z',D(PU,.12))+R(54,34,12,13,0,Y)+R(54,86,12,10,0,Y)+P('M60 34Q38 34 36 22T60 32z',Y),s=>P('M60 34Q34 32 32 18Q34 6 60 32Q86 6 88 18Q86 32 60 34z',Y)+P('M60 32Q86 6 88 18Q86 32 60 34z',D(Y,.15))+(s<4?L('M66 32Q90 36 96 24T105 15',Y,6)+C(105,15,5.4,Y)+C(106,13.6,1.5,I)+L('M110 14l5-2',RD,1.8):'')],
party:['fuzz',60,32,34,68,SK,{f:[60,60],m:1,l:0,lc:D(SK,.3),a:[32,88,74]},s=>P('M44 38L62 9 76 38Q60 45 44 38z',RD)+P('M62 9L76 38Q68 41 62 41z',D(RD))+P('M50 26l17 5 4 6-23-6z',Y)+C(62,9,5.5,Y),s=>N(12,i=>Gr(`translate(${[12,20,32,98,108,88,14,106,24,100,40,86][i]} ${[20,42,14,18,40,10,58,62,30,28,4,34][i]})rotate(${i*40})`,R(-3,-1.8,6,3.6,1,[RD,TL,PU,PK][i%4])))],
plants:['cup',60,54,27,42,'#cf6a3e',{f:[60,68],m:0,a:[36,84,72],lc:DG},s=>R(29,48,62,11,3,D('#cf6a3e',.12))+P('M60 48H88Q91 48 91 51V56Q91 59 88 59H60z',D('#cf6a3e',.3)),s=>{const u=s>2?1:0;return L('M60 52V22',DG,4)+N(4,i=>{const k=i%2?1:-1,z=i>1?.8:1;return Gr(`translate(60 ${i>1?26:44})scale(${k*z} ${z})rotate(${u?-28:0})`,P('M0 0Q14-22 32-12Q42-4 40 14Q30 0 20-2Q8-2 0 0z',i%2?DG:G)+(u?'':P('M36-6Q42 2 40 14Q36 6 31 2z',TN)))})+P('M60 24Q50 12 60 2Q70 12 60 24z',G)}],
pets:['fuzz',60,18,33,68,OR,{f:[60,46],m:0,h:['ears',26,17],l:0,a:[32,88,60],lc:D(OR,.25)},s=>P('M57 53.5h6l-3 3.5z',I)+L('M38 56l-14-3M38 61l-14 2M82 56l14-3M82 61l14 2',I,1.8)+P('M26 82H94L100 102H20z',BL)+P('M60 82H94L100 102H60z',D(BL))+R(24,79,72,6,3,s>2?BR:D(BL,.35))+L('M50 93H70',K,4)+C(49,91,3,K)+C(49,95,3,K)+C(71,91,3,K)+C(71,95,3,K)],
car:['box',60,48,42,38,RD,{f:[60,60,1.1],r:9.5,g:23,m:1,l:0,a:[22,98,60],lc:DK,nb:1,er:K},s=>R(20,83,80,8,4,GR),s=>P('M30 52L38 24Q40 18 46 18H74Q80 18 82 24L90 52z',D(RD,.2))+P('M37 48L43 28Q44 24 48 24H72Q76 24 77 28L83 48z',SK)+R(22,80,15,23,4,I)+R(83,80,15,23,4,I)+(s<4?P('M60 0l11 17H49z',Y)+R(58.7,5,2.6,6,1,I)+C(60,13.6,1.5,I):'')],
bike:['ball',60,26,36,72,I,{f:[60,56],m:0,l:0,a:[27,93,72],lc:RD,ls:I,lid:T,er:T},s=>C(60,62,29,MI)+N(6,i=>L(`M60 62L${n(60+Math.cos(i*1.047+.5)*28)} ${n(62+Math.sin(i*1.047+.5)*28)}`,K,1.8))+P(s>3?'':'M30 88Q60 96 90 88L98 99Q98 103 92 103H28Q22 103 22 99z',I),s=>L('M60 34V14M60 14H40Q28 14 26 24M60 14H80Q92 14 94 24',RD,5)+L('M26 24v6M94 24v6',I,7)+C(74,10,6,Y)],
backup:['sky',60,20,38,70,'#8fb3cf',{f:[60,47,1.08],m:0,a:[21,99,66],lc:D('#8fb3cf',.35)},s=>R(34,76,52,8,4,K)+R(35.5,77.5,[49,42,30,18,7][s],5,2.5,s>3?G:RD)],
move:['box',60,58,31,38,TN,{f:[60,72,.92],m:0,my:-1,a:[31,89,76],lc:BR},0,s=>(s<4?Gr(`rotate(${s*3} 60 58)`,R(34,31,50,28,3,D(TN,.12))+R(59,31,25,28,3,D(TN,.3))+X(58,49,11,'ROT')+(s<3?Gr('rotate(-6 60 30)',R(42,9,38,23,3,TN)+R(61,9,19,23,3,D(TN,.17))+R(56,9,9,7,0,K)):'')):'')],
fix:['box',60,34,17,62,GR,{f:[60,48],m:0,g:10,a:[45,75,62],l:0,lc:DK},s=>P('M34 34Q34 14 60 14T86 34z',GR)+P('M60 14Q86 14 86 34H60z',D(GR,.17))+Gr(`rotate(${s*20-12} 60 24)`,R(48,21,24,6,2,I))+N(3,i=>L(`M43 ${78+i*8}L77 ${74+i*8}`,D(GR,.5),3.4)),s=>P('M43 94H77L60 105z',D(GR,.3))+Gr('translate(103 78)rotate(20)',R(-4,-14,8,36,3,RD)+P('M-10-14Q-10-26-4-28V-19H4V-28Q10-26 10-14Q6-9 0-9T-10-14z',DK))],
book:['box',60,28,28,60,K,{f:[60,59],m:0,er:RD,lid:RD,lc:RD,l:0,na:1,nb:1,a:[33,94,58]},s=>P('M32 44V35Q32 28 39 28H81Q88 28 88 35V44z',RD)+P('M60 28H81Q88 28 88 35V44H60z',D(RD))+R(42,21,6,14,3,I)+R(72,21,6,14,3,I)+N(6,i=>i>3?'':R(36+i*14.4,79,5,5,1,GR))+(s>3?L('M54 38l4 4 8-10',K,4):''),s=>L('M38 82L22 88 18 102M44 88L36 102M82 82L98 88 102 102M76 88L84 102M34 62L16 56V44M86 62L104 56V44',RD,5)+N(2,i=>s>2&&i?'':Gr(`translate(${i?104:16} 34)scale(${i?-1:1} 1)`,P('M0 12Q-14 8-11-8Q-8-16-1-15L-3-2 5-13Q14-6 9 5Q6 11 0 12z',i?D(RD):RD)))],
read:['box',46,18,18,70,G,{f:[46,34],m:0,g:10,l:0,a:[31,63,54],h:['ant',20,12]},s=>N(3,i=>L(`M29 ${56+i*9}Q46 ${62+i*9} 63 ${56+i*9}`,DG,3))+P('M12 82Q36 74 60 86Q84 74 108 82V102Q84 95 60 104Q36 95 12 102z',K)+P('M60 86Q84 74 108 82V102Q84 95 60 104z',D(K,.12))+ark(20,87,16,5,2)+ark(82,85,18,5,3)],
buy:['cup',62,38,37,42,PK,{f:[62,54,1],m:1,a:[30,94,56],l:3,lc:DK},0,s=>L('M27 42L20 24H8',DK,5)+L('M34 80L30 92H92',DK,4)+(s<3?R(38,16,20,26,2,TL)+R(46,16,4,26,0,Y):'')+(s<4?R(62,22,24,20,2,Y)+R(72,22,4,20,0,RD):'')],
visit:['box',60,8,28,90,T,{f:[60,38],e:1,r:14,m:0,er:Y,a:[33,87,62],lc:D(T,.4)},s=>R(38,68,18,22,2,D(T,.35))+R(64,68,18,22,2,D(T,.45))+C(82,62,3.4,Y),s=>R(27,3,66,99,3,D(BR,.1))+R(98,48,10,16,3,K)+C(103,56,3,RD)+E(60,102,42,4.5,TN)]
};
return (id,skade)=>{
 if(!Object.keys(F).includes(id))id='generell';
 const v=[...id].reduce((a,q)=>a*3+q.charCodeAt(0)&1023,7);
 let z=+skade;z=z>0?Math.min(z,1):0;
 const s=z<.12?0:z<.46?1:z<.76?2:z<1?3:4,[t,x,y,w,h,c,o,fr,bk]=F[id];
 const lc=o.lc||D(c,.35),[al,ar,ay]=o.a||[x-w+3,x+w-3,y+h*.6],l=o.l==null?1:o.l,[fx,fy,fk=1]=o.f,by=Math.min(y+h,97);
 const arm=(X,Y,k,p)=>{const e=[[11,8,0,17],[11,-1,12,-15],[9,8,8,20],[10,1,11,-12],[11,-4,12,-20]][p];return L(`M${X} ${Y}Q${X+k*e[0]} ${Y+e[1]} ${X+k*e[2]} ${Y+e[3]}`,lc,5.5)+C(X+k*e[2],Y+e[3],p?4.4:3.4,lc)};
 let u='',ut='';
 const hx=ar+(o.na?8:11),hy=ay-(o.na?14:12);
 if(s==3)ut+=L(`M${hx-1} ${hy+8}L${hx+1} ${hy-27}`,BR,3)+`<path d="M${hx+1} ${hy-27}q${o.na?"-7-4-12 0t-12 0v14q6 4 12 0t12 0":"7-4 11 0t11 0v14q-6 4-11 0t-11 0"}z" fill="#fff" stroke="${I}" stroke-width="1.5" stroke-linejoin="round"/>`;
 if(s==4&&!o.na)u+=L(`M${al+2} ${ay+8}L${al-13} ${ay-24}`,BR,3)+C(al-13,ay-27,9.5,RD)+N(4,i=>C(al-13+[-4,4,0,1][i],ay-27+[-2,-3,4,-6][i],1.6,K))+P(`M${al-13} ${ay-35}l-6-6 6 2 5-3z`,RD);
 if(bk)u+=bk(s);
 u+=l==1?N(2,i=>{const q=x+(i?1:-1)*w*.45,b=s==2?(i?3:-3):0;return L(`M${n(q)} ${by-4}Q${n(q+b*2)} ${(by+100)/2} ${n(q+b)} 100`,i?D(lc):lc,6)+E(q+b+(i?2:-2),101,6.5,3.6,i?D(lc):lc)}):l==2?N(2,i=>R(x+(i?w-12:4-w),by-24,8,103-by+24,2,i?D(lc):lc)):l==3?N(2,i=>C(x+(i?1:-1)*w*.6,98,6,I)+C(x+(i?1:-1)*w*.6,98,2.2,GR)):'';
 if(!o.na)u+=arm(al,ay,-1,s==4?2:s==3?2:s);
 if(!o.na||s%2||s>3)u+=arm(ar,ay,1,s);
 const H=o.h;
 if(H)u+=HO[H[0]](H[3]||x,H[1],H[2],c);
 u+=kropp(t,x,y,w,h,c)+(fr?fr(s):'')+fjes(fx,fy,fk,s,{v,...o},c)+(o.ov?o.ov(s):'');
 if(s>1)u+=plaster(fx-(o.px||13)*fk,fy-(o.e==1?19:14)*fk);
 if(s==2)ut+=[-30,0,30].map((d,i)=>stj(fx+d,Math.max(fy-[30,42,27][i],7),6.5,i%2?T:RD)).join('');
 if(s==3)ut+=N(3,i=>P(`M${al-[5,11,2][i]} ${ay-[34,21,16][i]}q-5 7 0 9q5-2 0-9z`,BL));
 if(s==4)ut+=L(`M${hx+7} ${hy-13}q4 5 2 11M${hx-7} ${hy-13}q-3 4-2 9`,I,2.4);
 const k=(1-.12*z)*(s==3&&hx>104?.93:1),dx=s==3?Math.min(56,117-(hx+(o.na?3:25)-60)*k*1.05):[60,59,62,0,62][s];
 return E(60,103,34,4,SH)+Gr(`translate(${n(dx)} 103)rotate(${[0,-3,6,0,-3][s]})scale(${n(k*100*(s==3?1.05:1))/100} ${n(k*100*(s==1?1.03:s==3?.94:1))/100})translate(-60 -103)`,u+ut);
};
})();
