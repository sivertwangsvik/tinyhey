/* Extra practice conversations, three or four per floor in VEIEN. Same shape as `ov`, plus nabo (index in NABOER) and t (title). Score 2 great, 1 fine, 0 ends the chat.
   A line in parentheses is a scene, not speech, and must be wrapped in ( ) all the way. */
const OVMER = [
/* 1 Be seen */
[
{ nabo:5, t:"Fire etasjer med en elg", sted:"Elgen Storm gir heisen én sjanse til.", tur:[
  {n:"(Dørene går opp. Storm trekker inn magen for å gi deg plass.)", v:[
    ["Hei! Plass til en til?",2,"Et hei og et bittelite spørsmål. Mer entré trenger du ikke."],
    ["Klem deg inn med et nikk",1,"Et nikk teller som et hei. Legg på et lavt «hei», så er det komplett."],
    ["Si at du tar den neste, så du slipper småpraten",0,"Alle har ventet på en tom heis. Men i denne sto det en hyggelig elg."]]},
  {n:"Trappa og jeg tar en pause fra hverandre. Hvilken etasje?", v:[
    ["Fjerde, takk. Hvordan tar trappa det?",2,"Du svarte og ble med på leken. Storm har ventet i årevis på at noen skal spørre om trappa."],
    ["Fjerde, takk.",1,"Helt fin heisprat. Se opp mens du sier det, så blir det varmere."],
    ["Strekk deg forbi geviret og trykk selv",0,"Raskt, men Storm tilbød seg. Å la noen trykke for deg er også en måte å si hei på."]]},
  {n:"(Stille. Heisen brummer. Det har gått fire sekunder.)", v:[
    ["La det være stille",2,"Stillhet i heisen er ikke noe problem. Det er stort sett det heiser driver med."],
    ["«Den har god tid, denne heisen.»",1,"En klassiker, og den funker. Men det var lov å være stille også."],
    ["Si unnskyld for at du er så stille",0,"Ingen var sure. Et unnskyld får bare den andre til å lure på hva som skjedde."]]},
  {n:"Her skal jeg av. Hvis dørene er enige.", v:[
    ["Lykke til! Ses!",2,"Kort, varmt og på lag med Storm mot dørene."],
    ["Ha det.",1,"Gjør jobben. Et smil på toppen er gratis."],
    ["Begynn på en lang historie, nå som det endelig går lett",0,"Det løsner alltid helt på slutten! Spar historien. Da har du en klar til neste gang."]]}]},

{ nabo:28, t:"Et hei uten svar", sted:"Klokka 07.40. Du skal ut. Nattgrevlingen er på vei hjem.", tur:[
  {n:"(Du sier hei. Nattgrevlingen stirrer i veggen og sier ingenting.)", v:[
    ["Prøv en gang til, litt høyere: «God morgen!»",2,"Mange hei blir borte fordi de er for lave. Ett forsøk til er nok."],
    ["La det ligge og gå videre",1,"Også helt greit. Du sa hei, og det var jobben."],
    ["Bestem deg for at du har gjort noe galt, og snik deg ut",0,"Hodet ditt fylte inn svaret selv. Klokka 07.40 er «halvsovende» et bedre tips."]]},
  {n:"Hm? Hæ? Å. Det er deg.", v:[
    ["Lang natt?",2,"To snille ord, og du spurte i stedet for å gjette."],
    ["Har jeg gjort noe?",1,"Ærlig, og det er lov å spørre. «Lang natt?» gir deg samme svar, bare litt lettere."],
    ["Oi. Unnskyld at jeg eksisterer, da.",0,"Det svir å bli møtt sånn. Men dette er en trøtt stemme, ikke en dom over deg."]]},
  {n:"Det har vært en lang natt. Det er bare sokkene som holder meg sammen.", v:[
    ["Fine sokker, da. Sov godt!",2,"Du tok vitsen og lot en trøtt grevling få legge seg. Dobbelt snilt."],
    ["Det høres slitsomt ut.",1,"Snilt. Legg til «sov godt», så er det fritt fram å gå og legge seg."],
    ["Du burde virkelig få orden på døgnrytmen.",0,"Du mener det godt. Men trøtte folk vil helst ha et vennlig ord. Rådene kan vente."]]},
  {n:"Beklager at jeg var gretten. Det handlet ikke om deg. Det handlet om tirsdag.", v:[
    ["Null stress. Tirsdager gjør det med meg også.",2,"Du tok imot unnskyldningen og gjorde den lett. Nå er dere to mot tirsdagen."],
    ["Det går fint!",1,"Enkelt og vennlig. Mer trengs ikke før frokost."],
    ["Det var ganske frekt, egentlig.",0,"Det kan du si når noen gjør det gang på gang. Her fikk du både en forklaring og en unnskyldning."]]}]},

{ nabo:29, t:"Noen sier noe fint", sted:"Imran har pyntet seg for å hente posten. Med sløyfe og alt.", tur:[
  {n:"(Imran ser opp fra postkassa, rett på deg.)", v:[
    ["Hei, Imran!",2,"Et navn gjør et lite hei stort. Og det er gratis."],
    ["Smil og nikk",1,"Tydelig og vennlig. Med et «hei» på toppen er det umulig å gå glipp av."],
    ["Let i veska etter nøkler du ikke trenger ennå",0,"Det gamle nøkkeltrikset. Det funker, men Imran vil tro at du ikke så sløyfa."]]},
  {n:"God kveld! Det der er en skikkelig fin jakke.", v:[
    ["Tusen takk! Nå ble jeg glad.",2,"Du bare tok imot. Finere enn det blir det ikke når du får et kompliment."],
    ["Å, takk. Din også!",1,"Snill refleks. Du har også lov til å bare beholde det. Det var til deg."],
    ["Denne? Den er eldgammel. Kjøpt på salg.",0,"Dette gjør så mange av oss. Men Imran ga deg noe fint og fikk det rett i retur."]]},
  {n:"Den grønnfargen løfter hele oppgangen. Jeg måtte bare si det.", v:[
    ["Jeg vet aldri hva jeg skal si til sånt, men tusen takk!",2,"Du sa det som det er. Ingen står og venter på et glatt svar."],
    ["Ha ha, takk.",1,"Helt fint. En latter er også et svar."],
    ["Gjør du narr av meg?",0,"Skjønner godt at du spør, hvis folk har gjort det før. Her er det trygt å prøve et enkelt «takk»."]]},
  {n:"Ja ja, posten henter ikke seg selv. Ha en fin kveld!", v:[
    ["Du også! Og den sløyfa er helt konge.",2,"Du la merke til noe Imran har valgt selv. Det blir husket."],
    ["Du også!",1,"Vennlig og ferdig. Noen ganger holder det med to ord."],
    ["Skynd deg inn før det blir kleint",0,"Det var ikke kleint ennå! «Du også!» tar ett sekund, og så er du fri."]]}]},

{ nabo:32, t:"Uke to, samme sted", sted:"Din andre torsdag på spillkveld. Zofia står ved vinduet med en paraply.", tur:[
  {n:"(Hun ser opp. Du er ganske sikker på at du så henne her forrige uke.)", v:[
    ["«Hei! Du var her forrige uke også, sant?»",2,"Du husket et ansikt. Det er sånn fremmede blir til kjentfolk."],
    ["Nikk og sett deg i nærheten",1,"Et nikk teller. Sitter du nær nok til å prate, er halve jobben gjort."],
    ["Lat som du aldri har sett henne før",0,"Kanskje hun lurer på om du husker henne. Det gjør du. Det er lov å vise det."]]},
  {n:"Jeg husker deg! Jeg tapte fire spill forrige uke. I kveld går jeg for fem.", v:[
    ["Kan jeg få tape sammen med deg?",2,"En spøk og et spørsmål i ett. Da har du plass ved bordet."],
    ["Ha ha, lykke til med det.",1,"Vennlig. Legg til «kan jeg være med?», så slipper du å se på fra sidelinja."],
    ["Forklar hva hun burde ha gjort annerledes",0,"Du har kanskje rett. Men hun kom for selskapet, ikke for å få karakter."]]},
  {n:"Sett deg! Jeg heter Zofia. Jeg tror jeg sa det sist.", v:[
    ["Det gjorde du, og så datt det rett ut av hodet mitt. Zofia. Denne gangen husker jeg det.",2,"Ærlig, og du fikk sagt navnet høyt. Ingen skade skjedd."],
    ["Hei, Zofia!",1,"Enkelt og riktig. Si hva du heter også, så får hun samme sjanse."],
    ["Le, og håp at hun aldri finner ut at du hadde glemt det",0,"Du fikk akkurat navnet helt gratis. Ta det."]]},
  {n:"(Klokka er ni. Du er sliten, og de rigger til et spill til.)", v:[
    ["«Jeg stikker hjem. Ses neste torsdag!»",2,"Kort sorti, og hun vet at du kommer igjen. Neste uke ble akkurat lettere."],
    ["«Ha det! Dette var gøy.»",1,"Varmt og ferdig. Nevn neste uke hvis du vil at noen skal holde av en stol."],
    ["Snik deg ut mens ingen ser det",0,"Det funker, men da vet ingen at du hadde det fint. Et vink fra døra er nok."]]}]}
],
/* 2 Go first */
[
{ nabo:36, t:"Venter på samme buss", sted:"Busstoppet. Der står Tekle med begge øynene igjen.", tur:[
  {n:"(Tekle ser veldig tydelig ikke etter bussen.)", v:[
    ["Hei! Har bussen gått?",2,"Dere skal med samme buss. Mer grunn trenger du ikke."],
    ["Busser, altså.",1,"Rart og sjarmerende. Gjør det til et spørsmål, så blir det lettere å svare."],
    ["Puss på åpningsreplikken til den er perfekt",0,"Den perfekte replikken kommer alltid for sent til bussen. «Har den gått?» er bra nok."]]},
  {n:"Ikke spør meg. Jeg øver på å vente uten å se. Dag ni.", v:[
    ["Hvordan går det med dag ni?",2,"Du plukket opp det beste og spurte. Tekle har håpet at noen skulle gjøre det."],
    ["Ha ha, ok!",1,"Vennlig. Men «dag ni» lå jo rett der og tigget om et spørsmål."],
    ["Du vet at det finnes en app for det, sant?",0,"Nyttig, men det stikker hull på ballongen. Tekle har et prosjekt. Spør om prosjektet."]]},
  {n:"Det er vanskelig. Det kjørte forbi en lastebil i stad, og jeg holdt på å kikke.", v:[
    ["Jeg hadde aldri klart det. Jeg sjekker hvert tiende sekund.",2,"Én liten ting om deg, og fortsatt på tema. Nå er dere to om det."],
    ["Stå på!",1,"Varmt og kjapt. Bra når bussen er rett rundt hjørnet."],
    ["Apropos lastebiler, nå skal du få høre om den til onkelen min.",0,"Lastebilen var bare en detalj. Svar Tekle først, så får onkelen din slippe til etterpå."]]},
  {n:"Ser du den? Ikke si det. Jo, forresten, si det.", v:[
    ["Vil du ha sannheten eller et hint?",2,"Du blir med på leken, og det er halvparten av all god prat."],
    ["Ja, den kommer nå.",1,"Hjelpsomt! Tekle spurte jo. Dag ti begynner i morgen."],
    ["Si «ja», siden du ikke fikk med deg spørsmålet",0,"Det skjer hele tida. «Sorry, hva sa du?» er bedre enn å gjette."]]}]},

{ nabo:39, t:"Ringe for å flytte en time", sted:"Du ringer frisøren. Det er Marit som tar telefonen der.", tur:[
  {n:"Frisørsalongen, det er Marit! Jeg får ikke røre saksene, men telefonen tar jeg.", v:[
    ["Hei! Jeg vil gjerne flytte timen min på torsdag.",2,"Hvorfor du ringer, i aller første setning. Nå tar Marit resten."],
    ["Hei, beklager at jeg forstyrrer, det gjelder en time.",1,"Det funker. Men du forstyrrer ikke. Telefonen er hele jobben til Marit."],
    ["Legg på, og bare la være å møte opp",0,"Telefon kan være mye. Men da ligger torsdagen i magen hele uka. Dette tar ett minutt."]]},
  {n:"Klart det! Hva var navnet, når var timen, og når kan du komme i stedet?", v:[
    ["Det var tre ting! Vi tar navnet først.",2,"Tre spørsmål på en gang er mye for alle. Smart å ta dem ett og ett."],
    ["Eh, når som helst, egentlig.",1,"Høflig, men nå må Marit gjette. Si én dag, så går det fortere."],
    ["Forklar helt fra begynnelsen hvorfor torsdag ikke går",0,"Du skylder ingen en grunn. De flytter timer hele dagen. Navn og dag holder."]]},
  {n:"Jeg har tirsdag 14.15, onsdag 16.40 eller fredag klokka ni. Presis. Sånn cirka.", v:[
    ["Kan du ta dem en gang til? Jeg skriver det ned.",2,"Tall detter ut av de fleste hoder. Når du spør igjen, møter du opp på riktig dag."],
    ["Onsdag, tror jeg?",1,"Avgjort! Si klokkeslettet også, så har dere begge det samme."],
    ["«Supert, takk!», selv om du ikke fikk med deg noe av det",0,"Det føles høflig, men nå har du en hemmelig time. Spør en gang til."]]},
  {n:"Da sier vi onsdag 16.40. Var det noe mer?", v:[
    ["Onsdag 16.40. Det var alt, tusen takk!",2,"Du gjentok det. Nå står det i boka og sitter litt i hodet også."],
    ["Nei, det var alt. Ha det!",1,"Ferdig og høflig. Skriv det inn på mobilen før du legger den fra deg."],
    ["Si unnskyld for bryet tre ganger til",0,"Ett «takk» holder. Du flyttet en time, ikke et hus."]]}]},

{ nabo:25, t:"Navnet du egentlig burde kunne", sted:"Vaskekjelleren. Du har sagt hei til denne naboen i et år.", tur:[
  {n:"(Du kjenner igjen ansiktet. Du kjenner igjen sokkene. Navnet er borte.)", v:[
    ["Hei! Beklager, navnet ditt har falt helt ut. Hva var det igjen?",2,"Én modig setning, så slipper du å snike deg unna det mer."],
    ["«Hei, du!» med et stort smil",1,"Vennlig, og du vinner litt tid. Men det er lettere å spørre i dag enn om et år."],
    ["Studer mobilen, så du slipper å bruke noe navn",0,"Veldig forståelig. Men da går du glipp av en hyggelig prat på grunn av ett ord."]]},
  {n:"Nasra! Null stress. Jeg samler på ord, så jeg vet at de stikker av.", v:[
    ["Nasra. Nasra. Sånn, nå sitter det.",2,"Det sitter bedre når du sier det høyt. Og Nasra merker at det betyr noe for deg."],
    ["Ja, selvfølgelig!",1,"Greit. Gjenta navnet også, så er det større sjanse for at det blir værende."],
    ["Jeg er håpløs. Jeg er så dårlig på dette. Helt forferdelig.",0,"Nasra har allerede lagt det bak seg. Fortsetter du, må Nasra begynne å trøste deg."]]},
  {n:"Ukas ord er «pålegg». Det leder stort.", v:[
    ["Hva ligger på andreplass?",2,"Fire ord, og du er midt i det beste samtaleemnet i hele blokka."],
    ["Bra ord.",1,"Ja, ikke sant! Spør hvordan det tok ledelsen, så får du høre om hele sesongen."],
    ["Hvorfor i all verden samler du på ord?",0,"Kanskje du bare er nysgjerrig, men det kan høres ut som et nei. Prøv «hvordan begynte det?»"]]},
  {n:"«Slabbedask» ligger på andre. Det er en tøff liga. Har du et ord til meg? Jeg tar imot gaver.", v:[
    ["«Nudel». Ta godt vare på det.",2,"Det første ordet som dukket opp, uten å gruble. Akkurat sånn er spillet."],
    ["Kan jeg få tenke litt på det?",1,"Klart! Og nå har du en grunn til å si hei neste gang. Skriv det ned."],
    ["Nei, jeg er ikke noe ordmenneske.",0,"Der holdt Nasra døra åpen for deg. Alle ord duger. «Sokk» ligger rett foran deg."]]}]},

{ nabo:46, t:"En gjeng som allerede prater", sted:"Bakgården. Goran og to til står rundt en grill.", tur:[
  {n:"(De ler av et eller annet. Du har en pølse og ingen plan.)", v:[
    ["«Hei! Er det plass til en til på grillen?»",2,"Ett spørsmål, og en grunn til å bli. Nå står du der sammen med de andre."],
    ["Gå bort, still deg der og hør på litt",1,"Funker oftere enn du tror. Skyt inn et ord når det blir en pause."],
    ["Stå ved gjerdet og se opptatt ut på mobilen",0,"Vi har alle hatt fast plass ved det gjerdet. Men mobilen sier «ikke nå», selv når du ikke mener det."]]},
  {n:"...og det var i mars! Jeg skulle bare se på den!", v:[
    ["Vent, se på hva da?",2,"Det er vanlig å komme inn midt i noe. Når du spør, henger du med igjen."],
    ["Le sammen med de andre",1,"Å le sammen teller. Spør etterpå, så får du historien også."],
    ["Begynn på en helt annen historie med en gang",0,"Historien din kan vente i to minutter. La ham få lande denne først."]]},
  {n:"Leiligheten! Nå bor jeg her, og eier fire stoler. Hvem er du, forresten?", v:[
    ["Jeg bor i andre. Jeg eier én stol.",2,"Kort, og i samme tone som hans. Nå er du med i stolgreia."],
    ["Bare en nabo.",1,"Sant. Si hva du heter også, så er du ikke «bare» noe som helst."],
    ["Fortell alt som har skjedd siden barnehagen",0,"De spurte hvem du er, ikke etter alle sesongene. Resten kan komme senere."]]},
  {n:"Velkommen til grillen, da! Du kan få en av stolene mine. Sennep?", v:[
    ["Ja takk, begge deler!",2,"Et enkelt ja til et lite tilbud. Nå har du en grunn til å komme tilbake."],
    ["Bare sennep, takk.",1,"Helt fint. Stolen står der neste gang også."],
    ["Nei, nei, det kan jeg ikke ta imot",0,"Han prøver å bli kvitt en stol. Du hadde gjort ham en tjeneste."]]}]}
],
/* 3 Keep it going */
[
{ nabo:24, t:"Historien med ni karer i", sted:"Leif Arne har stoppet deg ved inngangsdøra.", tur:[
  {n:"Jeg kjenner en, Terje, som kjenner han som malte oppgangen her. Og broren, han...", v:[
    ["Vent litt. Broren til hvem?",2,"Spør du tidlig, henger du med i historien. Og det viser at du vil henge med."],
    ["Jøss.",1,"Viser at du er der. Et lite spørsmål nå gjør det lettere å høre etter videre."],
    ["Jeg kjenner også en! En gang, så...",0,"Du fant noe dere har felles, og det er gøy. La broren få snakke ut først, så er det din tur."]]},
  {n:"(Du har tenkt på nudler en god stund. Leif Arne venter på svar.)", v:[
    ["Jeg falt av. Kan du ta det siste en gang til?",2,"Ærlig og kjapt. Det sier at du faktisk vil høre det."],
    ["Unnskyld, hva var spørsmålet?",1,"Funker bra. Nevn det siste du fikk med deg, så er det lett å ta opp tråden."],
    ["«Ha ha, ja, helt klart!»",0,"Alle har gjort det. Men var spørsmålet «kan du passe ni hunder», så sa du akkurat ja."]]},
  {n:"Null problem! Jeg spurte om du har møtt noen som eier elleve stiger.", v:[
    ["Elleve? Hva skal man med elleve stiger?",2,"Og der er du tilbake, midt i det beste. Ingen husker nudlene."],
    ["Nei, aldri.",1,"Sant og greit. Men elleve stiger! Ett spørsmål, og du er helt inne igjen."],
    ["Tar dette lang tid, eller?",0,"Lov å lure på, men litt skarpt. «Jeg har fem minutter, kjør på!» sier det på en hyggelig måte."]]},
  {n:"Ah. Da må vi tilbake til 1987. Har du en halvtime?", v:[
    ["Ikke i dag, men spar stigene til neste gang.",2,"Klart nei til i dag, varmt ja til historien. Leif Arne går fornøyd videre."],
    ["Jeg må vel egentlig gå, tror jeg.",1,"Bra at du sa det. Dropp «vel egentlig», så vet begge to at du går."],
    ["«Ja da!», selv om du allerede er sent ute",0,"Du er snill, men du kommer til å høre mest på klokka. Et vennlig nei er bedre selskap."]]}]},

{ nabo:21, t:"Du avbrøt. Hva nå?", sted:"Yusuf sitter i trappa med en bok og begynner på siste side.", tur:[
  {n:"Jeg begynner alltid på slutten. Og i denne viser det seg at gartneren...", v:[
    ["Bare vent",2,"Ett åndedrag med ingenting, så får Yusuf levere poenget. Vanskeligere enn det ser ut."],
    ["Mhm?",1,"Små lyder er godt selskap for en historie. De sier «fortsett»."],
    ["...er morderen! Det er alltid gartneren!",0,"Rask hjerne! Men Yusuf var to ord unna det beste. Hold på det i ett åndedrag."]]},
  {n:"(Et minutt senere avbryter du likevel. Det bare datt ut. Yusuf stopper.)", v:[
    ["Oi, nå avbrøt jeg. Du var ved drivhuset?",2,"Du merket det, fikset det og fant igjen stedet. Fem sekunder, og alt er i orden."],
    ["Sorry, bare fortsett.",1,"Godt reddet. Si hvor i historien dere var, så er det lettere å ta opp tråden."],
    ["Fullfør poenget ditt, siden du allerede er i gang",0,"Det føles som det blir borte hvis du stopper. Husk ett ord av det, og gi ordet tilbake."]]},
  {n:"Takk. Så gartneren er uskyldig. Jeg spilte veldig overrasket.", v:[
    ["Hvor overrasket? Vis meg.",2,"Du er midt inne i historien til Yusuf. Sånn ser det ut utenfra når noen lytter."],
    ["Kult, jeg liker en god vri.",1,"Vennlig. Spør om én ting til, så får du hele forestillingen."],
    ["Beklager så mye det i stad, jeg gjør alltid det der, det er helt forferdelig.",0,"«Oi» var nok. Yusuf er tilbake i drivhuset, og du er velkommen inn, du også."]]},
  {n:"Sånn: «GARTNEREN?» Hva var det du skulle si i stad, forresten?", v:[
    ["Det er borte. Men det var genialt.",2,"Det er lov å miste en tanke. Du sa det med et smil, og ingen må ut og lete."],
    ["Bare at jeg alltid mistenker gartneren.",1,"Der var den, og den overlevde ventetida. Godt du ga ordet tilbake."],
    ["Ingenting. Glem det.",0,"Yusuf spurte for å få vite det. Et lite svar er bedre enn en lukket dør."]]}]},

{ nabo:26, t:"Når noen er lei seg", sted:"Duc står i oppgangen med en tom gullfiskbolle.", tur:[
  {n:"Hval døde på søndag. Gullfisken vår. Vi siktet litt høyt med navnet.", v:[
    ["Å nei, så trist. Hvordan går det med deg?",2,"Enkle ord er de riktige her. Og du spurte hvordan Duc har det."],
    ["Å nei. Stakkars Hval.",1,"Varmt. Spør hvordan det går med Duc også, så blir det plass til mer."],
    ["Det var jo bare en gullfisk, da.",0,"Du prøver å gjøre det mindre vondt. Men for Duc var det Hval. «Så trist» er nok."]]},
  {n:"Det er teit, men det er så stille på kjøkkenet nå.", v:[
    ["Det er ikke teit. Hvordan var Hval?",2,"Nå får Duc fortelle om Hval, og ikke bare om å miste Hval."],
    ["Ja, det skjønner jeg.",1,"Godt å høre når man føler seg teit. Ett spørsmål om Hval, så åpner det seg litt mer."],
    ["Dere kan jo kjøpe en ny i helga?",0,"En snill tanke, og kanskje senere. Akkurat nå vil Duc heller ha selskap enn en løsning."]]},
  {n:"Hval var gretten. Kom bare fram for erter. Stirret mye på kjøleskapet.", v:[
    ["Ha ha! Jeg tror jeg hadde likt Hval.",2,"Duc spøkte litt, og du ble med. Trist og morsomt får plass i samme oppgang."],
    ["Erter?",1,"Ett ord, sagt tilbake. Duc kan fortelle mer eller la det ligge."],
    ["Da hamsteren min døde, var det enda verre.",0,"Du vil vise at du forstår, men det ble en konkurranse. Bli hos Hval litt til."]]},
  {n:"(Det blir stille. Duc ser ned i bollen.)", v:[
    ["Bli stående, og si ingenting på en stund",2,"Du stakk ikke av, og du prøvde ikke å fikse det. Noen ganger er det alt man ønsker seg."],
    ["«Vil du ha litt selskap?»",1,"Fint, og du spurte først. Det hadde vært greit med stillhet også."],
    ["Fyll stillheten med fakta om gullfisker",0,"Stillhet kan klø. Men dette er pausen til Duc, ikke et hull du må fylle."]]}]}
],
/* 4 Share a little */
[
{ nabo:41, t:"Alle har sett den, bortsett fra deg", sted:"Gruppechatten for oppgangen: 64 nye meldinger om én film.", tur:[
  {n:"SLUTTEN!!! Og jeg lo så høyt av reklamen. Hvem andre har sett den??", v:[
    ["Ikke jeg ennå! Er den bra? Ikke røp noe.",2,"At du ikke har sett den, er også noe å si. Og nå har du en vei inn."],
    ["Reager med en emoji som ler",1,"Viser at du er der. Skriv én linje i tillegg, så er du med."],
    ["«Så bra!» (Du har ikke sett den.)",0,"Det er normalt å ville være med. Men neste melding er «hva likte du best?»"]]},
  {n:"SE DEN. Ta med en som tåler litt volum.", v:[
    ["Jeg gråter av tegnefilm. Kommer jeg til å overleve?",2,"Én liten, sann ting om deg, og et spørsmål. Det er å dele, og det tok én linje."],
    ["Ok, notert!",1,"Bra. Si hvem du ville tatt med, eller hva du pleier å se, så har de noe å spørre om."],
    ["Dere kunne jo ha spurt meg.",0,"Det er vondt å bli holdt utenfor, og det er lov å si. Det går bedre til én person enn i en gruppe."]]},
  {n:"(Nå er det bare interne vitser fra filmen. Du skjønner ingen av dem.)", v:[
    ["Legg bort mobilen og sjekk igjen senere",2,"Vitsene handler om filmen, ikke om deg. Før middag er det et nytt tema."],
    ["«Jeg skjønte ingenting av det der. Bare fortsett.»",1,"Ærlig og morsomt. Én gang er perfekt, så lar du dem kose seg."],
    ["Meld deg ut av gruppa, siden ingen vil ha deg der",0,"Følelsen er ekte, men konklusjonen er litt rask. Demp gruppa i kveld, og se igjen i morgen."]]},
  {n:"Nytt tema! Hva ser folk på for tida? Jeg trenger noe til i kveld.", v:[
    ["En serie om folk som fikser gamle båter. Den er merkelig bra.",2,"Én ting, og hvorfor du liker den. Nå kan noen spørre om båter."],
    ["Altfor mye til å ramse opp!",1,"Sant for mange av oss. Velg bare én ting, så er det lettere å svare deg."],
    ["Skriv et langt svar, slett det, send ingenting",0,"Utkastet var sikkert bra. Én tittel holder. Trykk send før styret i hodet ditt får kalt inn til møte."]]}]},

{ nabo:11, t:"Du har pratet en god stund", sted:"Kjøkkenet til Ingeborg. Papegøyen halvsover.", tur:[
  {n:"Nå, hva har du drevet med i det siste? Papegøyen lurer også, tror jeg.", v:[
    ["Jeg har begynt å bake brød. De blir helt flate. Hva med deg?",2,"Én ting, én liten feil, og ballen tilbake. Nydelig start."],
    ["Å, litt av hvert.",1,"Lett å si, vanskelig å svare på. Plukk ut én ting, så har Ingeborg noe å spørre om."],
    ["Begynn da du var sju, for sammenhengens skyld",0,"Forhistorien frister! Begynn med i dag. Vil de vite mer, så spør de."]]},
  {n:"(Du begynte å snakke om brød. Det er seks minutter siden. Teen til Ingeborg er kald.)", v:[
    ["Oi, nå tok det helt av! Hva er nytt hos deg?",2,"Du merket det, lo og sendte ballen videre. Mer skal det ikke til før det er jevnt igjen."],
    ["«Ja ja. Det var brød, det.»",1,"God landing. Heng på et spørsmål, så er det Ingeborg sin tur."],
    ["Snakk fortere, så du kommer til slutten",0,"Det er vanskelig å stoppe når du nesten er framme. Kortversjonen og et spørsmål funker bedre."]]},
  {n:"Å, det var koselig, du lyste jo helt opp! Selv lærer jeg papegøyen å si hei.", v:[
    ["Hva sier den i stedet?",2,"Du gjettet at det lå en historie der, og ga den plass."],
    ["Så søtt.",1,"Snilt. Spør hvordan det går med timene også. Med en papegøye er det alltid noe nytt."],
    ["Det er faktisk akkurat som med surdeig.",0,"Hjernen din bygde en bru tilbake til brødet. Imponerende. Gi papegøyen to minutter først."]]},
  {n:"Den sier «månen har ingen lommer». Jeg forstår halvparten.", v:[
    ["Det der kommer jeg til å tenke på i hele natt.",2,"Du viste at du koste deg. Det slår et smart svar, og papegøyen tar det som skryt."],
    ["Ha ha, hæ?",1,"Ærlig reaksjon, og Ingeborg får le sammen med deg."],
    ["Papegøyer bare gjentar ting, vet du.",0,"Du kan ting, og det er kjempefint. Men dette var et morsomt øyeblikk. Fakta kan komme etterpå."]]},
  {n:"Samme tid neste uke? Papegøyen har mer på hjertet.", v:[
    ["Ja! Jeg tar med brød. Flatbrød.",2,"Du sa ja og gjorde det til ditt eget. Skriv det inn på mobilen før du er nede av trappa."],
    ["Kanskje, jeg må se litt.",1,"Ærlig, hvis du er usikker. Send melding når du vet det, så ingen går og lurer. Minst av alt papegøyen."],
    ["Er du sikker? Jeg pratet jo så mye i dag.",0,"Ingeborg ba deg akkurat tilbake. Der har du svaret på det du er redd for."]]}]},

{ nabo:6, t:"Hvordan går det, egentlig?", sted:"Fatima sitter på benken og strikker noe som ligner et telt.", tur:[
  {n:"Sett deg, sett deg. Det er plass under sokken. Hvordan går det?", v:[
    ["Litt tung uke, for å være ærlig.",2,"Sant, og lite. Fatima kan spørre mer eller bare flytte litt på garnet."],
    ["Bare bra, takk. Og du?",1,"Alltid lov. Du velger hvem som får den lange versjonen."],
    ["Fortell alt som har gått galt siden august",0,"Kanskje du virkelig trenger å få det ut. Begynn med én ting, og se om det er tid til mer."]]},
  {n:"Er det noe du vil prate om? Du trenger ikke.", v:[
    ["Jeg glemte en frist, og nå føler jeg meg dum.",2,"Hva som skjedde og hvordan det føles, på én linje. Det er lett å svare snilt på."],
    ["Bare sliten, tror jeg.",1,"Det er også ekte. Og du får lov til å stoppe der."],
    ["Nei da, det er ingenting.",0,"Fatima mente det. «Jeg orker ikke å snakke om det nå» er nesten like kort, og det er sant."]]},
  {n:"Jeg strikket en gang en genser med tre armer. Vil du ha råd, eller bare noen som hører på?", v:[
    ["Bare noen som hører på, takk.",2,"Du vet hva du trenger, og du sa det. Det hjelper den som prøver å hjelpe."],
    ["Vet ikke helt. Litt av begge deler?",1,"Godt nok! Dere finner ut av det underveis."],
    ["Du trenger ikke det. Andre har det verre.",0,"Omtenksomt, men det er ingen konkurranse. Fatima tilbød seg, og du har lov til å si ja."]]},
  {n:"(Du forteller om fristen. Fatima nikker og strikker en hel omgang.)", v:[
    ["Takk, det hjalp. Hva med deg, hvordan er din uke?",2,"Du fikk litt plass, og nå gir du litt. Det er sånn to folk blir bedre kjent."],
    ["Takk for at du hørte på.",1,"Varmt og mer enn nok. Du kan spørre om uka til Fatima en annen dag."],
    ["Unnskyld at jeg lesset alt dette over på deg.",0,"Du delte én ting, og du ble spurt. «Takk» passer bedre enn «unnskyld» her."]]}]}
],
/* 5 Exit and reconnect */
[
{ nabo:30, t:"Meldingen fra 11 dager siden", sted:"Synnøve skrev for 11 dager siden. Du leste det, smilte og glemte det.", tur:[
  {n:"Fant en ny benk til kartet mitt! Utsikt til en rasende and. Vil du se den?", v:[
    ["Ja! Er anda fortsatt rasende?",2,"Rett på det Synnøve skrev. Ingen ba om en rapport om de 11 dagene."],
    ["Beklager at jeg er så sen! Jeg vil veldig gjerne se benken.",1,"Varmt, og du fikk med et ja. Én kort unnskyldning er nok."],
    ["Dropp det. Elleve dager er for sent.",0,"Det føles sånn. Men en benk er en benk etter 11 dager også, og en sen melding er fortsatt hyggelig."]]},
  {n:"Du lever! Anda er fortsatt rasende. Jeg trodde ikke du var interessert.", v:[
    ["Jo! Jeg leste det, ble glad, og glemte å svare.",2,"Den sanne versjonen, og den er god. Nå vet Synnøve at det ikke var noe personlig."],
    ["Jo jo, det er jeg!",1,"Det oppklarer. Legg til «jeg glemte bare å svare», så er det ingenting igjen å lure på."],
    ["Du kunne jo ha sendt en påminnelse.",0,"Kanskje, men nå høres det ut som det var Synnøve sin feil. Bare si at du gjerne blir med."]]},
  {n:"Ha ha, kjenner den. Så, når passer det?", v:[
    ["Torsdag klokka fem?",2,"Tre ord, og dere har en avtale. Anda er varslet."],
    ["En gang i løpet av uka, kanskje?",1,"Det nærmer seg. Med en dag og et klokkeslett sparer dere 11 nye dager."],
    ["Jeg sjekker og gir deg beskjed!",0,"Du mener det. Men det var sånn de 11 dagene begynte. Velg en dag mens du er i gang."]]},
  {n:"Da sier vi torsdag klokka fem. Kommer du ikke, må jeg prate med anda.", v:[
    ["Avtale. Alarmen er på. Dytt på meg hvis jeg blir stille, det er helt greit.",2,"Du gjorde det lett å få tak i deg. Det er bedre enn å love at du aldri glemmer noe."],
    ["Supert, ses der!",1,"Fint. Sett på alarmen med en gang, så har du gjort deg selv en tjeneste."],
    ["Jeg glemmer det sikkert, jeg gjør alltid det.",0,"Kanskje en spøk, men det kan høres ut som du ikke bryr deg. «Jeg setter på en alarm» sier mer."]]}]},

{ nabo:27, t:"Å gå fra en fest", sted:"Fest hos Ragnhild. Ingen har bursdag, men det er kake.", tur:[
  {n:"(Det er høyt lydnivå, hodet er fullt, og du vil gjerne hjem.)", v:[
    ["Finn Ragnhild og si ha det",2,"Du merket det i tide. Går du mens det er hyggelig, er det lettere å komme neste gang."],
    ["Få deg fem minutter med frisk luft først",1,"Smart. Noen ganger er det alt du trenger. Hvis ikke, er det fortsatt helt greit å gå hjem."],
    ["Bli to timer til, så ingen synes du er kjedelig",0,"Folk husker at du kom. Nøyaktig når du gikk, er ganske tåkete neste morgen."]]},
  {n:"Der er du jo! Har du smakt på kaka? Den er helt ekte.", v:[
    ["Den var kjempegod. Jeg stikker hjem nå, tusen takk for meg!",2,"Noe fint, at du går, og takk. Hele oppskriften på ett åndedrag."],
    ["Ja! Jeg tror jeg må gå snart.",1,"Bra start. «Jeg går nå» er lettere for dere begge enn «snart»."],
    ["Si at noen venter på deg utenfor",0,"Du trenger ingen dekkhistorie. «Jeg er ferdig for i dag» er en helt god grunn."]]},
  {n:"Allerede? Men quizen begynner jo snart!", v:[
    ["Fristende! Men jeg er tom for batteri. Si fra hvem som vinner!",2,"Du sto for neiet ditt, og Ragnhild fikk en grunn til å sende deg en melding."],
    ["Ja, beklager. Neste gang!",1,"Tydelig og vennlig. Men du trenger ikke å beklage. Det er en quiz, ikke en rettssak."],
    ["Å. Ok, da blir jeg.",0,"Ragnhild var bare hyggelig, det var ingen ordre. Du kan droppe en quiz og fortsatt være godt likt."]]},
  {n:"Jeg vinner nok. Det er jeg som har laget spørsmålene. Ta med deg litt kake!", v:[
    ["Ja, gjerne! Ha det!",2,"Kake i hånda og ut døra. En feilfri sorti."],
    ["Nei, det går bra. Takk for i kveld!",1,"Også helt fint. Nei til kake er en hel setning, selv om den er sjelden."],
    ["Stå i døra og prat i 25 minutter til",0,"Den lange praten i døra tar oss alle. Du har sagt ha det, så la beina få bli med."]]},
  {n:"(Neste morgen.)", v:[
    ["Skriv: «Takk for i går! Vant du?»",2,"Ti sekunder, og Ragnhild vet at du hadde det fint. Det er sånn man blir bedt igjen."],
    ["Tenk «det var hyggelig», og gå i gang med dagen",1,"Fin måte å våkne på. Ragnhild vil gjerne høre det også, hvis du har ti sekunder."],
    ["Gå gjennom alt du sa, og let etter feil",0,"Hjerner elsker reprise. De andre gjestene er sikkert opptatt med sin egen."]]}]},

{ nabo:17, t:"Du glemte at dere hadde en avtale", sted:"Jonas står andpusten utenfor døra di med sykkelhjelm på.", tur:[
  {n:"Hei. Jeg ventet ved vannet i 40 minutter. Det var medvind og greier.", v:[
    ["Jeg glemte det. Jeg er skikkelig lei for at du sto der og ventet.",2,"Kort, sant og om Jonas. Det er sånn en god unnskyldning er laget."],
    ["Å nei! Unnskyld!",1,"Bra start. Si hva du er lei for, så lander det enda bedre."],
    ["Jeg har hatt en helt sjuk uke, du aner ikke.",0,"Sikkert sant. Men det var Jonas som ventet, så begynn der. Grunnen kan komme etterpå."]]},
  {n:"Jeg ble litt irritert, for å være ærlig.", v:[
    ["Ja, det hadde jeg også blitt.",2,"Du lot det være sant uten å forsvare deg. Nå kan det bli mindre."],
    ["Jeg skjønner det. Unnskyld igjen.",1,"Bra. Og nå kan du stoppe. To unnskyld er nok for én sykkeltur."],
    ["Jeg er en elendig venn. Jeg ødelegger alt.",0,"Det er en fæl følelse. Men nå må Jonas trøste deg. Du glemte én avtale, det er alt."]]},
  {n:"Ok. Takk. Hadde du egentlig lyst til å bli med?", v:[
    ["Ja! Jeg glemte dagen, ikke deg.",2,"Det er den delen som gjør mest vondt, og du ryddet opp i den."],
    ["Selvfølgelig hadde jeg det.",1,"Godt å høre. Si hva du gledet deg til, så er det lettere å tro på."],
    ["Jo da, men det var jo bare en sykkeltur.",0,"Du vil gjøre det mindre. For Jonas var det planen for hele dagen."]]},
  {n:"Bra. Jeg har fortsatt to brødskiver i matpakka. De har sett ting.", v:[
    ["Prøver vi igjen på søndag? Jeg legger det inn på mobilen mens du ser på.",2,"En ny dag, og noe som hjelper deg å huske. Bedre enn et stort løfte."],
    ["Jeg skal gjøre det godt igjen en gang!",1,"Snilt. Gjør «en gang» om til en dag og en ting, så har dere en plan."],
    ["Jeg lover at jeg aldri skal glemme noe igjen.",0,"Du mener det, men det løftet klarer ingen å holde. En alarm er et bedre løfte."]]}]},

{ nabo:31, t:"En gammel venn, helt ut av det blå", sted:"Mohamed. Dere var alltid sammen. Så ble det stille i fire år.", tur:[
  {n:"(Du står med mobilen i hånda. Navnet hans ligger der fortsatt.)", v:[
    ["«Hei, jeg kom til å tenke på deg. Hvordan går det?»",2,"Én linje, ingen stor grunn. Tips: skriv til en som er lett først, så er tomlene varme."],
    ["Gi et hjerte til et gammelt bilde av ham",1,"Et forsiktig bank på døra. Med noen ord blir det lettere for ham å åpne."],
    ["Skriv ni avsnitt om hvorfor du ble borte",0,"Han må lese alt det før han kan si hei. Hei kommer først."]]},
  {n:"WOW, er det virkelig deg? Jeg fant akkurat en nøkkel på loftet!", v:[
    ["Det er meg! Hva passer nøkkelen til?",2,"Rett på det gøye. De fire årene ble akkurat mye kortere."],
    ["Ja, det er meg. Lenge siden!",1,"Sant og vennlig. Spør om nøkkelen, så er dere i gang."],
    ["Unnskyld, unnskyld, jeg er verdens verste venn",0,"Nå må han trøste deg. Han ville snakke om en nøkkel."]]},
  {n:"Jeg har prøvd nøkkelen i alle dørene i blokka. Ingenting! Hvor har du vært hele denne tida?", v:[
    ["Livet ble litt mye, og jeg ble dårlig på å svare. Jeg har savnet dette.",2,"Sant, kort og ingen rettssak. Mer forklaring trengs ikke."],
    ["Å, du vet. Litt her og der.",1,"Lett, og det funker. Én ekte detalj gir ham noe å ta tak i."],
    ["Du skrev jo ikke du heller!",0,"Kanskje det. Men han førte ikke regnskap, og nå høres det ut som noen gjør det."]]},
  {n:"Samme her, egentlig. Vi burde finne på noe!", v:[
    ["Lørdag? Jeg tar med en hengelås, i tilfelle.",2,"«Burde» ble akkurat til lørdag. Det var det vanskeligste."],
    ["Ja! Snart, helt klart.",1,"«Snart» er hyggelig, men det står ikke i noen kalender. Si en dag."],
    ["Legg bort mobilen, og svar om fire nye år",0,"Sånt skjer med de beste. Send en tommel opp nå, og foreslå en dag i kveld."]]}]}
],
/* 6 Take up space */
[
{ nabo:10, t:"Å si nei uten å holde tale", sted:"Harpreet sitter fast i trappa. Det gjør sofaen også.", tur:[
  {n:"Perfekt timing! Kan du hjelpe meg å få opp denne på lørdag? Hele dagen, sikkert.", v:[
    ["Jeg kan ikke på lørdag. Men jeg heier på deg!",2,"Et tydelig nei med en varm slutt. Harpreet kan spørre noen andre med en gang."],
    ["Kan jeg gi deg beskjed i kveld?",1,"Smart hvis ja har det med å fly ut av seg selv. Sett på en alarm, så du faktisk svarer."],
    ["«Ja da!» mens magen sier nei",0,"Det kom et ja før du rakk å kjenne etter. «Jeg gir deg beskjed» gir deg litt tid."]]},
  {n:"Er du sikker? Sofaen gjør det meste av jobben.", v:[
    ["Helt sikker. Den dagen har jeg satt av til å gjøre ingenting.",2,"Hvile er en ordentlig grunn, og du pyntet ikke på den."],
    ["Ja, helt sikker. Beklager!",1,"Du sto på ditt, bra jobba. Å beklage er valgfritt."],
    ["Nja... ok, hvis du ikke finner noen andre.",0,"Et halvt ja er vanskelig å planlegge med, for dere begge. Et tydelig nei er snillere."]]},
  {n:"Helt greit. Vi har god tid, sofaen og jeg.", v:[
    ["Håper det går bra!",2,"Neiet har landet, og du kan la det ligge. Det er en kunst."],
    ["Jeg kan ta en halvtime på søndag?",1,"Raust! Bare kjenn etter at du har lyst, og at det ikke er den dårlige samvittigheten som snakker."],
    ["Kom med fire nye grunner til at du ikke kan",0,"Harpreet har allerede sagt at det er greit. Ikke flere bevis, saken er avsluttet."]]},
  {n:"Vi to er fortsatt venner, altså. Sofaen er en annen sak.", v:[
    ["Godt å høre. Hils sofaen.",2,"Du tok det for det det var, og holdt det lett. Vennskap: bra. Sofa: uavklart."],
    ["Puh. Bra.",1,"Ærlig, og litt morsomt. Mange kjenner akkurat det etter et nei."],
    ["Er du sikker på at du ikke er sur? Sånn helt sikker?",0,"Det er lett å bekymre seg for. Men Harpreet sa det akkurat, helt uoppfordret."]]}]},

{ nabo:18, t:"Spørre om å finne på noe igjen", sted:"Forrige uke så du og Samira på skyer. Det var fint.", tur:[
  {n:"(Du vil gjerne gjøre det igjen. Ingen av dere har skrevet siden.)", v:[
    ["«Det var gøy forrige uke. Flere skyer på søndag?»",2,"Det var fint, her er en dag. Lett å si ja til, lett å si nei til."],
    ["Send Samira et bilde av en fin sky",1,"Nydelig måte å si hei på. Legg til en dag, så blir det en plan."],
    ["Vent til Samira spør, så du ikke virker masete",0,"Kanskje Samira sitter og tenker det samme. Noen må ta det første steget."]]},
  {n:"Jeg vil gjerne se på flere! Men på søndag maler jeg en stor grå en. Den står stille for én gangs skyld.", v:[
    ["Tirsdag etter fem, da?",2,"Du hørte «jeg vil gjerne» og ga det en ny dag. Mer trengtes ikke."],
    ["Null stress, en annen gang!",1,"Avslappet og snilt. Si en dag også, for «en annen gang» har det med å bli borte."],
    ["Å. Ok, jeg skjønner.",0,"Det høres ut som du hørte «nei, aldri». Samira sa «jeg vil gjerne». Hold deg til den delen."]]},
  {n:"Tirsdag kan jeg! Kan Kacper bli med også? Det blir en del ståing på én fot.", v:[
    ["Klart! Hvilken fot?",2,"Plass til en til, og et godt spørsmål. Denne gjengen kommer til å gå langt."],
    ["Ja, det går fint.",1,"Bra. Vil du helst at det bare er dere to, er det også greit å si."],
    ["Så det er kjedelig med bare meg?",0,"Den tanken kommer fort. Men folk tar som regel med venner på ting de gleder seg til."]]},
  {n:"Det blir venstre fot. Men hva om himmelen er helt blå? Da har vi jo ingenting å se på.", v:[
    ["Da klager vi på det sammen.",2,"Skyene var aldri det viktigste. Du sier at planen står uansett."],
    ["Da finner vi på noe annet.",1,"God reserveplan. Si hva, som en tur eller noe å spise, så kan himmelen gjøre som den vil."],
    ["Kanskje vi bare skal droppe det, da?",0,"Samira er bekymret for himmelen, ikke på vei ut. Behold planen."]]}]},

{ nabo:35, t:"Å slippe til", sted:"Nabomøte om bakgården. Alle snakker i munnen på hverandre.", tur:[
  {n:"Så vi bærer ut den gamle benken, på én tur, og så...", v:[
    ["Rekk opp hånda og vent på en pause",2,"Nå vet de at du vil si noe, og ideen din krasjer ikke inn i setningen til noen andre."],
    ["Skriv ned ideen, så du ikke mister den",1,"Godt triks, nå kan du høre på i fred. Bare husk å si den før møtet er over."],
    ["Si det akkurat nå, før det blir borte",0,"Den trangen er ekte. Skriv ett ord på hånda, så er ideen der om et minutt også."]]},
  {n:"Jeg ser fire hender. Tre av dem er mine. Ja, du der?", v:[
    ["Hva om vi beholder benken og maler den?",2,"Én setning, rett på sak. Du trenger ikke mer enn det for å ta plass."],
    ["Dette er kanskje dumt, men kan vi ikke beholde benken?",1,"God idé! Den trenger ikke noe varselskilt foran seg."],
    ["Å, det var ingenting. Noen andre kan ta ordet.",0,"Nervene kom først. Men det var din tur, og én kort setning er mer enn nok."]]},
  {n:"(Noen overdøver deg. Nå handler alt om grus.)", v:[
    ["«Jeg var ikke helt ferdig. Behold benken, og mal den.»",2,"Rolig og tydelig. Du har lov til å fullføre setningen din, selv i nærheten av grus."],
    ["Si det til Åttar etter møtet",1,"Funker bra, og én person er lettere enn ti. Ideen din kommer fram likevel."],
    ["Bli stille, og kom aldri på møte igjen",0,"Det svir å bli overdøvet, og det var ikke greit. Ideen din var fortsatt god. Prøv en gang til."]]},
  {n:"Mal den! Det liker jeg. Jeg kan holde åtte pensler. Hvem blir med?", v:[
    ["Jeg! Lørdag klokka tolv?",2,"Du gikk fra idé til plan på fire ord."],
    ["Jeg kan hjelpe til, hvis dere trenger noen.",1,"Snilt. Åtte armer trenger deg kanskje ikke, men de vil gjerne ha deg med. Bare si «jeg blir med»."],
    ["Ta på deg hele jobben helt alene",0,"Gnisten er god! Men Åttar tilbød akkurat åtte armer. Del på jobben."]]}]},

{ nabo:45, t:"Kanskje er ikke nei", sted:"Du har spurt Anjali om å bli med på loppemarked på søndag.", tur:[
  {n:"Åh, kanskje! Det kommer an på vaflene.", v:[
    ["Jeg drar klokka tolv uansett. Heng deg på hvis du kan.",2,"Planen din står, og hun får en åpen dør. Ingen må vente på noen."],
    ["Kult, bare si fra!",1,"Avslappet. Gi henne et klokkeslett også, så har hun noe å si ja til."],
    ["Nei, bare glem det.",0,"Hun sa kanskje, og du hørte nei. La kanskje få være kanskje."]]},
  {n:"(Lørdag kveld. Hun har ikke sagt noe.)", v:[
    ["«Loppemarked i morgen klokka tolv. Er du fortsatt med?»",2,"Én påminnelse er en tjeneste. Noen har planene sine liggende i vaffeljernet."],
    ["«Blir du med i morgen eller ikke?»",1,"Tydelig, i hvert fall. Med en mykere start er det lettere for henne å si ja."],
    ["Send fem spørsmålstegn",0,"Det klør å vente, ingen tvil om det. Én vennlig linje gjør mer enn fem sånne."]]},
  {n:"Å nei, jeg trodde det var neste helg! Det er vaffelrøre overalt.", v:[
    ["Ha ha! Neste søndag, da?",2,"Du tok det som en misforståelse, og det var det. Ny dag, samme plan."],
    ["Null stress. Kos deg med røra!",1,"Snilt. Vil du fortsatt ha henne med, så sleng på en ny dag."],
    ["Det er alltid sånn med deg.",0,"Det svei, og det er helt forståelig. Men hun blandet dagene. Hun sa ikke nei til deg."]]},
  {n:"Neste søndag. Jeg skriver det på hånda. Drar du likevel i morgen?", v:[
    ["Ja. Jeg sender deg et bilde av det rareste jeg finner.",2,"Du drar uansett, og hun får være litt med. God søndag for dere begge."],
    ["Kanskje. Jeg får se hva jeg orker.",1,"Helt lov. Og nå vet du hva hennes kanskje betydde også."],
    ["Nei, det er ikke noe vits uten deg",0,"Smigrende, men mye å legge på én vaffelsteker. Loppemarkedet er ditt også."]]}]}
]
];

/* Thoughts that show up before, during and after social things. tanke = the thought, snu = a likelier reading, prov = one tiny thing to do */
const TANKER = [
/* before */
{tanke:"De kommer til å se at jeg er nervøs med en gang.", snu:"Kanskje de er nervøse selv, og håper at du ikke ser det. Nerver kjennes som regel sterkere enn de ser ut.", prov:"Finn én ting i rommet å være nysgjerrig på."},
{tanke:"Jeg har ikke noe interessant å si.", snu:"Du trenger ikke stille med et show. Folk liker gjerne den som spør om én ting til.", prov:"Ha en klar: «Hva har vært det beste med uka di?»"},
{tanke:"Det har gått to år. Det blir rart å skrive nå.", snu:"Mange har det sånn med gamle venner. Det er sjelden dumt å høre fra noen som tenkte på deg.", prov:"Send: «Jeg kom til å tenke på deg. Hvordan går det?»"},
{tanke:"De inviterte meg bare for å være høflige.", snu:"Kan være, men å invitere folk er en jobb. De fleste gjør det bare for folk de har lyst til å treffe.", prov:"Si ja til én time. Etter det kan du gå."},
{tanke:"Hva om jeg ikke kjenner noen der?", snu:"Da er du i samme båt som den som står ved potetgullet.", prov:"Planlegg én setning: «Hei, hvordan kjenner du de andre?»"},
{tanke:"Jeg må øve på telefonsamtalen først.", snu:"Du trenger én setning. Den som svarer, gjør dette hele dagen og styrer resten.", prov:"Skriv ned hvorfor du ringer. Les det høyt. Ring."},
{tanke:"Sier jeg nei, blir de såret.", snu:"Folk tåler som regel et nei bedre enn vi frykter. Og de vil heller ha et nei enn et kanskje som smelter bort.", prov:"Prøv: «Jeg kan ikke denne gangen, men takk for at du spør!»"},
{tanke:"Jeg er for sliten til å være gøy.", snu:"Du er invitert, ikke booket. Slitne folk er velkomne i de fleste stuer.", prov:"Si det i døra: «Jeg har lite batteri, men det er godt å være her.»"},
{tanke:"Jeg er sen. Da kan jeg like godt droppe det.", snu:"Tjue minutter for sent er en liten ting. Det er når du ikke kommer, at folk lurer.", prov:"Skriv: «Litt sen, er der ti over.» Så går du."},
{tanke:"Jeg må ha den perfekte åpningsreplikken.", snu:"Ingen husker åpningsreplikker. De husker at noen kom bort.", prov:"Si hei, og nevn én ting dere begge kan se."},
/* during */
{tanke:"Det ble stille. Jeg ødela praten.", snu:"Det må to til for å lage en stillhet. Som regel er det én som tenker og én som tygger.", prov:"Ta ett åndedrag, og spør om noe de sa tidligere."},
{tanke:"Jeg avbrøt. Nå tror de at jeg ikke bryr meg.", snu:"Folk avbryter ofte fordi de er interessert. Gir du ordet tilbake, skjønner de det.", prov:"Si: «Sorry, hva var det du skulle si?» Så venter du."},
{tanke:"Jeg har falt av, og nå er det for sent å spørre.", snu:"Det er ikke for sent. Det blir kleinere hvis de spør hva du mener om saken.", prov:"Si: «Jeg falt av der. Hva skjedde etter bussen?»"},
{tanke:"Jeg husker ikke navnet. Jeg er helt håpløs.", snu:"Nesten alle glemmer navn. Spør du, viser det at du gjerne vil vite det.", prov:"Si: «Hva var det du het igjen?» Så bruker du navnet én gang."},
{tanke:"De så på mobilen. Jeg er kjedelig.", snu:"Mobiler surrer, og hender lystrer. Det kan være en melding, klokka eller ingenting.", prov:"Ta en liten pause. Ser de opp igjen, fortsetter du."},
{tanke:"Jeg snakker for mye.", snu:"Kan hende. Det er også det letteste i verden å fikse, og du merket det akkurat selv.", prov:"Fullfør setningen, og spør: «Hva med deg?»"},
{tanke:"Alle her kjenner hverandre, bortsett fra meg.", snu:"Det ser sånn ut fra kanten. På nært hold er det alltid noen som er følget til fetteren til noen.", prov:"Finn en annen som også står alene, og si hei."},
{tanke:"De ser irriterte ut. Det må være meg.", snu:"Ansikter er dårlige på å forklare seg. Sulten, trøtt og for trange sko ser helt likt ut.", prov:"Er det viktig for deg, så spør én gang: «Lang dag?»"},
{tanke:"Vitsen min døde. Jeg bør flytte ut i skogen.", snu:"Det dør vitser hver dag. To sekunder senere tenker folk på lunsj igjen.", prov:"Si «ja ja, der døde den», og gå videre."},
{tanke:"Jeg fikk et kompliment. De mente det sikkert ikke.", snu:"Det er slitsomt å finne på et kompliment. Å holde munn er gratis. Så det slapp nok ut fordi det er sant.", prov:"Si «takk». Stopp der, selv om det klør."},
{tanke:"Jeg kan ikke gå nå, det er uhøflig.", snu:"Kanskje de også lurer på hvordan de skal runde av. Samtaler varer ofte lenger enn noen egentlig ville.", prov:"Si: «Dette var hyggelig, nå må jeg løpe!» Så går du."},
{tanke:"Jeg skjønner ikke hva alle ler av.", snu:"Sikkert en gammel vits med lang forhistorie. Du gikk glipp av den episoden, og folk elsker å gi et sammendrag.", prov:"Spør den ved siden av deg: «Hva er historien der?»"},
{tanke:"Jeg fikk helt jernteppe da de spurte meg om noe.", snu:"Et jernteppe er bare en pause uten skilt. Så heng opp skiltet.", prov:"Si: «Godt spørsmål, gi meg et sekund.»"},
{tanke:"Jeg må si det nå, ellers glemmer jeg det.", snu:"Kanskje du glemmer det. Men gode ideer kommer ofte tilbake, og folk liker å få snakke ut.", prov:"Skriv ned ett ord. Så hører du på til slutten."},
/* after */
{tanke:"Det tok fire timer før jeg fikk svar. De hater meg.", snu:"Fire timer er et møte, en lur og en mobil på avveie. Du har sikkert gjort det selv, uten å hate noen.", prov:"Legg mobilen i et annet rom i en halvtime."},
{tanke:"De svarte «ok». Bare «ok».", snu:"For noen er «ok» et kjærlighetsbrev til effektiviteten. Tekst har ingen tone, så hjernen din legger på en.", prov:"Bla opp. Pleier de å skrive kort?"},
{tanke:"Jeg sa noe dumt, og de kommer til å huske det for alltid.", snu:"Det er du som ser reprisen. De har nok byttet kanal for lenge siden.", prov:"Nevn én dum ting noen andre sa forrige uke. Vanskelig, ikke sant?"},
{tanke:"Jeg fortalte altfor mye.", snu:"Det føles større på vei hjem. Mange liker å få den ekte versjonen en gang iblant.", prov:"Neste gang dere møtes, begynn med et spørsmål om dem."},
{tanke:"Jeg glemte å svare, og nå har det gått flere uker.", snu:"For deg er det et fjell. For dem er det en hyggelig melding som dukker opp på en tirsdag.", prov:"Svar på det de skrev. Én linje. Send den før du begynner å pusse på den."},
{tanke:"De sa nei. De vil ikke være venner med meg.", snu:"De sa nei til torsdag. Torsdag har alltid vært vanskelig.", prov:"Foreslå én annen dag. Etter det er ballen hos dem."},
{tanke:"Jeg var for mye i dag.", snu:"Kanskje du var mye i dag. Noen blir slitne av det, og noen gleder seg til det hele uka.", prov:"Skriv ned ett øyeblikk da noen smilte eller lo."},
{tanke:"De møttes uten meg. Jeg er ute av gjengen.", snu:"Det kan svi, selv om ingen mente det vondt. Ofte er det bare de to som tilfeldigvis skrev sammen.", prov:"Foreslå noe selv: en dag, en ting, én person."},
{tanke:"De var så stille mot meg i dag. Jeg har gjort noe galt.", snu:"Kanskje de sov dårlig eller fikk en regning. Du ser ansiktet, ikke hele dagen deres.", prov:"Skriv: «Du virket litt stille. Går det bra?» Én gang er nok."},
{tanke:"Jeg glemte avtalen vår. Det blir jeg aldri tilgitt for.", snu:"Den som blir glemt, lurer ofte på om de betyr noe for deg. Det kan du svare på i dag.", prov:"Si: «Jeg glemte det, og jeg er lei for at du måtte vente.» Foreslå en ny dag."},
{tanke:"Det er alltid jeg som skriver først.", snu:"Noen skriver aldri først, men blir glade hver gang du gjør det. Andre har latt det skli ut. Verdt å sjekke.", prov:"Spør: «Kan du velge dag neste gang?» Se hva som skjer."},
{tanke:"Jeg sa ikke et ord i hele kveld. For en fiasko.", snu:"En gjeng der alle snakker, er bare bråk. Noen må være den som fikk med seg alt.", prov:"Skriv til en av dem om noe de sa."},
{tanke:"Jeg virket så klein. De kan ikke ha likt meg.", snu:"I studier tipper folk ofte for lavt her. Den indre kritikeren din satt på første rad, men så ikke best.", prov:"Finn ett tegn på at det gikk greit. Et spørsmål de stilte, teller."},
/* here the thought may be right */
{tanke:"De gjør narr av meg, og jeg er den eneste som ikke ler.", snu:"Da er det ikke mye til spøk. Gjør det vondt, så teller det, selv om de sier at de bare tuller.", prov:"Si: «Jeg liker ikke det der. Slutt.» Og fortell det til noen du stoler på."},
{tanke:"De tar bare kontakt når de trenger noe.", snu:"Du kan ha rett. Har det vært sånn lenge, er du ikke vanskelig fordi du merker det.", prov:"Si nei til den neste tjenesten, og se om de fortsatt vil finne på noe."},
{tanke:"De er greie når vi er alene, og slemme når andre er der.", snu:"Du innbiller deg ikke et mønster du ser igjen og igjen. Du fortjener den greie versjonen begge steder.", prov:"Fortell noen du stoler på hva som skjedde, med ett eksempel."}
];
