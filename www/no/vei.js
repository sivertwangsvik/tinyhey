/* The path: six skills. laer = short cards, ov = practice with a neighbor, opp = missions. Score 2 great, 1 fine, 0 ends the chat */
const VEIEN = [
{ navn:"Si hei", mal:"Si hei uten å ha et ti minutters møte i hodet først.", nabo:34, hvis:"Fikk du ikke svar? De hørte deg nok ikke. Bare gå videre. Du sa hei, og det var jobben.",
  laer:[
    {t:"Se, smil, si hei", b:"Rekkefølgen er viktig. Se opp først, så rekker folk å skjønne at det er dem du mener.", e:"Hei!"},
    {t:"Høyere enn du tror", b:"Når du er nervøs, blir stemmen lav. Sikt på ørene deres, ikke på dine egne sko."},
    {t:"Se på dem, ikke på deg selv", b:"Legg merke til én ting: fargen på jakka, eller om de smiler. Da får du noe annet å gjøre enn å gi deg selv karakter."},
    {t:"Og så er du ferdig", b:"Et hei trenger ikke bli en samtale. Gå videre. Det er sånn folk blir kjente fjes."}],
  ov:{sted:"Du møter Kjell i oppgangen.", tur:[
    {n:"(Kjell kommer ned trappa med en verktøykasse.)", v:[["Se opp og si hei",2,"Han ser at det er ham du mener. Det er hele kunsten."],["Se i mobilen til han har gått",0,"Trygt valg. Kjell merket ingenting."],["Si hei ned i skjerfet",1,"Poeng for at du sa det. Se opp samtidig, så hører han det også."]]},
    {n:"Hei, hei! Kaldt ute i dag.", v:[["Iskaldt. Ha en fin dag!",2,"Kort, hyggelig, ferdig. Mer trengs ikke i en trapp."],["Jepp.",1,"Helt greit. Et «ha det» til slutt gjør det litt varmere."],["Unnskyld!",0,"Du har ikke gjort noe galt. «Ja, brr» holder lenge."]]},
    {n:"Vi ses!", v:[["Ha det!",2,"Der. Neste gang er dere to som pleier å hilse."],["Vink og gå",2,"Et vink teller like mye."],["Løp",0,"Raskt, i hvert fall. Prøv vanlig fart neste gang."]]}]},
  opp:["h04","h05","b01","b02","b03","b04","b05","j01","j02","j03","u01","u02","u03","u04","u05","s01","s02","s05"] },
{ navn:"Start en prat", mal:"Start en prat med noe dere begge ser.", nabo:42, hvis:"Kort svar? Da er de opptatt eller slitne. Si «ha en fin dag» og gå. Starten din var bra.",
  laer:[
    {t:"Bruk det dere begge ser", b:"Du trenger ingen smart replikk. Pek på noe som er der: køen, været, hunden, maten.", e:"Lang kø i dag, gitt."},
    {t:"Spør om noe lett", b:"Når folk kan svare uten å tenke, er det lett å si ja til en prat.", e:"Vet du om denne er god?"},
    {t:"Skryt av noe de har valgt selv", b:"Lua, veska, boka. Ikke kroppen. Folk vet hva de skal svare når det er noe de har plukket ut.", e:"Den lua var fin."},
    {t:"Tell til tre og gå", b:"Jo lenger du venter, jo flere unnskyldninger dukker opp. Tell ned, og snakk på «nå»."}],
  ov:{sted:"Per Olav står ved porten med en hund.", tur:[
    {n:"(Hunden snuser på skoen din.)", v:[["Hei! Hva heter hunden?",2,"Lett å svare på, og hundefolk prater gjerne hele dagen."],["Fin hund.",1,"God start. Heng på et spørsmål, så er ballen hos ham."],["Si ingenting og vent",0,"Da må han gjøre hele jobben. Ett ord om hunden er nok."]]},
    {n:"Dette er Bamse. Hun bestemmer det meste her.", v:[["Ha ha! Hva bestemmer hun over?",2,"Du brukte det han nettopp sa. Da merker folk at du hører etter."],["Ok.",0,"Og der stoppet det. Plukk ett ord han sa, og spør om det."],["Jeg er mer et kattemenneske.",1,"Ærlig, og det kan bli gøy. Spør litt om Bamse først."]]},
    {n:"Hvilken vei vi går. Jeg er bare støtteapparatet.", v:[["God tur til dere begge!",2,"Fin avslutning. Kort og varm."],["Går dere langt, da?",2,"Praten lever, og du styrer."],["Gå uten å si noe",0,"Et lite «ha det» gjør det lettere neste gang."]]}]},
  opp:["h01","h02","h03","b06","b07","b08","b09","b11","j05","j08","u06","u07","u08","u09","u10","s04","s10"] },
{ navn:"Hold praten i gang", mal:"Vit hva du skal si når det blir stille.", nabo:4, hvis:"Falt du av? Si «vent, jeg mistet tråden, ta det igjen». Mye bedre enn å nikke og håpe.",
  laer:[
    {t:"Plukk ett ord og spør om det", b:"Hør etter ett ord som er litt interessant. Spør om akkurat det. Mer trenger du ikke forberede.", e:"– Jeg var på hytta. – Hvor er hytta?"},
    {t:"Ett spørsmål til før din historie", b:"Når noen sier noe du kjenner deg igjen i, er det fristende å hoppe rett til din versjon. Still ett spørsmål først. Så er det din tur."},
    {t:"Avbrøt du? Gi ordet tilbake", b:"Det skjer. Si det kort og gå videre. Ingen unnskyldningstale.", e:"Oi, nå avbrøt jeg deg. Hva skulle du si?"},
    {t:"Stillhet er lov", b:"To sekunder kjennes som ti. Pust, se deg rundt, og ta tak i noe dere var innom i sted.", e:"Du nevnte jobb i sted. Hva jobber du med?"}],
  ov:{sted:"Linh vanner planten sin i vinduet.", tur:[
    {n:"Hei! Jeg har akkurat fått ny jobb.", v:[["Så gøy! Hva skal du gjøre?",2,"Du plukket ordet «jobb» og spurte om det. Akkurat sånn."],["Jeg hater jobben min.",0,"Nå handler det om deg før hun er ferdig. Spør én gang først."],["Gratulerer!",1,"Varmt. Heng på et spørsmål, så får hun fortelle."]]},
    {n:"Jeg skal jobbe på et gartneri. Roger er kjempestolt.", v:[["Vent, hvem er Roger?",2,"Hun la ut en krok, og du bet på."],["Planter dør alltid hos meg.",1,"Morsomt og ærlig. Be henne om råd rett etterpå."],["Nikk uten å ha hørt det siste",0,"Prøv: «Jeg falt av. Hvem er stolt?» Helt vanlig å si."]]},
    {n:"Det er planten min. Han er fire år.", v:[["Hvordan har du holdt liv i ham så lenge?",2,"Nå får hun snakke om noe hun kan. Det elsker folk."],["Fire år! Min varte i fire dager.",2,"Du delte litt og holdt deg til temaet. Fin balanse."],["Kan vi snakke om noe annet?",0,"Litt brått. Bruk en bro: «Apropos jobb …»"]]}]},
  opp:["h07","j04","j06","j07","j10","j15","s06","s07","s09","s12","s15"] },
{ navn:"Fortell om deg selv", mal:"Fortell folk én ting om deg selv.", nabo:15, hvis:"Sa du for mye? «Nå snakket jeg mye, hva med deg?» Så er dere skuls.",
  laer:[
    {t:"Én ting, så ballen tilbake", b:"Fortell én ting om deg selv, og spør om det samme. Da blir praten verken et avhør eller en monolog.", e:"Jeg er helt hekta på sjakk for tida. Hva er du hekta på?"},
    {t:"Start med det lette", b:"Begynn med noe du liker, har sett eller har gjort. Det dypere kan vente til dere kjenner hverandre."},
    {t:"Entusiasme er en styrke", b:"Folk husker den som lyste opp. Merker du at du har holdt på en stund, så rund av med et spørsmål."},
    {t:"Tabbene er det beste", b:"En liten historie om noe som gikk galt, er lettere å svare på enn noe imponerende.", e:"Jeg tok feil buss i dag. To ganger."}],
  ov:{sted:"Rolf fisker fra balkongen under din.", tur:[
    {n:"God kveld! Hva driver du med for tida?", v:[["Prøver å lære gitar. Det låter grusomt. Hva med deg?",2,"Én ting, litt humor, ballen tilbake."],["Ikke noe spesielt.",0,"Det lukker døra. En liten ting holder: en serie, en matrett."],["Litt av hvert, egentlig.",1,"Velg én av de tingene, så har han noe å spørre om."]]},
    {n:"Gitar! Hva spiller du?", v:[["Tre grep. Men jeg spiller dem høyt.",2,"Ærlig og morsomt. Han slipper å bli imponert, og det er behagelig."],["Forklar gitarer i ti minutter",0,"Gleden er fin. Gi ham en smakebit, og se om han vil ha mer."],["Du hadde ikke kjent det igjen.",1,"Morsomt, men litt lukket. Legg til hva du drømmer om å spille."]]},
    {n:"Jeg har fisket her i tre år. Fått én vott.", v:[["Ha ha! Hva slags vott?",2,"Du ga historien hans plass. Nå deler dere begge to."],["Det er ikke noe bra sted å fiske.",0,"Kanskje sant, men han ville ha en latter, ikke et råd."],["Da ligger vi omtrent likt an.",2,"Du koblet historien hans til din. Det er sånn folk blir kjent."]]}]},
  opp:["h08","h09","h10","b10","b12","b15","j09","u11","s13"] },
{ navn:"Si ha det, hold kontakten", mal:"Gå fra en prat uten å rømme, og finn tilbake til folk.", nabo:45, hvis:"Ikke noe svar? Meldingen kan ha druknet i innboksen. Du kan sende én til om en uke eller to. Så er det deres tur.",
  laer:[
    {t:"Noe fint, grunn, ha det", b:"Si noe fint, si at du må gå, og gå. Du trenger ingen avansert unnskyldning.", e:"Så hyggelig å prate med deg! Jeg må løpe. Ha det!"},
    {t:"Gå mens det er hyggelig", b:"Du trenger ikke bli til batteriet er flatt. Korte prater er lettere å gjenta."},
    {t:"Glemte du å svare? Bare svar", b:"Hopp over forklaringen. Svar på det de skrev, som om det var i går.", e:"Ja! Hvordan gikk flyttingen?"},
    {t:"Skriv ned én ting de sa", b:"Legg det i et notat med en gang: «Anjali, eksamen fredag». Så har du et spørsmål klart neste gang.", e:"Hvordan gikk eksamen?"}],
  ov:{sted:"Du har pratet med Anjali på trappa i ti minutter.", tur:[
    {n:"… og så brente jeg den tredje vaffelen også.", v:[["Ha ha! Jeg må inn, men dette var gøy.",2,"Du lo, rundet av og var hyggelig. Ti sekunder."],["Se på klokka og håp at hun tar hintet",0,"Hint er vanskelige å lese. Én setning er snillere mot dere begge."],["Jeg må gå.",1,"Klart og greit. «Hyggelig å prate» foran gjør det mykere."]]},
    {n:"I like måte! Jeg har eksamen på fredag, forresten.", v:[["Lykke til! Jeg spør deg hvordan det gikk.",2,"Nå har dere en grunn til å snakke sammen igjen."],["Lykke til!",2,"Fint. Skriv det ned, så husker du å spørre på lørdag."],["Æsj, eksamen er det verste.",1,"Medfølelse er bra. Et «lykke til» hjelper henne mer."]]},
    {n:"(Lørdag. Du kommer på eksamenen hennes.)", v:[["Send: «Hvordan gikk det i går?»",2,"Du husket det. Det er sånn folk blir venner."],["La være, det er litt rart",0,"De fleste undervurderer hvor glade folk blir for å bli husket."],["Vent til du tilfeldigvis møter henne",1,"Funker, men meldingen tar ti sekunder nå."]]}]},
  opp:["h06","h11","h13","h15","b14","s03","s08","s14"] },
{ navn:"Inviter og bli med", mal:"Inviter, bli med, og si noe når flere hører på.", nabo:16, hvis:"Et nei gjelder den dagen eller den planen. Si «null stress, en annen gang», og spør noen andre også.",
  laer:[
    {t:"Inviter med tid og sted", b:"«Vi burde finne på noe» blir det sjelden noe av. En dag og en ting er lett å svare på.", e:"Gåtur på torsdag, rundt fem?"},
    {t:"Gjør det lett å si nei", b:"Legg inn en utvei. Da føler ingen seg fanget.", e:"Helt greit om det ikke passer."},
    {t:"Inn i en gruppe: lytt først", b:"Still deg ved siden av, smil, lytt i ti sekunder. Så sier du noe om det de allerede snakker om.", e:"Snakker dere om den nye sesongen?"},
    {t:"Samme folk, mange ganger", b:"Vennskap kommer av timer sammen. Et kurs, et lag eller en fast kaffe i uka gjør jobben for deg."}],
  ov:{sted:"Thuy har bakt altfor mange boller.", tur:[
    {n:"(Thuy og to naboer står og prater i gangen.)", v:[["Gå bort, smil, lytt litt",2,"Du er allerede med. Ordene kan komme senere."],["Bryt inn med noe helt annet",0,"God energi. Vent ti sekunder, så lander det bedre."],["Gå forbi og angre hele kvelden",0,"Kjent følelse. Neste gang: bare stopp i ti sekunder."]]},
    {n:"Hei! Vi snakker om hva vi skal gjøre i helga.", v:[["Jeg har lyst på en tur lørdag. Noen som blir med?",2,"Dag og plan i én setning. Lett å svare på."],["Vi burde finne på noe en gang!",1,"Godt ment. Legg på en dag, så kan det faktisk bli noe av."],["Ingenting, som vanlig.",0,"Kanskje sant. Prøv: «Ingenting ennå. Hva med dere?»"]]},
    {n:"Lørdag er litt vanskelig for meg, dessverre.", v:[["Null stress! Søndag, eller en annen uke?",2,"Du tok neiet med ro og lot døra stå åpen."],["Greit.",1,"Helt i orden. Ett forslag til viser at du mente det."],["Glem det, dum idé.",0,"Hun sa nei til lørdag, ikke til deg."]]}]},
  opp:["h12","h14","b13","j11","j12","j13","j14","u12","u13","u14","u15","s11"] }
];
/* Four steps per mission. A star means: show the example lines here. */
const OPPSTEG = Object.fromEntries(`
h01|Velg den første du kommer på|*Skriv hei, og kanskje én setning til|Trykk send før du leser det om igjen|Legg bort mobilen. Svaret kommer når det kommer.
h02|Gå til nærmeste vindu|Ta ett bilde. Det første er godt nok.|*Velg en venn og skriv én linje|Trykk send
h03|Åpne en chat med noen du liker|*Hold inne mikrofonen og snakk i ti sekunder|Slipp og send uten å høre på den|Ferdig. De hører at det er deg.
h04|Åpne meldingene dine|Finn en du har lest, men aldri svart på|*Reager på den|Lukk appen. Den er ikke gjeld lenger.
h05|Still deg foran speilet|Se deg selv i øynene og smil litt|*Si det høyt|Én gang til, litt høyere
h06|Finn den eldste meldingen du fortsatt vil svare på|Les hva det faktisk står|*Svar på det, uten å si unnskyld|Trykk send
h07|Velg en du ikke har snakket med på en stund|*Spør hva de ser på eller hører på|Når du får svar, spør hva som er bra med det|Skriv tittelen i et notat, så husker du den
h08|Tenk på det du har brukt mest tid på denne uka|*Fortell om det med to setninger|Spør hva de er opptatt av|Vil de høre mer, så spør de. Da er det fritt fram.
h09|Tenk på noe dere to har ledd av|*Skriv det ned slik du husker det|Trykk send|Kommer det et minne tilbake, har du en prat i gang
h10|Tenk på én ting noen har gjort for deg|Husk hva det førte til|*Si takk, og nevn akkurat den tingen|Trykk send
h11|Velg en du pleier å skrive til|Bestem deg for den første setningen|*Ring. Si med en gang hvorfor du ringer.|Si «det var alt, godt å høre deg» når du vil legge på
h12|Velg én dag og ett klokkeslett|Velg hvor dere skal gå|*Send invitasjonen med begge deler|Blir det nei: «Null stress, en annen dag»
h13|Finn en du har sagt «snart» til|Åpne kalenderen og velg én dag|*Foreslå den dagen|Blir det ja, legg det inn med en gang
h14|Åpne gruppa som har sovnet|*Skriv noe som er lett å svare på|Trykk send og lukk appen|Når den første svarer, svar tilbake
h15|Send et hei til to du allerede prater med|Finn den gamle vennen i kontaktlista|*Skriv at du kom til å tenke på dem|Trykk send. Du trenger ikke forklare pausen.
b01|Legg bort mobilen før det er din tur|Se på den som sitter i kassa|*Si hei|Betal som vanlig. Det var alt.
b02|Betal og ta posen|Se opp én gang til|*Si det|Gå
b03|Se om noen har færre varer enn deg|Få øyekontakt|*Vink dem fram|Legg merke til hva de svarer
b04|Se opp fra hylla|Møt blikket et øyeblikk|*Nikk eller si noe kort|Finn varen din og gå videre
b05|Kast et blikk over skulderen på vei ut|Hold døra|*Si noe kort hvis du vil|Gå videre når de har tak i den
b06|Finn to ting på menyen du kan tenke deg|*Spør hva de selv ville valgt|Hør på svaret, og spør gjerne hvorfor|Ta det du har lyst på, og si takk
b07|Bestem deg for hva du leter etter|Finn en ansatt som ikke er midt i noe|*Spør hvor det står|Si takk og gå dit
b08|Se etter noe du faktisk liker|*Si det med en gang, og kort|Får du svar, spør hvor den er fra|Snu deg tilbake til køen. Ferdig.
b09|Ta tingen i hånda|*Spør om de har prøvd den|Hør på svaret|Si takk for tipset, uansett hva du velger
b10|Tenk på det du glemte|*Si det høyt i kassa|Le litt hvis du får svar|Gå og hent det, eller la det være
b11|Legg bort mobilen|Finn noe dere begge venter på|*Si noe om det|Når kaffen din er klar: «Ha en fin dag!»
b12|Velg et sted der de kjenner igjen fjeset ditt|Vent til det er rolig|*Si navnet ditt, og spør hva de heter|Skriv navnet i et notat på vei ut
b13|Se etter et bord med en ledig stol|Få øyekontakt før du setter deg|*Spør om det er ledig|Vil du prate? Spør om noe på bordet. Hvis ikke, bare sitt der.
b14|Tenk på hva du fikk hjelp med|Spør etter sjefen eller den som har ansvaret|*Si det med én setning|Si ha det og gå
b15|Tenk på en bok, serie eller film du likte|*Si det, og be om et forslag|Spør hva de liker med den|Ta et bilde av boka. Du trenger ikke kjøpe den.
j01|Ta ut øreproppene før du går inn|Se etter den første du møter|*Si hei|Gå videre til plassen din
j02|Tenk på en du vanligvis bare nikker til|Finn ut navnet hvis du er usikker|*Si hei med navnet|Gå videre
j03|Pakk sekken|Stopp i døra|*Si det til hele rommet|Gå. Du trenger ikke vente på svar.
j04|Hør etter noe du er enig i|Vent til de er ferdige|*Si det høyt|Hvis du vil: be dem si mer
j05|Se etter en ledig plass ved siden av noen|*Spør, eller nikk mot stolen|Sett deg|Du trenger ikke prate. Å sitte der er nok.
j06|Merk at du falt av|Vent på en liten pause|*Bare si det|Gjenta det viktigste med egne ord
j07|Velg en som ikke er midt i noe|*Spør hva de jobber med|Plukk ett ord fra svaret og spør om det|Si «lykke til med det» når du går
j08|Se på det de har laget|Finn én detalj du liker|*Si hva det er, og hvorfor|La dem svare. Mer trenger du ikke.
j09|Skriv ned hva du står fast på, i én setning|Velg en som kan ha gjort det før|*Spør om de har to minutter|Si takk, og fortell senere om det funket
j10|Tenk på noe de nevnte sist|*Spør hvordan det gikk|Hør hele svaret før du sier noe|Skriv ned det nye. Det er neste spørsmål.
j11|Velg en person og en dag|Spør litt før lunsj, ikke midt i den|*Spør om dere skal spise sammen|Ha ett spørsmål klart: «Hva gjorde du i helga?»
j12|Skriv ned én ting du kan si|Si det tidlig, så slipper du å grue deg|*Si det du skrev|Pust ut. Du trenger ikke si mer.
j13|Velg noe dere begge må gjøre|*Foreslå en halvtime og et sted|Si hva hver av dere skal jobbe med|Når tida er ute, spør hvordan det gikk
j14|Gå bort og still deg ved siden av|Lytt i ti sekunder|*Si noe om det de snakker om|Når du vil gå: «Vi snakkes!»
j15|Finn den som er ny|*Spør hvordan det har vært så langt|Spør om det er noe de lurer på|Fortell hvor du sitter
u01|Se opp når du hører noen|*Si hei|Legg merke til én ting, for eksempel jakka|Gå videre
u02|Gjør deg klar før du skal av|Se mot sjåføren|*Si takk|Hopp av
u03|Se opp når de er noen meter unna|Få øyekontakt|*Si hei|Gå videre
u04|Se på hunden først, det er lov|Se på eieren|*Si hei|Gå videre
u05|Sjekk at bilen har stoppet helt|Se på sjåføren|*Løft hånda|Gå over
u06|Stopp et par meter unna|*Spør hva hunden heter|Spør om én ting til, som alderen|Si ha det til begge
u07|Still deg der andre venter|*Spør om bussen har gått|Si takk|Hvis du vil: «Er den noen gang i rute?»
u08|Vent til de tar en pause|Få øyekontakt|*Spør om det er ledig|Si takk, eller spør hvor mye de har igjen
u09|Still deg ved siden av noen|Se på himmelen|*Si noe om været|Grønn mann betyr at praten er over. Veldig praktisk.
u10|Se etter noe de har lagt arbeid i|*Si hva du liker med det|Spør hvordan de fikk det til|Ønsk dem en fin dag
u11|Vent til dere møtes i trappa eller ute|*Si hei og hvor du bor|Spør hvor lenge de har bodd der|Skriv ned navnet når du kommer inn
u12|Velg en som nettopp er ferdig med et sett|*Spør om de kan vise deg øvelsen|Prøv én gang mens de ser på|Si takk, og la dem trene videre
u13|Få øyekontakt først|*Spør om de vil ha hjelp|Vent på et ja før du tar i noe|Løft sammen, og ønsk dem en fin dag
u14|Stå ved banen og se på litt|Vent på en pause|*Spør om det er plass til én til|Si hva du heter når du går utpå
u15|Se etter et kjent fjes|*Spør om setet er ledig|Spør hvor de skal|Si ha det når en av dere går av
s01|Heng opp jakka|Finn den som står nærmest|*Si hei|Finn noe å drikke. Du er inne.
s02|Snu deg mot den som snakker|Se på dem, ikke rundt i rommet|*Nikk når du er med|Faller du av, er det lov å spørre
s03|Finn verten|Tenk på én ting du likte|*Si takk, og nevn den|Gå mens det er hyggelig
s04|Velg en som ikke er midt i en prat|*Si navnet ditt|Gjenta navnet du får|Spør hvordan de kjenner de andre
s05|Ta skåla|Snu deg mot den ved siden av deg|*By på|Ta litt selv også
s06|Merk at du har en historie på tunga|*Still ett spørsmål først|Hør hele svaret|Nå kan du fortelle din
s07|Merk at du avbrøt|Stopp midt i setningen|*Gi ordet tilbake|Lytt til de er ferdige
s08|Vent på en liten pause|*Si at du glemte det, og spør|Si navnet høyt med en gang|Bruk det én gang til før du går
s09|Velg en du har sagt hei til|*Spør hvordan de havnet her|Plukk ett ord fra svaret og spør om det|Fortell kort hvordan du havnet her
s10|Smak på maten|Finn én ting du liker|*Si det til den som lagde den|Spør om du får oppskriften, eller om den er hemmelig
s11|Se etter en som står alene|Gå bort og stå litt på skrå, ikke rett foran|*Si hei og nevn noe i rommet|Går det trått: «Jeg henter noe å drikke, vil du ha?»
s12|Legg merke til hvem som ikke har sagt noe|Vent på en pause|*Spør dem om noe lett|Hjelp til hvis det stopper opp, eller la det gå videre
s13|Velg en liten ting som gikk galt|*Start med hvor du var|Hopp rett til katastrofen|Spør: «Har du gjort noe sånt?»
s14|Vent til de er ferdige med setningen|*Si noe fint, og at du skal videre|Si ha det|Gå uten å se deg tilbake
s15|Spør hva de liker å gjøre|*Be dem forklare det|Spør om det du ikke skjønner|Si hva som overrasket deg
`.trim().split("\n").map(l=>{const[i,...s]=l.split("|");return[i,s]}));
