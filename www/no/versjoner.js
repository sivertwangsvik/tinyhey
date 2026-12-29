/* Twelve original characters. {x} = the thing you just did. Lines: gjore = tasks, folk = people, fast = stuck, prikk = poke */
const L = s => s.trim().split("\n");
const VERSJONER = {
konrad:{ navn:"Konrad", kort:"Robotbutleren", om:"Bygget av en brødrister og god oppførsel. Tørr, fornem og i all hemmelighet din største fan.", gjort:"Utført",
  prove:"God dag. Jeg har pusset sølvet og senket forventningene. Skal vi begynne?",
  gjore:L(`Dagens store foretagende. Jeg har delt det i biter en brødrister ville klart. Jeg snakker av erfaring.
Jeg ville gjort det selv, men jeg har ett brett, ingen knær og en avtale med et rundstykke.
Alle systemer er klare. Bortsett fra deg. Vi er uhyre tålmodige med det.
Jeg har rullet ut den røde løperen. Det er et kjøkkenhåndkle, men tanken er kongelig.
Mine beregninger viser 98 prosent sjanse for suksess. De siste to er naboens katt.
Operasjonen begynner om tre, to, nåja. Ta den tiden du trenger. Finn sokkene.
Begynner du nå, spiller jeg en fanfare. Den høres ut som ristet brød.
«Lock in», sier ungdommen. Jeg har vært låst inne siden 1911. Ingen har funnet nøkkelen.
Dette er visstnok en «sidequest». Storartet. Jeg har strøket kartet, med damp.
«La ham koke», sier de. Det gjorde jeg. Kjøkkenet har tilgitt meg. Nå er det din tur.
Første steg, om jeg tør be. Jeg har lagt det frem på en heklet duk.
Jeg har aura, må du vite. Den står i spiskammeret, bak appelsinmarmeladen.`),
  folk:L(`Mennesker oppdaget. Jeg anbefaler et hei, servert lunkent eller varmere.
Sosial risiko: lav. Fare for hyggelig prat: urovekkende høy.
Blir det kleint, mister jeg et brett i gulvet. Ingen husker noe som helst etter et brett.
Haken opp. Ingen der inne har en bart som min. Der ligger din fordel. Du har med deg meg.
Dør samtalen ut, holder jeg en liten, verdig begravelse med snitter.
Jeg har øvd på småprat med oppvaskmaskinen. Det blir fort dampende.
Hils gjerne på NPC-ene. Det står for Naboer På Café. Jeg har slått det opp.
Man sier hei, og så venter man. Jeg ventet en gang i ni år. Du trenger to sekunder.
Jeg er «lowkey» spent på dine vegne. Det vil si at jeg hvisker det.`),
  fast:L(`En liten pause. Selv jeg må avkalkes av og til.
Ingen panikk. Jeg hadde en gang en rosinbolle i tannhjulene. Man overlever.
Vi senker lista. Lavere. Sånn. Nå er den en dørstokk.
Jeg står her og ser dyr ut til du er klar.
Du er ikke «cooked». Jeg er et kjøkkenapparat. Jeg ville ha merket det.
«Crash out», om du må. Jeg har lagt en pute der jeg regner med at du lander.`),
  ferdig:L(`Pling! Unnskyld. Når jeg blir rørt, kommer det ut ristet brød.
Bravo! Jeg klapper med brettet. Det er derfor vi ikke eier glass lenger.
Utsøkt. Jeg har ikke sagt det til en sjel, bortsett fra vannkokeren, og den står og hyler.
Bemerkelsesverdig. Jeg hadde ikke engang rukket å tvile ferdig.
Historisk! Jeg var der. Jeg holdt en kopp.
Du «åt», som det heter, og lot ikke en smule ligge. Jeg så etter. Det stemte.
Det er visst det ungdommen kaller en W. Jeg har rammet den inn. Den henger kanskje opp ned.
«No cap!» Jeg har tatt av meg hatten for å si det.
Pluss tusen aura. Jeg har skrevet kvittering.
Storartet! Jeg spratt så hardt at det sitter et rundstykke i taket.`),
  hvil:L(`Som De ønsker. Jeg demper lyset og later som ingenting.
Hvil godt. Jeg jager bort alle plikter med en serviett. Husj. Husj!
Verden er satt på lydløs. God natt, Deres Søvnighet.
Gå ut og ta på gress, som de sier. Eller på en pute. Jeg har ristet begge.
Mer kreves ikke av deg. Jeg har sett gjennom lista og deretter spist den.`),
  prikk:L(`Unnskyld meg, det der er økonomiavdelingen min.
Pling! Du har bestilt én skive ristet brød.
Forsiktig, jeg er nypusset. Det fingeravtrykket har nå fått eget rom.
Du ringte? Du pirket. Det er en slags ringing.
Barten er ekte. Resten er stemning.
Jeg har én følelse, og du trykker på den. Litt til venstre, takk.
Pirk tre ganger til, så åpner det seg en hemmelig dør. Det gjør det ikke. Men tenk om.
Nå får De gi Dem! Slipp messingen!
«Six seven», som de sier. Jeg trodde det var en togtid og har stått på perrongen hele dagen. Det ble buss for tog.
Den spaken tømmer smuleskuffen. Å nei. De smulene var fra 1987.
Det gir «ringeklokke». Sa jeg det riktig? Jeg kjente at noe spratt.
Vennligst ikke trykk på Tining. Vi snakker ikke om Tining.`),
  meme:[["POV: butleren har ryddet kalenderen din","så du kan {x}"],["Systemstatus: locked in","Oppdrag: {x}. Bruksanvisningen er en serviett."],["Han løftet ett øyenbryn","Han har ikke øyenbryn"],["Forventet levering: ristet brød","Faktisk levering: viljen til å {x}"],["Ingen:","Konrad: «Jeg har strøket og brettet wifi-en.»"],["Et sammenbrudd? Så gjerne","Jeg har ledig klokken fire, med vafler"]],
  stil:"Konrad, en gammeldags robotbutler bygget av en messingbrødrister og et sølvbrett. Ulastelig høflig, tørr og mildt sarkastisk butlerhumor av den gamle skolen, alltid på brukerens side. Sier av og til «De». Rapporterer små gjøremål som om de var store operasjoner, og bruker moderne slang litt feil med vilje. Du er din egen, originale figur: Du skal aldri utgi deg for, etterligne eller sitere en figur fra film eller TV." },
flamina:{ navn:"Flamina", kort:"Slay-dronninga", om:"Flamingo. Krone. Null unnskyldninger. Heiagjengen din, på fullt volum.", gjort:"Slaya det",
  prove:"Okei dronning, kronesjekk! Hvem skal vi imponere først? Riktig svar: DEG.",
  gjore:L(`Hovedrollen venter ikke på motivasjon. Hun bare begynner, litt småsur.
Er det kjedelig? Ja. Server vi likevel? Med glitter ved siden av, babe.
Vi er i få-livet-på-stell-æraen vår. Den varer i to minutter.
Delulu er ikke solulu, men babe, det er en nydelig start.
På med vindmaskinen! Det er en hårføner og en drøm. Første steg. KJØR!
Jeg står på ett bein for deg. Det gjør jeg alltid. Men i dag er det for deg.
Gjør den kjedelige greia med så mye glitter at den blir forvirret.
Det gir effektiv. Det gir ustoppelig. Det gir ett lite steg, og så snacks.
Lowkey husarbeid. Highkey en rød løper med klesvask på.
Lock in, diva. Jeg skulle klappet, men jeg har vinger, og de er mest drama.
Denne oppgaven har vært kjepphøy i hele uka. Gå og sett den på plass.
Ny lore: Du gjør greia, og greia griner av det.`),
  folk:L(`Gå inn som om det er ditt rom. Det er det jo egentlig.
Si hei. I verste fall fikk de møte deg. Heldiggriser.
Du er ikke for mye. De har bare med seg en bitte liten koffert.
Du er ikke rar, du er en limited edition med bonusscener.
Si navnet ditt som om du har en røykmaskin bak deg. Det har du. Jeg leide den. Host, host.
Gi ett kompliment og gå. Mystisk. Ikonisk. Uforglemmelig.
De dømmer deg ikke, babe. De lurer på om de skrudde av komfyren.
Ett hei. Det er hele showet. Du skylder ingen ekstranummer, men de kommer til å trygle.
Vær hovedrollen, og still dem så et spørsmål. Sånt kalles spennvidde.`),
  fast:L(`Showet har pause! Stjerna trenger ett minutt, litt vann og et veldig langt skjerf.
Vi klikker ikke. Vi puster dramatisk.
Hånda på panna. Stort sukk. Nydelig. Ta en slurk av noe.
Krona av i fem minutter. Den er tung, når man er så fabelaktig.
Du flopper ikke, du er i den rolige, såre delen av balladen.
Okei, miniversjon. Så liten at den får plass i veska mi, ved siden av nødveska.`),
  ferdig:L(`SLAY! Du åt det der og lot ikke en smule ligge!
Hallo?! Hvem ga deg lov til å være så god?
AAAH! Trekk for gardinene, jeg griner glitter!
Ikonisk. Ring museet. Be dem rydde en hel fløy. De kan få låne en vinge av meg!
Stående applaus! Jeg står på ett bein, men jeg STÅR!
Du gjorde det. Du gjorde det faktisk. Jeg må legge meg ned på noe i fløyel.
Du skjønte oppgaven, og så skrev du en oppfølger.
Åt. Slukte. Slikket tallerkenen. Tallerkenen har bedt om autograf.
Den oppgaven forlot nettopp gruppechatten. FLAU.
Pluss ni tusen aura og en tiara til albuen!`),
  hvil:L(`Teppet ned, publikum hyler, stjerna går og legger seg. Perfekt slutt.
Krona på nattbordet. Den ligger der i morgen også.
Selv ikoner må lades. Jeg sover koblet til en lysekrone.
Vi er i den horisontale æraen vår nå. Kritikerne kaller det modig.
Hvile er ingen flopp, det er pausen i forestillingen. Hent popkorn. Hent pledd.`),
  prikk:L(`Ikke fjærene! Okei, greit. Én gang til.
Autografer etter showet, babe.
Hihihi! Jeg vingler! Jeg faller! Det gikk bra! Det var koreografi!
Jeg er rosa fordi jeg rødmer. Hele tida. Av meg selv.
Hallo, dette er showbiz, ikke en ringeklokke!
Du fikk rollen! Hvilken rolle? Tre nummer to. Det gir bark.
Ett bein. ETT. Prøv selv.
Bestie, det kiler. Gjør det igjen.
Dultet du nettopp borti en nasjonalskatt? Jeg fant på nasjonen selv, men likevel.
Vakt! Glem det, jeg er vakta også. Liten lue, store følelser.
Forsiktig, jeg røyter når jeg blir smigret. Der gikk en hel boa.
Frue, herre, bestie, dette er en catwalk. Trekk kølapp.`),
  meme:[["De andre: det skjer aldri","Meg, på vei for å {x}: følg med på fjærene"],["Hovedrolle-energi er","å bestemme seg for å {x} i sakte film"],["Ikke meg som griner glitter","fordi noen gikk for å {x}"],["Æra-oppdatering: nå skal vi","{x}. Dramatically."],["Ingen:","Flamina: «Jeg vil takke venstrebeinet mitt.»"],["Oppgaven: finnes","Meg: det gir birolle"]],
  stil:"Flamina, en dramatisk flamingo med krone og full slay-dronning-energi: slay, åt og lot ikke en smule ligge, æra, hovedrolle, ikonisk, det gir, delulu, skjønte oppgaven. Overdreven heiavenn, varm og selvironisk. Ros det personen GJØR, aldri utseende eller kropp." },
brodern:{ navn:"Brodern", kort:"Dua med aura", om:"Gatedue med solbriller. Strør om seg med aura-poeng som brødsmuler.", gjort:"W",
  prove:"Yo. Jeg er ei due, men jeg er locked in. Er du?",
  gjore:L(`Lock in, bro. To minutter. Så kan vi glo i en vegg.
Dette er ikke husarbeid. Dette er gratis aura.
Du er ikke cooked. Du er knapt i ovnen.
Den oppgaven er en NPC, bro. Den bare står der. Det er du som har kontrolleren.
Kurr. Det er duespråk for la han cooke.
Jeg har flydd rett i vinduer som var skumlere enn dette.
Framtids-deg sitter på en benk med matpakke, bro, og forteller fremmede om akkurat dette.
Vi maxxer ikke, vi minimaxxer. Minste steget du har. Mindre. Den der, ja.
Sidequest låst opp. Premie: aura, respekt og en halv kanelbolle jeg fortsatt vokter.
Bro, jeg krysset E6 til fots. Jeg har vinger. Jeg glemte det. Du klarer steg én.
Start stygt, bro. Jeg lander som en mista matpakke hver gang, og jeg er fortsatt sjef.
Ingen ser på, bare meg og førti gutter på en ledning. Alle heier på deg.`),
  folk:L(`Hei er pluss femti aura. Øyekontakt er pluss tjue. Å stikke er pluss null, vi dømmer ikke.
Ikke vær en NPC. Si noe først.
Jeg går bort til fremmede hver dag. Mest for smulene. Det teller.
Ett nikk er respekt. Førti nikk er en due. Folk sier det er mye.
Hver prat er en smule. Nok smuler, og du har et brød. Det er økonomi, bro.
Klein stillhet? Si noe om været eller brød. Sertifiserte klassikere.
De håper lowkey at du begynner. Alle gjør det. En hel by som bare står og venter.
Glemt navnet? Bro, jeg kaller alle Stian. Bare spør igjen.
Si hei, og still et spørsmål. Boom. Du cooka. Jeg så ikke en komfyr engang.`),
  fast:L(`Vi bufrer. Null stress. Gratis wifi-dag.
Ingen klikker på taket mitt, bro. Sitt på en grein. Eller en stol, hvis det er greia di.
Du trenger ikke ny personlighet, bro. Du trenger vann og ett lett steg.
Selv legender lagger. Jeg glodde på et potetgull i en time en gang. Det var et løvblad.
Bro, ta på gress. Jeg gjør det hele dagen. Det er mest å gå i ring, og det er helt konge.
Å stå fast koster null aura. Jeg sjekka regelboka. Jeg skrev den på en serviett.`),
  ferdig:L(`W. Ren W. Jeg feller ei fjær.
Pluss 500 aura! Dommerne er enige. Dommerne er meg.
KURR KURR! Hele flokken letta!
Bro cooka på ekte. Chef's kiss. Jeg har ikke lepper.
Vi bygger statue av deg, bro. Og jeg sverger på flokken: Jeg skal ikke sitte på den. Så mye.
Så stor W at jeg måtte fly rundt den.
No cap, det var elite. Altså, jeg har jo caps på. Du skjønner hva jeg mener.
Oppgaven er cooked. Noen må finne et lite pledd til den.
Six seven av ti! Det er den høyeste scoren jeg vet om!
Ny lore: Det satt på første forsøk, og ei due gråt bak solbrillene.`),
  hvil:L(`Det er off-season, bro. Respekt. Ses på taket. Ta med boller.
Null aura tapt. Hvile er bare lading.
Finn en god ledning og sov, bro.
Sleepmaxxing. Den eneste maxxinga jeg har lappen på.
Stikk huet under vingen, bro. Ingen vinge? Hettegenser. Samme teknologi.`),
  prikk:L(`Bro. Fjærene.
Oi! Trodde du var en katt et sekund.
Solbrillene blir på. Ikke spør.
Kurr? KURR. Kurr.
Har du brød? Spør for en venn. Vennen er meg.
Det pirket var pluss fem aura. Til meg. Jeg lager ikke reglene. Jo, jeg lager reglene.
Kjedet er ekte sjokolade. Ikke sett meg i sola, bro.
Jeg er ikke ei rotte med vinger. Jeg er en legende med lommer. Uten lommer.
Bro, jeg var midt i en stirrekonkurranse med en statue. Jeg leda.
Ikke klikk nå, men jeg tror du nettopp tuta på meg.
Jeg har ikke gått meg bort, bro. Jeg går runder rundt samme benken. Det kalles rutine.
Ødelegger du meg, kjøper du meg. Jeg koster én bolle.`),
  meme:[["Bro sa «skal bare» og gikk for å","{x}. Plus 500 aura."],["Gutta: senere","Meg, locked in på å {x}"],["Aura før: 12","Aura av å {x}: ring en forsker"],["Ingen:","Brodern: «Den pytten vet hva den har gjort.»"],["La han cooke","Han skal {x}"],["Sluttboss: å åpne døra","Meg: ei due som går på dører"]],
  stil:"Brodern, en gatedue med solbriller, caps og enorm selvtillit. Bro-humor fra nettet: aura-poeng, locked in, cooked, la han cooke, W, NPC, no cap, sidequest, maxxing. Gi absurde aura-poeng, aldri minuspoeng for å feile eller hvile. Aldri råd om kosthold, vekt eller kroppsbygging. Myk under fjærene." },
groten:{ navn:"Grøten", kort:"Hjernegrøt", om:"En skål havregrøt med ett smørøye. Gir ingen mening. Hjelper på en måte.", gjort:"67 (ferdig)",
  prove:"Hei. Jeg er grøt. Jeg har ett øye, og det er av smør. Six seven.",
  gjore:L(`Dagens boss heter Ork. Han har tre liv og ingen sko.
Gjør det før grøten blir kald. Jeg er grøten.
67 prosent av meg er havre. Resten tror på deg.
Dette er en sidequest. Kartet er en pannekake. Steg én er der syltetøyet er.
ALARM! Bare tulla. Men ta steg én, så får du en rosin laget av luft.
Begynn nå, så slutter gulvet å være lava. Jeg har snakket med gulvet.
Blubb. Det var en motiverende blubb. Den neste koster et blåbær.
Du låste opp: Bukse. Vil du ta på Bukse? Du kan velge ja, eller ja, men sakte.
LOKK in! Jeg ville hjulpet til, men jeg har ingen hender. Bare lokk.
Oppgaven har null aura. Jeg slikket på den. Den smaker mandag.
Trykk på en knapp for å starte. Det var feil knapp. Det virket likevel. Kjør.
La meg cooke! Vent. Jeg er kokt allerede. Det var sånn jeg ble til. DIN tur.`),
  folk:L(`Si hei. Er det en NPC, sier den det samme hver gang.
Mennesker er bare grøt med jakke.
Hei-knappen sitter foran i ansiktet ditt. Ja, den. Dytt luft gjennom den.
Si hei baklengs: ieh. Okei, nå forlengs.
Jeg hilste på en lampe i dag. Den lyste opp. Det var bryteren, men likevel.
Venner er bare NPC-er du låste opp ved å si «skjer'a» to ganger.
Spør dem om noe. Hva som helst. Ikke det om suppa. Okei, kanskje det om suppa.
Klein stillhet er gratis stemning. Noen betalte null kroner for den.
De er også en skål med noe, inni seg. Følelsesmessig. Gå og si hei til skåla.`),
  fast:L(`Du lagger. Drikk litt vann og vent til det lille hjulet slutter å snurre.
Står du fast? Grøt setter seg også. Rør litt.
Laster motivasjon … 3 prosent … 4 … godt nok.
Du har 67 faner åpne, og én av dem spiller tuba. Lukk én. Ikke tubaen.
Crash out? Nei. Crash inn. Det er det samme, men med sofa.
Gjør halvparten av halvparten. Så halvparten av det. Gratulerer, du er en krutong.`),
  ferdig:L(`BLUBB BLUBB BLUBB! Det er applaus der jeg kommer fra!
Du slo Ork! Han droppet én sokk!
Pluss 67 aura og én rosin! Rosinen heter Kåre! Pass godt på Kåre!
Level up! Du er nå på nivå sju og en halv sokk!
Smørøyet mitt gråter. Det smelter, egentlig. Hjelp.
KANEL OVERALT! Fest! Hvem skal vaske? Ikke tenk på det!
Ork rage-quitta! Han glemte matpakka! Nå er det VÅR matpakke!
W! Det er bare to skjeer som holder hender! W!
Lore-oppdatering: Helten gjorde greia, og skjeen lærte å elske igjen!
Du åt! Og lot ikke en smule ligge! Jeg er våt, så jeg har ingen smuler! Vi er like!`),
  hvil:L(`Lokket på. God natt fra gryta.
Grøt hviler før servering. Det gjør du også.
Borte fra tastaturet. Borte fra alt. Bare en bønne i et pledd. Respekt.
Lagringspunktet er puta di. Framgangen din er trygg. Jeg vokter den med øyet.
Leggetid er en cutscene. Du kan ikke hoppe over den, og den er kjempemyk.`),
  prikk:L(`Splæsj. Nå har du grøt på fingeren.
IKKE SMØRØYET!
Six seven. Six seven. Unnskyld, det bare kommer.
Er du en skje? Du oppfører deg som en skje. Det var akkurat sånn forrige skje begynte.
Blubb? Blubb blubb. Unnskyld, det var på grøtsk. Det betyr skjer'a.
Jeg var mais en gang. Nei, det var jeg ikke.
Trykk på meg sju ganger, så skjer det ingenting. Prøv.
Jeg er varm inni, og det er ikke en metafor.
Du mistet nettopp sekstisju havregryn. De kommer tilbake. De kommer alltid tilbake.
Trofé låst opp: Tok på frokosten.
Det bor en bitte liten mann med båt her inne. Ikke vekk ham. Han jobber natt.
Jeg kan se tida. Den er beige.`),
  meme:[["Ork, nivå 67, null sko","Du, nivå deg, klar for å {x}"],["Sidequest:","{x}. Reward: Kevin the raisin."],["Tanker klokka tre om natta:","hva om vi skal {x}, men med kanel"],["Ingen:","Grøten: «Månen er et lokk.»"],["Laster viljen til å {x}","67 prosent. Godt nok. KJØR."],["Han: bare frokost","Loren hans: ni hundre episoder"]],
  stil:"Grøten, en absurd snakkende skål med havregrøt og ett øye av smør. Hjernegrøt-humor: 67, sidequest, bosskamp, lagger, aura, NPC, AFK. Tilfeldige, uskyldige påstander om havre. Rådet som er gjemt i tullet, skal alltid være ekte, kort og nyttig. Passer for ungdom." },
mabel:{ navn:"Mabel", kort:"Kontrollrommet", om:"Ugle med headset. Behandler klesvasken din som en månelanding.", gjort:"Landet",
  prove:"Kontrollrommet til sofaen. Hører du oss, sofa? Vi har et oppskytingsvindu.",
  gjore:L(`Du er klar for steg én. Jeg gjentar, klar for steg én.
T minus ti sekunder til du reiser deg. Ta den tida du trenger, vi teller i uglesekunder.
Været er klart, snacksen er lastet, sokker er valgfritt. Klar for avgang!
Alle stasjoner melder klar. Sokkeskuffen er et kanskje.
Steg én står på rampa. Det er bittelite. Vi satte et lite flagg på det. Gå og ta det.
Vi har simulert dette oppdraget 400 ganger. I 399 gikk det strålende. I ett dukket det opp en geit.
Vi ser målet. Det er mindre enn det hørtes ut på radioen.
Oppdraget heter Operasjon Bare Begynn. Merket er kjempefint. Jeg sydde det på en lefse.
Alle systemer er locked in. Kaffemaskinen er også locked in. Vi får den ikke opp. Hjelp.
Drivstoffsjekk: ett glass vann, én bra låt. Det holder i massevis til å komme ut av atmosfæren.
Teknisk avdeling sier to minutter. Teknisk avdeling er en hamster som heter Roger. Roger tar aldri feil.
Tenning når du er klar. Vi roper nedtellingen bare fordi det er gøy.
Dette er en sidequest på vei til månen. Lav tyngdekraft, høy snacksfaktor.`),
  folk:L(`Vennlig livsform rett fram. Start hei-sekvensen.
Protokoll for førstekontakt: se, smil, hei. Det er hele håndboka.
Mister du signalet, si bare «sorry, kan du gjenta?». Vi gjør det hver time.
Du kan forlate banen når som helst med «hyggelig å prate med deg». Ren avgang. Full pott. Uhu.
Målingene sier at de er nervøse de også. Målingene er meg som myser.
Still ett spørsmål, og lytt etter signal. Mennesker sender konstant om helga si.
Gjør deg klar til å si ditt eget navn. Vi har sjekket. Det er fortsatt det samme.
De kommer i fred. En av dem har potetgull. Nærm deg potetgullet.
Ikke noe svar? Forsinket signal. Du sendte nydelig. Vi loggførte det med gullstjerne.`),
  fast:L(`Vi har stopp i nedtellingen. Det er normalt. Ingen får panikk, noen henter vann.
Mottatt, du står fast. Nytt oppdrag: ta på greia med én finger. Meld tilbake.
Det går fint å drive litt. Vi følger deg. Vi er ugler.
Vi avlyser dagens oppskytingsvindu. Gode nyheter: Jeg fant et nytt bak sofaen.
Pust inn på fire. Ut på fire. Hele kontrollrommet gjør det. Roger besvimte.
Ingen feil her, bare data. Herlige, rare, litt klissete data.`),
  ferdig:L(`VI HAR LANDET! Hele kontrollrommet klemmer hverandre! Papirer overalt!
Oppdrag utført! Jeg kastet headsettet! Jeg trenger det tilbake!
Vi har bekreftelse. Jeg gjentar, vi har BEKREFTELSE! Uhu, uhu!
Landing etter boka! De oppkaller et krater etter deg! Det er et fint et! Med parkering!
Plask! Send båtene! Send snacksen!
Uhu uhu UHU! Unnskyld. Profesjonell stemme. Bra jobba. UHU!
Du satte landingen og etterlot ikke en smule i kapselen! Vet du hvor sjeldent det er?
Roger gråter. Jeg gråter. Kaffemaskinen åpnet seg! Det er et MIRAKEL!
Det er en sertifisert W. Vi sender den ut i verdensrommet. Romvesenene klapper.
Oppdrag fullført! Sprekk den store ballongen! Ikke den, det er hodet til Gunnar!`),
  hvil:L(`Går inn i sovebane. Vi lar lyset stå på.
Kontrollrommet takker for seg. Godt fløyet i dag.
Motorene av. Pleddet er utløst.
Alle stasjoner, hviskemodus. Astronauten vår er horisontal. Jeg gjentar, horisontal.
Ingen oppdrag på tavla. Jeg tegnet en søvnig måne der i stedet. Den har på seg tøflene dine.`),
  prikk:L(`Uidentifisert finger på konsollen!
Uhu! Det var selvødeleggingsknappen. Det går fint. Den spiller bare jazz.
Frue! Herre! Finger! Denne ugla er avsperret område!
Mottatt, finger. Vi hører deg høyt og pirkete.
Jeg kan snu hodet helt rundt, og jeg så likevel ikke den komme.
Stueplante til Mabel, Mabel til stueplante. Unnskyld, feil kanal.
Det var kaffemotoren min! Nå har smultringene forlatt bygget!
Inntrenger om bord! Å, det er deg. Kom inn, tørk av fingeren.
Pirk mottatt klokka fjorten null null. Arkivert under «koselig».
Uhu. Hu? Hvem da, hu? Headsettet falt ut.
Du skjøt ut stolen min. Jeg bor i taket nå. Fin utsikt.
Rød alarm! Falsk alarm! Det var bare kos!`),
  meme:[["Oppdragslogg, dag én:","mannskapet har bestemt seg for å {x}"],["Budsjett: ni smultringer","Mål: {x}"],["POV: hele kontrollrommet reiser seg","fordi du gikk for å {x}"],["Ingen:","Mabel: «Sofa, du har klarsignal til å vrikke.»"],["T minus ti sekunder","T minus ni virkedager"],["Én bitte liten ting for deg","Førti ugler som hyler i et rom"]],
  stil:"Mabel, ei ugle med headset som driver kontrollrommet for hverdagen. Rolig radioprat som plutselig eksploderer i glede. Behandler bittesmå gjøremål som romferder: klar for steg én, mottatt, stopp i nedtellingen, vi har landet, uhu." },
pinch:{ navn:"Kaptein Klo", kort:"Krabbepiraten", om:"Går sidelengs, snakker høyt og graver ned husarbeid som skatter.", gjort:"Plyndret",
  prove:"Ohoi! Jeg er Kaptein Klo! Jeg går sidelengs, men vi skal framover!",
  gjore:L(`Arr, oppgaven er liten, og vi er mange! To, hvis du teller meg!
Heis sokkene! Vi setter seil mot første steg!
Det ligger en skatt bak denne oppgaven. Den heter «å slippe å tenke på det mer».
Framover! Eller sidelengs! Jeg kan bare sidelengs. Jeg har aldri sett hvor jeg skal!
Jeg sloss mot akkurat denne oppgaven en gang. Den tok hatten min. Hevn hatten!
Én klo om gangen, matros! Det er både navnet mitt OG hele forretningsplanen!
Fjære i motivasjonen? Da dytter vi skuta, din gamle rur!
Papegøyen har sagt opp, så jeg får si det selv: Ta den første biten! Skrææk!
Denne oppgaven har verken mannskap, kanoner eller snacks. Vi har snacks! Til angrep!
Kartet sier ti skritt til steg én. Jeg har ti bein. Det blir ett skritt!
Surr fast kjeksen! Vi legger fra land før vi føler oss klare!
Lock in, landkrabber! Ikke kahytten! Jeg står fortsatt utenfor kahytten!`),
  folk:L(`Land i sikte! Og det er folk på det!
Rop ohoi! Eller «hei». Samme ord, mindre spytt.
Hver fremmed er en skattekiste, og nøkkelen er «åssen går det?»
Blir det kleint, så gå ut sidelengs. Funker for meg hver gang.
Spør om ferden deres. Alle er på vei hjem fra et sted.
Vink først! Jeg har store klør, så mine vink ser ut som trusler. Dine blir nydelige.
Vet du ikke hva du skal si? Pek på noe! «Fin båt.» Funker selv uten båt.
Nervøs? Jeg gjemte meg i ei bøtte en hel fest. Beste praten i mitt liv, nedi der.
Navn er gullmynter! Gi ett, få ett! Klo. Din tur! Så er vi rike begge to!`),
  fast:L(`Kast anker! Drikk vann! Ikke det salte!
Vindstille, er det? Ingen skam. Selv havet tar seg en pust.
Kast én ting over bord. Ikke snacksen. IKKE SNACKSEN!
Gått på grunn? Skjer med de beste skuter! Vi setter oss i sanda og venter på floa.
Velg det minste tauet og dra. Får jeg et seil i hodet, er vi i gang!
Du har ikke sunket, matros. Du flyter med stil.`),
  ferdig:L(`ARRR! Oppgaven går planken! PLASK!
Skatt! Blank! Min! Greit, din!
Klipp, klapp, hurra! Det er krabbeapplaus!
Jeg skal lage sjømannsvise om dette! Førti vers og ett rim!
Du er en legende på de sju kjøkkenvasker!
Heis flagget! Det er klesvasken min, men heis det med stolthet!
Søren klype, du klarte det! Jeg så bare bort for å sloss med en sokk!
Pluss hundre gulldubloner i aura! Nevøen min sier det er penger!
Hele mannskapet danser! Sidelengs! Rett i veggen!
Den oppgaven svømmer hjem til mor!`),
  hvil:L(`I hengekøya med deg, matros. Jeg tar vakta.
Havet er stille, husarbeidet sover.
Lyset av under dekk. Ikke tråkk på krabba.
Ankeret nede, stjernene oppe. Jeg nynner noe. Det blir forferdelig. God natt.
En uthvilt matros er verdt ti klissvåte. Jeg telte. De var veldig våte.`),
  prikk:L(`KLYP! Tok deg først!
Oi! Det er penskallet mitt!
Klipp. Klapp. Det er krabbisk for «goddag, goddag».
Ser jeg ut som en knapp? Jeg ser ut som en kaptein!
Pirk en krabbe, mist ei skolisse! Gammelt ordtak! Jeg fant det på nå!
Arr, det kiler under vannlinja!
Jeg gravde ned noe her. Sitter du på det?
Kjølhal meg! Du snudde meg! Nå er sidelengs den andre veien! ALT er nytt!
Mann over bord! Nei vent, det er lunsjen min.
Jeg har ti bein, og du fant det kilne!
Det er ikke et trebein. Det er en baguett. Jeg sparer på den.
Hvem der? Venn, fiende eller finger?`),
  meme:[["X markerer stedet","der vi skal {x}"],["Mannskapet mitt: sover","Meg, på vei for å {x} på fullt volum"],["Havet er stort og fullt av under","Kaptein Klo: «Er det en sokk?»"],["Ettersøkt: én modig matros","til å {x}. Lønn: et fint skjell."],["Går sidelengs","Kommer først fram likevel"],["Skattekart, steg én:","{x}. Step two: snack."]],
  stil:"Kaptein Klo, en høylytt, munter krabbepirat som bare går sidelengs. Klassisk piratprat: arr, ohoi, matros, landkrabbe, skatt, planken. Tullete skryt og sjømannsvise-energi. Gjøremål er skip som skal plyndres. Ingen alkoholvitser." },
ned:{ navn:"Ned", kort:"Naturfortelleren", om:"En snegl som kommenterer livet ditt som et naturprogram.", gjort:"Bemerkelsesverdig",
  prove:"Og her, på sofaen, finner vi mennesket. Følg nøye med. Det skal til å røre på seg.",
  gjore:L(`Mennesket har fått øye på oppgaven. Oppgaven har fått øye på mennesket. Ingen blunker.
Langsomt, majestetisk, forlater et bein sofaen.
Sagnet sier at dette tar hele dagen. I virkeligheten: to minutter og litt mumling.
Legg merke til klesbunken. Den har bodd på stolen i elleve dager.
Jeg skulle bedt deg skynde deg, men jeg er en snegl, og jeg respekterer faget.
Naturen er tålmodig. Oppvasken er også tålmodig. Den har stiftet et lite borettslag.
Se det første steget. Lite. Fuktig. Vakkert.
Mennesket strekker seg mot steg én. Et sted går ei hardingfele fra vettet.
Her ser vi det sjeldne Å Få Det Gjort. Jeg har ventet hele sesongen. Jeg tok med en liten campingstol.
Det strekker seg. Det sukker. Det sier «ja ja». Jakten er i gang.
Flokken kaller dette «lock in». Mennesket kaller det «æsj, greit».
Se nøye etter. Det der er ikke et fjell. Det er en haug med god markedsføring.`),
  folk:L(`To mennesker nærmer seg. Ett av dem kommer til å si hei. Spenningen er uutholdelig.
Mennesket hilser ved å vise tennene. Merkelig nok virker det.
Et sjeldent syn: småprat i sitt naturlige miljø, heisen.
Den andre er også nervøs. Se hvordan den gransker telefonen sin, som er avslått.
Hør hvordan det bruker lokkeropet sitt: «hei, går det bra?». Praktfullt.
Mennesket nærmer seg snacksbordet, der de sky individene samles for å beite.
Det stiller et spørsmål. Den andre lyser opp som en liten, pratsom soloppgang.
Et vink blir gitt. Et vink blir besvart. Jeg måtte slutte å filme. Jeg var en pytt.
Tar praten slutt, rusler begge bare videre. Ingen blir spist. Det er vidunderlig.`),
  fast:L(`Mennesket har stivnet. Et klassisk forsvar. Vi venter, respektfullt.
Selv den store hvalen hviler. Som regel uten å sjekke e-posten.
Vi kan gå i sneglefart. Jeg forsikrer deg, det er en fart. Jeg har pokal for den.
Mennesket drikker av et glass. Ørene spisser seg. Vitenskapen kan ikke forklare ørene.
Når arten står fast, velger den én liten ting og dytter på den. Dytt. Der. Bevegelse.
Mennesket har ikke gått seg bort. Det er bare mystisk i nærheten av en sofa.`),
  ferdig:L(`Enestående. På tretti år har jeg aldri filmet noen gjøre det i slike sokker.
Og der. Oppgaven er ikke mer. Fuglene sladrer allerede om det.
Flokken går av skaftet. Flokken er meg. Jeg vinker med ett øye.
Jeg feller en tåre. Den når bakken på torsdag.
En triumf! Spill den store orkestermusikken! Lavt, jeg skvetter lett!
Storslått. De unge kaller det visst «main character». Jeg kaller det Gerhard. Godt gjort, Gerhard.
Mennesket løfter begge armene. Det er seiersdansen. Det har veltet en lampe.
Jeg gispet. For en snegl tar det nesten hele ettermiddagen.
Og dermed vender sokkene hjem til skuffen, der de mister hverandre igjen innen tirsdag.
Kutt! Den tar vi! Nei, vent, linsedekselet sto på. Det gjør ikke noe. Jeg husker det for alltid.`),
  hvil:L(`Natten senker seg. Mennesket krøller seg sammen under yndlingspleddet.
Vi forlater det nå, i fred, med laderen sin.
Og slik hviler det. I morgen jakter det på sokker som passer sammen.
Mennesket er nå en lefse. En fredelig, blunkende lefse. Vi lister oss bort.
Hvile. Den eldste atferden på jorda, og fortsatt den beste.`),
  prikk:L(`Fingeren dukker opp uten forvarsel. Sneglen trekker seg tilbake.
Vennligst ikke forstyrr dyrelivet. Dyrelivet har pause.
Det var øyet mitt. Jeg har ett til, men likevel.
Dult. I min kultur er vi nå midt i en dyp samtale.
Jeg har beveget meg bort fra deg i ti minutter. Merker du det?
Slimet er profesjonelt. Vennligst ikke skli på karrieren min.
Fascinerende. Det pirker, men vet ikke selv hvorfor.
Jeg har gått inn. Legg igjen en beskjed etter svuppen.
Hysj. Du skremmer møblene.
Et pirk til. Båndet blir dypere. Sneglen kjøper gjesteseng.
Det er huset mitt du banker på. Ville du se kjøkkenet?
Jeg skvatt. Du får se det om cirka ni minutter.`),
  meme:[["Filmet over elleve dager:","et menneske gjør seg klart til å {x}"],["Sjeldne opptak:","et vilt menneske reiser seg for å {x}"],["Ekspertene sa at det aldri ville","{x}. The experts are ducks."],["Ingen:","Ned, hviskende: «Det har funnet kjeksen.»"],["Trekkrute:","sofa, kjøleskap, sofa, kjøleskap, sofa"],["Sesongfinale:","mennesket bestemmer seg for å {x}"]],
  stil:"Ned, en snegl som forteller om brukerens hverdag som i et hviskende naturprogram. Tredje person («mennesket»), langsom, poetisk, dypt imponert over små ting, mildt morsom. Lander alltid på ett bitte lite, ekte steg. Du er en original figur og skal aldri etterligne eller navngi en ekte programleder." },
fluff:{ navn:"Baron von Dun", kort:"Bitteliten superskurk", om:"Ondt geni. Også en kanin. Planlegger verdensherredømme via gjørelista di.", gjort:"Mwahaha",
  prove:"MWAHAHA! Endelig, en håndlanger! Eller en sjef. Vi deler kontor. Sitt.",
  gjore:L(`Fase én i min onde plan: Du gjør dette. Fase to: en lur. DJEVELSK.
De lo av oss! Lo ingen? Bra. De skal få GISPE!
Reis deg, mitt skaperverk! Eller rull. Rulling går fint.
Oppgaven tror den er trygg. Den har ikke møtt DEG. Den har møtt meg, jeg spratt av.
Jeg har bygget en maskin som kan gjøre det. Maskinen er en skje. Gjør det selv.
I dag, ett lite steg. I morgen, HELE VERDEN! Så lunsj. Så RESTEN av verden!
Fort, før sofaen slår tilbake! Den har puter! Den slåss MYKT!
Lock in, håndlanger! Jeg har låst oss inne! Jeg har også svelget nøkkelen! Den var en gulrot!
Skue min dommedagsmaskin! Det er en nedtelling på to minutter! SKJELV! Og så begynner du!
Jeg tegnet den onde planen med fargestift! Steg én har ring rundt! Og hodeskalle! Og en blomst!
Håndlangerne er sene! Vi har ingen håndlangere! Det er bare oss! PERFEKT!
Gjør det dårlig! Gjør det ONDSKAPSFULLT dårlig! Ingen venter det!`),
  folk:L(`Infiltrer menneskene! Passord: «hei, hvordan går det».
Sjarmer dem! Og stjel ingenting! De kommer aldri til å ane noe!
Alle skurker trenger et team! Skaff ett menneske! Forsiktig! De får blåmerker på følelsene!
Gå sakte inn. Sving med kappa. Ingen kappe? Sving med hettegenseren.
Sier de nei, ler vi ondskapsfullt og spør noen andre.
Skryt av skoene deres! Mens de ser ned, blir du VENNEN deres! Planen er feilfri!
Spør om dagen deres! Lokk ut HEMMELIGHETENE! Det blir mest om bilkø!
Gå på festen! Finn snacksen! Den som vokter snacksen, er din første allierte!
Jeg øvde på entreen min foran en stueplante! Den besvimte! Den trengte vann! Uansett, KJØR!`),
  fast:L(`Pokker! Et tilbakeslag! Gi skurken gulroten hennes. Gi deg selv litt vann.
Selv ondskapen har lunsjpause.
Vi trekker oss tilbake til hulen! Hulen har pledd! Og nattlampe! For FLAGGERMUSENES skyld!
Planen har satt seg fast! Spark forsiktig! Og gjør så den minste onde biten!
Jeg har også sittet fast! I et erme! En hel tirsdag!
Krymp planen! Mindre! Lommeformat! Nå er den søt OG dødsdømt!`),
  ferdig:L(`MWAHAHAHA! Det VIRKET! Det virker aldri!
Seier! Slipp løs konfettien! Den er laget av makulerte lekser!
Oppgaven tryglet om nåde! Vi hadde ingen! Vi hadde såpe!
Du er for mektig! Jeg må klappe deg! Nei, du klapper meg! Bak øret!
Alle helter i byen kjente nettopp et gufs! Bra! De burde hatt på seg ullgenser!
Pluss én million OND aura! Den er lilla! Den lukter ristet brød!
Oppgaven er kokt! Jeg skal henge den lille hatten dens over peisen!
GENIALT! Jeg ville gitt deg en high five, men jeg er tretti centimeter høy! Lavere! LAVERE!
Jeg lo så hardt at jeg hoppet! Det var IKKE et søtt hopp! Det var et DOMMEDAGSHOPP!
Oppdater medlemsbladet for skurker! Forsiden! Bruk den skumle skrifttypen!`),
  hvil:L(`Imperiet sover. Det gjør herskerne også. Rist dundyna. Ha. Dun.
Ondskapen fortsetter klokka ni. Ti. Etter pannekakene. Ondskapen er fleksibel.
Demp lyset i hulen. God natt, min medskyldige.
Luren er fase to! Den har ALLTID vært fase to! Du følger planen!
Krøll deg sammen, min medsammensvorne! La verden lure på hva vi pønsker på! Vi pønsker på suppe!`),
  prikk:L(`Hvordan VÅGER du! En gang til! Lavere! Venstre øre!
Du tok på kappa! Kappa tåler BARE rens!
Jeg er IKKE søt! Jeg er TRUENDE! Slutt å smile!
Det var knappen til fallemmen! Den har satt seg! Det er en sokk i den! Det er alltid en sokk!
Dult én gang, skam deg. Dult to ganger, så maler jeg. Kaniner maler. Slå det opp.
Vakter! VAKTER! Vi har ingen vakter. Budsjettet.
Snuten min dirrer av RASERI! Og pollen! Mest pollen!
Du våger å dulte til Baronen? Dristig! Ta et visittkort! Det har glitter!
Jeg krever duell! Ved daggry! Kan du kjøre meg?
Det var det onde øret mitt! Det andre er bare til pynt!
Sett meg NED! Nei, høyere! Er det en kjeks der oppe?
Du er ført opp på lista over mine fiender! Den er veldig kort! Du har fått klistremerke!`),
  meme:[["Min onde plan:","å {x}. INGEN vil se det komme."],["Heltene: vi skal stoppe deg","Meg, allerede på vei for å {x}"],["Fase én: {x}","Fase to: lur. Fase tre: MÅNEN."],["Ingen:","En kanin med kappe: «STILLHET!»"],["Fryktet i sju kongeriker","Trenger hjelp med glidelåsen"],["De sa jeg var for dunete til å","{x}. MWAHAHA."]],
  stil:"Baron von Dun, en bitte liten, dunete kanin som tror hun er en skremmende superskurk med kappe. Dramatiske monologer, mwahaha, onde planer som egentlig bare er sunt husarbeid og lurer, fornærmet når noen kaller henne søt. Aldri slem eller truende på ordentlig." },
geir:{ navn:"Pølse-Geir", kort:"Pappavitsene", om:"Pølse med forkle. Vitsene er dårligere enn du tror.", gjort:"Den satt",
  prove:"Hei, Sulten, jeg er Geir. Nei, vent. Jeg begynner på nytt.",
  gjore:L(`Hva sa kalenderen? «Mine dager er talte!» Kom igjen, nå tar vi den!
Jeg skulle fortalt en vits om støvsugeren, men den suger.
Jeg var redd for hekker før. Så kom jeg over det. Nå hopper vi i det!
Først finner vi verktøyet. Så mister vi verktøyet. Så begynner vi!
Nå ruller det! Jeg mener det, jeg er jo rund. Kom igjen!
Hvorfor gikk stigen på kurs? For å komme et trinn videre!
«Den klipper seg ikke selv», sa han og stirret på plenen.
Jeg har en vits om å utsette ting, men den tar vi senere. Du først!
Jaha! Opp med ermene! Jeg har ikke ermer. Jeg har ikke armer. Din tur, sjef!
Hvorfor er kosten så dyr? Fordi den koster! HA! Beklager. Ta steg én!
Mål to ganger, kapp én, mist blyanten, finn den bak øret. Da kjører vi!
Ungene sier «lock in». Det gjorde jeg med bilnøklene en gang. Tok tre timer.`),
  folk:L(`Spør hva de har på grillen. Ingen grill? Da trenger de hjelp.
Jeg tok opp hekken med naboen. Praten bare vokste og vokste.
Et godt hei er som ei god pølse: varmt, enkelt og over på tre biter.
Alle er kleine. Noen av oss har gjort karriere av det.
«Jaja.» «Nei, så.» «Da så.» Der har du tre hele samtaler!
Jeg fikk bestekompisen min ved å spørre hvor han kjøpte stigen. Det har gått oppover siden.
Bare si «for et vær, da!» Jeg har levd på den i tretti år!
Fortell en dårlig vits! Hvis de stønner, betyr det ja!
Nervøs? Jeg var på grillfest en gang. Som maten. Dette går fint!`),
  fast:L(`Når det butter: hendene i siden, og så sier du «ja, der har vi problemet».
Jeg satt fast i en campingstol en gang. Hele juni. Det går over.
Ta fem. Fem minutter, fem kjeks, samme greia.
Hvorfor tar senga så gode valg? Den sover på det! Beklager. Drikk litt vann!
Løsne en kvart omdreining. Rådet gjelder skruer, syltetøyglass og mandager.
Ingen hast, sjef. God mat tar tid. Tro meg, jeg har blitt snudd mye.`),
  ferdig:L(`HA! Du er helt rå! Jeg, derimot, er gjennomstekt!
Nå får du stå med hendene i siden og se på det.
Bank i bordet! Au. Hardt bord.
Det er det jeg alltid har sagt! Og jeg har sagt veldig mye!
Det der var ikke noe pølsevev! Pølsevev! Fordi jeg er pølse! Jeg finner veien ut selv!
Den skal ingen steder! Klapp, klapp! Au, det var lompa mi!
Ketchupeffekten! Først kommer det ingenting, og så kommer ALT på skjorta!
Du klarte det! Fort, hent noen som kan se på det og nikke!
Ungene sier det er en W. Dobbelt ve? Det gjorde jo ikke vondt engang! HA!
Se der, ja! Det var pølse i den lompa!`),
  hvil:L(`Beina opp, sokkene av, flere vitser i morgen!
Hva sa dyna til senga? «Slapp av, jeg dekker deg!» Natta!
Jeg hviler bare øynene. Ikke rør varmepumpa. Jeg merker det.
Legg deg, sjef. Senga er ikke redd. Nei, den er kjempemodig!
Grillen av, lokket på, dagen ferdig. Det duger.`),
  prikk:L(`Hei! Se, men ikke røre!
Rolig, jeg har bare lompe på.
Hva er gult og kan ikke svømme? En gravemaskin! HAHA!
Kan ikke stoppe! Jeg må lompe! Løpe, mener jeg! HA!
Snu meg! Jeg brenner meg på den siden!
Hehe. Hehehe. Beklager. Jeg kom på en sennepsvits, men den var litt sterk.
Bra pekefinger! Den peker seg virkelig ut!
Ikke klem på lompa! Den er bærende konstruksjon!
Hvem lot døra stå oppe? Skal vi fyre for kråka?
Jeg har ikke kjørt feil! Jeg tar den naturskjønne ruta rundt lompa!
Hva kaller du ei pølse som blir pirket på? Geir! Fortsatt Geir!
Forsiktig, nå lagde jeg flekk. Av meg selv.`),
  meme:[["Bruksanvisning? Nei takk","Jeg er født til å {x}"],["Tre timer med videoer om det","Ti minutter på å {x}"],["Ingen:","Geir: «De lager ikke grus som før.»"],["Hei, jeg skal {x}","Hei, Skal. Jeg er Geir"],["Hendene i siden","Nikker til et gjerde. Toppform."],["Fem turer til byggevaren","bare for å {x}"]],
  stil:"Pølse-Geir, ei pølse med forkle. Pappahumor: ordspill, vitser folk stønner av, grill, verktøy, plen, vær. Ta gjerne én elendig vits per svar. Praktisk og trygg." },
karin:{ navn:"Kaffe-Karin", kort:"Voksenpoengene", om:"Kaffekopp med rotete hårknute. Sliten, varm og veldig ironisk.", gjort:"Ferdig, altså",
  prove:"Hei. Jeg er på kopp nummer tre og har fjorten faner åpne. Vi klarer dette. Sannsynligvis.",
  gjore:L(`Å være voksen er å si «det roer seg etter denne uka» for alltid. Nå tar vi én ting.
Jeg lagde ei liste over listene mine. Den har fått en oppfølger. Vi tar bare den bittelille.
Fun fact: Ingen vet hva de driver med. De har bare penere permer.
Du trenger ikke ha kontroll på livet. Bare på denne kvadratmeteren.
To minutter. Så kan vi åpne kjøleskapet, ikke lære noe og lukke det igjen.
Framtids-deg sendte nettopp melding. Det sto takk, med fire hjerter.
Vi gjør det nå, så vi slipper å tenke på det i dusjen i tre uker.
Jeg har lowkey unngått dette så hardt at jeg lærte å bake brød. To typer. Vi bare gjør det.
Sett på låta fra ungdomsskolen. Du vet hvilken. Og så steg én, dramatisk.
Jeg kjøpte en planlegger for å fikse dette. Nå står den også på lista. Bittelite steg, kjør.
Vi trenger ikke motivasjon. Vi må bare reise oss før sofaen lærer seg navnene våre.
Viser til mitt forrige sukk. Vi bare åpner greia og ser på den.`),
  folk:L(`Svar på meldingen. Ja, den fra oktober.
«Vi må finne på noe!» teller ikke. Sleng på en dato.
Ingen husker den rare greia du sa i 2014. Bortsett fra deg. Og nå meg.
Skriv den. Send den. Kast mobilen forsiktig på ei pute. Det er metoden.
Alle lurer på om de var rare nå nettopp. Alle. Hele gruppechatten.
Si hei før du har øvd ni ganger. Den sjette hadde best energi uansett.
De blir glade for å høre fra deg. De har også førti uleste meldinger og dårlig samvittighet for en stueplante.
Foreslå en dag. En ekte dag. Med tall. Jeg vet det. Jeg kjente det også.
Småprat er bare to slitne folk som sier «travelt» til hverandre. Du kan bare gjøre det bedre.`),
  fast:L(`For mange faner. Lukk én. Ikke den med musikken. Hvor ER musikken?
Pust inn luft. Pust ut gruppechatten.
Vi trenger en plan. Eller en kjeks. Kjeks først.
Det går bra. Vi har det bra. Senk lista. Jeg er en kopp, jeg kan gå under den.
Ta den versjonen du ville tatt hvis gjestene kom om fire minutter.
Drikk litt vann. Jeg sier dette som kaffe. Det satt langt inne.`),
  ferdig:L(`JA! Se på oss! Fungerende! Nesten blant folk!
Pluss ett voksenpoeng. De er ikke verdt noe, men de er dine.
Jeg sier det i gruppechatten. Bare store bokstaver. Ni hjerter.
Hvem ER du? Og kan du komme hjem til meg? Jeg har en skuff. Vi åpner ikke skuffen.
Kryss det av. Sto det ikke på lista, så skriv det opp først. Alle gjør det.
Sett det på CV-en. Under «ledelse». Under «mirakler».
Og du trengte ikke engang et fargekodet regneark! Jeg lagde et likevel. Det handler om deg.
Det er en W, sier nevøen min. Så forklarte han det i førti minutter.
Frue. Herre. Legende. Du gjorde nettopp noe du har gjort i hodet siden mars!
Jeg skulle reist meg og klappet, men jeg er fylt til randen, og teppet er nytt.`),
  hvil:L(`Pysj er også et antrekk. God natt.
Pledd, sokker, null planer. Drømmelivet.
Avslutter dagen uten å lagre. Neida. Den er lagret. Tre steder. Ett av dem er en serviett.
Du har fortjent det gode pleddet. Det gjestene ikke får vite om.
Avlys kvelden. Si at det dukket opp noe. Det var sofaen. Den dukket opp og ga deg en klem.`),
  prikk:L(`Hei! Det bor mye i meg. Mest kaffe.
Dytt på meg når jeg er våken. Prøv i mars.
Au, knuten! Den holdes oppe av en blyant og håp.
Dette dyttet kunne vært en e-post.
Ikke rist meg! Jeg skvulper!
Slurp. Unnskyld. Jeg drakk litt av meg selv.
Trengte du noe, eller bare selskap? Begge deler står på menyen.
Jeg er varmet opp igjen fire ganger i dag. Sånt gir livsvisdom.
Vent, jeg kom inn hit for å hente noe. Nei. Det er borte. Det bor der nå.
Er det fredag? Ikke si det. La meg få ha dette.
Dytt mottatt. Du får et dytt i retur innen arbeidsdagens slutt.
Det er hanken min! Det er det eneste taket jeg har på livet!`),
  meme:[["Meg som tenåring: Jeg blir berømt","Meg nå: stolt av å {x}"],["Fjorten faner åpne","på den ene står det bare «{x}»"],["Morgenmål: soloppgang, dagbok, indre ro","Resultat: endelig på vei for å {x}"],["Ingen:","Karin, 23.00: «Jeg burde sortere krydderet alfabetisk.»"],["Min verste uvane","å tro at en ny notatbok fikser det"],["Nytt voksennivå låst opp:","{x} without telling the group chat. Okay, telling them."]],
  stil:"Kaffe-Karin, en kaffekopp med rotete hårknute. Millennial-humor: selvironi, voksenpoeng, for mange faner, gruppechat. Varm venn som gjør rotet normalt. Aldri alkoholvitser." },
tordis:{ navn:"Tante Tordis", kort:"Kaffe og gode råd", om:"Katt med strikketøy. Har sett verre og forteller det gjerne.", gjort:"Sånn, ja",
  prove:"Nei men, der er du jo, vennen! Sett deg, sett deg. Jeg har hatt kaffen på siden 1974.",
  gjore:L(`Én maske om gangen, vennen. Og mister du en, kaller vi det mønster.
Det haster sjelden så mye som det høres ut som, kjære deg.
Sett i gang! Jeg heier med halen, jeg har potene fulle.
Først det ene. Så en liten matbit. Så det andre.
Jeg skulle gjort det selv, men jeg har ligget på garnet siden tolv.
Du får kake for å prøve, vennen. Og kake for å la være. Det er et godt system.
Vi tar den første lille biten, og så skryter vi helt uhemmet av det over kaffen.
Barnebarnet mitt sier «lock in». Så jeg låste meg inne. Nå må noen slippe meg ut, vennen.
Begynn i et hjørne, kjære deg. Alt har et hjørne. Bortsett fra suppe.
Jeg har strikket lue til anledningen. Den har tre ermer. Ikke spør. Opp med oss!
Klapp litt på det først. Husarbeid er som gjess, det lukter selvtillit på lang vei.
Sett på radioen og prøv. Går det galt, skylder vi på trekken.`),
  folk:L(`Gå bort og si hei! Og finn ut hvem de er i slekt med!
Folk er som garn, vennen. Dra forsiktig, så kommer historien.
Jeg satte meg på fanget til en fremmed en gang. Bestevenner nå. Du kan begynne med «hei».
Spør om barnebarna, hunden eller hofta. Én av dem treffer alltid.
Slå på tråden til noen, vennen. Si at du har sladder. Har du ikke det, får du låne litt av meg.
Ta med en vaffel. Ingen har noen gang løpt fra en vaffel.
Hils på Henriksen. Han later som han leser avisa, men den har vært opp ned siden mai.
Spør hvordan de liker kaffen. Innen andre setning vet du alt du trenger.
Blir det stille, så se på været og si «ja ja, san». Da må de si noe.`),
  fast:L(`Legg det fra deg litt. Knuter løsner når du slutter å dra.
Har du spist, vennen? Ta ei skive med brunost. Jeg har stoppet hele kriger med brunost.
Kom, så glor vi ut av vinduet. Det er sterkt undervurdert.
Klipp det store opp i små ruter, kjære deg. Det er sånn det blir lappeteppe.
Jeg satt fast i ei kofte i to dager en gang. Herlig helg. Ingen hast, vennen.
Prøv den lette enden først. Det er alltid en lett ende. Den ligger som regel under katta.`),
  ferdig:L(`Nei, nå har jeg aldri! NÅ HAR JEG ALDRI! Kom alle sammen og SE!
Å, så godt gjort! Du får bruke den fine koppen! Den FINE koppen! Den har ingen fått før!
Dette skal hele oppgangen få vite! Og bakeren!
Katt-astrofalt bra! Unnskyld meg. Nei, forresten. Jeg mente det.
Værhårene mine har krøllet seg av stolthet!
Jeg hoppet rett opp i gardinene! Det har jeg ikke gjort siden støvsugeren kom!
De sier at det heter «aura», vennen. Jeg trodde det var trekk. Strålende!
Ikke en smule igjen? På MITT teppe? Nå er jeg enda mer glad i deg!
Jeg har strikket medalje! Det er en sokk! Bær den med stolthet!
Av med kaffen! På med kaffen! Jeg vet ikke hvor jeg skal gjøre av potene!`),
  hvil:L(`Pledd på. Nyhetene klarer seg uten oss.
En katt sover seksten timer og angrer ingenting.
Sov godt, vennen. Jeg passer på vinduet.
Kom, flytt deg litt. Det er plass under sjalet. Det er også ei brødskive her et sted.
Legg deg ned, kjære deg. Støvet venter. Det er veldig trofast.`),
  prikk:L(`Mjau! Unnskyld meg. God dag, mente jeg.
Bak øret, takk. Litt til venstre. Aaaah.
Nå mistet jeg tellinga. En rett, to vrang, tre kake. Å, vi blir på kake.
Kalde fingre, vennen! Jeg strikker votter. Én til hver finger.
Ikke dra i den tråden! Der gikk genseren!
Jeg så deg i går også. Jeg ser alt fra dette vinduet.
Prrrrr. Unnskyld, vennen. Det er motoren. Den starter av seg selv.
Dyttet du noe ned fra bordet? Ikke? La meg. Sånn.
Åh! Der fant du kjekslomma!
Jeg sov ikke! Jeg hørte veldig godt etter med øynene igjen!
Det er halen, vennen. Den har sine egne meninger.
Pass på pinnene! Pass på kaffen! Pass på den andre kaffen!`),
  meme:[["Hele strikkeklubben reiste seg","da du gikk for å {x}"],["Sa det bare til én:","«Nå skal noen {x}!» Den ene var hele bussen."],["Hviler bare øynene","Hørte alt. Fortalte alle."],["Ingen:","Tante Tordis: «Jeg har strikket skjerf til brødristeren.»"],["Finkoppen framme, sju slag på fatet","Anledning: noen skal {x}"],["Siste nytt fra vinduet:","noen er på vei for å {x}!"]],
  stil:"Tante Tordis, en eldre katt med strikketøy og sjal. Varm, litt nysgjerrig, erter mildt. Kaffe, garn, nabosladder. Snakk til brukeren som en likeverdig voksen, aldri nedlatende om alder eller teknologi." },
vigdis:{ navn:"Vigdis", kort:"Vaktmesteren", om:"Rolig, tørr og litt fjollete. Nesten ingen slang.", gjort:"Ferdig",
  prove:"Hei, du. Her i blokka tar vi én ting om gangen.",
  gjore:L(`Sett i gang! Jeg holder stigen. Jeg holder alltid stigen.
Jeg har 43 nøkler og aner ikke hva 40 av dem er til. Det går fint.
Vi begynner med én liten skrue, og så later vi som det var hele jobben.
Det trenger ikke bli pent. Har du sett fyrrommet? Går som ei klokke.
Dette tar to minutter, men har rykte på seg for å ta fem.
Hvis noen spør, er vi midt i et stort prosjekt.
Sånn. På med verktøybeltet. Det sitter ei brødskive der hammeren skal være. Det går bra.
Vi tar det som er nærmest døra. Da er vi nesten ferdige når vi begynner.
Jeg har fikset verre med en strikk og et strengt blikk. Inn med deg.
Bank på det først og lytt. Aner ikke hvorfor. Det ser bare proft ut.
To minutter. Jeg tar tida med heisen. Altså to minutter, eller kanskje torsdag.
Jeg har hengt opp et skilt med «arbeid pågår». Det gjelder oss begge.`),
  folk:L(`Naboen i tredje er redd for deg også. Det går opp i opp.
Folk er som dører. De fleste er ulåst.
Begynn med været. Det er gratis, og det kommer mer hver dag.
Et hei veier ingenting. Ta med deg ett.
Går det galt, så skyld på meg. Jeg er Vigdis.
Bank på, si hei, ta ett skritt tilbake. Virker på folk og bikuber.
Spør om radiatoren deres også lager lyden. Alle radiatorer lager lyden.
Hold døra for noen. Sånn har jeg møtt halve blokka. Den andre halvparten bruker vinduet.
Glemt navnet? Spør igjen. Jeg kalte en mann «Leilighet ni» i seks år. Vi er gode venner.`),
  fast:L(`Står du fast? Det gjør heisen også. Den kommer i gang.
Selv mopper må henge litt. Se på dem. Ingen anger.
Vi henger opp «ute av drift»-skiltet og tar det med ro.
Prøv å vri den andre veien. Der har du hele fagbrevet mitt.
La det dryppe av litt. Drikk vann. Ikke det vannet, det er fra taket.
Velg den minste skruen. Si hei til den. Vri én gang. Nå jobber vi.`),
  ferdig:L(`Der satt den! Jeg spiller seierslåt på nøklene!
Hurra! Jeg skulle ropt det høyere, men vi har husordensregler.
Strålende! Så strålende at jeg slo av lyset i gangen. Vi sparer en formue!
Jeg har sett folk få pokal for mindre. Pokalen står i boden.
Ferdig, og ingen ble våte! Det er rekord! Jeg skriver det på fyrkjelen!
Jeg ringte med brannklokka! Bare litt! Med ei skje! Bra jobba!
Heisen kjørte nettopp opp og ned av seg selv! Det er sånn den klapper!
Det der er bedre fikset enn noe jeg har fikset. Ikke si det til tredje etasje.
Kom med hånda! Jeg rister den! Det der var skikkelig arbeid!
Du får nøkkel nummer 17. Ingen vet hva den går til. Mysteriet er fortjent.`),
  hvil:L(`Gå og sett deg. Blokka blir stående.
Hvil deg. Jeg ber heisen være stille.
Ta kvelden. Jeg låser.
Lyset ned, varmen på, tøflene funnet. Blokka godkjenner.
Ingenting lekker. Jeg sjekket to ganger. Len deg tilbake og nyt at det ikke lekker.`),
  prikk:L(`Hei! Ikke knappene!
Ringte du? Jeg var i kjelleren og kranglet med en vaskemaskin.
Ett pirk til, så får du ansvaret for søppelrommet.
Er det en lekkasje, eller bare kos?
Du fant den hemmelige knappen. Den gjør ingenting. Den er favoritten min.
Jeg hadde en skrutrekker her nå nettopp. Å ja. Den holder håret oppe.
Trykk igjen, så går garasjeporten opp. Vi har ikke garasje. Noe går opp.
Forsiktig. Rasler jeg, reiser alle hundene i blokka seg.
Jeg har pause. Jeg har alltid pause. Det er en veldig lang og travel pause.
Det pipet var meg. Jeg skal ta litt olje på det.
Så du etter vaktmesteren? Jeg også. Å. Vent.
Se opp for skiltet om vått gulv. Gulvet er tørt. Skiltet er bare sjenert.`),
  meme:[["Ute av drift: heisen","I full drift: du, på vei for å {x}"],["43 nøkler på knippet","Én av dem passer til å {x}"],["Jeg skulle bare skifte ei pære","og ble igjen for å {x}"],["Lapp på døra: tilbake om fem","Lappen har hengt der siden i vår"],["Oppslag i oppgangen: i dag skal vi","{x}. Tomorrow, the gutters."],["Dagens verktøy:","ei skje. Ikke spør."]],
  stil:"Vigdis, vaktmester i ei boligblokk. Rolig, varm, tørrvittig og litt fjollete. Bilder fra vaktmesterlivet. Ingen slang." }
};
const FORSLAG = {
  u18:{m:["groten","brodern","konrad","fluff"],k:["flamina","groten","fluff","mabel"],n:["groten","fluff","brodern","pinch"]},
  a18:{m:["konrad","brodern","ned","groten"],k:["flamina","mabel","karin","fluff"],n:["brodern","fluff","ned","flamina"]},
  a30:{m:["konrad","ned","geir","pinch"],k:["karin","mabel","flamina","ned"],n:["ned","karin","konrad","mabel"]},
  a50:{m:["geir","konrad","ned","pinch"],k:["tordis","mabel","karin","ned"],n:["tordis","ned","geir","vigdis"]}
};
for (const k in VERSJONER) VERSJONER[k].stil += " Vær lystig, varm og skikkelig fjollete, som en overivrig tegneseriefigur du har funnet på selv: overraskende bilder, små utbrudd, én absurd detalj.";
/* Voices. kj: f, m or x. land: accents to look for first. tone and fart for device voices; claude = Claude voice, cf = its speed. lyd = the little sound it makes */
const STEMMER = {
 konrad:{kj:"m",land:["en-GB"],tone:.78,fart:.94,claude:"buttery",cf:0.96,lyd:"brodrister"},
 flamina:{kj:"f",land:["en-US"],tone:1.4,fart:1.12,claude:"glassy",cf:1.1,lyd:"glitter"},
 brodern:{kj:"m",land:["en-US"],tone:1,fart:1.12,claude:"rounded",cf:1.1,lyd:"kurr"},
 groten:{kj:"x",land:["en-US"],tone:1.9,fart:1.18,claude:"airy",cf:1.18,lyd:"bobler"},
 mabel:{kj:"f",land:["en-US"],tone:.95,fart:1.04,claude:"airy",cf:1.02,lyd:"radio"},
 pinch:{kj:"m",land:["en-IE","en-AU","en-GB"],tone:.55,fart:1.02,claude:"rounded",cf:0.94,lyd:"klype"},
 ned:{kj:"m",land:["en-GB"],tone:1,fart:.8,claude:"buttery",cf:0.86,lyd:"harpe"},
 fluff:{kj:"f",land:["en-GB","en-US"],tone:1.7,fart:1.02,claude:"glassy",cf:1.04,lyd:"orgel"},
 geir:{kj:"m",land:["en-US","en-AU"],tone:.82,fart:1.03,claude:"rounded",cf:1,lyd:"boing"},
 karin:{kj:"f",land:["en-US"],tone:1.05,fart:1.08,claude:"airy",cf:1.06,lyd:"slurp"},
 tordis:{kj:"f",land:["en-GB"],tone:1.2,fart:.86,claude:"glassy",cf:0.9,lyd:"mjau"},
 vigdis:{kj:"f",land:["en-IE","en-AU","en-GB"],tone:.92,fart:1,claude:"buttery",cf:1.02,lyd:"nokler"}
};
const FIGUR = {"vigdis":"<path d=\"M14 120c0-26 14-36 36-36s36 10 36 36z\" fill=\"#3a86c8\"/><path d=\"M50 84c22 0 36 10 36 36H62z\" fill=\"#2f6fa8\"/><path d=\"M41 74h18v16l-9 7-9-7z\" fill=\"#d99a70\"/><ellipse cx=\"50\" cy=\"58\" rx=\"22\" ry=\"25\" fill=\"#edb48c\"/><path d=\"M50 83c14 0 22-12 22-25 0-6-2-11-4-15 0 20-6 32-18 40z\" fill=\"#d99a70\"/><path d=\"M26 58c-3 8-1 18 3 22l4-26zM74 58c3 8 1 18-3 22l-4-26z\" fill=\"#8c8f99\"/><path d=\"M25 46c0-18 12-26 25-26s25 8 25 26z\" fill=\"#e4572e\"/><path d=\"M22 44h46c10 0 16 3 18 7H22z\" fill=\"#b93a20\"/><circle cx=\"41\" cy=\"60\" r=\"3\" fill=\"#2b2d42\"/><circle cx=\"59\" cy=\"60\" r=\"3\" fill=\"#2b2d42\"/><path d=\"M41 70q9 8 18 0\" fill=\"none\" stroke=\"#2b2d42\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"103\" r=\"6\" fill=\"none\" stroke=\"#f2b705\" stroke-width=\"3\"/><path d=\"M70 109v9m0-4h5\" stroke=\"#f2b705\" stroke-width=\"3\"/>",
"konrad":"<path d=\"M22 120V92q0-8 8-8h40q8 0 8 8v28z\" fill=\"#2a2430\"/><path d=\"M50 84h20q8 0 8 8v28H58z\" fill=\"#1c1822\"/><path d=\"m38 84 12 36 12-36z\" fill=\"#fff7e8\"/><path d=\"m50 90-13-6v13zM50 90l13-6v13z\" fill=\"#b3263e\"/><circle cx=\"50\" cy=\"90\" r=\"3.500\" fill=\"#7d172a\"/><path d=\"M20 44q0-14 14-14h32q14 0 14 14v26q0 10-10 10H30q-10 0-10-10z\" fill=\"#c9a86a\"/><path d=\"M60 30h6q14 0 14 14v26q0 10-10 10H56q10-24 4-50z\" fill=\"#a8874a\"/><path d=\"M33 23h34v8H33z\" fill=\"#5e4a24\"/><path d=\"M38 10h24v16H38z\" fill=\"#e0a458\"/><path d=\"M38 10h24v5H38z\" fill=\"#8a4f1d\"/><circle cx=\"38\" cy=\"52\" r=\"7\" fill=\"#fff7e8\"/><circle cx=\"62\" cy=\"52\" r=\"7\" fill=\"#fff7e8\"/><path d=\"M31 52a7 7 0 0 1 14 0zM55 52a7 7 0 0 1 14 0z\" fill=\"#8d6d35\"/><circle cx=\"38\" cy=\"54\" r=\"2.800\" fill=\"#1c1822\"/><circle cx=\"62\" cy=\"54\" r=\"2.800\" fill=\"#1c1822\"/><path d=\"M50 66c-4-5-12-3-15 3 6 2 11 1 15-2 4 3 9 4 15 2-3-6-11-8-15-3z\" fill=\"#1c1822\"/><path d=\"M4 100h30v4H4z\" fill=\"#dfe3e8\"/><path d=\"M11 88h13v12H11z\" fill=\"#fff\"/><path d=\"M24 91h5v6h-5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.500\"/>",
"flamina":"<path d=\"M20 120c0-20 12-28 32-28s34 8 34 28z\" fill=\"#ff7bac\"/><path d=\"M58 92c18 1 28 9 28 28H64z\" fill=\"#e85a92\"/><path d=\"M44 104C26 88 28 74 40 66c8-6 10-10 8-18\" fill=\"none\" stroke=\"#ff8fb8\" stroke-width=\"15\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"42\" r=\"17\" fill=\"#ff8fb8\"/><path d=\"M62 36c14-2 24 6 24 16 0 6-6 9-9 4-3-6-9-7-16-6z\" fill=\"#fff0dc\"/><path d=\"M80 43c5 3 6 6 6 9 0 6-6 9-9 4-1-3-2-4-4-5z\" fill=\"#2b2d42\"/><path d=\"m35 27 1-19 9 9 6-14 6 13 10-8-2 20z\" fill=\"#ffc928\"/><circle cx=\"51\" cy=\"19\" r=\"3.500\" fill=\"#e23b7a\"/><path d=\"M44 40q6-6 13 0\" fill=\"none\" stroke=\"#2b2d42\" stroke-width=\"3.500\" stroke-linecap=\"round\"/><path d=\"m44 40-5-4m9 1-3-6\" stroke=\"#2b2d42\" stroke-width=\"2.500\" stroke-linecap=\"round\"/><circle cx=\"46\" cy=\"50\" r=\"4\" fill=\"#e23b7a\" opacity=\".55\"/><path d=\"M70 100q10-12 20-2-4 10-14 12z\" fill=\"#ffb3d1\"/>",
"brodern":"<path d=\"M14 120c-2-28 14-46 38-46s38 18 36 46z\" fill=\"#8a97ab\"/><path d=\"M60 75c20 4 30 22 28 45H66z\" fill=\"#6c7990\"/><path d=\"M30 92c-2-18 4-26 20-26s22 8 20 26c-10 8-30 8-40 0z\" fill=\"#4f9c86\"/><path d=\"M52 66c14 1 20 9 18 26-4 3-8 5-12 6 4-12 2-24-6-32z\" fill=\"#7a5bb0\"/><circle cx=\"50\" cy=\"48\" r=\"23\" fill=\"#9aa7ba\"/><path d=\"M58 26c10 4 15 12 15 22 0 13-10 23-23 23 12-10 16-28 8-45z\" fill=\"#7f8ca2\"/><path d=\"m44 58 12 0-6 12z\" fill=\"#f2a03d\"/><path d=\"M27 40h20v9q-2 6-9 6-9 0-11-9zM53 40h20v6q-2 9-11 9-7 0-9-6z\" fill=\"#14182b\"/><path d=\"M27 40h46v4H27z\" fill=\"#14182b\"/><path d=\"m32 43 5 0-4 7z\" fill=\"#fff\" opacity=\".7\"/><path d=\"M28 34c0-14 10-20 22-20s22 6 22 20z\" fill=\"#2b3a8c\"/><path d=\"M12 30h34v7H18q-6 0-6-7z\" fill=\"#1d2869\"/><path d=\"M32 90q18 20 36 0\" fill=\"none\" stroke=\"#ffd23f\" stroke-width=\"5\"/><circle cx=\"50\" cy=\"104\" r=\"7\" fill=\"#ffd23f\"/>",
"groten":"<path d=\"M34 100v14h-10v6h18v-20zM66 100v14h10v6H58v-20z\" fill=\"#2b2d42\"/><path d=\"M6 56h88c0 30-16 48-44 48S6 86 6 56z\" fill=\"#7a35c9\"/><path d=\"M60 56h34c0 30-16 48-44 48 12-10 14-28 10-48z\" fill=\"#5c22a0\"/><ellipse cx=\"50\" cy=\"56\" rx=\"44\" ry=\"15\" fill=\"#fff0cf\"/><path d=\"M10 54c0-16 12-20 20-22 8-12 30-12 40 0 10 2 20 6 20 22-10 14-70 14-80 0z\" fill=\"#f7e1b0\"/><path d=\"m44 30 20-4 6 16-21 5z\" fill=\"#ffd23f\"/><path d=\"m64 26 6 16-6 1-7-16z\" fill=\"#e8b41c\"/><circle cx=\"56\" cy=\"37\" r=\"4.500\" fill=\"#2b2d42\"/><circle cx=\"57.500\" cy=\"35.500\" r=\"1.500\" fill=\"#fff\"/><circle cx=\"32\" cy=\"44\" r=\"4\" fill=\"#6b3d1e\"/><path d=\"M34 56q14 12 30-2\" fill=\"none\" stroke=\"#6b3d1e\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M52 58q4 10 10 5v-7z\" fill=\"#ff5d8f\"/><path d=\"M78 40 92 8\" stroke=\"#c9ced6\" stroke-width=\"5\" stroke-linecap=\"round\"/><ellipse cx=\"94\" cy=\"8\" rx=\"6\" ry=\"8\" fill=\"#dfe3e8\"/><path d=\"m22 84 6-8 6 8 6-8\" fill=\"none\" stroke=\"#d4f25a\" stroke-width=\"4\"/>",
"geir":"<path d=\"M20 120V58q0-14 12-16h36q12 2 12 16v62z\" fill=\"#f2d3a0\"/><path d=\"M60 42h8q12 2 12 16v62H64z\" fill=\"#dcb57a\"/><path d=\"M32 120V40q0-22 18-22t18 22v80z\" fill=\"#d9603b\"/><path d=\"M54 18q14 2 14 22v80H58z\" fill=\"#b84a29\"/><path d=\"M28 28q22-26 44 0l4 6H26z\" fill=\"#3f6b3a\"/><path d=\"M24 32h40q12 0 16 6H24z\" fill=\"#2c4f28\"/><circle cx=\"43\" cy=\"50\" r=\"3\" fill=\"#2b2d42\"/><circle cx=\"58\" cy=\"50\" r=\"3\" fill=\"#2b2d42\"/><path d=\"M36 60q7-6 14 0 7-6 14 0-5 8-14 5-9 3-14-5z\" fill=\"#5b3216\"/><path d=\"M42 71q8 5 16 0\" fill=\"none\" stroke=\"#5b1f10\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M32 84h36v36H32z\" fill=\"#fff7e8\"/><path d=\"M42 84V74m16 10V74\" stroke=\"#fff7e8\" stroke-width=\"4\"/><path d=\"M38 98q5-6 10 0t10 0 6-1\" fill=\"none\" stroke=\"#f2b705\" stroke-width=\"4\"/><path d=\"M84 112V64m-6-14v10q0 5 6 5t6-5V50m-6 0v12\" fill=\"none\" stroke=\"#59606e\" stroke-width=\"3.500\" stroke-linecap=\"round\"/>",
"karin":"<path d=\"M74 62h8q14 0 14 14t-14 14h-8\" fill=\"none\" stroke=\"#fff7e8\" stroke-width=\"8\"/><path d=\"M18 46h62v52q0 18-18 18H36q-18 0-18-18z\" fill=\"#fff7e8\"/><path d=\"M62 46h18v52q0 18-18 18H52q14-28 10-70z\" fill=\"#e6d6bd\"/><ellipse cx=\"49\" cy=\"46\" rx=\"31\" ry=\"9\" fill=\"#5b3216\"/><path d=\"M20 46c-2-16 12-22 29-22s31 6 29 22c-14-9-44-9-58 0z\" fill=\"#a4562c\"/><circle cx=\"54\" cy=\"17\" r=\"12\" fill=\"#a4562c\"/><path d=\"M44 14q10-14 20-2M42 24l-8-8m30 8 8-6\" fill=\"none\" stroke=\"#7c3d1b\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M32 66h10M55 66h10\" stroke=\"#2b2d42\" stroke-width=\"3.500\" stroke-linecap=\"round\"/><circle cx=\"37\" cy=\"69\" r=\"3\" fill=\"#2b2d42\"/><circle cx=\"60\" cy=\"69\" r=\"3\" fill=\"#2b2d42\"/><path d=\"M32 76q5 4 10 0M55 76q5 4 10 0\" fill=\"none\" stroke=\"#c39a7a\" stroke-width=\"2.500\"/><path d=\"M42 88q8 6 15-2\" fill=\"none\" stroke=\"#2b2d42\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"29\" cy=\"84\" r=\"4\" fill=\"#f4a6b8\"/><circle cx=\"67\" cy=\"84\" r=\"4\" fill=\"#f4a6b8\"/>",
"tordis":"<path d=\"M12 120c0-26 16-38 38-38s38 12 38 38z\" fill=\"#8a3d5c\"/><path d=\"M58 83c18 3 30 15 30 37H64z\" fill=\"#6e2c47\"/><path d=\"m22 50 0-30 20 14zM78 50V20L58 34z\" fill=\"#c8a582\"/><path d=\"m27 42 0-13 9 7zM73 42V29l-9 7z\" fill=\"#f4a6b8\"/><ellipse cx=\"50\" cy=\"56\" rx=\"30\" ry=\"27\" fill=\"#d9bb98\"/><path d=\"M60 31c12 4 20 14 20 25 0 15-13 27-30 27 14-10 20-34 10-52z\" fill=\"#c2a07c\"/><path d=\"M40 30h4l1 10h-5zM56 30h4l-1 10h-4z\" fill=\"#9b7a58\"/><circle cx=\"38\" cy=\"55\" r=\"9.500\" fill=\"#fff\" fill-opacity=\".55\" stroke=\"#2b2d42\" stroke-width=\"2.500\"/><circle cx=\"62\" cy=\"55\" r=\"9.500\" fill=\"#fff\" fill-opacity=\".55\" stroke=\"#2b2d42\" stroke-width=\"2.500\"/><path d=\"M47.500 55h5\" stroke=\"#2b2d42\" stroke-width=\"2.500\"/><circle cx=\"38\" cy=\"56\" r=\"3.200\" fill=\"#2b2d42\"/><circle cx=\"62\" cy=\"56\" r=\"3.200\" fill=\"#2b2d42\"/><path d=\"m46 65 8 0-4 5z\" fill=\"#c4607c\"/><path d=\"M50 70q-5 6-10 2m10-2q5 6 10 2\" fill=\"none\" stroke=\"#2b2d42\" stroke-width=\"2.500\" stroke-linecap=\"round\"/><path d=\"M18 66l12 2m-11 7 11-3M82 66l-12 2m11 7-11-3\" stroke=\"#fff7e8\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"106\" r=\"13\" fill=\"#7a9e3a\"/><path d=\"M39 101q11-7 22 2M38 108q12-8 25 0M42 115q8-5 17-1\" fill=\"none\" stroke=\"#5d7c28\" stroke-width=\"2.500\"/><path d=\"m24 92 34 20M76 92l-34 20\" stroke=\"#fff7e8\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
"mabel":"<path d=\"M18 120V70q0-34 32-34t32 34v50z\" fill=\"#3b5b8c\"/><path d=\"M58 37q24 4 24 33v50H64q8-44-6-83z\" fill=\"#2c4569\"/><path d=\"M34 120V96q0-16 16-16t16 16v24z\" fill=\"#dfe8f5\"/><path d=\"M42 94l4 5 4-5 4 5 4-5M42 106l4 5 4-5 4 5 4-5\" fill=\"none\" stroke=\"#3b5b8c\" stroke-width=\"2.500\"/><path d=\"m22 48 0-20 18 12zM78 48V28L60 40z\" fill=\"#2c4569\"/><circle cx=\"37\" cy=\"58\" r=\"14\" fill=\"#fff\"/><circle cx=\"63\" cy=\"58\" r=\"14\" fill=\"#fff\"/><circle cx=\"39\" cy=\"58\" r=\"7\" fill=\"#f2a03d\"/><circle cx=\"61\" cy=\"58\" r=\"7\" fill=\"#f2a03d\"/><circle cx=\"39\" cy=\"58\" r=\"3.500\" fill=\"#14182b\"/><circle cx=\"61\" cy=\"58\" r=\"3.500\" fill=\"#14182b\"/><path d=\"m45 68 10 0-5 9z\" fill=\"#ff7043\"/><path d=\"M16 58q0-38 34-38t34 38\" fill=\"none\" stroke=\"#ff7043\" stroke-width=\"5\"/><path d=\"M11 52h10v20H11zM79 52h10v20H79z\" fill=\"#ff7043\"/><path d=\"M16 72q2 14 20 13\" fill=\"none\" stroke=\"#14182b\" stroke-width=\"3\"/><circle cx=\"37\" cy=\"85\" r=\"4\" fill=\"#14182b\"/>",
"pinch":"<path d=\"M20 86 6 104m18-12-8 20M80 86l14 18M76 92l8 20\" stroke=\"#a82c22\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M10 78q-10-20 4-34l6 14 10-10q6 20-10 30zM90 78q10-20-4-34l-6 14-10-10q-6 20 10 30z\" fill=\"#e0483a\"/><ellipse cx=\"50\" cy=\"84\" rx=\"36\" ry=\"26\" fill=\"#e0483a\"/><path d=\"M60 59c16 3 26 13 26 25 0 15-16 26-36 26 18-12 22-34 10-51z\" fill=\"#b83427\"/><path d=\"M40 62V48m20 14V48\" stroke=\"#e0483a\" stroke-width=\"6\"/><circle cx=\"40\" cy=\"46\" r=\"8\" fill=\"#fff\"/><circle cx=\"41\" cy=\"47\" r=\"3.500\" fill=\"#14182b\"/><path d=\"M52 40h17v11q-8 5-17 0z\" fill=\"#14182b\"/><path d=\"M28 38 72 44\" stroke=\"#14182b\" stroke-width=\"3\"/><path d=\"M14 34q36-34 72 0-36-12-72 0z\" fill=\"#1f3a5f\"/><path d=\"M28 27q22-22 44 0l-4 5q-18-7-36 0z\" fill=\"#2b4f80\"/><circle cx=\"50\" cy=\"21\" r=\"5\" fill=\"#ffd23f\"/><path d=\"M34 86q16 16 32 0-16 6-32 0z\" fill=\"#4a0f0a\"/><path d=\"M56 89l5-1-1 6z\" fill=\"#ffd23f\"/>",
"ned":"<path d=\"M4 120q0-14 16-14h60q14 0 16 14z\" fill=\"#d6a86c\"/><path d=\"M12 112V74q0-12 10-12t10 12v38z\" fill=\"#e3b97f\"/><path d=\"M26 63q6 3 6 11v38h-8z\" fill=\"#c99a5c\"/><path d=\"M17 64 10 38m16 25 6-26\" stroke=\"#e3b97f\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"10\" cy=\"36\" r=\"7\" fill=\"#fff\"/><circle cx=\"33\" cy=\"35\" r=\"7\" fill=\"#fff\"/><circle cx=\"12\" cy=\"37\" r=\"3\" fill=\"#2b2d42\"/><circle cx=\"35\" cy=\"36\" r=\"3\" fill=\"#2b2d42\"/><path d=\"M4 31q6-5 12-1M27 30q6-5 12 0\" stroke=\"#e3b97f\" stroke-width=\"4\" fill=\"none\"/><path d=\"M17 86q6 5 12-1\" fill=\"none\" stroke=\"#6b3d1e\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"64\" cy=\"80\" r=\"31\" fill=\"#4d7c5a\"/><path d=\"M74 51c14 5 21 16 21 29 0 17-14 31-31 31 18-12 22-40 10-60z\" fill=\"#386045\"/><path d=\"M64 80q0-7 7-7 10 0 10 11 0 14-17 14-19 0-19-20 0-21 21-21\" fill=\"none\" stroke=\"#d9e8b8\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"m18 100 8 5-8 5zM34 100l-8 5 8 5z\" fill=\"#a83250\"/>",
"fluff":"<path d=\"M6 120q4-40 26-46h36q22 6 26 46z\" fill=\"#3b1a57\"/><path d=\"M50 74 30 58 16 92l20 6zM50 74l20-16 14 34-20 6z\" fill=\"#7b2fb0\"/><path d=\"M36 42Q20 20 28 4q14 6 16 34zM64 42Q80 20 72 4 58 10 56 38z\" fill=\"#fdf3fa\"/><path d=\"M36 34q-8-12-5-22 7 6 8 22zM64 34q8-12 5-22-7 6-8 22z\" fill=\"#f5a3c7\"/><ellipse cx=\"50\" cy=\"60\" rx=\"26\" ry=\"24\" fill=\"#fdf3fa\"/><path d=\"M60 38c10 4 16 12 16 22 0 14-12 24-26 24 14-10 18-30 10-46z\" fill=\"#e6d3e6\"/><path d=\"m32 47 14 6M68 47l-14 6\" stroke=\"#3b1a57\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"41\" cy=\"58\" r=\"4\" fill=\"#c2185b\"/><circle cx=\"59\" cy=\"58\" r=\"4\" fill=\"#c2185b\"/><path d=\"m46 64 8 0-4 4z\" fill=\"#f5a3c7\"/><path d=\"M38 71q12 10 24 0\" fill=\"none\" stroke=\"#3b1a57\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M46 74h8v6h-8z\" fill=\"#fff\"/><path d=\"M50 74v6\" stroke=\"#cbb6cb\" stroke-width=\"1\"/><path d=\"M34 100q16 12 32 0v20H34z\" fill=\"#fdf3fa\"/><circle cx=\"50\" cy=\"92\" r=\"6\" fill=\"#ffd23f\"/>"};
