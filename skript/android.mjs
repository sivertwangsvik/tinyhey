// Gjør Android-prosjektet klart. Kjøres av skyen etter "npx cap add android". Kan kjøres flere ganger.
import { readFileSync, writeFileSync, cpSync, copyFileSync, rmSync, existsSync } from 'node:fs';
const les = f => readFileSync(f, 'utf8'), krev = (ok, hva) => { if (!ok) { console.error('Fant ikke ' + hva + '. Capacitor kan ha endret malen sin.'); process.exit(1) } };
const VERSJON = process.env.VERSJON || '1.0', BYGG = process.env.BYGGNR || '1', ROT = 'android/app/', RES = ROT + 'src/main/res/';

// 1. Det appen kan ta imot fra andre apper, og ingen automatisk kopi av regningene til skyen
let m = les(ROT + 'src/main/AndroidManifest.xml');
if (!m.includes('PROCESS_TEXT')) {
  const start = m.indexOf('android.intent.category.LAUNCHER'), slutt = m.indexOf('</intent-filter>', start); krev(start > 0 && slutt > 0, 'startfilteret i AndroidManifest.xml');
  m = m.slice(0, slutt + 16) + `
            <intent-filter>
                <action android:name="android.intent.action.PROCESS_TEXT" />
                <category android:name="android.intent.category.DEFAULT" />
                <data android:mimeType="text/plain" />
            </intent-filter>
            <intent-filter>
                <action android:name="android.intent.action.SEND" />
                <category android:name="android.intent.category.DEFAULT" />
                <data android:mimeType="text/plain" />
                <data android:mimeType="application/pdf" />
            </intent-filter>
            <intent-filter>
                <action android:name="android.intent.action.SEND_MULTIPLE" />
                <category android:name="android.intent.category.DEFAULT" />
                <data android:mimeType="application/pdf" />
            </intent-filter>
            <intent-filter>
                <action android:name="android.intent.action.VIEW" />
                <category android:name="android.intent.category.DEFAULT" />
                <data android:mimeType="application/pdf" android:scheme="content" />
            </intent-filter>` + m.slice(slutt + 16);
  // Appen skal aldri sende folk til innstillingssiden for nøyaktige alarmer. Noen minutters slingring er greit for en påminnelse.
  m = m.replace('<manifest ', '<manifest xmlns:tools="http://schemas.android.com/tools" ').replace('</manifest>', '    <uses-permission android:name="android.permission.SCHEDULE_EXACT_ALARM" tools:node="remove" />\n</manifest>');
  krev(m.includes('android:allowBackup="true"'), 'allowBackup'); m = m.replace('android:allowBackup="true"', 'android:allowBackup="false"');
  writeFileSync(ROT + 'src/main/AndroidManifest.xml', m);
}

// 2. Versjon, og to utgaver: testutgaven kan ligge ved siden av den fra butikken
let g = les(ROT + 'build.gradle'); krev(/versionCode \d+/.test(g) && (g.includes('// tinyhey') || /buildTypes \{\s*release \{/.test(g)), 'versjonen i build.gradle');
g = g.replace(/versionCode \d+/, 'versionCode ' + BYGG).replace(/versionName "[^"]*"/, `versionName "${VERSJON}"`);
if (!g.includes('// tinyhey')) g = g.replace(/buildTypes \{\s*release \{/, `signingConfigs { // tinyhey
        debug {
            storeFile file('test.keystore')
            storePassword 'android'
            keyAlias 'androiddebugkey'
            keyPassword 'android'
        }
        butikk {
            if (System.getenv('NOKKEL_FIL')) {
                storeFile file(System.getenv('NOKKEL_FIL'))
                storePassword System.getenv('NOKKEL_PASSORD')
                keyAlias System.getenv('NOKKEL_NAVN')
                keyPassword System.getenv('NOKKEL_PASSORD')
            }
        }
    }
    buildTypes {
        debug {
            applicationIdSuffix '.test'
            versionNameSuffix ' test'
            signingConfig signingConfigs.debug
        }
        release {
            if (System.getenv('NOKKEL_FIL')) { signingConfig signingConfigs.butikk }`);
writeFileSync(ROT + 'build.gradle', g);
copyFileSync('android-deler/test.keystore', ROT + 'test.keystore');

// 3. Navn, ikon, varselikon og åpningsbilde
let s = les(RES + 'values/strings.xml'); s = s.replace(/(<string name="(?:app_name|title_activity_main)">)[^<]*/g, '$1Tiny Hey'); writeFileSync(RES + 'values/strings.xml', s);
for (const f of ['drawable-v24/ic_launcher_foreground.xml', 'drawable/ic_launcher_background.xml']) if (existsSync(RES + f)) rmSync(RES + f);
cpSync('android-deler/res', RES, { recursive: true });
console.log('Klar:', VERSJON, 'bygg', BYGG);
