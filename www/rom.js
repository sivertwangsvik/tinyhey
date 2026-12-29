/* The house: the front page is four rooms, and every tap opens one room with one thing in it.
   ting = get something done, ut = go outside, folk = talk to someone, stuck = I'm stuck. Only drawings and lists here; the screens are in app.js. */
const ROMLISTE = [['ting', 'Get stuff done'], ['ut', 'Go outside'], ['folk', 'Talk to someone'], ['stuck', 'I’m stuck']];
/* Common things, so nobody has to type. [what's saved, what the tile says] */
const VANLIG = [['Do the dishes', 'Dishes'], ['Do the laundry', 'Laundry'], ['Take out the trash', 'Trash'], ['Take a shower', 'Shower'], ['Clean my room', 'My room'], ['Reply to emails', 'Emails']];
/* "Just pick for me" when the list is empty: small things that fit the time of day */
const FORSLAGTID = {
  morgen: ['Drink some water', 'Eat something', 'Take a shower', 'Do the dishes', 'Go for a walk'],
  dag: ['Do the dishes', 'Go for a walk', 'Take out the trash', 'Clean my room', 'Do the laundry', 'Drink some water'],
  kveld: ['Do the dishes', 'Clean my room', 'Take out the trash', 'Take a shower', 'Go for a walk'],
  natt: ['Brush my teeth', 'Drink some water'] };
const GRUNNTID = { morgen: 'it’s a good one for the morning', dag: 'it’s small, and you’ll notice the difference', kveld: 'tomorrow-you will like it', natt: 'it’s late, and this one is tiny' };
const mini = (id, x, y, b) => `<svg x="${x}" y="${y}" width="${b}" height="${b * 11 / 12}" viewBox="0 0 120 110">${monsterSVG(id, 0)}</svg>`;
const person = (n, x, y, b) => `<svg x="${x}" y="${y}" width="${b}" height="${b * 1.2}" viewBox="0 0 100 120">${naboSVG(n)}</svg>`;
/* ro: noe tungt står på, så monstrene og sofaen med ansikt får fri */
function romSVG(r, id, ro) {
  const inni = {
    ting: `<path d="M-300 142h800v38h-800z" fill="#b5651d"/><path d="M-300 136h800v12h-800z" fill="#fff6df"/><path d="M12 160h52v20H12zM74 160h52v20H74zM136 160h52v20h-52z" fill="#9b5416"/><path d="M128 44h62v7h-62z" fill="#9b5416"/><path d="M136 28h13v16h-13zM154 24h13v20h-13zM172 30h12v14h-12z" fill="#e4553a"/>` + (ro ? '<path d="M52 98h48v32a8 8 0 0 1-8 8H60a8 8 0 0 1-8-8z" fill="#3f8f8c"/><path d="M100 106h8a10 10 0 0 1 0 20h-8" fill="none" stroke="#3f8f8c" stroke-width="6"/>' : mini(id || 'dishes', 34, 44, 106)),
    ut: `<path d="M-300 158h800v22h-800z" fill="#3f8f8c"/><path d="M58 30h84v130H58z" fill="#fff6df"/><path d="M66 38h68v122H66z" fill="#cfeefa"/><circle cx="112" cy="66" r="13" fill="#ffd23f"/><path d="M66 128c18-20 44-20 68-6v38H66z" fill="#7cc06a"/><path d="M92 160c0-16 12-22 8-36l10-1c4 14-4 22 4 37z" fill="#f3e2b8"/><path d="M66 38 32 26v148l34-14z" fill="#e4553a"/><circle cx="59" cy="104" r="4" fill="#ffd23f"/><path d="M152 158c0-10 4-12 10-12 4 6 12 6 18 8 4 2 4 6 4 10h-32z" fill="#14262b"/><path d="M152 164h32v5h-32z" fill="#fffdf6"/>`,
    folk: `<path d="M-300 158h800v22h-800z" fill="#c4566a"/><path d="M92 58h92v100H92z" fill="#fff6df"/><path d="M99 65h78v86H99z" fill="#ffe9a3"/><svg x="99" y="65" width="78" height="86" viewBox="0 0 78 86">${person(5, 0, -2, 78)}</svg><path d="M86 148h104v11H86z" fill="#fff6df"/><path d="M14 66h62a10 10 0 0 1 10 10v26a10 10 0 0 1-10 10H46l-16 14 3-14H24a10 10 0 0 1-10-10V76a10 10 0 0 1 10-10z" fill="#fffdf6"/><text x="50" y="98" text-anchor="middle" font-size="25" font-weight="700" fill="#14262b" font-family="Familjen Grotesk,sans-serif">${NORSK ? 'hei' : 'hey'}</text>`,
    stuck: `<path d="M-300 158h800v22h-800z" fill="#7a72c4"/><path d="M164 60h3v98h-3z" fill="#14262b"/><path d="M150 40h31l9 26h-49z" fill="#ffd23f"/><path d="M155 156h22v5h-22z" fill="#14262b"/>` + (ro ? '<path d="M22 112h110a12 12 0 0 1 12 12v32H10v-32a12 12 0 0 1 12-12z" fill="#e4553a"/><path d="M4 128h20v30H4zM130 128h20v30h-20z" fill="#c8432b"/>' : `<svg x="6" y="70" width="146" height="92" viewBox="0 0 200 120" preserveAspectRatio="xMidYMax meet">${sofaSVG(0)}</svg>`) };
  return `<svg class="romb" viewBox="0 0 200 180" preserveAspectRatio="xMidYMax meet" aria-hidden="true">${inni[r]}</svg>`;
}
