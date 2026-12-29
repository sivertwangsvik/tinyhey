/* My morning / My evening: the same few small things, one at a time. No clock, no streak.
   [step, how-to, smallest version]. Meds text is the same careful line as in the meds recipe. */
const RMEDS = ['Take my meds', 'The way your label says. Not sure if you already did? Don’t guess. Check the pack or ask a pharmacist.', 'Find the pack. Look at the label.'];
const RUTINE = {
  m: { navn: 'My morning', ord: 'morning', rut: 'my morning routine', valg: [
    ['Feet on the floor', 'Sitting on the edge of the bed counts.', 'Move one foot out from the covers.'],
    ['Open the curtains', 'Daylight, even the grey kind.', 'Touch the curtain. Say hi to it.'],
    ['Drink some water', 'Straight from the tap is fine.', 'Pick up a glass.'],
    RMEDS,
    ['Eat something', 'Anything with a wrapper counts.', 'Open the fridge or a cupboard. Look.'],
    ['Brush my teeth', 'Top, bottom, done.', 'Pick up the toothbrush.'],
    ['Get dressed', 'Clean enough is clean.', 'Put on one sock.'],
    ['Keys, phone, wallet', 'Say them out loud while you touch them.', 'Find your keys. Only the keys.']] },
  k: { navn: 'My evening', ord: 'evening', rut: 'my evening routine', valg: [
    ['Phone on the charger', 'Across the room, if you dare.', 'Find the cable.'],
    ['Clothes ready for tomorrow', 'A pile on a chair is perfect.', 'Pick out tomorrow’s socks.'],
    ['Keys by the door', 'Same spot every night. Future you will be so smug.', 'Find out where the keys are.'],
    RMEDS,
    ['Brush my teeth', 'Top, bottom, done.', 'Pick up the toothbrush.'],
    ['One look at tomorrow', 'Calendar or list. One look, then close it.', 'Open your calendar.'],
    ['Lights down low', 'One small lamp is enough.', 'Turn off one light.'],
    ['Get into bed', 'You don’t have to sleep yet. Just be horizontal.', 'Sit on the edge of the bed.']] }
};
/* Words that mean medicine, in English and Norwegian. Used to keep the warning visible. */
const MEDS = /\b(meds?|medic(ine|ation)s?|pills?|tablets?|adderall|ritalin|concerta|vyvanse|elvanse|strattera|antidepressants?|insulin|antibiotics?|inhaler|melatonin|medisin(en|er|ene)?|pillene?|pillen|tablett(en|er|ene)?)\b/i;
