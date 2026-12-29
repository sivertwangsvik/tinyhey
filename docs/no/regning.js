/* Bills from email, a photo or pasted text. Pure functions only: no storage, no network. The screens are in app.js.
   Everything that can be read by rule is read here, on the device. Claude is only asked about what these rules can't sort. */
/* Debt collectors: re = names in letters and emails, dom = their own web domains, tlf = the number on their own website, web = where you log in or ask for a plan.
   Every number was read on the company's own page on INKDATO. tlf: null = their page has no number, so we send you to their login instead. */
const INKASSO = [
  { navn: 'Fair Collection', re: /\bfair (collection|group)\b|^fair$/i, dom: ['fair.no', 'fairgroup.com', 'fairdc.no'], tlf: '95 51 20 00', tid: 'Man. til tors. 9–20, fre. 9–19', web: 'https://customer.portal.fairgroup.com/login', kilde: 'fairgroup.com' },
  { navn: 'Kredinor', re: /\bkredinor\b/i, dom: ['kredinor.no'], tlf: '21 60 92 00', tid: '', web: 'https://www.kredinor.no', kilde: 'kredinor.no' },
  { navn: 'Intrum', re: /\bintrum\b/i, dom: ['intrum.no', 'intrum.com'], tlf: '23 21 10 00', tid: 'Man. til fre. 8–17', web: 'https://www.intrum.no', kilde: 'intrum.no' },
  { navn: 'Lowell', re: /\blowell\b/i, dom: ['lowell.no', 'lowell.com'], tlf: '23 17 10 00', tid: 'Man. til tors. 8–21, fre. 8–16', web: 'https://www.lowell.no', kilde: 'lowell.no' },
  { navn: 'Klare Inkasso', re: /\bklare (inkasso|finans)\b/i, dom: ['klareinkasso.no', 'klare.as'], tlf: '75 40 36 00', tid: '8–15:30', web: 'https://www.klareinkasso.no', kilde: 'klareinkasso.no' },
  { navn: 'Axactor', re: /\baxactor\b/i, dom: ['axactor.com', 'axactor.no'], tlf: '32 75 50 00', tid: 'Man. til fre. 8–16', web: 'https://www.axactor.com/no', kilde: 'axactor.com' },
  { navn: 'Ropo', re: /\bropo\b/i, dom: ['ropo.no', 'ropocapital.no', 'myropo.com'], tlf: '33 41 58 90', tid: 'Man. til fre. 8–16', web: 'https://nor.myropo.com', kilde: 'ropo.no' },
  { navn: 'Riverty', re: /\b(riverty|back in flow|afterpay|arvato)\b/i, dom: ['riverty.com', 'riverty.no'], tlf: '74 36 68 00', tid: 'Man. til fre. 9–15', web: 'https://www.riverty.com/no-no', kilde: 'riverty.com' },
  { navn: 'Amili', re: /\bamili\b/i, dom: ['amili.no'], tlf: null, tid: '', web: 'https://mypage.amili.no/login', kilde: 'amili.no' },
  { navn: 'Sergel', re: /\bsergel\b/i, dom: ['sergel.no', 'sergel.com'], tlf: '33 45 60 00', tid: 'Man. til fre. 8–17', web: 'https://minsak.sergel.no/', kilde: 'sergel.no' },
  { navn: 'B2 Impact', re: /\bb2[ -]?(impact|kapital)\b/i, dom: ['b2-impact.no', 'b2-impact.com'], tlf: '21 50 17 30', tid: 'Man. til tors. 8–19, fre. 8–16', web: 'https://www.b2-impact.no/mottatt-brev/', kilde: 'b2-impact.no' },
  { navn: 'PRA Group', re: /\bpra group\b/i, dom: ['pragroup.no'], tlf: '24 10 31 50', tid: '', web: 'https://mypage.pragroup.no/', kilde: 'pragroup.no' },
  { navn: 'Collectia', re: /\bcollectia\b/i, dom: ['collectiagroup.no', 'mittcollectia.no'], tlf: '24 07 63 00', tid: 'Man. til fre. 9–16', web: 'https://mittcollectia.no/login', kilde: 'collectiagroup.no' },
  { navn: 'Kreditorforeningen', re: /\bkreditorforeningen\b/i, dom: ['kred.no'], tlf: '02456', tid: 'Man. til fre. 8–20, lør. 9–15', web: 'https://www.kred.no/min-side/', kilde: 'kred.no' },
  { navn: 'CrediCare', re: /\bcredicare\b/i, dom: ['credicare.no'], tlf: '22 80 70 70', tid: '', web: 'https://credicare.no/kunderservice/kontakt/', kilde: 'credicare.no' }];
/* Companies that send ordinary bills. Same rule: the number comes from their own page, read on INKDATO. Not listed = no number shown. */
const SELSKAP = [
  ['Vegamot', /\bvegamot\b/i, '73 82 48 80', 'Man. til fre. 10–14', 'https://www.vegamot.no/om-oss/kontakt-oss'],
  ['Fremtind Service', /\b(fremtind service|autosync)\b/i, '22 98 40 00', 'Man. til fre. 9–13', 'https://autosync.no/kontakt-oss/'],
  ['Fjellinjen', /\bfjellinjen\b/i, '47 69 32 00', 'Man. og tirs. 9–12, ons. og tors. 9–11', 'https://www.fjellinjen.no/en/about-us/contact'],
  ['Ferde', /\bferde\b/i, '55 90 14 00', 'Man. til tors. 9.30–11.30', 'https://ferde.no/'],
  ['Skyttel', /\bskyttel(pass)?\b/i, '55 30 00 10', 'Man. til fre. 8–15.30', 'https://skyttelpass.no/kundeservice/'],
  ['Telenor', /\btelenor\b/i, '915 09 000', '', 'https://www.telenor.no/kundeservice/faktura/'],
  ['Telia', /\btelia\b/i, '924 05 050', 'Man. til fre. 8–19, lør. 9–16', 'https://www.telia.no/hjelp/kontakt-oss/'],
  ['Ice', /^ice( norge| communication.*)?$/i, '21 00 00 00', 'Man. til fre. 8–20, lør. 9–17', 'https://www.ice.no/kundeservice/'],
  ['Fjordkraft', /\bfjordkraft\b/i, '23 00 61 00', 'Man. til fre. 9–16', 'https://www.fjordkraft.no/strom/kundeservice/'],
  ['Fortum', /\bfortum\b/i, '21 49 49 49', 'Man. til fre. 8–16', 'https://www.fortum.com/no/strom/kundeservice/kontakt-oss'],
  ['Elvia', /\belvia\b/i, '02024', 'Man. til fre. 9–16', 'https://www.elvia.no/hva-er-elvia/kontakt-oss/kundeservice/'],
  ['Tensio', /\btensio\b/i, '74 12 15 00', 'Man. til fre. 9–11 og 12–15', 'https://www.tensio.no/'],
  ['If', /^if( skadeforsikring.*| forsikring.*)?$/i, '21 49 24 00', '', 'https://www.if.no/privat/kundeservice'],
  ['Gjensidige', /\bgjensidige\b/i, '915 03 100', 'Man. til tors. 8–21, fre. 8–18, lør. 9–16', 'https://gjensidige.no/kontakt-oss/forsikring-privat'],
  ['Bank Norwegian', /\bbank norwegian\b/i, '23 36 16 99', 'Man. til fre. 10–15', 'https://www.banknorwegian.no/kundeservice/'],
  ['Svea', /\bsvea (finans|bank|inkasso|ekonomi)\b|^svea$/i, '21 54 24 00', '', 'https://www.svea.com/nb-no/om-oss/kundeservice'],
  ['Kravia', /\bkravia\b/i, '51 30 20 40', 'Man. til fre. 10–14', 'https://pay.kravia.ai/no/contact'],
  ['Skatteetaten', /\b(skatteetaten|statens innkrevingssentral)\b/i, '800 80 000', 'Man. til fre. 9–15', 'https://www.skatteetaten.no/en/contact/'],
  ['NAV', /^nav( .*)?$/i, '55 55 33 33', 'Man. til fre. 9–15', 'https://www.nav.no/kontaktoss'],
  ['Helfo', /\bhelfo\b/i, '23 32 70 00', 'Man. til fre. 8–15.30', 'https://www.helfo.no/om-helfo/om-helfo/kontakt-med-helfo'],
  ['Aimo Park', /\baimo ?park\b/i, '21 00 76 70', 'Hele døgnet', 'https://www.aimopark.no/en/customer-support/contact-us/'],
  ['Onepark', /\bonepark\b/i, '22 84 92 00', 'Tast 1 for faktura', 'https://onepark.no/en/work-with-us/about-us/contact-us/'],
  ['Konnektiv', /\bkonnektiv\b/i, '98 90 10 00', 'Man. til fre. 10–14', 'https://www.konnektiv.no/har-du-mottatt-brev'],
  ['Lea Bank', /\blea bank\b/i, '22 99 14 00', 'Man. til fre. 9–16', 'https://leabank.no/om-oss/kontakt-oss'],
  ['Klarna', /\bklarna\b/i, '23 96 12 11', 'Man. til fre. 8–18', 'https://www.klarna.com/no/kundeservice/'],
  ['Lånekassen', /\bl[åa]nekassen?\b/i, '21 49 60 00', 'Man. til fre. 10–15', 'https://lanekassen.no/en-US/help-and-contact/'],
  ['Tryg', /^tryg( forsikring.*)?$/i, '91 50 40 40', 'Man. til fre. 8–17, lør. 9–15', 'https://www.tryg.no/kundeservice'],
  ['Onecall', /\bone ?call\b/i, '04300', 'Man. til fre. 8–16', 'https://onecall.no/kundeservice/kontakt-oss'],
  ['Santander', /\bsantander\b/i, '21 08 30 00', 'Man. til fre. 12–15', 'https://www.santanderconsumer.no/om-santander/kontakt-oss'],
  ['Resurs Bank', /\bresurs\b/i, '22 56 37 33', 'Man. til fre. 8–16', 'https://www.resursbank.no/kundeservice'],
  /* No number for private customers on their page: we link to it instead */
  ['APCOA', /\bapcoa\b/i, null, '', 'https://apcoasupport.no/'],
  ['VIBB', /^vibb$/i, null, '', 'https://vibb.no/kundeservice'],
  ['Kredittbanken', /\bkredittbanken\b/i, null, '', 'https://kredittbanken.no/kundeservice'],
  ['PayEx', /\bpayex\b/i, null, '', 'https://payex.no/kundeservice/privatkunde/'],
  ['Fresh Fitness', /\bfresh ?fitness\b/i, null, '', 'https://www.freshfitness.no/om-oss/sporsmal-og-svar'],
  ['Trondheim parkering', /\btrondheim parkering\b/i, '72 54 09 00', 'Man. til fre. 9–11 og 12–14.30', 'https://www.trondheim.kommune.no/parkering/kontakt-oss/']]
  .map(([navn, re, tlf, tid, web]) => ({ navn, re, tlf, tid, web, kilde: web.split('/')[2].replace('www.', '') }));
const INKDATO = '28. desember 2026';
const inkasso = navn => INKASSO.find(k => k.re.test(String(navn || ''))) || null;
/* Who to call. The numbers are Norwegian, so nobody outside Norway gets them. */
const ringInfo = navn => typeof NORGE !== 'undefined' && !NORGE ? null : inkasso(navn) || SELSKAP.find(k => k.re.test(String(navn || '').trim())) || null;

const htmlTekst = h => String(h || '').replace(/<(style|script|head|title)[\s\S]*?<\/\1>/gi, ' ').replace(/<!--[\s\S]*?-->/g, ' ').replace(/<(br|\/p|\/div|\/td|\/th|\/tr|\/li|\/h\d|p|div|td|th|tr|li|h\d)\b[^>]*>/gi, '\n').replace(/<[^>]*>/g, '')
  .replace(/&nbsp;|&#160;|\u00a0|\u202f/g, ' ').replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&aring;/g, 'å').replace(/&oslash;/g, 'ø').replace(/&aelig;/g, 'æ').replace(/&Aring;/g, 'Å').replace(/&Oslash;/g, 'Ø').replace(/&AElig;/g, 'Æ').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Math.min(+n || 32, 0x10ffff)))
  .replace(/[\u200b-\u200f\u034f\ufeff\u00ad\u2060]/g, '').replace(/[ \t]+/g, ' ').replace(/ ?\r?\n ?/g, '\n').replace(/\n{2,}/g, '\n').trim();

/* 3.991,16 | 1 319,37 | 1,234.50 | 707,00 | 500 */
const krTall = s => { if (typeof NORGE !== 'undefined' && NORGE && /[$€£]|\b(?:usd|eur|gbp)\b/i.test(s) && !/\b(?:kr|nok)\b/i.test(s)) return null; if (/^\s*(?:kr\.?|nok)?\s*[-−–]\s*(?:kr\.?|nok)?\s*\d/i.test(s)) return null; s = String(s || '').replace(/[^\d.,\s]/g, '').replace(/^[.,\s]+|[.,\s]+$/g, '').replace(/\s(\d\d)$/, ',$1').replace(/\s/g, ''); if (!/\d/.test(s)) return null; const m = s.match(/[.,](\d{1,2})$/); const hel = (m ? s.slice(0, -m[0].length) : s).replace(/[.,]/g, ''), n = +(hel + (m ? '.' + m[1] : '')); return n > 0 && n < 1e7 ? n : null };
const MNDNO = ['jan', 'feb', 'mar', 'apr', 'ma[iy]', 'jun', 'jul', 'aug', 'sep', 'o[kc]t', 'nov', 'de[sc]'];
const datoTall = s => {
  s = String(s || '').toLowerCase(); let m, y, mo, d;
  const mnd = x => MNDNO.findIndex(r => new RegExp('^' + r).test(x)) + 1;
  if (m = s.match(/(\d{4})-(\d\d)-(\d\d)/)) [y, mo, d] = [+m[1] < 100 ? 2000 + +m[1] : +m[1], +m[2], +m[3]];
  else if (m = s.match(/(\d{1,2})([./-]) ?(\d{1,2})\2 ?(\d{4}|\d{2})(?!\d)/)) [d, mo, y] = [+m[1], +m[3], +m[4] < 100 ? 2000 + +m[4] : +m[4]], typeof NORGE !== 'undefined' && !NORGE && m[2] !== '.' && (mo > 12 || d <= 12 && /^en-US/i.test(globalThis.navigator?.language || '')) && ([d, mo] = [mo, d]);
  else if (m = s.match(/(\d{1,2})(?:\.|st|nd|rd|th)? ?([a-zæøå]{3,9})\.?,? (\d{4})/)) [d, mo, y] = [+m[1], mnd(m[2]), +m[3]];
  else if (m = s.match(/([a-z]{3,9})\.? (\d{1,2})(?:st|nd|rd|th)?,? (\d{4})/)) [d, mo, y] = [+m[2], mnd(m[1]), +m[3]];
  if (!y || mo < 1 || mo > 12 || d < 1 || d > new Date(y, mo, 0).getDate() || y < 2015 || y > 2045) return null;
  return `${y}-${String(mo).padStart(2, '0')}-${String(d).padStart(2, '0')}` };
/* Control digits, so a wrong digit is caught before it reaches the bank. Only zeros would pass the sum, so they are stopped first */
const kontoOk = k => { k = String(k).replace(/\D/g, ''); if (k.length !== 11 || !+k) return false; const s = [5, 4, 3, 2, 7, 6, 5, 4, 3, 2].reduce((a, v, i) => a + v * +k[i], 0), c = (11 - s % 11) % 11; return c !== 10 && c === +k[10] };
const kidOk = k => { k = String(k).replace(/\s/g, ''); if (!/^\d{1,24}[\d-]$/.test(k) || /^0+-?$/.test(k)) return false; const t = [...k.slice(0, -1)].reverse(), c = k.slice(-1);
  const l = t.reduce((a, x, i) => { let v = +x * (i % 2 ? 1 : 2); return a + (v > 9 ? v - 9 : v) }, 0), m10 = String((10 - l % 10) % 10), s = t.reduce((a, x, i) => a + +x * (2 + i % 6), 0), r = 11 - s % 11, m11 = r === 11 ? '0' : r === 10 ? '-' : String(r);
  return c === m10 || c === m11 };
const kontoPen = k => { k = String(k).replace(/\D/g, ''); return k.length === 11 ? `${k.slice(0, 4)} ${k.slice(4, 6)} ${k.slice(6)}` : k };

/* Reads the numbers out of a text. Everything it needs is inside, so no new names reach the rest of the app. */
const lesTall = (() => {
/* How things are written on a bill. In the word lists below å also matches a and aa, and ø also matches o (scans lose the ring and the stroke). */
const nb = s => s.replace(/\[[^\]]*\]|å|ø|æ/g, x => ({ å: '(?:å|aa?)', ø: '[øo]', æ: '(?:æ|ae?)' })[x] || x);
const MND = '(?:jan|feb|mar|apr|mai|may|jun|jul|aug|sep|okt|oct|nov|des|dec)[a-z]*\\.?';
const DATO = `(?:\\d{4}-\\d\\d-\\d\\d|\\d{1,2}(?:\\. ?\\d{1,2}\\. ?|/\\d{1,2}/|-\\d{1,2}-)(?:20\\d\\d|\\d\\d)|\\d{1,2}(?:\\.|st|nd|rd|th)? ?${MND},? \\d{4}|${MND} \\d{1,2}(?:st|nd|rd|th)?,? \\d{4})(?!\\d)`;
const KTO = '(?:\\d{4}[ .-]{0,3}\\d\\d[ .-]{0,3}\\d{5}|\\d{4} \\d{4} \\d{3})(?!\\d)';
const VALUTA = '(?:kr\\.?|nok|[£$€]|usd|gbp|eur)';
const TALL = '(?:\\d{1,3}(?: \\d{3})+(?:[.,]\\d\\d)?|\\d{1,3}(?:\\.\\d{3})+(?:,\\d\\d)?|\\d{1,3}(?:,\\d{3})+(?:\\.\\d\\d)?|\\d+(?:[.,]\\d{1,2})?)(?![\\d.,]*\\d)';
/* Labels, the surest first. The first group that has a number decides, and two different answers in one group count as none. */
const BETAL = ['å betal[ea] (?:nå|no|denne (?:gangen|måneden))(?![a-zæøå])|nytt (?:total)?beløp|due now|pay now',
  'å betal[ea]|til betaling|innbetales|amount (?:now )?due|(?:total|balance) due|(?:amount|total) to pay|amount payable|please pay|you owe',
  'terminbeløp|månedsbeløp|(?:avtalt|månedlig) (?:beløp|avdrag)|(?:neste|første) avdrag|avdrag nr|delbetaling|next (?:payment|instalment)',
  'sk[yu]ldig(?: beløp)?|uteståe?a?nde(?: beløp| saldo)?|restbeløp|restanse|du skylder|skylder du',
  'totalt|totalsum|totalbeløp|sluttsum|total|fakturabeløp|fakturasum', 'sum|saldo', 'beløp(?:et)?'];
const FRIST = ['payment deadline|ny (?:betalings)?frist|nytt? forfall(?:sdato)?|betalingsfrist|frist for (?:å betale|betaling)|betal(?:es|ast|t)? (?:innen|innan|senest|seinast)|pay(?:ment)? (?:due(?: date)?|by)',
  'forfall(?:er|sdato|sdag)?|forfell|due(?: date| on| by)?', 'frist(?:en)?|innen|innan|senest|seinast|by|betalt den', 'med forfall'];
const SAK = ['(?:inkasso)?saks?(?:[ -]?(?:nummer|nr|id))?', 'case(?: (?:number|no|id))?|vår ref(?:eranse)?(?:[ -]?(?:nummer|nr))?', 'ref(?:eranse|erence)?(?:[ -]?(?:nummer|nr|number|no))?'];
/* Every place a label stands: the words just before it on the line, and the text after it */
const treff = (t, etikett) => [...t.matchAll(new RegExp(nb(etikett), 'gi'))].map(m => ({ foran: t.slice(Math.max(0, m.index - 30), m.index).split(/[\n¦]/).pop(), etter: t.slice(m.index + m[0].length, m.index + m[0].length + 160) })).filter(x => !/[a-zæøå]$/i.test(x.foran));
const enig = L => { const S = new Set(L); return S.size === 1 ? L[0] : null };

/* The amount after a label. undefined = no number there, 0 = nothing to pay, NaN = can't tell which */
const FYLL = nb(`(?:[ \\t:.*|¦]|[-–=](?=[ \\t])|\\([^)\\n]{0,40}\\)|inkl[a-z.]* ?(?:mva|vat)?|nr\\.?|\\d+ ?(?:av|/) ?\\d+|p(?:e|å)?r\\.? (?:måned|mnd)|(?:innen|før|den|senest|forfall|by|due|on|pe?r\\.?)? ?${DATO}|(?:totalt?|sum|beløp(?:et)?|skyldig|krav|å betale|er|på|med|now|is|for)(?![a-zæøå]))*`);
const BELOP = new RegExp(`^${FYLL}(\\s*)([-−–]?)(${VALUTA}?)[\\s¦]*([-−–]?)(${TALL})(-?)([^\\n]*)`, 'i'), BELOP_EN = new RegExp(`^(?![^\\n]{0,25}(?:after|late|if |tax|paid|sav|discount|year|annual))[^\\d£$€\\n]{0,25}?(\\s*)(-?)([£$€])\\s*(-?)(${TALL})()([^\\n]*)`, 'i');
/* dollar er ikke kroner */
const utland = (foran, bak) => typeof NORGE !== 'undefined' && NORGE && (/[£$€]|usd|gbp|eur/i.test(foran) || /^ ?(?:[£$€]|(?:usd|gbp|eur|sek|dkk|chf|isk|pln)\b)/i.test(bak));
function belopEtter(s) {
  const m = s.match(BELOP) || s.match(BELOP_EN); if (!m) return;
  const [, luft, f1, valuta, f2, tall, f3, rest] = m, ute = utland(valuta, rest);
  if (ute) return NaN;
  const helt = !/[.,]\d{1,2}$/.test(tall), sikkert = valuta || /^(?:,-| ?(?:kr|nok)\b)/i.test(rest);
  /* A bare whole number is only an amount if nothing says it counts something else, or belongs to the next column */
  if (helt && !sikkert && (/\n/.test(luft) || new RegExp(`^ ?(?:%|stk|x\\b|av\\b|dag|uke|m[åa]ned|[åa]r\\b|time|kwh|gb|faktura|post|krav|sak|termin|avdrag|/|-\\d)|^ (?:¦ )?(?!${DATO})\\d(?!\\d(?!\\d))`, 'i').test(rest))) return;
  /* «1319 37» is kroner and øre in two boxes, and «500 + gebyr» is not the whole amount */
  if (helt && /^ (?:¦ )?\d\d(?![\d.,/-])/.test(rest) || helt && !sikkert && !rest.trim() && /^\d{1,3}$/.test(tall) && /^\n ?\d{3}(?:[ .]\d{3})*(?:[.,]\d\d)?(?!\d)/.test(s.slice(m[0].length)) || /^ ?(?:,-|kr\.?|nok)? ?(?:\+|pluss |i tillegg)/i.test(rest)) return NaN;
  if (f1 || f2 || f3) return 0;
  const flere = [tall, ...(rest.match(/^(?:[\s¦]+\d[\d ]*[.,]\d\d(?![\d.]))+/) || [''])[0].match(new RegExp(TALL, 'g')) || []].map(x => krTall(x) || 0), siste = flere.pop();
  return !flere.length || Math.abs(flere.reduce((a, b) => a + b) - siste) < .01 ? siste : NaN }
function lesBelop(t, giro) {
  t = t.replace(/^.*\d ?(?:kr )?\+.*= ?(?=(?:kr\.? ?|nok ?)?\d)/gim, 'Totalt: '); /* «1 000 + 350 = 1 350» */
  const minst = treff(t, 'minste?(?: ?beløp| ?sum)?|minimum(?: payment| amount)?').some(x => /^\D{0,25}(?:(?:kr\.?|[£$€]) ?\d|\d[\d ]*[.,]\d\d\b)/i.test(x.etter));
  /* Noe er alt betalt: da er ikke «totalt» det som gjenstår */
  const delvis = treff(t, 'innbetalt|betalt|mottatt(?: betaling| beløp)?').some(x => { const m = !/(?:ikke|har du) [a-zæøå ]*$/i.test(x.foran) && x.etter.match(/^[^\d\n]{0,25}(\d[\d ]*(?:[.,]\d\d(?!\.?\d)|(?=,-| ?kr)))/i); return m && krTall(m[1]) });
  /* En kreditnota, eller penger du får tilbake: da er «beløp» ikke noe du skal betale */
  const retur = /kreditt?nota|credit note|til ?gode|f[åa]r (?:du )?(?:igjen|tilbake)|(?:refunderes|tilbakebetales|utbetales)\b|betal[a-z]* tilbake|tilbakef[øo]r/i.test(t);
  for (const [i, e] of BETAL.entries()) {
    if (i === 2 && /\brente/i.test(t)) continue; /* a loan: the instalment is only a part of what you pay */
    const S = treff(t, e).filter(x => !/(?:^|[^a-zæøå])(?:minst|minimum|tidl|forrige|f[øo]rre|previous|last|opprinnelig|opphavleg|herav|hvorav|sub-?|ikke|if|hvis|gammel|[åa]rs|[åa]rlig|annual|yearly)[a-zæøå. ]*$/i.test(x.foran)).map(x => belopEtter(x.etter)).filter(x => x !== undefined);
    if (i === 1 && giro) S.push(giro);
    if (S.length) return i > 2 && (minst || retur) || i > 3 && delvis ? null : enig(S) || null }
  /* No label at all: only when the text has one single amount */
  const alleB = [...t.matchAll(new RegExp(`${VALUTA}\\s*:?\\s*(${TALL})|(${TALL})(?=,-|\\s*(?:kr|kroner|nok)\\b(?!\\.?\\s*\\d))`, 'gi'))], tb = m => krTall(m[1] || m[2]), A = alleB.filter(m => {
    const foran = t.slice(Math.max(0, m.index - 40), m.index), bak = t.slice(m.index + m[0].length);
    return !/(?:gebyr|rente|sal[æa]r|hovedkrav|hovedstol|opprinnelig|gjeld|rabatt|minst|spar|[øo]ker|etter|gode|year|annual|[åa]rs[a-zæøå]+)[^\d\n]{0,25}$|-$/i.test(foran) && !utland(m[2] ? '' : m[0].slice(0, 4), bak) && !(m[2] ? /\d[ .,]?$/.test(foran) : /^[\d ]+$/.test(m[1]) && /^ \d\d(?![\d.,/-])/.test(bak)) });
  const en = enig(A.map(tb));
  /* Et større beløp ble holdt utenfor, eller du kan velge mellom to: da vet vi ikke hvilket */
  return minst || delvis || retur || /\d(?:,-| ?kr(?:oner)?)? eller (?:kr\.? ?)?\d/i.test(t) || alleB.some(m => !A.includes(m) && tb(m) > en) ? null : en }

function lesFrist(t) {
  for (const e of FRIST) {
    const S = treff(t, e).filter(x => !/(?:opprinnelig|opphavleg|tidl[a-z.]*|gammel|forrige|original|previous|med|etter)\s*$|(?:klage|innsigelse|innvending)[^.\n]*$|(?:(?:^|[^a-zæøå])handle|bestill|si(?:es)? opp|oppsig|kampanje|tilbud|utbetal|pengene|svar|beskjed|rabatt|neste faktura|order|reply|cancel|offer|refund|next (?:bill|invoice))[^.\n\d]*$/i.test(x.foran))
      .map(x => x.etter.match(new RegExp(`^(?:[ \\t:.¦]|(?:${nb('dato|er|den|på|til|on|by|date|is|innen|senest|[a-zæøå]*da[gy]')})(?![a-zæøå]))*,?\\s*(${DATO})(?! ?[-–] ?${DATO})`, 'i'))).filter(Boolean).map(m => datoTall(m[1])).filter(Boolean);
    if (S.length) return enig(S) } return null }

/* A number written in groups has equal groups, and maybe a shorter last one */
const jevn = G => G.length < 2 || G[0].length < 7 && G.every((g, i) => i < G.length - 1 ? g.length === G[0].length : g.length <= G[0].length);
/* The KID after its label. A number that runs into an amount or a date is only cut where exactly one cut has the right control digit. */
function lesKid(s) {
  const m = s.match(/^\d[\d ]*/); if (!m) return [];
  const G = m[0].trim().split(/ +/), rest = s.slice(m[0].length), ett = L => L.join('');
  if (G.map(g => g.length).join() === '4,2,5' && kontoOk(ett(G))) return []; /* written the way an account number is */
  if (!/^[.,/-]\d/.test(rest)) { const hel = ett(G);
    /* Kan ikke vite hvor den slutter: to KID-er, et nytt tall rett etter, eller et tall som fortsetter på neste linje. «?» = vis den, men be om en sjekk */
    if (/^(?:eller|og|or|and) \d/i.test(rest)) return ['?' + hel];
    if (!jevn(G) && kidOk(hel) && G.some((_, i) => i && kidOk(ett(G.slice(0, i))) && (i === G.length - 1 ? G[i].length > 2 : ett(G.slice(i)).length === 8))) return ['?' + hel];
    const ned = rest.match(/^\n ?(\d[\d ]{0,14})(?=\n|$)/), lang = ned && hel + ned[1].replace(/ /g, ''); if (ned && kidOk(lang)) return ['?' + (kidOk(hel) ? hel : lang)];
    return [/^-/.test(rest) && !/ $/.test(m[0]) && kidOk(hel + '-') ? hel + '-' : hel].filter(k => k.length > 2) }
  let n = G.length - 1; const K = [G.slice(0, n)]; while (rest[0] === ',' && n > 1 && G[n].length === 3 && G[n - 1].length <= 3) K.push(G.slice(0, --n));
  const ok = K.filter(g => jevn(g) && kidOk(ett(g))).map(ett); return ok.length === 1 ? ok : ok.length ? [] : K.slice(-1).map(ett).filter(k => k.length > 2) }

/* The machine line at the bottom of a payment slip: H KID kroner øre control >account< */
function lesGiro(t) {
  const m = t.match(/^(.*?)(\d{1,7}) +(\d\d) *<? *\d *> *(\d{11})(?!\d) *<?/m); if (!m) return { t };
  const foran = m[1].replace(/^.*[^\d\s>-]/, ''), kid = foran.replace(/[\s>]/g, ''), delt = /(?:^|\s)\d{1,3} $/.test(foran) && m[2].length === 3;
  return { t: t.replace(m[0], '\n…\n'), kid: kidOk(kid) ? kid : null, konto: kontoOk(m[4]) ? m[4] : null, kr: delt || /\d$/.test(foran) ? null : krTall(m[2] + ',' + m[3]) } }

/* Text copied from a PDF often has all the labels first and then all the numbers. This puts each number back beside its label. */
const SLAG = [['kid', /^KID\b/i], ['konto', /^(?:til |v[åa]r )?(?:bank)?konto|^IBAN/i], ['fd', /^(?:nytt? |neste )?(?:forfall|betalingsfrist|frist)|^betales innen|dat[oe]\b|^due\b/i],
  ['kr', /^[åa] betal[ea]|bel[øo]p\b|^(?:sum|totalt?|saldo|renter?|restgjeld|forsinkelsesrente|hovedkrav|hovedstol|mva|netto|brutto|pris|avdrag|omkostninger|skyldig|utest[åa]ende|amount)\b|gebyr\b|sal[æa]r\b|total\b/i],
  ['annet', /^(?:faktura|kunde|ordre|saks|org|avtale|medlems?|KID|referanse|v[åa]r|deres)[-. ]?(?:nummer|nr|ref)|^(?:kunde|navn|mottaker|periode|beskrivelse|tekst|telefon|tlf|f[øo]dselsn|kreditor|oppdragsgiver|referanse|side|antall|account|customer|invoice)/i]];
const slagAv = l => l.length <= 40 && (SLAG.find(([, re]) => re.test(l.trim())) || [])[0] || null;
const VERDI = new RegExp(`^(?:${DATO}|${VALUTA}?\\s*[-−]?\\d[\\d .,/-]*(?:\\s?(?:kr|nok|mva))?\\.?|[A-Z]{1,4}[- ]?\\d[\\d/-]*)$`, 'i'), HELDATO = new RegExp(`^${DATO}$`, 'i'), HELKTO = new RegExp(`^${KTO}$`);
const passer = { kid: v => /^[\d ]+-?$/.test(v), konto: v => HELKTO.test(v) || /^NO\d\d/.test(v), fd: v => HELDATO.test(v), kr: v => !HELDATO.test(v) && !HELKTO.test(v) && (/[.,]\d\d\b|,-/.test(v) || /^\d{1,3}(?: ?\d{3})?$/.test(v) || new RegExp(VALUTA, 'i').test(v)), annet: () => true };
/* L = labels, V = values. Same count and every value the right kind: by position. Otherwise only a kind with exactly one of each,
   or, for dates and amounts, as many labels as values: they come in the same order. */
const navnPaa = l => l.replace(/[:\s]+$/, '') + ': ';
function par(L, V) {
  if (L.length !== V.length && L.filter(slagAv).length === V.length) L = L.filter(slagAv); /* a name between the labels and the numbers */
  const S = L.map(slagAv), n = L.length;
  if (V.length % n === 0 && V.every((v, i) => !S[i % n] || passer[S[i % n]](v))) return V.map((v, i) => navnPaa(L[i % n]) + v);
  const brukt = new Set(), P = L.map((l, i) => {
    const s = S[i], med = v => /^\d{4}[ .-]+\d\d[ .-]+\d{5}$/.test(v), en = V.filter(v => s === 'konto' ? med(v) : s === 'kr' ? passer.kr(v) && /[.,]\d\d\b|,-/.test(v) : passer[s]?.(v) && !med(v));
    const nr = S.slice(0, i).filter(x => x === s).length;
    if (!s || s === 'annet' || en.length !== S.filter(x => x === s).length || en.length > 1 && !(/^(?:fd|kr)$/.test(s) && S.every(Boolean))) return navnPaa(l) + '…'; brukt.add(en[nr]); return navnPaa(l) + en[nr] });
  return [...P, '…', ...V.filter(v => !brukt.has(v)), '…'] }
/* Numbers on one line with only single spaces: try every way to share them out under the labels, and keep what all the ways agree on. */
const CELLE = { kid: v => kidOk(v) && jevn(v.split(' ')), konto: v => HELKTO.test(v) && kontoOk(v), fd: v => HELDATO.test(v), kr: v => /^-?(?:\d{1,3}(?:[ .]\d{3})+|\d+),(?:\d\d|-)$/.test(v), tlf: v => /^(?:\+47 ?)?(?:\d ?){8}$/.test(v), org: v => /^(?:NO ?)?(?:\d ?){9}(?:MVA)?$/i.test(v), annet: v => !/,\d\d$/.test(v) && !/ .*\d{5}|\d{5}.* /.test(v) };
function fordel(L, linje) {
  const S = L.map(l => /^(?:telefon|tlf)/i.test(l) ? 'tlf' : /^org/i.test(l) ? 'org' : slagAv(l) || 'annet'), C = linje.replace(/\b(?:kr\.?|NOK) ?/gi, '¤').trim().split(/\s+/), ut = [], kort = x => /^\d{1,6}$/.test(x || ''); let forsok = 0;
  /* Two numbers in groups side by side, or «5 129,95» after a number: the border can't be seen, so neither is trusted */
  const uklar = (s, a, b) => s === 'kid' && kort(C[a]) && (kort(C[a - 1]) || kort(C[b])) || s === 'kid' && /^\d{1,3}$/.test(C[b - 1]) && /^\d{3},/.test(C[b] || '') || s === 'kr' && (/^\d{1,3}$/.test(C[a - 1] || '') && /^\d{3},/.test(C[a]) || b - a > 1 && kort(C[a]) && kort(C[a - 1]) && kort(C[a - 2]));
  (function prov(i, j, V) {
    if (++forsok > 5000) return; if (i === S.length) { if (j === C.length) ut.push(V); return }
    for (let n = 1; n <= 7 && j + n <= C.length - (S.length - i - 1); n++) { const v = C.slice(j, j + n).join(' '); if (CELLE[S[i]](S[i] === 'kr' ? v.replace(/^¤/, '') : v)) prov(i + 1, j + n, [...V, uklar(S[i], j, j + n) ? '…' : v.replace('¤', 'kr ')]) } })(0, 0, []);
  return forsok > 5000 || !ut.length ? null : L.map((l, i) => navnPaa(l) + (enig(ut.map(V => V[i])) || '…')) }
const HODE = new RegExp(nb('(?:(?:totalt|sum|beløp) )?å betal[ea](?: nå)?|(?:til |bank)?konto(?:nummer| ?nr\\.?)?|KID(?:[- ]?(?:nummer|nr\\.?))?|(?:ny )?betalingsfrist|betales innen|(?:faktura|kunde|saks|ordre|avtale|medlems|org)[-. ]*(?:nummer|nr\\.?|dato)|forfall(?:sdato)?|(?:opprinnelig )?[a-zæøå]*(?:beløp|gebyr|rente|salær)r?|hovedkrav|restgjeld|totalt?|sum|saldo|mva|netto|brutto|dato|periode|beskrivelse|(?:vår |deres )?ref(?:eranse|\\.)|telefon|tlf\\.?|kunde|navn|mottaker'), 'gi');
const TALLRAD = /^(?:[\d£$€]|kr|nok)/i;
function kolonner(t) {
  const L = t.split('\n').map(x => x.trim()).filter(Boolean), ut = [], del = l => l.split(/\t| {2,}/).map(x => x.trim()).filter(Boolean);
  for (let i = 0; i < L.length; i++) {
    /* The two rows of the ordinary Norwegian payment slip. The last box is mostly empty, and the payer's own account can be in the third. */
    { const V = del(L[i + 1] || ''), m = /\bKID\b.*kroner.*[øo]re.*konto/i.test(L[i]) && V.length === 4 && kidOk(V[0]) && /^\d[\d ]*$/.test(V[0]) && /^(?:\d{1,3}(?: \d{3})*|\d+)$/.test(V[1]) && /^\d\d$/.test(V[2]) && HELKTO.test(V[3]);
      if (m) { ut.push('KID: ' + V[0], `Å betale: ${V[1]},${V[2]}`, 'Til konto: ' + V[3]); i++; continue }
      if (/^innbetalt til konto\s+bel[øo]p\s+betalerens konto/i.test(L[i]) && HELKTO.test(V[0]) && (V.length < 2 || /,\d\d$/.test(V[1])) && (V.length < 3 || HELKTO.test(V[2]))) { ut.push('Innbetalt til konto: ' + V[0]); if (V[1]) ut.push('Beløp: ' + V[1]); if (V[2]) ut.push('Betalerens kontonummer: ' + V[2]); i++; continue } }
    /* Labels on one line, numbers on the next */
    if (!/\d/.test(L[i]) && TALLRAD.test(L[i + 1] || '')) {
      const luft = del(L[i]), ord = L[i].match(HODE) || [], hode = luft.length > 1 ? luft : /[^\s:.|]/.test(L[i].replace(HODE, '')) ? [] : ord, n = i;
      if (hode.length > 1) while (TALLRAD.test(L[i + 1] || '')) { const V = del(L[i + 1]), rad = V.length === hode.length ? par(hode, V) : fordel(hode, L[i + 1]); if (!rad) break; ut.push(...rad); i++ }
      if (i > n) continue;
      if (ord.length > 1 && L[i].replace(HODE, '').trim().split(/\s+/).length < 4) { ut.push(L[i], '…'); continue } }
    /* Number first and its label under it, all the way down */
    { let j = i; while (j + 1 < L.length && VERDI.test(L[j]) && !slagAv(L[j]) && slagAv(L[j + 1]) && !/\d/.test(L[j + 1])) j += 2;
      if (j - i > 2 && !VERDI.test(L[j] || '')) { const V = [], N = []; for (let k = i; k < j; k += 2) { V.push(L[k]); N.push(L[k + 1]) } if (V.every((v, k) => passer[slagAv(N[k])](v))) { ut.push(...par(N, V)); i = j - 1; continue } } }
    /* Labels under each other, then the numbers under each other */
    let j = i, k; while (j < L.length && !/\d/.test(L[j]) && L[j].length <= 45) j++; k = j; while (k < L.length && VERDI.test(L[k]) && !slagAv(L[k])) k++;
    if (j - i < 2 || k - j < 2) { ut.push(...L.slice(i, Math.max(j, i + 1))); i = Math.max(j, i + 1) - 1; continue }
    const V = L.slice(j, k); let a = j - V.length; if (a < i || !slagAv(L[a]) || a > i && slagAv(L[a - 1])) { a = i; while (a < j && !slagAv(L[a])) a++ }
    ut.push(...L.slice(i, a)); if (j - a < 2) { ut.push(...L.slice(a, j)); i = j - 1; continue } ut.push(...par(L.slice(a, j), V)); i = k - 1 }
  return ut.join('\n') }

/* Reads the numbers out of a text. Only returns what is really written there. A number it can't be sure of stays empty: a wrong one is worse. */
return function lesTall(tekst) {
  const ut = { kr: null, fd: null, kid: null, konto: null, sak: null, tlf: null, for: null };
  /* NFC: text copied on a Mac or iPhone can have å as two characters. Then words split at a line end, and «1 319 ,37». */
  const g = lesGiro(String(tekst || '').normalize('NFC').replace(/[\u00a0\u2007\u2009\u202f]/g, ' ').replace(/\r/g, '').replace(/([a-zæøå])-\n\s*(?=[a-zæøå])/g, '$1').replace(/(\d)(?: ,|, (?=\d\d ?(?:kr|\n|$)))(?=\d\d(?!\d))/g, '$1,').replace(/(\d)['’´](?=\d{3}(?!\d))/g, '$1 ').replace(/\d{40,}/g, '…')),
    /* ¦ = stor luft: det som står på hver side, hører til hver sin kolonne, og skal ikke leses som ett */
    t = kolonner(g.t).replace(/(\d{4}) {2,}(\d\d) {2,}(?=\d{5}(?!\d))/g, '$1 $2 ').replace(/ *(?:\t| {3,})[ \t]*(?=\S)/g, ' ¦ ').replace(/[ \t]+/g, ' ');
  const K = treff(t, 'K ?[I1l|] ?D(?![a-zæøå])').filter(x => !/(?:gam(?:mel|le|alt)|tidligere|forrige|opprinnelig|opphavleg|ikkj?e (?:bruk|benytt)|bruk ikke|old|previous|original)[a-zæøå]* ?$/i.test(x.foran)).flatMap(x => lesKid(x.etter.replace(new RegExp(nb('^(?:[ \\t:.=)/*#¦-]|\\([^)\\n]*\\)|(?:nummer|nummeret|nr|kode|ref|referanse|ditt|din|må|skal|oppgis|brukes|er|for|ved|med|må|alltid|denne|dette|betaling|betalingen|fakturaen|hele|beløpet|minstebeløpet)(?![a-zæøå]))*\\s*'), 'i'), ''))).concat([...t.matchAll(/(?:^|[^\d.,/-])(\d[\d ]{3,30}\d) ?(?:som |\()KID\b/gim)].map(m => m[1].replace(/ /g, '')), g.kid || []), ok = K.filter(kidOk);
  ut.kid = enig(ok); if (!ut.kid && K.length) ut.kidtvil = (ok[0] || K[0]).replace('?', '');
  /* Your own account can be in the letter too, or an old one, or the one for the deposit. Those are never the one to pay to, wherever else they stand. */
  const egen = /(?:^|[^a-zæøå])(?:fra|din|ditt|deres|min|mitt|kunde(?:ns|s)?|betaler(?:en)?s?|avsender(?:en)?s?|debet|debit|your|my|payer|customer|belast[a-z]*|trekk[a-z]*)[ -]?(?:bank)?$|(?:l[øo]nns|skatte|skattetrekks|innskudds|spare|bruks|depositums?|utbetalings|refusjons|retur|belastnings|trekk|kunde)(?:bank)?$/i,
    vekk = /(?:utbetal|tilbakebetal|til ?gode|refusjon|refunder|refund|returner|registrert|gam(?:mel|le|alt)|tidligere|utg[åa]tt|old |previous|ikkj?e (?:bruk|betal|benytt)(?![a-zæøå])|bruk ikke|do not|svindl|falsk|depositum|deposit )[^.!?\n\d]{0,45}$|(?:utbetal|tilbakebetal|tilbakef[øo]r|betal[a-z]* tilbake|refunder|refund|returner)(?:[^.!?\n]|\.(?=\d)){0,60}$/i,
    stengt = /^[^.\n\d]{0,30}?(?:gjelder ikke|ikke lenger|(?:er|blir|vert) (?:nå )?(?:stengt|avsluttet|sperret|lagt ned)|stenges|utg[åa]r|skal ikke brukes|brukes (?:bare |kun )?til (?:og med )?\d|no longer|is closed|\((?:gammel|gammelt|gamle|old|depositum))/i;
  const nei = new Set(), O = [], ta = (k, fra, til) => { const f = t.slice(Math.max(0, fra - 80), fra).split(/[\n¦]/).pop(); (egen.test(f) || vekk.test(f) || stengt.test(t.slice(til, til + 60)) ? k => nei.add(k) : k => O.push(k))(k.replace(/\D/g, '')) };
  for (const m of t.matchAll(new RegExp(`(?:(?:bank|klient|innbetalings)?konto(?:nummer|en)?(?: ?nr)?|account(?: number)?|(?:^|[^a-zæøå])til)(?:[ \\t:.|¦]|(?:for|til|inn|betaling|innbetaling|er)(?![a-zæøå]))*\\s*(${KTO})`, 'gi'))) ta(m[1], m.index + (/^[^a-zæøå]/i.test(m[0]) ? 1 : 0), m.index + m[0].length);
  for (const m of t.matchAll(/\bNO ?(\d\d) ?(\d{4} ?\d{4} ?\d{3})(?!\d)/g)) { const k = m[2].replace(/ /g, ''); if ([...k + '2324' + m[1]].reduce((r, d) => (r * 10 + +d) % 97, 0) === 1) ta(k, m.index, m.index + m[0].length) }
  /* No label: only a number written the way an account is. When the account has changed, every one of them counts, so two different ones give none. */
  const byttet = /(?:nytt?|new|endret|byttet?|skiftet?)[^.\n]{0,25}(?:konto|bank|account)|(?:konto|bank)[^.\n]{0,25}(?:endret|byttet|skiftet)/i.test(t), ikke = new RegExp(`(?:^|[^a-zæøå])(?:kid|kunde|org|f[øo]dsels|person|sak|faktura|tlf|telefon|ref${byttet ? '' : '|fra|din|ditt|belast|trekk'})[^\\d\\n]*$`, 'i');
  if (!O.length && !g.konto || byttet) for (const m of t.matchAll(/(?:^|[^\d. ]|[^\d.] )(\d{4}[ .]\d{2}[ .]\d{5})(?!\d)/gm)) if (!ikke.test(t.slice(Math.max(0, m.index - 25), m.index + 1))) ta(m[1], m.index + m[0].length - m[1].length, m.index + m[0].length);
  let fraSak, flereSak;
  ut.konto = enig(O.concat(g.konto || []).filter(k => kontoOk(k) && !nei.has(k)));
  for (const [i, e] of SAK.entries()) for (const x of treff(t, e)) {
    const m = /(?:deres|dykkar|din|your|kunde)\s*$/i.test(x.foran) ? null : x.etter.match(/^[\s:.#¦]*(\d{1,3}(?: \d{3})+(?! ?\d)|[A-Z]{0,4}[- ]?\d[\dA-Z/.-]{3,20})/), s = m && m[1].replace(/[./-]+$/, '').replace(/(\d) (?=\d)/g, '$1').trim();
    if (s && !HELDATO.test(s) && !/,\d/.test(x.etter.slice(m[0].length, m[0].length + 2)) && ![...K, ut.konto].includes(s.replace(/\D/g, ''))) { if (!ut.sak) { ut.sak = s; fraSak = i } else if (i === 0 && fraSak === 0 && s !== ut.sak) flereSak = 1 } }
  if (flereSak) ut.sak = null;
  ut.fd = lesFrist(t); ut.kr = lesBelop(t, g.kr); if (ut.kr && !/[åa] betale/i.test(t)) { const m = t.match(/\bsaldo(?! etter)[^\d\n]{0,20}(\d[\d .]*(?:,\d\d)?)/i), v = m && krTall(m[1]); if (v && v < ut.kr) ut.kr = null } /* en saldo som er mindre enn totalen: da vet vi ikke hva som gjenstår */ if (ut.kr == null && /kreditt?nota|credit note/i.test(t)) ut.fd = null;
  { const m = t.match(/(?:telefon(?:nummer)?|\btlf\.?|\btel\.?|\bring|phone|\bcall)(?![^\d\n]*fa(?:x|ks))[^\d\n+]{0,25}((?:\+47 ?|0047 ?)?(?:\d ?){7}\d(?!\d)|(?:\+47 ?)?0\d{4}(?! ?\d))/i); if (m) ut.tlf = m[1].replace(/\s/g, '').replace(/^0047/, '+47') }
  { const m = t.match(/(?:[Ii] sak(?:en)?|[Pp][åa] vegne av|[Ff]or v[åa]r (?:kunde|oppdragsgiver)|[Oo]ppdragsgiver|[Ff]ordringshaver|[Kk]reditor|[Gg]jelder(?: faktura)? fra)(?:[ ¦]*:[\s¦]*|\s*¦\s*|\s+)([A-ZÆØÅ][^\n,.;:|¦]{2,48})/); if (m && !slagAv(m[1])) ut.for = m[1].trim() }
  return ut } })();

const RTYPE = { nams: ['Brev fra namsfogden', 0], tvang: ['Varsel om tvangsfullbyrdelse', 0], slutt: ['Betalingsplanen er stoppet', 1], inkasso: ['Inkasso', 2], varsel: ['Inkassovarsel', 3], purring: ['Purring', 4], regning: ['Regning', 5], avtale: ['Betalingsplan', 5], auto: ['Betaler seg selv', 9] };
/* «If you don't pay, it goes to debt collection» is on almost every ordinary bill. What might happen later doesn't decide what this one is, so those sentences are left out. */
const rtype = tekst => { const t = String(tekst || '').replace(/(?:\b(?:hvis|dersom|om du ikke|ved (?:manglende|for sen|forsinke[dt]?)|betales ikke|if|unless)\b|\bkan (?:bli|p[åa]l[øo]pe|medf[øo]re))(?:[^.!?\n]|\n(?=[a-zæøå]))*/gi, ' ');
  return /(?:begj[æa]ring|varsel) om (?:utkastelse|(?:tvangs)?fravikelse)|tvangsfravikelse/i.test(t) ? 'nams' : /varsel om tvangsfullbyrdelse/i.test(t) ? 'tvang' : /opph[øo]r av betalingsavtale|avtalen? (?:er|har) (?:n[åa] )?(?:opph[øo]rt|misligholdt|brutt)/i.test(t) ? 'slutt' : /p[åa]minnelse betalingsavtale|inng[åa]tt betalingsavtale/i.test(t) ? 'avtale' : /betalingsoppfordring|begj[æa]ring|forliksr[åa]d|utlegg|rettslig|inkassokrav|inkassobrev|inkassosak|inkassosal[æa]r|debt collection|final demand/i.test(t) ? 'inkasso' : /inkassovarsel|varsel om inkasso|varsel etter inkassolov|final notice/i.test(t) ? 'varsel' : /purring|betalingsp[åa]minn(?:else|ing)|p[åa]minnelse|ikke mottatt betaling|har du husket|overdue|reminder|past due/i.test(t) ? 'purring' : 'regning' };
/* A collector's name makes it debt collection, even when the text only says «faktura» */
const typeFor = (hvem, t) => { if (/namsfog|namsmann/i.test(hvem)) return 'nams'; const r = rtype(t); return inkasso(hvem) && (r === 'regning' || r === 'purring') ? 'inkasso' : r };
const REKLAME = /kredittscore|refinansier|s[øo]k (?:om )?l[åa]n|kampanje|nyhetsbrev|unsubscribe from marketing|tilbud|rabatt|salg\b|velkommen som|takk for (?:kj[øo]pet|bes[øo]ket|betalingen)|kvittering|receipt|er betalt|has been paid|payment received|betaling mottatt|ordrebekreftelse|order confirmation|kredittavtale|innfrielse/i;
const penN = s => { s = String(s || '').replace(/\s+/g, ' ').replace(/["<>«»]/g, '').replace(/\s*\([^)]*\)\s*$/, '').trim(); if (s.length > 3 && s === s.toUpperCase()) s = s.toLowerCase().replace(/(^|[\s-])(\S)/g, (_, a, b) => a + b.toUpperCase()).replace(/\bAs\b/g, 'AS').replace(/\bAsa\b/g, 'ASA').replace(/\bDa\b/g, 'DA'); return s.replace(/,? NUF$/i, '').replace(/,? (?:AS|ASA|SA|DA|ANS|Ltd|Inc|AB|A\/S)\.?$/i, '').slice(0, 48) };

/* "blir automatisk betalt den 02": the excerpt often stops there. Then it's the next 2nd after the email came. */
const nesteDag = (d, resten, fra) => { if (!d) return null; if (resten) return datoTall(d + resten); const t = new Date(fra + 'T12:00'); if (isNaN(t) || +d < 1 || +d > 28) return null; if (t.getDate() > +d) t.setMonth(t.getMonth() + 1, 1); return `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${d}` };
/* One email in, one notice out. null = not a bill. {lag:1} = maybe a bill: read the whole email, or ask. */
function lesMail(m, kropp) {
  const s = String(m.subject || ''), b = kropp != null ? kropp : String(m.summary || ''), t = s + '\n' + b, fra = String(m.sender || '').toLowerCase(), dom = fra.split('@')[1] || '', grunn = { id: String(m.id || m.uri || ''), uri: m.uri || '', url: /^https:\/\//.test(m.webLink || '') ? m.webLink : '', dato: String(m.receivedDateTime || '').slice(0, 10), dom };
  let x;
  if (/(^|\.)efaktura\.no$/.test(dom)) {
    const hvem = (s.match(/eFaktura fra (.+?)\.? Ref/i) || b.match(/^\s*(.+?) har sendt deg/i) || [])[1]; if (!hvem) return null;
    const auto = b.match(/automatisk betalt(?: den (\d\d)(\.\d\d\.\d{4})?)?/i) || (/kombinert eFaktura og AvtaleGiro/i.test(b) ? [] : null), type = auto ? 'auto' : typeFor(hvem, (b.match(/eFaktura \(([^)]+)\)/i) || ['', 'faktura'])[1]);
    return { ...grunn, hvem: penN(hvem), type, hvor: 'bank', kr: krTall((b.match(/kr\.? ?([\d .]+,\d\d)/i) || [])[1]), fd: auto ? nesteDag(auto[1], auto[2], grunn.dato) : datoTall((b.match(/forfall (\d\d\.\d\d\.\d{4})/i) || [])[1]) } }
  if (/(^|\.)(digipost\.no|e-?boks\.(no|com|dk))$/.test(dom)) {
    x = [...b.matchAll(/[-–•*]\s*«(.+?)» fra (.+?)(?=\.\s|\.?\n|\.?$)/g)].find(x => inkasso(x[2]) || /inkasso|faktura|regning|purring|krav|betaling/i.test(x[1])) || b.match(/[-–•*]\s*«?(.+?)»? fra (.+?)(?:\.\s|\.?\n|\.?$)/) || b.match(/(?:post|melding|brev) fra (.+?)(?:\.\s|\.?\n|\.?$)/i); if (!x) return null;
    const hvem = penN(x[2] || x[1]), tittel = x[2] ? x[1] : ''; if (!inkasso(hvem) && !/inkasso|faktura|regning|purring|krav|betaling|l[åa]nekassen|namsmann|namsfog|utkastelse|innkreving/i.test(tittel + ' ' + hvem)) return null;
    return { ...grunn, hvem, type: inkasso(hvem) || /inkasso/i.test(tittel + hvem) ? 'inkasso' : typeFor(hvem, tittel), hvor: /digipost/.test(dom) ? 'digipost' : 'eboks', kr: null, fd: null } }
  /* What it costs to pay off a whole loan is an answer to a question, not a bill */
  if (/innfrielse/i.test(s)) return null;
  /* Already paid, or someone selling a loan */
  if (kropp != null && !/\bKID\b|kontonummer/i.test(t) && !/oppfordring|opph[øo]r/i.test(s) && /mottatt (?:inn)?betaling|takk for (?:inn)?betaling|sak(?:en)?(?: din)? er (?:n[åa] )?betalt|refinansier|s[øo]k (?:om )?l[åa]n/i.test(t.replace(/ikke (?:n[åa] )?mottatt/gi, '…'))) return null;
  const n = lesTall(t);
  /* Words like «rabatt» and «kvittering» are on real bills too. They only count as advertising when there is nothing to pay. */
  const svak = t.replace(/kampanje|nyhetsbrev|tilbud|rabatt|salg\b|velkommen som|kvittering|receipt/gi, '');
  if (REKLAME.test(t) && !/inkasso|betalingsoppfordring|purring|oppfordr/i.test(s) && !(n.kid && n.konto && !/takk for|kvittering|receipt|(?:er|har|ble) (?:du )?betalt|mottatt (?:inn)?betaling/i.test(t)) && !/ikke[^.\n]{0,40}betalt|ubetalt|p[åa]minnelse/i.test(t) && !(n.konto && n.kr && n.fd && !REKLAME.test(svak))) return null;
  if (!/\bKID\b|kontonummer|forfall|betalingsfrist|inkasso|purring|faktura|betalingsoppfordring|betalingsavtale|p[åa]minnelse|ubetalt|ikke betalt|regning|invoice|payment due|overdue|amount due/i.test(t)) return null;
  /* Forwarded: the bill is from the one in the «From:» line, not from the person who sent it on */
  const vs = /^(?:fwd?|vs|vb):/i.test(s) && b.match(/^(?:Fra|Frå|From): *"?([^<"\n]*?)"? *<?(?:[^\s<>@]+@([^\s<>]+))?>? *$/im), navn = vs ? vs[1] : m.senderName;
  /* A collector named in the text, but not in «… will be sent to X» */
  const nevnt = t => INKASSO.find(k => [...t.matchAll(new RegExp(k.re, 'gi'))].some(m => !/(?:send|overf[øo]r|samarbeid|kan |vil )[^.\n]*$/i.test(t.slice(Math.max(0, m.index - 90), m.index))));
  /* A name from a web address, when the email has no sender name: testvik.kommune.no, power.co.uk */
  const domNavn = d => { const p = d.split('.'), i = p.length > 2 && /^(?:co|com|org|gov|net|kommune)$/.test(p.at(-2)) ? -3 : -2; return (p.at(i) || p[0]).replace(/^./, c => c.toUpperCase()) + (p.at(-2) === 'kommune' && i === -3 ? ' kommune' : '') };
  const kjent = inkasso(m.senderName) || inkasso(b.match(/(?:hilsen|regards),?\s+(.{3,60})/i)?.[1]) || INKASSO.find(k => k.dom.some(d => dom === d || dom.endsWith('.' + d))) || nevnt(t.slice(0, 1500));
  let hvem = kjent ? kjent.navn : navn && !/no-?reply|kundeservice|^varsel|@/i.test(navn) ? penN(navn.replace(/ via .+$/i, '')) : penN((s.match(/(?:faktura|regning|invoice)(?:en din)? fra ([^,|]+)/i) || [])[1] || domNavn(vs && vs[2] || dom));
  const r = { ...grunn, hvem, type: typeFor(hvem, t), hvor: 'mail', ...n, for: n.for && penN(n.for) !== hvem ? penN(n.for) : null };
  /* A known collector's name from an address that isn't theirs: say so, and never show the numbers as if they were fine */
  const dm = d => dom === d || dom.endsWith('.' + d), sl = !kjent && SELSKAP.find(k => k.re.test(String(m.senderName || '').trim())), eg = sl && sl.kilde.split('.').at(-2);
  if ((kjent ? !kjent.dom.some(dm) : sl && !dm(eg + '.no') && !dm(eg + '.com') && !dm(sl.kilde)) || /^Melding om eFaktura fra/i.test(s)) r.tvil = 1;
  /* Another currency: leave the amount out instead of calling it kroner */
  if (typeof NORGE !== 'undefined' && NORGE && /[$€£]\s?\d|\b(?:USD|EUR|GBP)\b/.test(t) && !/\bkr\b|\bNOK\b/i.test(t)) { r.kr = null; r.val = 1 }
  if (kropp == null && (!r.kid || !r.konto || !r.kr)) r.lag = 1;
  return r }

/* All notices in, one entry per company out, the one that can't wait first. One call to a collector covers every case there. */
const dagerTil = (fd, idag) => fd ? Math.round((new Date(fd + 'T12:00') - new Date(idag + 'T12:00')) / 864e5) : null;
const rgNavn = h => (inkasso(h) || SELSKAP.find(k => k.re.test(String(h).trim())))?.navn || h;
/* Samme sak eller KID, men likevel to regninger. Husleia har samme KID hver måned, og en purring på forrige måned er ikke det samme som neste måneds regning. */
const rgAnnen = (a, b) => { const pur = t => t === 'purring' || t === 'varsel', mnd = (x, y) => Math.abs(dagerTil(x, y)) >= 25;
  return !!a.fd && !!b.fd && (a.type === 'regning' && (b.type === 'regning' && mnd(a.fd, b.fd) || b.rfd && mnd(a.fd, b.rfd) || pur(b.type) && a.fd !== b.fd && a.fd >= (b.dato || '9')) || b.type === 'regning' && pur(a.type) && b.fd > a.fd) };
function grupper(N, idag) {
  const G = new Map(); for (const n of N) { n.hvem = rgNavn(n.hvem) || 'A bill'; const k = n.hvem.toLowerCase().replace(/[^a-z0-9æøå]/g, '') || n.hvem.toLowerCase(); (G.get(k) || G.set(k, []).get(k)).push(n) }
  const auto = [], L = [], gamle = [];
  for (const [k, A] of G) {
    const nar = a => a.fd || a.dato || '', etter = (a, b) => nar(b).localeCompare(nar(a)), au = A.filter(a => a.type === 'auto'); A.reverse().sort(etter);
    /* The same bill by email and in the bank: the one in the bank is easier to pay. One that pays itself is not a bill to pay. */
    const iBank = a => { const p = a.kid || a.id, b = a.hvor === 'mail' && a.kr && !a.rett && !a.kp?.length && A.find(b => b.hvor === 'bank' && b.type !== 'auto' && b.kr === a.kr && (b.fd === a.fd || !b.fd) && (!b.par || b.par === p || b.med?.includes(a.id))); if (b) b.par = b.par || p, b.med = [...new Set([...(b.med || []), a.id])]; return !!b };
    const egne = A.filter(a => a.type !== 'auto' && !iBank(a) && !(a.type === 'regning' && a.hvor !== 'egen' && au.some(u => u.kr != null && u.kr === a.kr && (!u.fd || !a.fd || Math.abs(dagerTil(u.fd, a.fd)) <= 5))));
    if (au.length) auto.push({ hvem: au[0].hvem, kr: au[0].kr, fd: au[0].fd }); if (!egne.length) continue;
    /* The newest letter counts, also when only the older one has a due date */
    egne.sort((a, b) => (a.hvor === 'register') !== (b.hvor === 'register') ? etter(a, b) : (b.dato || '').localeCompare(a.dato || '') || etter(a, b));
    /* Same case number twice: only the newest notice counts */
    const sett = new Map(), F = egne.filter(a => { const s = String(a.sak || a.kid || '').replace(/\W/g, ''); if (!s) return true; const B = sett.get(s) || [], b = B.find(b => !rgAnnen(a, b)); if (!b) { sett.set(s, [...B, a]); return true }
      /* The same KID every month, like rent, is a new bill each time */
      if (a.type === 'regning' && b.type !== 'regning') b.rfd = b.rfd || a.fd; b.med = [...new Set([...(b.med || []), a.id, ...(a.med || [])])];
      /* The newest one wins, and borrows what only the older one had. Payment numbers only follow the same amount. */
      for (const k of ['for', 'tlf', 'uri', 'url']) if (!b[k] && a[k]) b[k] = a[k]; if (b.kr == null) { b.kr = a.kr; b.fd = b.fd || a.fd } if (b.kr === a.kr) { if (!b.fd) b.fd = a.fd; if (!b.kid) b.kid = a.kid; if (!b.konto) b.konto = a.konto } if (a.type === 'slutt' && a.dato >= (b.dato || '').slice(0, 8)) b.type = 'slutt'; return false });
    /* Older than 35 days: a warning stays until a newer and bigger one has replaced it. Plain bills from the bank go under «older». */
    F.sort(etter); const nye = F.filter(a => { const d = dagerTil(a.fd > a.dato || !a.dato ? a.fd : a.dato, idag); return a.kj || a.rett || a.hvor === 'egen' || /^reg/.test(a.id) || d === null || d >= -35 || a.type === 'regning' && (a.hvor === 'bank' || a.kr && a.kid && (a.gml = 1)) || RTYPE[a.type][1] < 5 && !F.some(b => b !== a && RTYPE[b.type][1] < 5 && b.dato > a.dato && b.kr >= a.kr && !(a.sak && b.sak && a.sak !== b.sak || a.kid && b.kid && a.kid !== b.kid)) }), vis = nye.length ? nye : F.slice(0, 1), type = vis.map(a => a.type).sort((a, b) => RTYPE[a][1] - RTYPE[b][1])[0];
    const g = { id: k, hvem: A[0].hvem, type, saker: vis.slice(0, 40), eldre: F.length - vis.length };
    (nye.length ? L : gamle).push(g) }
  const haster = g => { const d = g.saker.map(s => dagerTil(s.fd, idag)).filter(x => x !== null && x >= 0); return d.length ? Math.min(...d) : 30 };
  L.sort((a, b) => RTYPE[a.type][1] - RTYPE[b.type][1] || haster(a) - haster(b)); return { L, auto, gamle } }

/* An ordinary eFaktura past its date with no reminder since: often paid in the bank already. We can't see the bank, so it's put aside, not removed. */
const kanVaereBetalt = (g, s, idag) => (s.hvor === 'bank' || s.gml) && s.type === 'regning' && !s.ubet && !g.avt && (dagerTil(s.fd, idag) ?? 0) < 0;
/* Several warnings from one company in the bank inbox: often the same claim, growing. */
const kanskjeSamme = g => g.saker.filter(s => s.hvor === 'bank' && ['tvang', 'inkasso', 'varsel', 'purring'].includes(s.type)).length > 1 || g.saker.some(s => tvilling(g, s));
/* The same amount and date from two places, or added twice without a KID to tell them apart: most likely one bill */
const tvilling = (g, s) => s.kr != null && s.fd && g.saker.some(t => t !== s && t.kr === s.kr && t.fd === s.fd && (t.hvor !== s.hvor || s.hvor === 'egen' && !(s.kid && t.kid) && !(s.sak && t.sak)));
/* A pasted letter with a link or an address that isn't the company's own: say so before anyone pays. Returns that address, or null. */
const FELLES = /(^|\.)(nav|forbrukerradet|finkn|finansklagenemnda|inkassoklagenemnda|vipps|vippsmobilepay|bankid|digipost|e-?boks|efaktura|avtalegiro|lovdata|altinn|norge|regjeringen|gmail|hotmail|outlook|live|icloud|yahoo|online|google|apple|facebook|instagram|linkedin|trustpilot|youtube|inkassoregisteret|gjeldsregisteret)\.(no|com|dk|net)$/;
const lureDom = (t, hvem) => { const k = INKASSO.find(k => k.navn === hvem), s = !k && SELSKAP.find(k => k.navn === hvem); if (!k && !s) return null; const kj = (d, x) => d === x || d.endsWith('.' + x), eg = s && s.kilde.split('.').at(-2), ok = d => k ? k.dom.some(x => kj(d, x)) : kj(d, eg + '.no') || kj(d, eg + '.com') || kj(d, s.kilde);
  const H = [...String(t).matchAll(/(?:https?:\/\/|www\.|@)((?:[a-z0-9-]+\.)+[a-z]{2,})/gi)].map(m => m[1].toLowerCase().replace(/^www\./, '')), kjerne = (k ? k.dom[0].split('.').at(-2) : eg).slice(0, 6), F = H.filter(d => !ok(d) && !FELLES.test(d)), ligner = F.find(d => d.includes(kjerne)); return ligner || (H.some(ok) ? null : F[0]) || null };
/* What to say. Norwegian for Norwegian companies, whatever language the app is in. */
const RSKRIPT = !NORGE ? {
  ring: (saker, kr, n, kid) => `Hi, my name is ___. ${saker.length || kid ? `I’m calling about ${saker.join(', ') || kid}.` : 'You sent me a bill.'} I can’t pay all of it right now. ${kr ? `Could I pay ${kr} a month?` : 'Could we set up a payment plan?'}`,
  skriv: (saker, kr, kid) => `Hi! ${saker.length || kid ? `This is about ${saker.join(', ') || kid}. ` : ''}I can’t pay the full amount right now, but I want to sort it out. ${kr ? `Could I pay ${kr} a month?` : 'Could we set up a payment plan?'} Please confirm in writing. Thanks, ` } : {
  ring: (saker, kr, n, kid) => `Hei, jeg heter ___. ${saker.length > 4 ? `Jeg har ${Math.max(n || 0, saker.length)} saker hos dere. Den ene er ${saker[0]}.` : saker.length > 1 ? `Jeg har flere saker hos dere. Saksnumrene er ${saker.slice(0, -1).join(', ')} og ${saker.at(-1)}.` : saker.length ? `Jeg ringer om sak ${saker[0]}.` : kid ? `Jeg har fått et krav fra dere med KID ${kid}.` : 'Jeg har fått et krav fra dere.'} Jeg klarer ikke å betale alt nå. ${kr ? `Kan jeg betale ${kr} kroner i måneden?` : 'Kan vi lage en betalingsplan?'}`,
  skriv: (saker, kr, kid) => `Hei! ${saker.length ? `Det gjelder ${saker.length > 1 ? 'sakene' : 'sak'} ${saker.join(', ')}. ` : kid ? `Det gjelder kravet med KID ${kid}. ` : ''}Jeg klarer ikke å betale hele beløpet nå, men jeg vil gjøre opp for meg. ${kr ? `Kan jeg betale ${kr} kroner i måneden?` : 'Kan vi lage en betalingsplan?'} Kan dere bekrefte avtalen skriftlig? Hilsen ` };

/* Services that gather things for you. Nobody but you can log in, so the app opens the page and reads your screenshot or the text you copy. Checked 28 December 2026. */
/* Kravet er ekte, men feil: Nav og Forbrukerrådet sier du skal si fra skriftlig før fristen */
const RUENIG = (nr, kid) => NORGE ? `Hei. Jeg er uenig i kravet${nr ? ' i sak ' + nr : kid ? ' med KID ' + kid : ''}, fordi ___. Jeg ber dere stanse innkrevingen til dette er avklart, og svare skriftlig.` : `Hi. I don’t agree with this bill${nr || kid ? ', number ' + (nr || kid) : ''}, because ___. Please pause it until this is sorted out, and answer in writing.`;
const KILDER = {
  inkasso: { navn: 'Inkassoregisteret', web: 'https://inkassoregisteret.no/', t: 'Se hvem du skylder', steg: ['Åpne og logg inn med BankID.', 'Velg den som heter «Gratis». De andre koster penger hver måned.', 'Finn lista over sakene dine.'], hva: 'debt collection cases: who collects, who the money was owed to first, case number and amount' },
  gjeld: { navn: 'Gjeldsregisteret', web: 'https://www.gjeldsregisteret.com/pages/innsyn-i-egne-opplysninger-og-administrasjon-av-samtykke', t: 'Kortene og lånene dine', steg: ['Åpne og logg inn med BankID.', 'Finn lista over det du skylder.'], hva: 'credit cards and loans without security: lender, balance, credit limit and interest rate' },
  digipost: { navn: 'Digipost', web: 'https://www.digipost.no', t: 'Hent en regning fra Digipost', steg: ['Åpne og logg inn med BankID.', 'Åpne ett brev som ser ut som en regning.', 'Trykk på «Last ned», så får du brevet som PDF.'], pdf: 1, tips: 'Er det en betalingsknapp der inne? Da kan du betale rett der og være ferdig.', hva: 'a letter that may be a bill, a reminder or a debt collection notice' } };
/* Who the letter is from. A collector or a payment company that is only mentioned («unpaid bills are sent to X», «pay with Y») is not the sender. */
function finnHvem(tekst) {
  const t = String(tekst || '').replace(/^(\s*)(?:faktura|regning|purring|inkassovarsel)(?: fra)?:?\s+(?=[A-ZÆØÅ])/gim, '$1'), nevnt = /(?:send|sent to|overf[øo]r|samarbeid|leverandør|levere|bruker|benytt|partner|kan |vil |(?:betal|pay)[^.\n]* (?:med|via|hos|gjennom|with|through) )[^.\n]*$/i;
  const sted = L => L.map(k => ({ k, i: [...t.matchAll(new RegExp(k.re, 'gi'))].find(m => !nevnt.test(t.slice(Math.max(0, m.index - 90), m.index)))?.index })).filter(x => x.i != null).sort((a, b) => a.i - b.i)[0];
  /* A line with a date in a list, like the inbox around the letter, is about something else */
  const alle = [...t.matchAll(/(?:^|[\n:.,\t] *|\b(?:fra|for|hos|til) )([A-ZÆØÅ][\wæøåÆØÅ&.-]*(?: [\wæøåÆØÅ&.-]+){0,4} (?:AS|ASA|SA|DA|BA|Borettslag|Sameie|kommune))\b/g)].map(m => { const i = m.index + m[0].length - m[1].length; return { i, n: penN(m[1].replace(/^.* (?:fra|til|for|hos|av|med) (?=[A-ZÆØÅ])/, '')), l: t.slice(t.lastIndexOf('\n', i) + 1, i + 90).split('\n')[0] } }), N = alle.filter(x => !/(?:[—–|\t]| {2,}).*\d{4}/.test(x.l)), forst = alle.find(x => /(?:faktura|regning|krav|purring)(?:en)?(?: din)? fra:?\s*$|(?:utsteder|leverandør|selger)[\s:]*$/i.test(t.slice(Math.max(0, x.i - 40), x.i))) || N[0] || alle[0], ink = sted(INKASSO), k = ink || sted(SELSKAP.filter(k => !k.re.source.startsWith('^'))), kjent = k && (ink || !forst || k.i <= forst.i + forst.l.length) ? k.k : null;
  return { hvem: kjent ? kjent.navn : forst?.n || '', for: ink ? alle.find(x => !kjent.re.test(x.n))?.n || null : null } }
/* What might happen, or what has happened to another bill, is not about this one */
const naa = t => String(t || '').replace(/(?:(?:^|[^a-zæøå])(?:hvis|dersom|om du|n[åa]r|etter at|inntil|f[øo]r|forrige|if|unless|when|once|after|until|previous|last|[øo]nsker|vil du)(?![a-zæøå]))(?:[^.!?\n]|\n(?=[a-zæøå]))*/gi, ' ');
/* The letter itself says that it is paid */
const erBetalt = t => { t = naa(t); return !/ubetalt|ikke[^.\n]{0,40}betalt|unpaid|not[^.\n]{0,20}paid|overdue|gjenst[åa]|rest(?:erende|bel[øo]p)/i.test(t) && /(?:^|[^a-zæøå])status[ \t:]*\n?\s*(?:er )?(?:betalt|paid)(?![a-zæøå])|(?:faktura|regning|krav|sak|ordre)(?:en|et)?(?: \d+)? (?:er|ble|har blitt) (?:n[åa] )?(?:betalt|oppgjort)(?![a-zæøå])|(?:bill|invoice|order)(?: \d+)? (?:is|has been|was) (?:now |fully )?paid\b|betalt i sin helhet|paid in full|(?:^|[^a-zæøå])betalt med (?:vipps|kort|visa|mastercard|klarna|apple pay|google pay)(?![a-zæøå])/i.test(t) };
/* … or that the bank pays it by itself. An offer to set that up doesn't count. */
const betalesSelv = t => /(?:trekkes|trukket|trukke|belastes|betales|betalt) (?:blir )?automatisk|automatisk (?:trekk|trukket|betalt|belastet)|(?:collect|take|taken|paid)[^.\n]{0,40}(?:by|via) direct debit/i.test(naa(t));

/* A whole page of claims, read without Claude. Three ways to lay it out: one line per claim, the company over each claim, or the company inside or under it.
   A claim that can't be tied to one company and one amount is left out or left without an amount: the person looks over the list before it is saved. */
const lesMange = (() => {
const KRED = /^(?:oppdragsgiver|(?:opprinnelig |ny )?kreditor|fordringshaver|p[åa] vegne av|gjelder|krav fra|selger)(?![a-zæøå])/i, EIER = /^(?:inkassoselskap|inkassobyr[åa]|selskap|krever)[ :]*/i, SUM = /^(?:sum|totalt?|totalsum|totalbel[øo]p|til sammen|samlet)(?![a-zæøå])/i, BEL = /^(?:kr\.? ?|nok ?)?(?:\d{1,3}(?:[ .]\d{3})+(?:,\d\d)?|\d+,\d\d|\d+(?=,-| ?kr))(?:,-| ?kr\.?| ?nok)?$/i,
  LAB = /^(oppdragsgiver|(?:opprinnelig )?kreditor|saks?(?:nummer|nr|id)?|krav(?:nummer|nr)?|referanse|restbel[øo]p|bel[øo]p)(?![a-zæøå])/i,
  /* Words on such a page that are neither a company nor a number */
  UI = /^(?:se|vis|betal|les|mer|detaljer|lukk|[åa]pne|kontakt|last|skjul|saks?|krav|aktiv|status|info|min|mine|dine|din|logg|ring|hjelp|til|neste|ingen|oversikt|type|rettslig|ordin[æa]r|inkassosak|velkommen|hei|sist|cookies|personvern|meny|forsiden|s[øo]k|skriv|utenrettslig|avtale)|registeret|inkassokrav/i, FELT = /^(?:hovedstol|hovedkrav|rente|sal[æa]r|omkostning|kostnad|p[åa]l[øo]p|gebyr|innbetalt|betalt|frist|forfall|kid|konto|status|opprett|dato|registrert|[åa] betal|skyldig|utest[åa]ende|rest|mottatt)/i,
  HODE = /^(?:inkasso)?selskap$|kreditor|oppdragsgiver|^saks?|bel[øo]p|^status$|frist|forfall|^krav/i, NULL0 = /(?:^|\n)status[ :]*\n?\s*(?:betalt|avsluttet|oppgjort)|(?:^|\n)(?:rest[a-zæøå]*|[åa] betale|skyldig[a-zæøå ]*|utest[åa]ende[a-zæøå ]*)[ :]*\n?\s*(?:kr\.? ?)?0(?:,00|,-)?(?![\d.,])/i;
const kjent = l => [...INKASSO, ...SELSKAP].find(k => { const i = l.search(k.re); return i >= 0 && i < 4 }), as = l => /^[A-ZÆØÅ][\wæøåÆØÅ&.-]*(?: [\wæøåÆØÅ&.-]+){0,4} (?:AS|ASA|SA|DA|BA)$/.test(l), navn = c => rgNavn(penN(c)), ukjent = l => /^[A-ZÆØÅ][^\d:,;]{1,39}$/.test(l) && !UI.test(l) && !FELT.test(l) && !SUM.test(l) && !LAB.test(l) && !KRED.test(l) && !EIER.test(l);
/* One line, with or without a line of headings over it */
function rad(C, h) {
  const under = re => { const j = h ? h.findIndex(c => re.test(c)) : -1; return j >= 0 ? C[j] : '' }, bel = C.filter(c => BEL.test(c)), igjen = h ? '' : C.map(c => c.match(/^(?:rest(?:bel[øo]p|erende)?|skyldig|utest[åa]ende|[åa] betale|totalt?)[ :]+(?:kr\.? ?)?(\d.*)$/i)?.[1]).find(Boolean) || '', saks = C.map(c => c.match(/^saks?(?:nummer|nr\.?)?[ :.]*([A-Z]{0,4}\d[\d/-]{2,})$/i)?.[1]).find(Boolean) || C.filter(c => /^\d{4,14}$/.test(c)).join('|'), e = h ? h.findIndex(c => /inkasso|selskap|krever/i.test(c)) : -1, ink = C.findIndex(c => inkasso(c)), i = e >= 0 ? e : ink >= 0 ? ink : kjent(C[0]) || as(C[0]) || saks && ukjent(C[0]) ? 0 : -1;
  if (C.length < 3 || !bel.length && !igjen || i < 0 || !/[a-zæøå]{2}/i.test(C[i]) || SUM.test(C[0])) return null;
  const sak = under(/saks?/i) || saks, kr = under(/rest|skyld|utest|[åa] betale|total/i) || under(/bel[øo]p|sum/i) || igjen || (!h && bel.length === 1 ? bel[0] : ''), kid = under(/^kid/i).replace(/ /g, ''), ko = under(/konto/i).replace(/\D/g, ''), om = under(/oppdragsgiver|kreditor/i) || C.find((c, j) => j !== i && (kjent(c) || as(c)));
  return { hvem: navn(C[i]), om, bort: /^(?:0|betalt)/i.test(kr) || C.some(c => /^(?:betalt|avsluttet)$/i.test(c)), n: { kr: BEL.test(kr) ? krTall(kr) : null, fd: datoTall(under(/frist|forfall/i)), kid: kidOk(kid) ? kid : null, konto: kontoOk(ko) ? ko : null, sak: /^[A-Z]{0,4}\d[\d/-]{2,}$/.test(sak) ? sak : null, tlf: null } } }
return function lesMange(t, dato) {
  let av = 0, hode = null; const ut = [], ta = (hvem, { kidtvil, ...n }, om) => { ut.push({ ...n, id: 'reginkasso' + (hvem + (n.sak || n.kid || n.kr) + (n.sak || n.kid ? '' : ut.length)).toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 90), hvem, type: 'inkasso', hvor: 'register', dato, for: om && penN(om) !== hvem ? penN(om) : null }) };
  /* Cases that are closed don't count */
  let R = String(t).normalize('NFC').replace(/[\u00a0\u2007\u2009\u202f]/g, ' ').split('\n').filter(l => { const s = l.trim(); if (/^(?:avsluttede?|betalte|oppgjorte|lukkede|tidligere|historikk)(?![a-zæøå])[^\d:]{0,30}\(?\d*\)?$/i.test(s)) av = 1; else if (/^(?:aktive|[åa]pne|p[åa]g[åa]ende|ubetalte|mine)(?![a-zæøå])[^\d:]{0,30}\(?\d*\)?$/i.test(s)) av = 0; return s && !av });
  /* A table where every cell got its own line: put the rows back together */
  { const L = R.map(l => l.trim()), er = l => HODE.test(l || '') && !/[\d:]/.test(l), i = L.findIndex((_, i) => er(L[i]) && er(L[i + 1]) && er(L[i + 2])); let n = 0; while (i >= 0 && er(L[i + n])) n++; const r = L.slice(i + n, i + 2 * n); if (n && r.length === n && r.some(c => BEL.test(c)) && r.some(c => kjent(c) || as(c))) { R = []; for (let j = i; j + n <= L.length; j += n) R.push(L.slice(j, j + n).join('\t')) } }
  /* n = a company, f = something about the claim, 0 = neither */
  const D = []; R.forEach((r, i) => { const l = r.trim(), H = r.split(/\t| {2,}| ?[|;] ?/).map(x => x.trim()), for1 = (R[i - 1] || '').trim(), alene = re => re.test(for1) && !/\d/.test(for1) && for1.split(/[ :]+/).filter(Boolean).length < 3;
    if (H.length > 2 && !/\d/.test(l) && H.filter(c => /selskap|kreditor|oppdragsgiver|saks?|bel[øo]p|skyld|frist|forfall/i.test(c)).length > 1) { hode = H; return }
    const h = hode && hode.length === H.length ? hode : null, x = rad(h ? H : l.split(/\t| {2,}| ?[|;] ?|, +/).map(x => x.trim()), h); if (x) { D.push({ s: 'rad' }); if (!x.bort) ta(x.hvem, x.n, x.om); return }
    if (KRED.test(l) || alene(KRED)) return D.push({ s: 'f', l }); if (EIER.test(l)) { const e = l.replace(EIER, ''); return e ? D.push({ s: 'n', l: e, v: 1 }) : 0 }
    const k = l.length <= 60 && kjent(l); if (k || as(l)) { D.push({ s: 'n', l: k ? k.navn : l, v: 1 }); if (/\d{3}/.test(l)) D.push({ s: 'f', l: l.replace(/^[^\d]*?(?=saks?|ref|\d)/i, '') }); return }
    D.push(/^ingen(?![a-zæøå])/i.test(l) ? { s: 'rad' } : ukjent(l) ? { s: 'n', l } : { s: UI.test(l) && !/\d/.test(l) && !LAB.test(l) && !/:$/.test(l) && !FELT.test(l) ? '0' : 'f', l }) });
  if (!D.some(d => d.v)) return ut;
  /* An unknown name only counts right over the first label of a claim. Anywhere else it is just a word. */
  const lab = d => d?.s === 'f' ? d.l.match(LAB)?.[1].toLowerCase() : null, f0 = lab(D.find(lab)), tall = L => { const n = lesTall(L.join('\n')); return n.kr == null && !n.sak && !n.kid ? null : n };
  const forst = D.find(d => d.s === 'n' || lab(d) || d.s === 'f' && tall([d.l])), B = []; let N = [], F = null;
  const nyF = n => { F = { N: n, L: [] }; B.push(F) };
  if (forst?.s === 'n') D.forEach((d, i) => {
    if (d.s === 'n') { if (F && f0 && !inkasso(d.l) && F.N.some(x => inkasso(x.l)) && !F.L.some(l => lab({ s: 'f', l }) === f0)) { F.N = [...F.N, d]; return } /* the claim isn't finished: this is who it was owed to */
      if (!d.v && F) { let j = i; while (D[j]?.s === 'n') j++; if (lab(D[j]) !== f0) return } if (F) { N = []; F = null } N.push(d) }
    else if (d.s === 'rad') { N = []; F = null } else if (d.s === 'f') { if (!F) nyF(N); else if (f0 && lab(d) === f0 && F.L.some(l => lab({ s: 'f', l }) === f0)) nyF(F.N); F.L.push(d.l) } });
  else D.forEach(d => { if (d.s === 'rad') F = null; else if (d.s === 'f') { if (!F || lab(d) === f0) nyF([]); F.L.push(d.l) } else if (d.s === 'n') F?.N.push(d) });
  const A = B.filter(b => tall(b.L)), min = Math.min(9, ...A.map(b => b.N.length).filter(Boolean)), sum = b => b.L.filter(l => SUM.test(l)).length, s = A.at(-1);
  /* A total for the whole page at the bottom belongs to nobody */
  if (A.length > 1) for (let x = sum(s) - Math.min(...A.slice(0, -1).map(sum)); x > 0; x--) { const j = s.L.map(l => SUM.test(l)).lastIndexOf(true); s.L.splice(j, /\d/.test(s.L[j]) ? 1 : 2) }
  for (const b of A) { const n = tall(b.L), nest = b.N.slice(-min), v = [...b.N].reverse().find(d => inkasso(d.l)) || (forst.s === 'n' ? nest[0] : nest.length === 1 ? nest[0] : null); if (!n || !v || NULL0.test(b.L.join('\n'))) continue; ta(navn(v.l), n, n.for || b.N.find(d => d !== v && b.N.indexOf(d) > b.N.indexOf(v))?.l) }
  return ut } })();
/* What Claude read from a screenshot or a pasted list, checked and cut down to what the app keeps. har(x) = is this number really in the text? */
function lesListe(k, v, har, dato) {
  const str = x => typeof x === 'string' ? x.trim() : typeof x === 'number' ? String(x) : '', ut = [];
  for (const x of (Array.isArray(v?.L) ? v.L : []).slice(0, 40)) {
    const hvem = penN(str(x?.who)), kr = har(x?.amount) ? krTall(str(x.amount)) : null; if (!hvem || /^(sum|total)/i.test(hvem)) continue;
    const sak = har(x?.case) && /\d{3}/.test(str(x.case)) ? str(x.case).slice(0, 24) : null, id = 'reg' + k + (hvem + (sak || str(x.amount) + (k === 'gjeld' ? '' : str(x.kid) || str(x.due)) || (k === 'digipost' ? Date.now().toString(36) : '') + ut.length)).toLowerCase().replace(/[^a-z0-9]/g, '').slice(0, 90);
    if (ut.some(u => u.id === id)) continue;
    if (k === 'gjeld') { const p = parseFloat(str(x.rate).replace(',', '.')); ut.push({ id, hvem, slag: x.kind === 'card' ? 'kort' : 'lan', kr, ramme: har(x?.limit) ? krTall(str(x.limit)) : null, rente: har(x?.rate) && p > 0 && p < 100 ? p : null }); continue }
    const kid = str(x.kid).replace(/[^\d-]/g, ''), ko = str(x.account).replace(/\D/g, ''), typ = k === 'inkasso' ? 'inkasso' : typeFor(hvem, { collection: 'inkassokrav', warning: 'inkassovarsel', reminder: 'purring' }[x.kind] || '');
    ut.push({ id, hvem, type: typ, hvor: k === 'digipost' ? 'digipost' : 'register', dato, kr, fd: datoTall(x.due), sak, kid: har(x?.kid) && kidOk(kid) ? kid : null, konto: har(x?.account) && kontoOk(ko) ? ko : null, for: str(x.for) && penN(str(x.for)) !== hvem ? penN(str(x.for)) : null }) }
  return ut }
/* Everything together, with the caveat that amounts can be missing or counted twice */
function samlet(R) { const S = L => L.reduce((a, s) => a + (s.kr || 0), 0), alle = (R?.L || []).flatMap(g => g.saker.map(s => ({ ...s, g: g.type }))), ink = alle.filter(s => ['tvang', 'slutt', 'inkasso', 'avtale'].includes(s.g)), rest = alle.filter(s => !['tvang', 'slutt', 'inkasso', 'avtale'].includes(s.g)), G = R?.G || [];
  return { ink: [ink.length, S(ink)], rest: [rest.length, S(rest)], lan: [G.length, S(G)], sum: S(ink) + S(rest) + S(G), mangler: [...alle, ...G].filter(s => s.kr == null).length } }
