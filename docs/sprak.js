/* Språk. Norsk når telefonen er norsk, ellers engelsk, til du velger selv i menyen (S.sp).
   Koden er felles. no/ bygges fra de engelske filene med /home/claude/sprak/sprak.js, så rett aldri direkte der. */
const SPRAK = (() => { let s = null; try { s = JSON.parse(localStorage.getItem('sayhey.v1') || '{}').sp } catch {} return s === 'no' || s === 'en' ? s : /^(nb|nn|no)\b/i.test(navigator.language || '') ? 'no' : 'en' })();
const NORSK = SPRAK === 'no', LOK = NORSK ? 'nb-NO' : 'en-US';
/* Regninger, inkasso og registre er norske: de vises også på engelsk når klokka står på norsk tid */
const NORGE = NORSK || (() => { try { return Intl.DateTimeFormat().resolvedOptions().timeZone === 'Europe/Oslo' } catch { return false } })();
document.documentElement.lang = NORSK ? 'nb' : 'en';
/* Skriptene må kjøre i rekkefølge. Mens siden leses inn, skrives de rett inn. Virker ikke det der siden vises, legges de til etterpå. */
const FILENE = ['missions', 'naboer', 'steg', 'smaa', 'hjelp', 'vei', 'versjoner', 'lyd', 'memes', 'historie', 'monster', 'monster2', 'tull', 'penger', 'regning', 'rutine', 'folk', 'postkort', 'samtaler', 'rom', ...(NORSK ? ['tekst'] : []), 'app'].map(f => `${NORSK && f !== 'lyd' ? 'no/' : ''}${f}.js`);
const lastInn = () => { if (self.SIHEI) return; self.SIHEI = 1; for (const f of FILENE) { const e = document.createElement('script'); e.src = f; e.async = false; document.body.append(e) } };
/* Mobiler fra før 2023 kan mangle det språket reglene i steg.js er skrevet i. Da sier vi fra i stedet for å vise en tom side */
const GAMMEL = (() => { try { new RegExp('(?<!a)b'); return false } catch { return true } })();
if (GAMMEL) addEventListener('load', () => { document.getElementById('card').innerHTML = `<h1>${NORSK ? 'Denne nettleseren er for gammel' : 'This browser is too old'}</h1><p>${NORSK ? 'Oppdater mobilen hvis du kan, eller åpne lenken på en annen.' : 'Update your phone if you can, or open the link on another one.'}</p>` });
else if (document.readyState === 'loading') { addEventListener('load', lastInn); document.write(FILENE.map(f => `<script src="${f}"><\/script>`).join('')) } else lastInn();
