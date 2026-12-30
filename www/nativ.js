/* Telefonutgaven av Tiny Hey. Kobler appen til telefonen: varsler, deling, utklippstavle, nettleser og lagring.
   Ingenting her sender noe ut av telefonen. */
(() => {
  const C = self.Capacitor; if (!C?.isNativePlatform?.()) return;
  const X = self.capacitorExports, P = n => X?.registerPlugin ? X.registerPlugin(n) : C.Plugins?.[n];
  const App = P('App'), Browser = P('Browser'), Clipboard = P('Clipboard'), Files = P('Filesystem'), Share = P('Share'), Varsel = P('LocalNotifications'), Lager = P('Preferences'), Tlf = P('TinyTlf');
  const os = C.getPlatform(), KEY = 'sayhey.v1', prov = async f => { try { return await f() } catch (e) { console.warn('tlf', e?.message || e); return null } };
  document.documentElement.classList.add('tlf', 'tlf-' + os);

  /* 1. Lista ligger i nettdelen av appen. En kopi i telefonens eget lager overlever at systemet rydder. */
  prov(async () => { const v = (await Lager.get({ key: KEY }))?.value; if (v && !localStorage.getItem(KEY) && !sessionStorage.getItem('tlf.hentet')) { sessionStorage.setItem('tlf.hentet', '1'); localStorage.setItem(KEY, v); location.reload() } });

  /* 2. Varsler: det appen vil minne om akkurat nå, og ikke noe annet */
  const tall = s => { let h = 7; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h) % 2147483000 + 1 };
  let ur = 0, sist = '', sistL = '';
  async function synk() {
    const lagret = localStorage.getItem(KEY); if (lagret && lagret !== sistL) { sistL = lagret; prov(() => Lager.set({ key: KEY, value: lagret })) }
    const L = self.tinyTlf.varsler?.(); if (!L) return; const na = JSON.stringify(L); if (na === sist) return;
    if ((await prov(() => Varsel.checkPermissions()))?.display !== 'granted') return;
    const gml = (await prov(() => Varsel.getPending()))?.notifications || []; if (gml.length) await prov(() => Varsel.cancel({ notifications: gml.map(n => ({ id: n.id })) }));
    if (L.length && !await prov(() => Varsel.schedule({ notifications: L.map(v => ({ id: tall(v.id), title: v.tittel, body: v.tekst, extra: { id: v.id }, isExactNotification: false, schedule: v.hver === 'dag' ? { on: { hour: +v.kl.slice(0, 2), minute: +v.kl.slice(3, 5) }, allowWhileIdle: true } : { at: new Date(v.t), allowWhileIdle: true } })) }))) return;
    sist = na }
  async function spor() { let s = (await prov(() => Varsel.checkPermissions()))?.display; if (s !== 'granted' && s !== 'denied') s = (await prov(() => Varsel.requestPermissions()))?.display; sist = ''; await prov(synk); return s === 'granted' }

  /* 3. Filer: fra base64 til vanlige filer, og fra bilde til tekst */
  const fil = (b64, navn, type) => { const b = atob(b64), u = new Uint8Array(b.length); for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i); return new File([u], navn || 'fil', { type: type || (/\.pdf$/i.test(navn) ? 'application/pdf' : '') }) };
  const base64 = b => new Promise((j, n) => { const r = new FileReader(); r.onload = () => j(String(r.result).split(',')[1]); r.onerror = n; r.readAsDataURL(b) });
  const bilde = os === 'ios' ? async b => { const r = await Tlf.lesBilde({ data: await base64(b) }); return (r.linjer || []).map(l => ({ t: l.t, x: l.x, y: -l.y, b: l.b, h: l.h })) } : null;

  /* Bare feilmeldingen, til telefonens egen logg. Aldri noe fra regningen. */
  const logg = e => { if (os === 'ios') prov(() => Tlf.logg({ t: String(e?.name || '') + ' ' + String(e?.message || e).slice(0, 200) })) };
  self.tinyTlf = { os, bilde, spor, logg, synk: () => { clearTimeout(ur); ur = setTimeout(() => prov(synk), 1200) },
    utklipp: async () => { await new Promise(j => setTimeout(j, 350)); const r = await prov(() => Clipboard.read()); return typeof r?.value === 'string' && !/^data:/.test(r.value) ? r.value : '' } };

  /* 4. Lenker ut åpnes i telefonens egen nettleser oppå appen. BankID krever det, og appen kan ikke se det du skriver der. */
  document.addEventListener('click', ev => { const a = ev.target.closest?.('a[href^="http"]'); if (!a) return; ev.preventDefault(); prov(() => Browser.open({ url: a.href, toolbarColor: '#0f4a50' })) }, true);
  const tilbake = () => self.tinyTlf.tilbake?.();
  prov(() => Browser.addListener('browserFinished', tilbake));
  prov(() => App.addListener('appStateChange', s => { if (s.isActive) { if (os === 'android') setTimeout(tilbake, 250) } else prov(synk) }));

  /* 5. Det andre apper deler med oss */
  const inn = (t, F) => { const f = () => self.tinyTlf.taImot ? self.tinyTlf.taImot(t, F) : setTimeout(f, 200); f() };
  if (os === 'android') { const hent = async () => { const r = await prov(() => Tlf.hentDelt()); if (!r) return; const F = (r.filer || []).map(f => fil(f.data, f.navn, f.type)); if (F.length || r.tekst || r.feilet) { prov(() => Browser.close()); inn(r.tekst || '', F) } }; prov(() => Tlf.addListener('delt', hent)); addEventListener('load', () => setTimeout(hent, 400)) }
  else { const apne = async url => { if (!/^file:/.test(url || '')) return; const r = await prov(() => Files.readFile({ path: url })); if (!r) return; const navn = decodeURIComponent(url.split('/').pop()); await prov(() => Browser.close()); inn(/\.txt$/i.test(navn) ? await fil(r.data, navn).text() : '', /\.txt$/i.test(navn) ? [] : [fil(r.data, navn)]); prov(() => Files.deleteFile({ path: url })) }; prov(() => App.addListener('appUrlOpen', e => apne(e.url))) }

  /* 6. Tilbakeknappen på Android: ett steg tilbake i appen, og ut når du er på forsiden */
  if (os === 'android') prov(() => App.addListener('backButton', e => e.canGoBack ? history.back() : App.minimizeApp()));

  /* 7. Lagre filer: telefonens eget delevindu */
  self.claude = { use: async n => n !== 'downloads' ? null : { save: async ({ filename, data }) => { const b = data instanceof Blob ? data : new Blob([data]), r = await Files.writeFile({ path: filename, data: await base64(b), directory: 'CACHE' }); try { await Share.share({ files: [r.uri] }) } catch (e) { if (!/cancel/i.test(e?.message || '')) throw e } } } };
  if (Share && !navigator.share) navigator.share = o => Share.share({ text: o.text, title: o.title, url: o.url }).catch(e => { throw Object.assign(new Error('share'), { name: /cancel/i.test(e?.message || '') ? 'AbortError' : 'Error' }) });
  try { const orig = navigator.clipboard; Object.defineProperty(navigator, 'clipboard', { configurable: true, value: { writeText: t => Clipboard.write({ string: String(t) }), readText: async () => (await Clipboard.read()).value || '', write: orig?.write?.bind(orig) } }) } catch {}

  /* 8. Android har stemmer, men nettdelen av en app får ikke bruke dem. Denne broen gjør at resten av appen ikke merker forskjell. */
  if (os === 'android' && !self.speechSynthesis) { let S = [], nr = 0; const K = new Map(), L = [];
    self.SpeechSynthesisUtterance = class { constructor(t) { this.text = t; this.rate = 1; this.pitch = 1; this.volume = 1; this.voice = null; this.lang = '' } };
    self.speechSynthesis = { getVoices: () => S, addEventListener: (_, f) => L.push(f), cancel: () => { K.clear(); prov(() => Tlf.stopp()) }, speak: u => { if (!u.volume || !u.text.trim()) return; const id = 'u' + ++nr; K.set(id, u); prov(() => Tlf.snakk({ id, t: u.text, stemme: u.voice?.voiceURI || '', sprak: u.lang, fart: u.rate, tone: u.pitch })) } };
    prov(() => Tlf.addListener('tale', e => { const u = K.get(e.id); if (!u) return; if (e.hva === 'start') u.onstart?.(); else { K.delete(e.id); e.hva === 'slutt' ? u.onend?.() : u.onerror?.({ error: 'synthesis-failed' }) } }));
    prov(async () => { S = ((await Tlf.stemmer())?.stemmer || []).map(v => ({ name: v.navn, voiceURI: v.navn, lang: v.sprak, localService: !v.nett })); for (const f of L) f() }) }
})();
