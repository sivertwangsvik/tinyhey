# Tiny Hey for iPhone og Android

Appen er ferdig satt opp. Skyen (GitHub Actions) bygger den, så du trenger verken Mac eller Android Studio.

| Mappe | Hva det er |
|---|---|
| `www/` | Selve appen. Bygges av Claude, så rett ikke rett i filene. |
| `docs/` | Nettsiden: appen i nettleseren, pluss personvern og hjelp som butikkene krever. |
| `plugin/` | Det appen trenger av telefonen: ta imot PDF og tekst, lese bilder på iPhone, stemmer på Android. |
| `ios-deler/`, `android-deler/` | Ikoner, åpningsbilder og knappen «Hent til Tiny Hey». |
| `skript/` | Setter alt sammen når skyen bygger. |
| `butikk/` | Tekster, bilder og svar til App Store og Google Play. |
| `.github/workflows/` | Oppskriftene skyen følger. |

## Prøve på telefonen

- **Android:** fanen *Actions* → *Android* må være grønn. Åpne *Releases* på mobilen og trykk på `TinyHey-test.apk`.
- **iPhone uten Apple-konto:** åpne nettsiden i Safari, trykk del, og velg *Legg til på Hjem-skjerm*.
- **iPhone som ekte app:** *Actions* → *iPhone* → *Run workflow*. Appen dukker opp i TestFlight.

## Hemmeligheter (Settings → Secrets and variables → Actions)

| Navn | Hvor du finner det |
|---|---|
| `APPLE_TEAM_ID` | developer.apple.com → Account → Membership details |
| `ASC_NOKKEL_ID`, `ASC_UTSTEDER_ID`, `ASC_NOKKEL` | App Store Connect → Users and Access → Integrations. Rollen må være Admin. `ASC_NOKKEL` er hele innholdet i .p8-filen. |
| `ANDROID_KEYSTORE`, `ANDROID_KEYSTORE_PASSORD` | Lages når du er klar for Google Play. |

Legg aldri nøkler i filene her. De hører bare hjemme i Secrets.

Skrifttypen Familjen Grotesk er gratis å bruke (SIL Open Font License, se `www/skrift/OFL.txt`). PDF-leseren er Mozillas pdf.js (Apache 2.0).
