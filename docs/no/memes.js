/* Original memes, drawn as one SVG each so they can be saved as a picture. {x} = "clean the bathroom", {N} = the character's name */
const MEMES = {
 klassisk: null, // uses the character's own top/bottom lines
 nyhet: [
  ["Innbygger skulle bare {x}. Gjorde det faktisk.","Sofa melder person savnet"],
  ["Eksperter rystet: Noen bestemte seg for å {x}","«Vi hadde jo en graf», sier knust ekspert"],
  ["Vitne: «Plutselig reiste vedkommende seg.»","Mistenkte sist sett på vei for å {x}"],
  ["Utsettelse ned 400 prosent etter at én person turte å {x}","I morgen sier opp: «Ingen trenger meg lenger»"],
  ["Ville jubelscener da helten gikk for å {x}","Været i dag: selvgodt, med fare for snacks"],
  ["Lokal legende valgte å {x} med vilje","Naboer: «mistenkelig oppegående»"]],
 chat: [
  ["Husarbeidet (5)",["Oppvasken: folkens noen reiser seg","Klesvasken: slapp av det skjer hver dag","Oppvasken: NEI SOKKENE ER PÅ","Du: skal {x}","Klesvasken forlot chatten"]],
  ["Gruppechat: Unnskyldninger",["For sliten: denne tar vi","I morgen: har jo alltid funka før","Du: brb skal bare {x}","For sliten: BRB?? BRB??","I morgen har dempet gruppa"]],
  ["Hjernen din (11 faner)",["Fane 4: spill den låta igjen","Fane 9: husker du 2014?","Du: nå skal vi {x}","Fane 9: siden når bestemmer du","Fane 4: spiller låta fortsatt"]],
  ["Sofaen",["Sofaen: kom tilbake","Sofaen: jeg er varm","Du: kan ikke, må {x}","Sofaen: hvem er HUN","Sofaen: jeg har laget grop til deg"]],
  ["Framtids-deg",["Framtids-deg: gjorde du det","Du: {x}? gjort","Framtids-deg: SERR","Framtids-deg: sier det til alle","Framtids-deg: nå får vi snacks"]]],
 trofe: [
  ["Gjorde greia","Sjeldent: 3 % av folk, 0 % av duer"],
  ["Speedrun: valgfri innsats","Ny rekord. Gammel rekord: «senere»"],
  ["Reiste seg uten introfilm","Bonus: knærne knakk bare én gang"],
  ["Følelsesskade: avverget","Oppgaven er sendt på rommet sitt"],
  ["Hoppet over hele dialogen","Du kranglet ikke med deg selv engang. Nesten."],
  ["Sluttbossen hadde 1 liv","Det var bare intromusikk hele tida"]],
 graf: [
  ["Grunner til å ikke {x}","Grunner som overlevde","Graf av en med én fargestift"],
  ["Så svært føltes det","Så svært var det","Kilde: stol på meg, jeg var der"],
  ["Tid brukt på å grue seg","Tid brukt på å gjøre det","Fagfellevurdert av en due"],
  ["Motivasjon","Gjorde det likevel","Forskningen har tatt kvelden"]],
 anmeldelse: [
  ["Passet mine egne saker. Ble tatt på to minutter. Frekt. Effektivt, men frekt.","Oppgaven","1"],
  ["Jeg skulle ligge og murre til mars. Nå har jeg ingenting. INGENTING.","Oppgaven","1"],
  ["Ble nynnet til hele veien. Jeg føler meg sett, og også borte.","Oppgaven","2"],
  ["Begynte med et dramatisk sukk. Sukket varte lenger enn jobben.","Oppgaven","1"],
  ["Aldri igjen. Jeg mener det. Vær så snill. Jeg har småoppgaver hjemme.","Oppgaven","1"]],
 plakat: [
  ["For forbrytelser mot latskapen","Sist sett på vei for å {x}","Dusør: én lunken pommes frites"],
  ["For mistenkelig mye effektivitet","Sa ingenting. Gikk for å {x}. Ikke en smule igjen.","Dusør: det gode pleddet"],
  ["For å utgi seg for å være voksen","Metode: bestemte seg for å {x}","Dusør: tre komplimenter og en lur"],
  ["For å ha forlatt sofaen uten tilsyn","Motiv: måtte {x}","Dusør: en halv kjeks, litt holdt på"]],
 pakke: [
  ["Startpakke: «Jeg skal {x}»",["Én sokk. Til moralsk støtte.","Vannflaske fra forrige tirsdag","Låt på hjernen siden frokost","Fjeset til en liten konge"]],
  ["Startpakke: fikk det nettopp gjort",["Hendene i siden","Sier «sånn, ja» til ingen","Forteller det til hunden","Nekter å sette seg. Setter seg."]],
  ["Startpakke: main character",["Den mektige hettegenseren","Snacks i feil lomme","Elleve faner, én er musikk","En plan om å {x}"]]]
};
const AURAGRUNN = ["for måten du reiste deg på","dommerne gråter","for null oppfølgingsspørsmål","fordi sokkene var like. Nesten.","for å bli ferdig før grublinga rakk å laste","delt ut av en jury av duer","for å gå inn som om du eide stedet","for sukket. Nydelig sukk.","sofaen hilser, den savner deg","forfedrene dine nikket nettopp","for å gjøre det helt uten oppvarming","skattefritt","for hovedrolle-holdning","fordi ingen klappet, så da gjorde vi det","den oppgaven jobber ikke mer","lå i den andre buksa di","for å terrorisere din egen gjøreliste","akkurat som grøten spådde"];
const AURAPROV = ["dobbelt opp, for det er skumlere å prøve","pant for motet","for å gå inn likevel","floppen var kunst","kleint er bare mot i dårlig lys","for en god historie til senere"];
const RANG = [[0,"Uklekket legende"],[500,"Uteksaminert fra sofaen"],[1500,"Skravlebøtte med sertifikat"],[3000,"Husarbeidets skrekk"],[5000,"Birolle med egen kjenningsmelodi"],[8000,"Hovedrolle (søknaden er til behandling)"],[12000,"Fylkeshelt"],[18000,"Fryktet av klesvasken"],[26000,"Tirsdagens sluttboss"],[40000,"Kjent blant duer"],[67000,"Six seven tusen. Det er fullbrakt."]];
const SIDEQUEST = ["Si «brød» høyt til ingen.","Pek på en ting og døp den Kåre.","Gå gjennom en dør som om du er sen til ditt eget 17. mai-tog.","Takk en stol for innsatsen.","Ta på én sokk med full øyekontakt.","Gjør honnør for kjøleskapet.","Drikk vann som om det er en plottvist.","Hvisk «ikke i dag» til klesvasken.","Bukk litt når du har lukket en dør.","Vink til en fugl. Vent på ordre.","Kommenter det neste du gjør med naturfilmstemme.","Gi en vegg en high five. Høflig.","Reis deg, glem hvorfor, sett deg. Nå er du varm.","Se ut av et vindu og nikk som om du vet noe.","Gi vannflaska di en jobbtittel.","Gå til kjøkkenet så flott du kan. Dommerne ser på.","Fortell en plante litt sladder.","Strekk deg til du lager en lyd. Gi lyden et navn.","Skryt av din egen håndskrift.","Slå på et lys som om du fant det opp.","Finn det eldste du har i lomma. La det gå av med pensjon.","Si «interessant» og gå ut av rommet.","Balanser noe ufarlig på hodet i fem sekunder.","Lukk én fane i nettleseren. Si noen fine ord.","Smil til deg selv i en skje."];
/* Extra unhinged lines, and what happens when you poke too many times */
const KAOS = {
konrad:{mer:["Jeg ba ungdommen om en vits. De sa «six seven». Jeg ringte regnskapsføreren.","Jeg er i min flopp-æra. Jeg floppet en pannekake. Den var utsøkt.","Noen ba meg gå ut og ta på gress. Jeg fikk det servert på et fat.","Jeg har fjorten faner åpne. Alle er oppskrifter på toast. Jeg ER oppskriften.","Rizz? Nei takk, jeg har spist."],kombo:["Unnskyld. UNNSKYLD. Det var fem prikk. Jeg er fagorganisert.","Jeg holder på å bli URISTET!","SKYT UT! SKYT UT! RUNDSTYKKER OVERALT! SI TIL SKJEENE AT JEG ELSKET DEM!"]},
flamina:{mer:["Jeg er ikke dramatisk. *faller ned elleve trappetrinn i sakte film*","Terapeuten min er et speil, og hun sier jeg BLOMSTRER.","Jeg har ikke røde flagg, jeg har 17. mai.","Jeg våknet sånn her. Klokka tolv. Opp ned.","Hvis selvtillit var ulovlig, hadde jeg tilstått i paljetter."],kombo:["Babe. Grenser. Okei, ÉN til.","Jeg snurrer! Det er en ÆRA! Det er en SNURRE-æra!","AAAAH! Jeg har steget opp! Jeg ser min egen RULLETEKST!"]},
brodern:{mer:["Jeg tok bakgrunnssjekk på den brødskiva. Den er ren.","Bro, jeg har vært locked in siden seks i dag tidlig. Altså i en garasje. Hjelp.","Min verste side er at jeg tror alle statuer er stoler.","Jeg har ikke beef med noen. Jeg har beef med et vindu.","De sa pent antrekk, så jeg kom i de samme fjærene igjen."],kombo:["Bro. Bro. BRO. Intimsonen er sånn tre brostein.","Yo, jeg crasher ut! Jeg crasher INN! I et VINDU!","KURR KURR KURR KURR! FLOKKEN ER TILKALT! DET FINNES INGEN ANGREKNAPP!"]},
groten:{mer:["Jeg søkte opp symptomene mine. Det sto at jeg er frokost.","Passordet mitt er havre. Ikke si det til havren.","Jeg har doktorgrad i lunkent.","I går var jeg flytende. Vekst.","En rosin hvisket nettopp navnet ditt. Jeg sa at du er opptatt."],kombo:["Slutt å røre i meg, ellers får jeg lore.","BLUBB-FLOM! SKÅLA HAR KJELLER!","SIX SEVEN SIX SEVEN SIX SEVEN JEG KAN SMAKE TALLET BLÅTT!"]},
mabel:{mer:["Houston har blokkert nummeret mitt. Vi går videre.","Vi har mistet kontakten med den andre sokken din. Den har gått i bane.","Jeg snudde hodet hele veien rundt for å sjekke deg. Så én gang til for moro skyld.","Snacksen har brutt gjennom skroget.","Dagens ordre: god stemning. Spørsmål? Nei? Samme her."],kombo:["Konsollen begynner å bli varm. Slutt å prikke på konsollen.","ALARM! ALARM! HVEM HAR ÅPNET DISKOTEK I REDNINGSKAPSELEN!","VI LETTER! JEG HAR IKKE GODKJENT AT VI LETTER! UHU!"]},
pinch:{mer:["Arr, jeg og havet er uvenner. Det var havet som begynte.","Kartet mitt sier at X er stedet. Stedet er et parkeringshus.","Jeg har ikke gått meg vill. Havet har gått seg vill. Jeg er jo her.","Jeg kløp en sky en gang. Fikk regn i hodet. Verdt det.","Terapeuten min sier jeg går sidelengs inn i alt. HVORDAN VÅGER HUN å ha rett."],kombo:["Det var fem prikk! Fem er hele venstre klo, det!","SEND INN HUMMERNE! Har de lunsj? SEND INN REKENE!","FORLAT SKUTA! FORLAT SOKKENE! REDDE SEG DEN KRABBE SOM KAN!"]},
ned:{mer:["Mennesket har åpnet kjøleskapet for niende gang. Ingenting er endret. Det håper.","Her ser vi en vill ladekabel, floket av grunner bare den selv kjenner.","Mennesket sier «er der om fem minutter». Det står i dusjen.","Se der: Det har gått inn i et rom og glemt hvorfor. Sirkelen begynner på nytt.","Mennesket ler av telefonen og sender det samme bildet til ni andre. Kultur."],kombo:["Fingeren er nå en del av økosystemet.","Sneglen ... spurter? Nei. Nei, det bare føles sånn for den.","ENESTÅENDE! SNEGLEN HAR FLYTTET UT AV HUSET! DEN ER NAKEN OG FRI! KUTT SENDINGEN!"]},
fluff:{mer:["Jeg prøvde å være ond i dag! Jeg ble distrahert av en sommerfugl! Den er generalen min nå!","Skurkehulen min har mugg! Den heter Gregers! Den tar skattemeldingen!","Jeg sendte et trusselbrev! Jeg satte hjerte over i-en! VANE!","Jeg har stjålet månen! Det var en lampe! Jeg har stjålet en LAMPE!","Den onde latteren min vekket naboene! De kom med MUFFINS! Forbannede naboer! Nydelig!"],kombo:["Du har prikket på kappa FEM ganger! Nå kommer du på den ANDRE lista!","HOPPINGEN HAR BEGYNT! JEG KAN IKKE STOPPE HOPPINGEN!","MWAHAHA! MWA! HA! *hikk* MWAHA! NOEN MÅ HOLDE MEG!"]},
geir:{mer:["Jeg var aldri så glad i skjegg, men så vokste det på meg.","Nettet gikk ned, så jeg pratet med familien. De virker hyggelige.","Hvorfor er fisken så dårlig i tennis? Den er redd for nettet.","Jeg sa til kofferten at det ikke blir noen tur i år. Da pakket den sammen.","Jeg ba om en vits om papir. Den var tynn."],kombo:["Hei, det var fem! High five! Tok du den? TOK DU DEN?","JEG RULLER! JEG RULLER AV GRILLEN! DET ER EN BAKKE! HVORFOR ER DET EN BAKKE!","NOEN MÅ TA MEG IMOT! DET RULLER OG GÅR! HAHAHA! NEI, SERIØST!"]},
karin:{mer:["Jeg har en hudpleierutine. Den heter å ligge.","Jeg har laget ukas matpakker. Det er én sitron.","Kjærlighetsspråket mitt er avlyste planer.","Jeg åpnet appen for å lukke appen. For førti minutter siden.","Jeg er ikke sen, jeg er i en egen tidssone med én innbygger."],kombo:["Okei, det var fem prikk, og jeg er koffeinfri. Følelsesmessig.","JEG SØLER! IKKE MED SLADDER! MED MEG! JEG SØLER MED MEG!","ALLE FJORTEN FANENE SPILLER MUSIKK! ALLE SAMMEN! DET ER JAZZ!"]},
tordis:{mer:["Jeg er på sosiale medier nå, vennen. Jeg likte lunsjen til alle ved et uhell. Nå er jeg kjent.","Jeg strikket en lue til kaffekjelen. Den ser selvgod ut.","Den unge mannen sa at skjerfet mitt var «sykt». Så jeg ga det te med honning.","Jeg dyttet en vase ned fra hylla. For vitenskapen. Resultatet var høyt.","Jeg sladrer ikke, vennen. Jeg driver nærradio."],kombo:["Neimen, vennen, jeg er da ingen heis.","JEG HAR FÅTT FNATT! I MIN ALDER! HOLD GARNET!","JEG ER I GARDINENE! JEG ER I TAKET! SI TIL BAKERIET AT JEG BLIR SEN!"]},
vigdis:{mer:["Noen har satt en sofa i heisen. Sofaen virker fornøyd. Vi lar den stå.","Jeg fant lekkasjen. Det var meg. Lang historie.","Kjelleren lagde en lyd. Jeg lagde en tilbake. Da er vi skuls.","Sikringsskapet og jeg er ikke på talefot. Det vet hva det gjorde.","Jeg fikset døra ved å stirre på den. Gammelt fagtriks."],kombo:["Fem prikk. Det er brudd på byggeforskriften.","Nå har du utløst sprinkleranlegget. På meg. Innendørs.","ALLE NØKLENE RINGLER! ALLE FØRTITRE! NÅ ER VI ET BAND!"]}
};
/* Unhinged wording for the buttons and headings */
for (const k in KAOS) if (VERSJONER[k]) VERSJONER[k].prikk = [...KAOS[k].mer, ...VERSJONER[k].prikk];
