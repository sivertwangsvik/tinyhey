// Prøver appen på en virtuell Android-telefon i skyen. Skriver en rapport og tar bilder i mappa ut/.
import { execFileSync } from 'node:child_process';
import { writeFileSync, mkdirSync, appendFileSync } from 'node:fs';
const PKG = 'no.tinyhey.app.test', AKT = PKG + '/no.tinyhey.app.MainActivity', vent = ms => new Promise(j => setTimeout(j, ms));
const adb = (...a) => execFileSync('adb', a, { maxBuffer: 64e6, timeout: 40000 }), sh = c => { try { return adb('shell', c).toString().replace(/\r/g, '') } catch (e) { return 'FEIL ' + (e.stderr || e.message) } };
mkdirSync('ut', { recursive: true }); let feil = 0, nr = 0;
const si = s => { console.log(s); appendFileSync('ut/rapport.txt', s + '\n') };
const ok = (navn, v, mer = '') => { if (!v) feil++; si((v ? 'OK    ' : 'FEIL  ') + navn + (v ? '' : '  ' + String(mer).slice(0, 600))) };
const bilde = n => { try { writeFileSync(`ut/${++nr}-${n}.png`, adb('exec-out', 'screencap', '-p')) } catch (e) { si('Bilde ' + n + ' gikk ikke: ' + e.message) } };
setTimeout(() => { si('FOR LANG TID, stopper'); process.exit(2) }, 12 * 60e3).unref();

let ws, id = 0; const svar = new Map(), unntak = [];
async function kobl() {
  for (let i = 0; i < 60; i++) { try {
    const pid = sh('pidof ' + PKG).trim(); if (!pid) throw 0; adb('forward', 'tcp:9222', 'localabstract:webview_devtools_remote_' + pid);
    const L = await (await fetch('http://127.0.0.1:9222/json')).json(), s = L.find(x => x.type === 'page'); if (!s) throw 0;
    ws = new WebSocket(s.webSocketDebuggerUrl); await new Promise((j, n) => { ws.onopen = j; ws.onerror = n });
    ws.onmessage = m => { const d = JSON.parse(m.data); if (d.id) svar.get(d.id)?.(d); else if (d.method === 'Runtime.exceptionThrown') unntak.push(d.params.exceptionDetails.exception?.description || d.params.exceptionDetails.text) };
    await kall('Runtime.enable'); return } catch { await vent(1000) } } throw new Error('Fikk ikke kontakt med appen') }
const kall = (method, params = {}) => new Promise(j => { const n = ++id, u = setTimeout(() => j({ sen: 1 }), 15000); svar.set(n, d => { clearTimeout(u); j(d) }); ws.send(JSON.stringify({ id: n, method, params })) });
const js = async k => { const r = await kall('Runtime.evaluate', { expression: k, awaitPromise: true, returnByValue: true, userGesture: true }); return r.sen ? 'FOR SENT' : r.result?.exceptionDetails ? 'UNNTAK ' + (r.result.exceptionDetails.exception?.description || '') : r.result?.result?.value };
const kort = () => js("document.getElementById('card').innerText"), til = async (k, ms = 15000) => { for (const b = Date.now(); Date.now() - b < ms;) { if (await js(k) === true) return true; await vent(300) } return false };

sh('cmd locale set-app-locales ' + PKG + ' --locales nb-NO'); sh('am start -W -n ' + AKT); await vent(4000); await kobl(); await til("!!document.getElementById('card')?.innerText.trim()", 30000);
si('Nettdel: ' + await js('navigator.userAgent')); si('Språk: ' + await js('navigator.language') + ', sone: ' + await js('Intl.DateTimeFormat().resolvedOptions().timeZone'));
ok('appen starter', (await kort())?.length > 20, await kort()); ok('broen til telefonen virker', await js("self.tinyTlf?.os==='android' && !!self.capacitorExports"));
ok('egen skrift', await js(`document.fonts.load('700 20px "Familjen Grotesk"').then(f=>f.length>0)`)); await vent(500); bilde('start');
si('Plass til klokka: ' + await js("getComputedStyle(document.body).paddingTop") + ', nederst: ' + await js("getComputedStyle(document.documentElement).getPropertyValue('--safe-area-inset-bottom')"));
si('Stemmer: ' + await js("speechSynthesis.getVoices().map(v=>v.lang+' '+v.name).slice(0,6).join(', ')||'ingen'"));

// Legg inn en ferdig bruker, så prøven kommer forbi de første spørsmålene
await js("localStorage.setItem('sayhey.v1',JSON.stringify({sv:3,v:'vigdis',voksen:1}));location.reload()"); await vent(3000); await til("!!self.tinyTlf?.taImot && !!document.getElementById('card')?.innerText.trim()", 20000);

// «Merk alt» og «Tiny Hey» fra en annen app
const sak = `Mine saker\nNordlys Inkasso AS\nOppdragsgiver: Bygda Strøm\nSaksnummer: 1234567\nRestbeløp: 1 030,50\nFjordheim Inkasso AS\nOppdragsgiver: Fjell Bredbånd\nSaksnummer: 998877\nRestbeløp: 2 410,00`;
sh(`am start -W -n ${AKT} -a android.intent.action.PROCESS_TEXT -t text/plain --es android.intent.extra.PROCESS_TEXT '${sak}'`);
ok('merket tekst blir regninger', await til("/Nordlys/.test(document.getElementById('card').innerText) && /Fjordheim/.test(document.getElementById('card').innerText)"), await kort()); await vent(600); bilde('hentet');
await js("document.querySelector('[data-do=rglagre]')?.click()"); await vent(2500); bilde('lagret');
ok('spør om varsler', /GrantPermissions|permission/i.test(sh('dumpsys activity activities | grep -i -E "topResumed|mFocused|ResumedActivity"')), sh('dumpsys activity activities | grep -i topResumed')); sh(`pm grant ${PKG} android.permission.POST_NOTIFICATIONS`); if (!sh('dumpsys activity activities | grep -m1 -i topResumed').includes('.MainActivity')) sh('input keyevent KEYCODE_BACK'); await vent(1500);
ok('regningene er lagret', await js("JSON.parse(localStorage.getItem('sayhey.v1')).rg?.L?.length>=2"), await js("localStorage.getItem('sayhey.v1')"));
ok('kopi i telefonens lager', await til("Capacitor.Plugins.Preferences.get({key:'sayhey.v1'}).then(r=>/Nordlys/.test(r.value||''))"));

// Vanlig deling av tekst med frist
sh(`am start -W -n ${AKT} -a android.intent.action.SEND -t text/plain --es android.intent.extra.TEXT 'Tannlege Hansen AS. Å betale: 1 200,00. Forfallsdato: 15.03.2027. Kontonummer: 8601 11 17947. KID: 2345676'`);
ok('delt tekst blir regning', await til("/Tannlege/.test(document.getElementById('card').innerText+[...document.querySelectorAll('#rgform input')].map(e=>e.value))"), await kort()); await vent(500); bilde('delt'); await js("(document.querySelector('#rgform [type=submit],#rgform .main')||document.querySelector('[data-do=rglagre]'))?.click()"); await vent(2500);

// Ekte varsler
const lov = await js('tinyTlf.spor()'); ok('lov til varsler', lov === true, lov + ' ' + sh('dumpsys activity activities | grep -m1 -i topResumed')); ok('ingen innstillingsside dukker opp', sh('dumpsys activity activities | grep -m1 -i topResumed').includes(PKG)); await vent(1500); const A = await js("Capacitor.Plugins.LocalNotifications.getPending().then(r=>JSON.stringify(r.notifications.map(n=>[n.title,n.schedule])))"); ok('fristen er bestilt som varsel', /forfaller i morgen/.test(A), A);
ok('telefonen har alarmen', sh('dumpsys alarm').includes(PKG)); await js("Capacitor.Plugins.LocalNotifications.schedule({notifications:[{isExactNotification:false,id:5,title:'Ring frisøren',body:'Du ba meg minne deg på det.',schedule:{at:new Date(Date.now()+60000),allowWhileIdle:true}}]})");
sh('cmd alarm set-time ' + (Date.now() + 25 * 60e3)); let sett = false; for (let i = 0; i < 60 && !sett; i++) { await vent(2000); sett = sh('dumpsys notification --noredact').includes('Ring frisøren') } ok('varselet kommer', sett); sh('cmd statusbar expand-notifications'); await vent(1500); bilde('varsel'); sh('cmd statusbar collapse'); await vent(800);

// PDF delt fra en annen app
if (process.argv[2]) { adb('push', process.argv[2], '/sdcard/Download/faktura.pdf'); sh('content call --uri content://media --method scan_file --arg /storage/emulated/0/Download/faktura.pdf'); await vent(3000); const m = sh("content query --uri content://media/external/downloads --projection _id:_display_name").match(/_id=(\d+), _display_name=faktura/); if (m) { sh(`su shell am start -W -n ${AKT} -a android.intent.action.VIEW -t application/pdf -d content://media/external/downloads/${m[1]} --grant-read-uri-permission`); ok('delt PDF blir regning', await til("/Nordlys Kraft/.test(document.getElementById('card').innerText+[...document.querySelectorAll('#rgform input')].map(e=>e.value))", 25000), await kort()); bilde('pdf'); si('Tilgang: ' + sh('logcat -d | grep -i -E "SecurityException|UriGrants|grantUriPermission" | tail -4')) } else si('PDF: fant ikke filen på telefonen, hoppet over') }

// Lenker ut, og tilbakeknappen
await js("Capacitor.Plugins.Browser.open({url:'https://example.com'})"); await vent(5000); const topp = sh('dumpsys activity activities | grep -m1 -i topResumed'); si('Etter lenke: ' + topp.trim()); bilde('nettleser'); sh('input keyevent KEYCODE_BACK'); await vent(1500); if (!sh('dumpsys activity activities | grep -m1 -i topResumed').includes(PKG)) sh('am start -W -n ' + AKT); await til("document.visibilityState==='visible'"); await vent(1500);
await js("document.getElementById('hjemknapp')?.click()"); await vent(1000); await js("document.querySelector('button[data-rom]')?.click()"); await vent(1500); const for_ = await kort(); sh('input keyevent KEYCODE_BACK'); await vent(1200); ok('tilbakeknappen går ett steg', !/Hva trenger du/.test(for_) && (await kort()) !== for_ && sh('dumpsys activity activities | grep -m1 -i topResumed').includes(PKG), 'før: ' + for_ + ' etter: ' + await kort()); bilde('tilbake');
ok('ingen skriptfeil', !unntak.length, unntak.join(' | ')); const krasj = sh('logcat -d -b crash').trim(); ok('ingen krasj', !krasj.includes(PKG), krasj);
si('Konsoll: ' + sh('logcat -d -s Capacitor/Console:W Capacitor:E Capacitor/Plugin:E').split('\n').filter(l => !/^---/.test(l)).slice(-15).join('\n'));
si('FEIL TOTALT ' + feil); process.exit(feil ? 1 : 0);
