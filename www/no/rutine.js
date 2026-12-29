/* My morning / My evening: the same few small things, one at a time. No clock, no streak.
   [step, how-to, smallest version]. Meds text is the same careful line as in the meds recipe. */
const RMEDS = ['Ta medisinene', 'Slik det står på etiketten. Er du usikker på om du allerede har tatt dem, så ikke gjett. Sjekk pakka eller spør på apoteket.', 'Finn pakka. Se på etiketten.'];
const RUTINE = {
  m: { navn: 'Min morgen', ord: 'morgen', rut: 'morgenrutinen', valg: [
    ['Føttene på gulvet', 'Å sitte på sengekanten teller.', 'Stikk én fot ut av dyna.'],
    ['Dra fra gardinene', 'Dagslys, også den grå typen.', 'Kjenn på gardina. Si hei til den.'],
    ['Drikk litt vann', 'Rett fra springen går fint.', 'Ta et glass.'],
    RMEDS,
    ['Spis noe', 'Alt med innpakning teller.', 'Åpne kjøleskapet eller et skap. Se.'],
    ['Puss tennene', 'Oppe, nede, ferdig.', 'Ta opp tannbørsten.'],
    ['Kle på deg', 'Rent nok er rent.', 'Ta på én sokk.'],
    ['Nøkler, mobil, lommebok', 'Si dem høyt mens du kjenner på dem.', 'Finn nøklene. Bare nøklene.']] },
  k: { navn: 'Min kveld', ord: 'kveld', rut: 'kveldsrutinen', valg: [
    ['Mobilen på lading', 'På andre siden av rommet, hvis du tør.', 'Finn ledningen.'],
    ['Klær klare til i morgen', 'En haug på en stol er perfekt.', 'Finn fram sokkene til i morgen.'],
    ['Nøklene ved døra', 'Samme sted hver kveld. Framtids-deg blir skikkelig høy på pæra.', 'Finn ut hvor nøklene er.'],
    RMEDS,
    ['Puss tennene', 'Oppe, nede, ferdig.', 'Ta opp tannbørsten.'],
    ['Én titt på morgendagen', 'Kalender eller liste. Én titt, så lukker du.', 'Åpne kalenderen.'],
    ['Demp lyset', 'Én liten lampe holder.', 'Slå av ett lys.'],
    ['Legg deg i senga', 'Du trenger ikke sove ennå. Bare vær vannrett.', 'Sett deg på sengekanten.']] }
};
/* Words that mean medicine, in English and Norwegian. Used to keep the warning visible. */
const MEDS = /\b(meds?|medic(ine|ation)s?|pills?|tablets?|adderall|ritalin|concerta|vyvanse|elvanse|strattera|antidepressants?|insulin|antibiotics?|inhaler|melatonin|medisin(en|er|ene)?|pillene?|pillen|tablett(en|er|ene)?)\b/i;
