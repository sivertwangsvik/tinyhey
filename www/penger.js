/* The money round: look first, pay later. One place at a time, then one bill at a time. */
const PNORSK = NORGE;
const PSTED = [
  { t: 'Open your email. Search for one word.', u: 'You’re only looking at the list. Nothing has to be opened or paid yet.', ord: PNORSK ? ['faktura', 'forfall', 'purring', 'inkasso', 'betaling', 'invoice'] : ['invoice', 'payment due', 'reminder', 'overdue', 'final notice'] },
  { t: 'Open your texts. Same kind of words.', u: 'Reminders like to hide between delivery codes.', ord: PNORSK ? ['faktura', 'purring', 'betal', 'inkasso'] : ['payment', 'overdue', 'bill', 'reminder'] },
  { t: 'Open your bank app. Look for payments waiting.', u: PNORSK ? 'Look for “til godkjenning”, “eFaktura” or “forfall”. Just look.' : 'Often called upcoming, scheduled or to approve. Just look.' },
  { t: 'Check the mailbox and the paper pile.', u: 'Open each envelope and lay it flat. That’s the whole step.' }];
/* id, button, order, small title, task text, steps with how-to */
const PTYPE = [
  { id: 'inkasso', k: 'Debt collection', p: 0, lett: 'This one goes first', tekst: n => `Pay the ${n} bill (collection)`, steg: [
    ['Find the newest letter or email', 'Only the newest one counts. The amount may have grown, so the old ones can go in a pile.'],
    ['Check that you know what it’s for', 'Don’t recognize it? Contact the company it started with, using a number you look up yourself.'],
    ['Find the deadline and the amount', 'Write both on top of the letter. That’s your whole map.'],
    ['Pay it, or ask for a payment plan', 'Wrong bill? Tell them in writing before the deadline. Can’t pay it all? Ask to split it up.'],
    ['Write “done” and today’s date on it', 'Keep the receipt. A screenshot is fine.']] },
  { id: 'sen', k: 'Late, or a reminder', p: 1, lett: 'Late still counts as paid', tekst: n => `Pay the ${n} bill (late)`, steg: [
    ['Find the newest version of it', 'A reminder can have a new amount and a new date. Use the newest one.'],
    ['Open your bank', 'Go straight to “pay”. It may already be waiting there.'],
    ['Put in the amount and the details', 'Scan it or copy it if you can. Fewer numbers to type.'],
    ['Read the numbers once more, then approve', 'Check the name, the amount and the decimals.'],
    ['Write “paid”, or archive the message', 'So it can’t scare you twice.']] },
  { id: 'bill', k: 'A normal bill', p: 2, lett: 'Send one bill on its way', tekst: n => `Pay the ${n} bill`, steg: [
    ['Open the bill', 'Just this one. The rest are parked.'],
    ['Open your bank', 'Go straight to “pay”. It may already be waiting there.'],
    ['Put in the amount and the details', 'Scan it or copy it if you can. You can pick the due date as the pay date.'],
    ['Read the numbers once more, then approve', 'Check the name, the amount and the decimals.'],
    ['Same amount every month? Look for automatic pay', 'Only if there’s usually enough in the account. Otherwise skip this.']] },
  { id: 'rar', k: 'Looks odd', p: 3, lett: 'A quick smell test', tekst: n => `Check if the ${n} bill is real`, steg: [
    ['Don’t click anything in it', 'Links and phone numbers in it may be fake. In a hurry is how scams want you.'],
    ['Look up the company yourself', 'Type their web address, or use the number on an old bill you trust.'],
    ['Ask them if they sent it', '“Hi, did you send me this?” is a whole conversation.'],
    ['Real? Add it as a bill. Fake? Delete it.', 'Already paid or typed in card details? Call your bank right away.']] }];
const PHJELP = [['', '+4755553339', '55 55 33 39', 'Norway, Nav'], ['', '08088084000', '0808 808 4000', 'UK, National Debtline'], ['', '18003882227', '800-388-2227', 'US, nonprofit credit counseling (NFCC)']];
const PMELD = PNORSK ? 'Hei! Jeg klarer ikke å betale hele denne regningen innen fristen. Kan jeg få utsettelse, eller dele den opp? Kunde- eller fakturanummer: ' : 'Hi! I can’t pay all of this bill by the due date. Could I get more time, or split it up? My customer or invoice number is: ';

/* The smallest version of each money step, shown when you tap "Too big" */
const PSMAA = {
  'Find the newest letter or email': 'Touch the pile, or open the inbox. Don’t read yet.',
  'Check that you know what it’s for': 'Find the company name. Only the name.',
  'Find the deadline and the amount': 'Find one number with a date next to it.',
  'Pay it, or ask for a payment plan': 'Open your bank, or their website. Look at it.',
  'Write “done” and today’s date on it': 'Pick up a pen. Or open your notes.',
  'Find the newest version of it': 'Put your finger on one date.',
  'Open your bank': 'Unlock your phone. That’s all.',
  'Put in the amount and the details': 'Lay the bill next to your phone.',
  'Read the numbers once more, then approve': 'Read the amount out loud, once.',
  'Write “paid”, or archive the message': 'Find that message again. Just find it.',
  'Open the bill': 'Hold it. Or tap the email once.',
  'Same amount every month? Look for automatic pay': 'Check if last month was the same amount.',
  'Don’t click anything in it': 'Put it down, or close the message.',
  'Look up the company yourself': 'Open an empty browser tab.',
  'Ask them if they sent it': 'Find their number on their own website.',
  'Real? Add it as a bill. Fake? Delete it.': 'Say it out loud: real or fake?'
};
