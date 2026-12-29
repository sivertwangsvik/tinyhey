// Legger Capacitors egen kjerne ved siden av appen. Kjøres før "npx cap add".
import { copyFileSync, existsSync } from 'node:fs';
const fra = 'node_modules/@capacitor/core/dist/capacitor.js';
if (existsSync(fra)) { copyFileSync(fra, 'www/capacitor.js'); console.log('Kjernen er på plass') } else console.log('Fant ikke kjernen, bruker den innebygde');
