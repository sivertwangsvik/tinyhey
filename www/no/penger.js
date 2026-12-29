/* The money round: look first, pay later. One place at a time, then one bill at a time. */
const PNORSK = NORGE;
const PSTED = [
  { t: 'Åpne e-posten. Søk etter ett ord.', u: 'Du ser bare på lista. Ingenting må åpnes eller betales ennå.', ord: PNORSK ? ['faktura', 'forfall', 'purring', 'inkasso', 'betaling', 'invoice'] : ['invoice', 'forfall', 'reminder', 'overdue', 'inkassovarsel'] },
  { t: 'Åpne meldingene. Samme type ord.', u: 'Purringer liker å gjemme seg blant hentekodene.', ord: PNORSK ? ['faktura', 'purring', 'betal', 'inkasso'] : ['payment', 'overdue', 'bill', 'reminder'] },
  { t: 'Åpne bankappen. Se etter betalinger som venter.', u: PNORSK ? 'Se etter «til godkjenning», «eFaktura» eller «forfall». Bare se.' : 'Heter ofte «kommende», «forfall» eller «til godkjenning». Bare se.' },
  { t: 'Sjekk postkassa og papirbunken.', u: 'Åpne hver konvolutt og legg arket flatt. Det er hele steget.' }];
/* id, button, order, small title, task text, steps with how-to */
const PTYPE = [
  { id: 'inkasso', k: 'Inkasso', p: 0, lett: 'Denne tar vi først', tekst: n => `Betal ${n} (inkasso)`, steg: [
    ['Finn det nyeste brevet eller e-posten', 'Bare den nyeste gjelder. Beløpet kan ha økt, så de gamle kan ligge i en bunke.'],
    ['Sjekk at du vet hva det gjelder', 'Kjenner du det ikke igjen? Kontakt selskapet som kravet opprinnelig kom fra. Finn nummeret selv.'],
    ['Finn fristen og beløpet', 'Skriv begge deler øverst på brevet. Da har du hele kartet.'],
    ['Betal, eller be om en betalingsplan', 'Feil regning? Si fra skriftlig før fristen. Kan du ikke betale alt? Be om å få dele det opp.'],
    ['Skriv «ferdig» og dagens dato på det', 'Ta vare på kvitteringen. Et skjermbilde holder.']] },
  { id: 'sen', k: 'Forfalt, eller en purring', p: 1, lett: 'Sent betalt er også betalt', tekst: n => `Betal ${n} (forfalt)`, steg: [
    ['Finn den nyeste utgaven av den', 'En purring kan ha nytt beløp og ny frist. Bruk den nyeste.'],
    ['Åpne nettbanken', 'Gå rett til «betal». Kanskje den allerede ligger der og venter.'],
    ['Legg inn beløp, kontonummer og KID', 'Skann eller kopier hvis du kan. Færre tall å taste.'],
    ['Les tallene én gang til, og godkjenn', 'Sjekk navnet, beløpet og kommaet.'],
    ['Skriv «betalt», eller arkiver meldingen', 'Så den ikke kan skremme deg to ganger.']] },
  { id: 'bill', k: 'En vanlig regning', p: 2, lett: 'Send én regning av gårde', tekst: n => `Betal ${n} (regning)`, steg: [
    ['Åpne regningen', 'Bare denne. Resten står parkert.'],
    ['Åpne nettbanken', 'Gå rett til «betal». Kanskje den allerede ligger der og venter.'],
    ['Legg inn beløp, kontonummer og KID', 'Skann eller kopier hvis du kan. Du kan velge forfallsdatoen som betalingsdato.'],
    ['Les tallene én gang til, og godkjenn', 'Sjekk navnet, beløpet og kommaet.'],
    ['Samme beløp hver måned? Se etter automatisk betaling', 'Bare hvis det pleier å være nok på kontoen. Ellers hopper du over dette.']] },
  { id: 'rar', k: 'Ser rar ut', p: 3, lett: 'En rask lukttest', tekst: n => `Sjekk om regningen fra ${n} er ekte`, steg: [
    ['Ikke klikk på noe i den', 'Lenker og telefonnumre i den kan være falske. Svindlere vil at du skal ha det travelt.'],
    ['Finn selskapet på egen hånd', 'Skriv inn nettadressen selv, eller bruk nummeret på en gammel regning du stoler på.'],
    ['Spør dem om de har sendt den', '«Hei, har dere sendt meg denne?» er en hel samtale.'],
    ['Ekte? Legg den til som regning. Falsk? Slett den.', 'Har du allerede betalt eller tastet inn kortopplysninger? Ring banken med en gang.']] }];
const PHJELP = [['', '+4755553339', '55 55 33 39', 'Nav, gratis råd'], ['', '08088084000', '0808 808 4000', 'Storbritannia, National Debtline'], ['', '18003882227', '800-388-2227', 'USA, ideell gjeldsrådgivning (NFCC)']];
const PMELD = PNORSK ? 'Hei! Jeg klarer ikke å betale hele denne regningen innen fristen. Kan jeg få utsettelse, eller dele den opp? Kunde- eller fakturanummer: ' : 'Hei! Jeg klarer ikke å betale hele denne regningen innen fristen. Kan jeg få utsettelse, eller dele den opp? Kunde- eller fakturanummer: ';

/* The smallest version of each money step, shown when you tap "Too big" */
const PSMAA = {
  'Finn det nyeste brevet eller e-posten': 'Ta på bunken, eller åpne innboksen. Ikke les ennå.',
  'Sjekk at du vet hva det gjelder': 'Finn navnet på selskapet. Bare navnet.',
  'Finn fristen og beløpet': 'Finn ett tall med en dato ved siden av.',
  'Betal, eller be om en betalingsplan': 'Åpne banken, eller nettsiden deres. Bare se på den.',
  'Skriv «ferdig» og dagens dato på det': 'Ta en penn. Eller åpne notatene.',
  'Finn den nyeste utgaven av den': 'Sett fingeren på én dato.',
  'Åpne nettbanken': 'Lås opp mobilen. Det er alt.',
  'Legg inn beløp, kontonummer og KID': 'Legg regningen ved siden av mobilen.',
  'Les tallene én gang til, og godkjenn': 'Les beløpet høyt, én gang.',
  'Skriv «betalt», eller arkiver meldingen': 'Finn den meldingen igjen. Bare finn den.',
  'Åpne regningen': 'Hold i den. Eller trykk på e-posten én gang.',
  'Samme beløp hver måned? Se etter automatisk betaling': 'Sjekk om det var samme beløp forrige måned.',
  'Ikke klikk på noe i den': 'Legg den fra deg, eller lukk meldingen.',
  'Finn selskapet på egen hånd': 'Åpne en tom fane i nettleseren.',
  'Spør dem om de har sendt den': 'Finn nummeret på deres egen nettside.',
  'Ekte? Legg den til som regning. Falsk? Slett den.': 'Si det høyt: ekte eller falsk?'
};
