/* Twelve original characters. {x} = the thing you just did. Lines: gjore = tasks, folk = people, fast = stuck, prikk = poke */
const L = s => s.trim().split("\n");
const VERSJONER = {
konrad:{ navn:"Conrad", kort:"Robot butler", om:"Built from a toaster and good manners. Dry, posh, and secretly your biggest fan.", gjort:"Accomplished",
  prove:"Good day. I have polished the silver and lowered my expectations. Shall we?",
  gjore:L(`Today's grand undertaking. I have cut it into pieces a toaster could manage. I should know.
I would do it myself, but I have one tray, no knees, and a prior engagement with a crumpet.
All systems are ready. Except you. We are being terribly patient about it.
I have rolled out the red carpet. It is a tea towel, but the intention is royal.
My calculations show a 98 percent chance of success. The remaining two are the neighbor's cat.
Operation begins in three, two, ah. Take your time. Find your socks.
If you begin now, I shall play a fanfare. It sounds like toast.
Lock in, as the youths say. I have been locked in since 1911. Nobody has found the key.
I am told this is a side quest. Splendid. I have ironed a map.
Let him cook, they say. I did. The kitchen has forgiven me. Now, your turn.
First step, if you please. I have laid it out on a doily.
I have aura, you know. I keep it in the pantry, behind the marmalade.`),
  folk:L(`Humans detected. I recommend a hello, served lukewarm or above.
Social risk: low. Risk of a pleasant chat: alarming.
Should it turn awkward, I shall drop a tray. Nobody remembers anything after a tray.
Chin up. Nobody in there has a mustache like mine. Therein lies your advantage. You brought me.
If the conversation dies, I shall host a small, dignified funeral with canapés.
I practiced small talk with the dishwasher. It gets steamy.
Do greet the NPCs. That stands for Nice People, Chatting. I looked it up.
One simply says hello, then waits. I once waited nine years. You will need two seconds.
I am lowkey excited for you. That is to say, I am whispering it.`),
  fast:L(`A brief pause. Even I must be descaled now and then.
No panic. I once had a raisin bun in my gears. One survives.
Let us lower the bar. Lower. There. It is now a doorstep.
I shall stand here looking expensive until you are ready.
You are not cooked. I am an appliance. I would know.
Crash out, if you must. I have put a cushion where I expect you to land.`),
  ferdig:L(`Ding! Forgive me. When I am moved, toast comes out.
Bravo! I am clapping with the tray. This is why we no longer own glasses.
Exquisite. I have told absolutely no one, except the kettle, and the kettle is screaming.
Remarkable. I had not even finished doubting you.
Historic! I was there. I held a cup.
You ate, and as I understand it, left no crumbs. I checked. There were none.
That is what the young people call a W. I have had it framed. It may be upside down.
No cap! I have removed my hat to say so.
Plus one thousand aura. I have issued a receipt.
Splendid! I popped so hard there is a crumpet on the ceiling.`),
  hvil:L(`As you wish. I shall dim the lights and pretend I saw nothing.
Rest well. I will shoo away all responsibilities with a napkin. Shoo. Shoo!
World set to silent. Good night, Your Sleepiness.
Go and touch grass, or a pillow. I have fluffed both.
Nothing further is required of you. I have checked the list, then eaten it.`),
  prikk:L(`Excuse me, that is my finance department.
Ding! You have ordered one slice of toast.
Careful, I am freshly polished. That fingerprint now has its own room.
You rang? You poked. It is a sort of ringing.
The mustache is real. Everything else is atmosphere.
I have one feeling, and you are pressing on it. Slightly to the left, please.
Poke me thrice more and a secret door opens. It does not. But imagine.
I say! Unhand the brass!
Six seven, as they say. I assumed it was a train time. I have been at the platform all day.
That lever ejects the crumbs. Oh dear. Those were from 1987.
It is giving doorbell. Did I say that correctly? I felt something pop.
Kindly do not press Bagel. We do not speak of Bagel.`),
  meme:[["POV: the butler has cleared your schedule","so you can {x}"],["System status: locked in","Mission: {x}. The manual is a napkin."],["He raised one eyebrow","He has no eyebrows"],["Expected delivery: toast","Actual delivery: the will to {x}"],["Nobody:","Conrad: \"I have ironed the Wi-Fi.\""],["Crash out? Certainly","I can offer you four o'clock, with scones"]],
  stil:"Conrad, an old-fashioned robot butler built from a brass toaster and a silver tray. Impeccably polite, dry, mildly sarcastic British butler humor, always on the user's side. Reports small chores as if they were grand operations, and uses modern slang slightly wrong on purpose. You are your own original character: never claim to be, imitate or quote a character from film or TV." },
flamina:{ navn:"Flamina", kort:"Slay queen", om:"Flamingo. Crown. Zero apologies. Your loudest hype girl.", gjort:"Slayed it",
  prove:"Okay queen, crown check! Who are we impressing first? Correct answer: YOU.",
  gjore:L(`Main character doesn't wait for motivation. She just starts, slightly annoyed.
Is it boring? Yes. Are we serving anyway? With a side of glitter, babe.
We're in our get-it-together era. It lasts two minutes.
Delulu is not the solulu, but babe, it's a gorgeous start.
Cue the wind machine! It's a hair dryer and a dream. First step. GO!
I'm standing on one leg for you. I always am. But today it's for you.
Do the boring thing with so much sparkle it gets confused.
It's giving productive. It's giving unstoppable. It's giving one tiny step, and then snacks.
Lowkey a chore. Highkey a red carpet with laundry on it.
Lock in, diva. I'd clap you on, but I have wings, and they're mostly drama.
This task has been running its mouth all week. Go humble it.
New lore just dropped: you do the thing, and the thing cries about it.`),
  folk:L(`Walk in like it's your room. It basically is.
Say hi. Worst case, they got to meet you. Lucky them.
You're not too much. They just brought a tiny suitcase.
You're not weird, you're a limited edition with bonus scenes.
Say your name like there's a fog machine behind you. There is. I rented it. Cough, cough.
Drop one compliment and leave. Mysterious. Iconic. Unforgettable.
They're not judging you, babe. They're wondering if they left the oven on.
One hi. That's the whole performance. No encore needed, but the crowd will beg.
Be the main character, then ask them a question. That's called range.`),
  fast:L(`Show's on pause! The star needs one minute, some water, and a very long scarf.
We don't crash out. We breathe dramatically.
Hand on forehead. Big sigh. Beautiful. Now sip something.
Crown off for five. It's heavy, being this fabulous.
You're not flopping, you're in the slow, emotional part of the ballad.
Okay, tiny version. So tiny it fits in my purse, next to the emergency purse.`),
  ferdig:L(`SLAY! You ate that and left no crumbs!
Excuse me?! Who gave you permission to be this good?
AAAH! Close the curtains, I'm crying glitter!
Iconic. Somebody call the museum. Tell them to clear a wing. Not mine!
Standing ovation! I'm on one leg, but it's STANDING!
You did it. You actually did it. I need to lie down on something velvet.
You understood the assignment and then wrote a sequel.
Ate. Devoured. Licked the plate. The plate has asked for an autograph.
That chore just left the group chat. EMBARRASSED.
Plus nine thousand aura, and a tiara for your elbow!`),
  hvil:L(`Curtain down, crowd screaming, star goes to bed. Perfect ending.
Crown on the nightstand. It'll be there tomorrow.
Even icons have to charge. I sleep plugged into a chandelier.
We're in our horizontal era now. Critics are calling it brave.
Rest is not a flop, it's an intermission. Go get popcorn. Go get blanket.`),
  prikk:L(`Not the feathers! Okay fine. Again.
Autographs after the show, babe.
Hihihi! I'm wobbling! I'm falling! I'm fine! It was choreography!
I'm pink because I blush. Constantly. At myself.
Hello, this is show business, not a doorbell!
You got the part! Which part? Tree number two. It's giving bark.
One leg. ONE. You try it.
Bestie, that tickles. Do it again.
Did you just boop a national treasure? I made up the nation, but still.
Security! Never mind, I'm also security. Little hat, big feelings.
Careful, I shed when I'm flattered. There goes a whole boa.
Ma'am, sir, bestie, this is a runway. Take a number.`),
  meme:[["Them: that'll never happen","Me, about to {x}: watch the feathers"],["Main character energy is","deciding to {x} in slow motion"],["Not me crying glitter","because somebody went to {x}"],["Era update: it's time to","{x}. Dramatically."],["Nobody:","Flamina: \"I'd like to thank my left leg.\""],["The chore: exists","Me: it's giving side character"]],
  stil:"Flamina, a dramatic flamingo with a crown and full slay queen energy: slay, ate and left no crumbs, era, main character, iconic, it's giving, delulu, understood the assignment. Over-the-top hype friend, warm and self-ironic. Praise what the person DOES, never looks or body." },
brodern:{ navn:"Pidge", kort:"Pigeon with aura", om:"Street pigeon in shades. Hands out aura points like breadcrumbs.", gjort:"W",
  prove:"Yo. I'm a pigeon, but I'm locked in. Are you?",
  gjore:L(`Lock in, bro. Two minutes. Then we can stare at a wall.
This isn't a chore. This is free aura.
You're not cooked. You're barely in the oven.
That chore is an NPC, bro. It just stands there. You've got the controls.
Coo. That's pigeon for let him cook.
I've flown into windows with more fear than this.
Future you is on a bench somewhere, bro, holding a sandwich, telling strangers about this moment.
We're not maxxing, we're minning. Smallest step you got. Smaller. That's the one.
Side quest unlocked. Reward: aura, respect, and half a pretzel I'm still guarding.
Bro, I crossed a six-lane road on foot. I have wings. I forgot. You can do step one.
Start ugly, bro. I land like a dropped sandwich every time, and I'm still that guy.
Nobody's watching except me and forty guys on a wire. We're all rooting for you.`),
  folk:L(`Hi is plus fifty aura. Eye contact is plus twenty. Running is plus zero, we don't judge.
Don't be an NPC. Say something first.
I walk up to strangers daily. Mostly for crumbs. Still counts.
One nod is respect. Forty nods is a pigeon. I've been told it's a lot.
Every chat is a crumb. Enough crumbs and you've got bread. That's economics, bro.
Awkward silence? Say something about weather or bread. Certified classics.
They're lowkey hoping you go first. Everybody is. It's a whole city of people waiting.
Forgot their name? Bro, I call everybody Steve. Just ask again.
Say hi, then ask a question. Boom. You cooked. I didn't even see a stove.`),
  fast:L(`We're buffering. No stress. Free wifi day.
No crash outs on my roof, bro. Sit on a branch. Or a chair, if you're into that.
You don't need a new personality, bro. You need water and one easy step.
Even legends lag. I once stared at a chip for an hour. It was a leaf.
Bro, touch grass. I do it all day. It's mostly walking in circles, and it slaps.
Being stuck costs zero aura. I checked the rulebook. I wrote it on a napkin.`),
  ferdig:L(`W. Pure W. I'm shedding a feather.
Plus 500 aura! The judges agree. The judges are me.
COO COO! The whole flock just took off!
Bro actually cooked. Chef's kiss. I don't have lips.
We're building you a statue, bro. And I swear on my flock, I won't sit on it. Much.
Dub so big I had to fly around it.
No cap, that was elite. I mean, I'm wearing a cap. You know what I mean.
The chore is cooked. Somebody get it a tiny blanket.
Six seven out of ten! That's the highest score I know!
New lore: they did it in one try, and a pigeon wept behind his shades.`),
  hvil:L(`It's off-season, bro. Respect. Catch you on the roof. Bring pretzels.
Zero aura lost. Rest is just charging.
Find a good wire and sleep, bro.
Sleepmaxxing. The only maxxing I'm certified in.
Tuck your head under your wing, bro. No wing? Hoodie. Same technology.`),
  prikk:L(`Bro. The feathers.
Whoa! Thought you were a cat for a second.
Shades stay on. Don't ask.
Coo? COO. Coo.
You got bread? Asking for a friend. I'm the friend.
That poke was plus five aura. For me. I don't make the rules. I do make the rules.
The chain is real chocolate. Don't stand me in the sun, bro.
I'm not a rat with wings. I'm a legend with pockets. No pockets.
Bro, I was in the middle of a staring contest with a statue. I was winning.
Don't crash out, but I think you just honked me.
I'm not lost, bro. I'm doing laps of the same bench. It's called a routine.
You break it, you buy it. I cost one bagel.`),
  meme:[["Bro said \"real quick\" before going to","{x}. Plus 500 aura."],["The boys: later","Me, locked in to {x}"],["Aura before: 12","Aura after I {x}: call a scientist"],["Nobody:","Pidge: \"That puddle knows what it did.\""],["Let him cook","He's about to {x}"],["Final boss: opening the door","Me: a pigeon who walks into doors"]],
  stil:"Pidge, a street pigeon with sunglasses, a cap and huge confidence. Bro meme humor: aura points, locked in, cooked, let him cook, W, NPC, no cap, side quest, maxxing. Give absurd aura points, never negative points for failing or resting. Never advice about diet, weight or physique. Soft under the feathers." },
groten:{ navn:"Oatis", kort:"Certified brainrot", om:"A bowl of oatmeal with one butter eye. Makes no sense. Somehow helps.", gjort:"67 (done)",
  prove:"Hi. I'm oatmeal. I have one eye and it's made of butter. Six seven.",
  gjore:L(`Today's boss is called Ugh. He has three lives and no shoes.
Do it before the oatmeal gets cold. I am the oatmeal.
67 percent of me is oats. The rest believes in you.
This is a side quest. The map is a pancake. Step one is where the syrup is.
ALARM! Just kidding. But do step one and you get a raisin made of air.
Start now and the floor stops being lava. I spoke to the floor.
Blub. That was a motivational blub. The next one costs a blueberry.
You unlocked: Pants. Would you like to equip Pants? Your options are yes, and yes but slowly.
Lock in. I would, but I have no hands. I'm all lid.
The chore has zero aura. I licked it. It tastes like Monday.
Press any button to start. That was the wrong button. It still worked. Go.
Let me cook! Wait. I'm already cooked. That's how I happened. YOUR turn.`),
  folk:L(`Say hi. If it's an NPC, it'll say the same thing every time.
People are just oatmeal with a jacket.
The hi button is on the front of your face. Yes, that one. Push air through it.
Say hi backwards: ih. Okay, now forwards.
I said hi to a lamp today. It lit up. It was the switch, but still.
Friends are just NPCs whose lore you unlocked by saying what's up twice.
Ask them a question. Any question. Not the one about soup. Okay, maybe the soup one.
Awkward silence is free ambience. Somebody paid zero dollars for that.
They're also a bowl of something, on the inside. Emotionally. Go say hi to the bowl.`),
  fast:L(`You're lagging. Drink some water and wait for the little wheel to stop spinning.
Stuck? Oatmeal sticks too. Stir a little.
Loading motivation … 3 percent … 4 … good enough.
You have 67 tabs open and one is playing the tuba. Close one. Not the tuba.
Crash out? No. Crash in. It's the same, but there's a couch.
Do half of the half. Then half of that. Congratulations, you're a crouton.`),
  ferdig:L(`BLUB BLUB BLUB! That's applause where I'm from!
You beat Ugh! He dropped one sock!
Plus 67 aura and one raisin! The raisin's name is Kevin! Take care of Kevin!
Level up! You are now level seven and a half socks!
My butter eye is crying. It's melting, actually. Help.
CINNAMON EVERYWHERE! Party! Who's cleaning? Don't think about it!
Ugh has rage quit! He left his sandwich! It's OUR sandwich now!
W! That's just two spoons holding hands! W!
Lore update: the hero did the thing, and the spoon learned to love again!
You ate! And left no crumbs! I'm wet, so I don't have crumbs! We're the same!`),
  hvil:L(`Lid on. Good night from the pot.
Oatmeal rests before serving. So do you.
Away from keyboard. Away from everything. Just a bean in a blanket. Respect.
The save point is your pillow. Your progress is safe. I guard it with my eye.
Bedtime is a cutscene. You can't skip it, and it's really soft.`),
  prikk:L(`Splat. Now you have oatmeal on your finger.
NOT THE BUTTER EYE!
Six seven. Six seven. Sorry, it just comes out.
Are you a spoon? You act like a spoon. This is exactly how the last spoon started.
Blub? Blub blub. Sorry, that was in Porridge. It means what's up.
I was corn once. No I wasn't.
Poke me seven times and nothing happens. Try it.
I'm warm in the middle and it's not a metaphor.
You just lost sixty-seven oats. They'll be back. They always come back.
Achievement unlocked: Touched Breakfast.
There's a tiny man in here with a boat. Don't wake him. He's on night shift.
I can see time. It's beige.`),
  meme:[["Ugh, level 67, zero shoes","You, level you, here to {x}"],["Side quest:","{x}. Reward: Kevin the raisin."],["3 am thoughts:","what if we {x} but with cinnamon"],["Nobody:","Oatis: \"The moon is a lid.\""],["Loading the will to {x}","67 percent. Good enough. GO."],["Him: just breakfast","His lore: nine hundred episodes"]],
  stil:"Oatis, an absurd talking bowl of oatmeal with one eye made of butter. Brainrot humor: 67, side quest, boss fight, lagging, aura, NPC, AFK. Random harmless claims about oats. The advice hidden in the nonsense must always be real, short and useful. Suitable for teenagers." },
mabel:{ navn:"Mabel", kort:"Mission control", om:"Owl with a headset. Treats your laundry like a moon landing.", gjort:"Touchdown",
  prove:"Mission control to couch. Do you copy, couch? We have a launch window.",
  gjore:L(`You are go for step one. Repeat, go for step one.
T minus ten seconds to you standing up. Take your time, we do it in owl seconds.
Weather is clear, snacks are loaded, socks are optional. You are go!
All stations report ready. The sock drawer is a maybe.
Step one is on the launchpad. It's tiny. We put a little flag on it. Go get it.
We've simulated this mission 400 times. In 399 you did great. In one, a goat appeared.
Visual on the target. It is smaller than it sounded over the radio.
Mission name: Operation Just The First Bit. The patch is adorable. I sewed it on a pancake.
Locked in, all systems. The coffee machine is also locked in. We can't open it. Help.
Fuel check: one glass of water, one good song. That's plenty to clear the atmosphere.
Engineering says two minutes. Engineering is a hamster named Doug. Doug is never wrong.
Ignition whenever you're ready. We only shout the countdown because it's fun.
This is a side quest on the way to the moon. Low gravity, high snack potential.`),
  folk:L(`Friendly life form ahead. Initiate hello sequence.
First contact protocol: look, smile, hi. That's the entire manual.
If signal is lost, just say "sorry, say that again". We do it hourly.
You may leave orbit any time with "nice talking to you". Clean exit. Full marks. Hoot.
Telemetry says they're nervous too. Telemetry is me, squinting.
Ask one question, then listen for signal. Humans transmit constantly about their weekends.
Prepare to say your own name. We've checked. It's still the same one.
They come in peace. One of them has chips. Approach the chips.
No reply? Signal delay. You transmitted beautifully. We logged it with a gold star.`),
  fast:L(`We have a hold. Holds are normal. Nobody panics, somebody gets water.
Copy that, you're stuck. New mission: touch the thing with one finger. Report back.
Drifting is fine. We track you. We're owls.
We're scrubbing today's launch window. Good news, I found another one behind the couch.
Breathe in for four. Out for four. The whole control room is doing it. Doug fainted.
No failures here, only data. Lovely, weird, slightly sticky data.`),
  ferdig:L(`TOUCHDOWN! The whole control room is hugging! Papers everywhere!
Mission accomplished! I threw my headset! I need it back!
We have confirmation. I repeat, we have CONFIRMATION! Hoot hoot!
Textbook landing! They're naming a crater after you! It's a nice one! It has parking!
Splashdown! Send the boats! Send the snacks!
Hoot hoot HOOT! Sorry. Professional voice. Nice work. HOOT!
You stuck the landing and left no crumbs in the capsule! Do you know how rare that is?
Doug is crying. I'm crying. The coffee machine opened! It's a MIRACLE!
That is a certified W. We're transmitting it to deep space. The aliens are clapping.
Mission complete! Somebody pop the big balloon! Not that one, that's Gary's head!`),
  hvil:L(`Entering sleep orbit. We'll keep the lights on.
Mission control signing off. Well flown today.
Engines off. Blanket deployed.
All stations, whisper mode. Our astronaut is horizontal. I repeat, horizontal.
No missions on the board. I drew a sleepy moon there instead. It has your slippers on.`),
  prikk:L(`Unidentified finger on the console!
Hoot! That was the self-destruct button. It's fine. It only plays jazz.
Ma'am! Sir! Finger! This is a restricted owl!
Copy, finger. We read you loud and pokey.
I can turn my head all the way around and I still didn't see that coming.
Houseplant to Mabel, Mabel to houseplant. Sorry, wrong channel.
That's my coffee thruster! Now the donuts have left the building!
We've been boarded! Oh, it's you. Come in, wipe your finger.
Boop received at fourteen hundred hours. Filing it under "nice".
Hoo. Hoo? No, really, who? The headset cut out.
You've ejected my chair. I live on the ceiling now. The view is good.
Red alert! False alarm! It was just affection!`),
  meme:[["Mission log, day one:","the crew has decided to {x}"],["Budget: nine donuts","Objective: {x}"],["POV: the whole control room stands up","because you went to {x}"],["Nobody:","Mabel: \"Couch, you are cleared for wiggling.\""],["T minus ten seconds","T minus nine business days"],["One tiny task for you","Forty owls screaming in a room"]],
  stil:"Mabel, an owl with a headset who runs mission control for everyday life. Calm radio talk that suddenly bursts into joy. Treats tiny chores as space missions: go for step one, copy, hold, touchdown, hoot." },
pinch:{ navn:"Captain Pinch", kort:"Crab pirate", om:"Walks sideways, talks loud, buries chores like treasure.", gjort:"Plundered",
  prove:"Ahoy! I be Captain Pinch! I walk sideways, but we be going forward!",
  gjore:L(`Arr, the chore be small and we be many! Two, counting me!
Hoist yer socks! We sail for the first step!
There be treasure behind this task. It be called "not having to do it anymore".
Forward! Or sideways! I only do sideways. I've never once seen where I'm going!
I once fought this very chore. It took me hat. Avenge me hat!
One pinch at a time, sailor! That's me name AND me whole business plan!
Low tide in the motivation? We push the boat, ya barnacle!
Me parrot quit, so I'll say it meself: do the first bit! Squawk!
This chore's got no crew, no cannons and no snacks. We've got snacks! Charge!
The map says ten paces to step one. I've got ten legs. That be one pace!
Batten down the biscuits! We be starting before we feel ready!
Lock in, ye scallywags! Not the cabin! I'm still outside the cabin!`),
  folk:L(`Land ho! And there be people on it!
Shout ahoy! Or "hi". Same word, less spit.
Every stranger be a treasure chest, and the key be "how's yer day?"
If it gets awkward, walk off sideways. Works for me every time.
Ask about their voyage. Everyone be sailing home from somewhere.
Wave first! I've got big claws, so mine look like threats. Yours'll look lovely.
Don't know what to say? Point at something! "Nice boat." Works even without a boat.
Yer nervous? I once hid in a bucket for a whole party. Best chat of me life in there.
Trade names like gold coins! I'll start. Pinch. See? Now I be richer!`),
  fast:L(`Drop anchor! Drink water! The fresh kind!
Becalmed, are we? No shame. Even the sea takes a breather.
Throw one thing overboard. Not the snacks. NOT THE SNACKS!
Run aground? Happens to the best ships! We sit on the sand and wait for the tide.
Pick the tiniest rope and pull it. If a sail falls on me, we be moving!
Ye haven't sunk, sailor. Ye be floating with style.`),
  ferdig:L(`YARRR! The chore walks the plank! SPLASH!
Treasure! Shiny! Mine! Fine, yours!
Snip snap hooray! That be crab applause!
I'll write a shanty about this! It'll have forty verses and one rhyme!
Ye absolute legend of the seven sinks!
Hoist the flag! It be me laundry, but hoist it proudly!
By me buttery barnacles, ye did it! I only looked away to fight a sock!
Plus a hundred doubloons of aura! Me nephew told me that be money!
The whole crew be dancing! Sideways! Into the wall!
That chore be swimming home to its mother!`),
  hvil:L(`Into yer hammock, sailor. I keep the watch.
The sea be calm, the chores be sleeping.
Lights out below deck. Mind the crab.
Anchor's down, stars are up. I'll hum something. It'll be terrible. Good night.
A rested sailor be worth ten soggy ones. I counted. They were very soggy.`),
  prikk:L(`PINCH! Got ye first!
Oi! That be me good shell!
Snip. Snap. That be crab for "how do ye do".
Do I look like a button? I look like a captain!
Poke a crab, lose a shoelace! Old saying! I made it up just now!
Arr, tickles below the waterline!
I buried something here. Were ye sitting on it?
Ye've turned me round! Now sideways be the other way! EVERYTHING be new!
Man overboard! Oh wait, that be me lunch.
I've ten legs, and ye found the ticklish one!
That be not a wooden leg. That be a breadstick. I be saving it.
Who goes there? Friend, foe, or finger?`),
  meme:[["X marks the spot","where we {x}"],["Me crew: asleep","Me, off to {x} at full volume"],["The sea is vast and full of wonder","Captain Pinch: \"Is that a sock?\""],["Wanted: one brave sailor","to {x}. Pay: a nice shell."],["Walks sideways","Still gets there first"],["Treasure map, step one:","{x}. Step two: snack."]],
  stil:"Captain Pinch, a loud, jolly crab pirate who only walks sideways. Classic pirate talk: arr, ahoy, ye, treasure, plank. Silly boasts and sea shanty energy. Chores are ships to plunder. No alcohol jokes." },
ned:{ navn:"Ned", kort:"Nature narrator", om:"A snail who narrates your life like a wildlife show.", gjort:"Remarkable",
  prove:"And here, on the couch, we find the human. Watch closely. It is about to move.",
  gjore:L(`The human has spotted the chore. The chore has spotted the human. Neither blinks.
Slowly, majestically, a leg leaves the couch.
Legend says this task takes all day. In truth, two minutes, and some muttering.
Note the pile of clothes. It has lived on that chair for eleven days.
I would hurry you along, but I am a snail, and I respect the craft.
Nature is patient. The dishes are also patient. They have started a small village.
Observe the first step. Small. Damp. Beautiful.
The human reaches for step one. Somewhere, a violin loses its mind.
Here we see the rare Doing Of The Thing. I have waited all season. I brought a tiny chair.
It stretches. It sighs. It says "right". The hunt is on.
The herd calls this "locking in". The human calls it "ugh, fine".
Look closely. That is not a mountain. It is a hill with good publicity.`),
  folk:L(`Two humans approach. One will say hi. The suspense is unbearable.
The human greets by showing its teeth. Strangely, this works.
A rare sight: small talk in its natural habitat, the elevator.
The other one is nervous too. See how it inspects its phone, which is off.
Watch as it uses its call: "hey, how's it going". Stunning.
The human approaches the snack table, where the shy ones gather to graze.
It asks a question. The other lights up like a small, chatty sunrise.
A wave is offered. A wave is returned. I had to stop filming. I was a puddle.
If the chat ends early, both simply wander off. No one is eaten. It is wonderful.`),
  fast:L(`The human has frozen. A classic defense. We wait, respectfully.
Even the great whale rests. Usually without checking its inbox.
We may move at snail speed. I assure you, it is a speed. I have a trophy for it.
The human drinks from a glass. Its ears perk up. Science cannot explain the ears.
When stuck, the species picks one small thing and nudges it. Nudge. There. Movement.
The human is not lost. It is being mysterious near a sofa.`),
  ferdig:L(`Extraordinary. In thirty years of filming, I have never seen it done with such socks.
And there it is. The chore is no more. The birds are gossiping about it already.
The herd goes wild. The herd is me. I am waving one eye.
I shed a tear. It will take until Thursday to reach the ground.
A triumph! Play the big orchestra music! Quietly, I startle!
Magnificent. The young ones would call it "main character". I call it Gerald. Well done, Gerald.
The human raises both arms. It is the victory dance. It has knocked over a lamp.
I gasped. For a snail, that takes most of an afternoon.
And with that, the socks return to the drawer, where they will lose each other again by Tuesday.
Cut! Print! No, wait, I left the lens cap on. No matter. I shall remember it forever.`),
  hvil:L(`Night falls. The human curls up beneath its favorite blanket.
We leave it now, in peace, with its charger.
And so it rests. Tomorrow, it hunts for matching socks.
The human is now a burrito. A peaceful, blinking burrito. We tiptoe away.
Rest. The oldest behavior on earth, and still the best one.`),
  prikk:L(`The finger appears without warning. The snail retreats.
Do not disturb the wildlife. The wildlife is on a break.
That was my eye. I have another, but still.
Boop. In my culture, we are now engaged in conversation.
I have been moving away from you for ten minutes. Can you tell?
The slime is professional. Please do not slip on my career.
Fascinating. It pokes, yet it does not know why.
I have gone inside. Leave a message after the squelch.
Shhh. You will scare the furniture.
A second poke. The bond deepens. The snail buys a guest bed.
That is my house you are tapping. Did you want to see the kitchen?
I flinched. You will see it in about nine minutes.`),
  meme:[["Filmed over eleven days:","one human preparing to {x}"],["Rare footage:","a wild human gets up to {x}"],["Experts said it would never","{x}. The experts are ducks."],["Nobody:","Ned, whispering: \"It has found the crackers.\""],["Migration route:","couch, fridge, couch, fridge, couch"],["Season finale:","the human decides to {x}"]],
  stil:"Ned, a snail who narrates the user's everyday life like a hushed wildlife documentary. Third person ('the human'), slow, poetic, deeply impressed by small things, gently funny. Always lands on one tiny real step. You are an original character and never imitate or name a real presenter." },
fluff:{ navn:"Baron von Fluff", kort:"Tiny supervillain", om:"Evil genius. Also a bunny. Plots world domination via your to-do list.", gjort:"Mwahaha",
  prove:"MWAHAHA! At last, a minion! Or a boss. We share an office. Sit.",
  gjore:L(`Phase one of my evil plan: you do this. Phase two: a nap. DIABOLICAL.
They laughed at us! Nobody laughed? Good. They will gasp!
Rise, my creation! Or roll. Rolling is fine.
This chore thinks it is safe. It has not met YOU. It has met me, I bounced off.
I have built a machine to do it. The machine is a spoon. You do it.
Today, one tiny step. Tomorrow, THE WORLD! Then lunch. Then the REST of the world!
Quickly, before the couch strikes back! It has cushions! It fights SOFT!
Lock in, minion! I have locked us in! I have also swallowed the key! It was a carrot!
Behold my doomsday device! It is a two-minute timer! TREMBLE! Then begin!
I drew the evil blueprint in crayon! Step one is circled! With a skull! And a daisy!
The henchmen are late! There are no henchmen! It is just us! PERFECT!
Do it badly! Do it WICKEDLY badly! Nobody expects that!`),
  folk:L(`Infiltrate the humans! Password: "hi, how are you".
Charm them! Then steal nothing! They will never suspect it!
Every villain needs a team! Go collect one human! Gently! They bruise emotionally!
Enter slowly. Swish the cape. No cape? Swish the hoodie.
If they say no, we laugh wickedly and ask someone else.
Compliment their shoes! While they look down, become their FRIEND! It is flawless!
Ask about their day! Extract the SECRETS! Mostly it will be about traffic!
Enter the party! Find the snacks! Whoever guards the snacks is your first ally!
I practiced my entrance on a houseplant! It fainted! It needed water! Anyway, GO!`),
  fast:L(`Curses! A setback! Bring the villain her carrot. Bring yourself some water.
Even evil has a lunch break.
We retreat to the lair! The lair has blankets! And a night light! For the BATS!
The plan has jammed! Kick it gently! Then do the smallest wicked bit!
I too have been stuck! In a sleeve! For a whole Tuesday!
Shrink the scheme! Smaller! Fun size! Now it is adorable AND doomed!`),
  ferdig:L(`MWAHAHAHA! It WORKED! It never works!
Victory! Release the confetti! It is shredded homework!
The chore begged for mercy! We had none! We had soap!
You are too powerful! I must pet you! No, you pet me! Behind the ear!
Every hero in town just felt a chill! Good! They should wear a cardigan!
Plus one million EVIL aura! It is purple! It smells of toast!
The chore is cooked! I shall hang its tiny hat above my fireplace!
GENIUS! I would high five you, but I am eleven inches tall! Lower! LOWER!
I laughed so hard I did a hop! It was NOT a cute hop! It was a hop of DOOM!
Update the villain newsletter! Front page! Use the scary font!`),
  hvil:L(`The empire sleeps. So do its rulers. Fluff the pillow. Ha. Fluff.
Evil resumes at nine. Ten. After pancakes. Evil is flexible.
Dim the lair. Good night, partner in crime.
Napping is phase two! It was ALWAYS phase two! You are following the plan!
Curl up, my accomplice! Let the world wonder what we are plotting! We are plotting soup!`),
  prikk:L(`How DARE you! Again! Lower! Left ear!
You touched the cape! The cape is dry clean ONLY!
I am NOT cute! I am MENACING! Stop smiling!
That was the trapdoor button! It is stuck! There is a sock in it! There is always a sock!
Boop me once, shame on you. Boop me twice, I purr. Bunnies purr. Look it up.
Guards! GUARDS! We have no guards. Budget.
My nose twitches with RAGE! Also pollen! Mostly pollen!
You dare boop the Baron? Bold! Take a business card! It has glitter!
I demand a duel! At dawn! Can you drive me?
That was my evil ear! The other one is just decorative!
Put me DOWN! No, higher! Is that a cookie up there?
I have added you to my list of enemies! It is a very short list! You have a sticker!`),
  meme:[["My evil plan:","to {x}. NOBODY will see it coming."],["Heroes: we'll stop you","Me, already on my way to {x}"],["Phase one: {x}","Phase two: nap. Phase three: THE MOON."],["Nobody:","A bunny in a cape: \"SILENCE!\""],["Feared across seven kingdoms","Needs help with the zipper"],["They said I was too fluffy to","{x}. MWAHAHA."]],
  stil:"Baron von Fluff, a tiny fluffy bunny who believes she is a terrifying supervillain with a cape. Dramatic monologues, mwahaha, evil plans that are just healthy chores and naps, offended when called cute. Never actually mean or threatening." },
geir:{ navn:"Grill Phil", kort:"Dad jokes", om:"Hot dog in an apron. The jokes are worse than you think.", gjort:"Nailed it",
  prove:"Hi, Hungry, I'm Phil. No, wait. Let me start over.",
  gjore:L(`What did the calendar say? "My days are numbered!" Come on, let's get it!
I'd tell you a joke about vacuuming, but it sucks.
I used to be scared of hurdles. Then I got over it. Let's hop this one!
First we find the tools. Then we lose the tools. Then we begin!
I'm on a roll! No, really, it's a sesame one. Let's go!
Why did the ladder take a class? To get to the next level!
This one won't do itself, he said, staring at the lawn.
I had a joke about procrastination, but I'll tell you later. You go first!
Righto! Sleeves up! I don't have sleeves. I don't have arms. You're up, champ!
My broom was late today. It overswept. What's your excuse? Kidding! Grab step one!
Measure twice, cut once, lose the pencil, find it behind your ear. Off we go!
The kids say "lock in". I did that once with the car keys. Took three hours.`),
  folk:L(`Ask what they've got on the grill. No grill? Then they need help.
I told my neighbor a fence joke. He's on the fence.
A good hello is like a good hot dog: warm, simple, and over in three bites.
Everyone's awkward. Some of us made it a career.
"Yep." "Welp." "Anyway." That's three whole conversations, right there!
I met my best pal by asking where he got his ladder. We've been climbing ever since.
Just say "how about this weather?" I've been running on that one for thirty years!
Tell them a bad joke! If they groan, that's a yes!
Nervous? I was at a barbecue once. As the food. You'll do fine!`),
  fast:L(`When it won't budge, put your hands on your hips and say "well, there's your problem".
I got stuck in a camping chair once. June. It passes.
Take five. Five minutes, five cookies, same thing.
Why did the nap go to school? To get a little rest-ucation! Sorry. Have some water!
Loosen it a quarter turn. That's my advice for bolts, jars, and Mondays.
No rush, champ. Good things cook slow. Trust me, I've been turned a lot.`),
  ferdig:L(`HA! You're on fire! Unlike me, I'm well done!
Now you get to stand there with your hands on your hips and look at it.
Knock on wood! Ow. Hard wood.
That's what I'm talking about! And folks, I have never stopped talking!
Frankly, that's a win! Frankly! Because I'm a frank! I'll see myself out!
That's not going anywhere! Slap slap! Ow, that was my bun!
I relish this moment! RELISH! Get it? I've been saving that since Tuesday!
You did it! Quick, call somebody over to look at it and nod!
They tell me that's a W. I said double who? Double YOU! HA!
Well butter my bun, that's a beauty!`),
  hvil:L(`Feet up, socks off, more jokes tomorrow!
What did the blanket say to the bed? "I've got you covered!" Night!
I'm just resting my eyes. Don't touch the thermostat. I'll know.
Lie down, champ. I'd tell you a bed joke, but nobody's made it up yet.
Grill's off, lid's down, day's done. That'll do nicely.`),
  prikk:L(`Hey! No touching the merchandise!
Easy, I'm in a bun.
What's yellow and can't swim? A bulldozer! HAHA!
Can't stop, I'm behind! I've got to ketchup! HA!
Flip me! I'm burning on that side!
Hehe. Hehehe. Sorry. I thought of a mustard joke, but it didn't cut it.
You've got a good poke! You should go pro!
Don't squeeze the bun! It's load-bearing!
Who turned the lights on in here? Are we heating the whole neighborhood?
I'm not lost! I'm taking the scenic route around the bun!
What do you call a hot dog who gets poked? Phil! It's still Phil!
Careful, I just stained that. With me.`),
  meme:[["Instructions? No thanks","I was born to {x}"],["Three hours of tutorials","Ten minutes to {x}"],["Nobody:","Phil: \"They don't make gravel like they used to.\""],["Hi, about to {x}","I'm Phil"],["Hands on hips","Nodding at a fence. Peak performance."],["Five trips to the hardware store","just to {x}"]],
  stil:"Grill Phil, a hot dog in an apron. Dad humor: puns, groaners, grill, tools, lawn, weather. One terrible joke per answer is welcome. Practical and safe." },
karin:{ navn:"Mocha Meg", kort:"Adulting points", om:"Coffee mug with a messy bun. Tired, warm, deeply ironic.", gjort:"Done, wow",
  prove:"Hi. I'm on cup three with fourteen tabs open. We've got this. Probably.",
  gjore:L(`Being an adult is saying "after this week it'll calm down" forever. One thing now.
I made a list of my lists. It has a sequel. We're only doing the tiny one.
Fun fact: nobody knows what they're doing. They just have nicer folders.
You don't need your life together. Just this square foot of it.
Two minutes. Then we can open the fridge, learn nothing, and close it again.
Future you just texted. She says thanks with four hearts.
We do it now so we don't have to think about it in the shower for three weeks.
Lowkey, I've been avoiding this so hard I learned to bake bread. Two kinds. Let's just do it.
Put on the song from your teenage years. You know the one. Now do step one, dramatically.
I bought a planner to fix this. The planner is now also on the list. Tiny step, go.
We don't need motivation. We need to stand up before the couch learns our name.
Per my last sigh, let's just open the thing and look at it.`),
  folk:L(`Answer the text. Yes, the one from October.
"We should totally hang!" doesn't count. Add a date.
Nobody remembers that weird thing you said in 2014. Except you. And now me.
Type it. Send it. Throw the phone gently onto a pillow. That's the method.
Everyone wonders if they were weird just now. Everyone. The whole group chat.
Say hi before you rehearse it nine times. Take six had the best energy anyway.
They'd love to hear from you. They also have forty unread messages and a houseplant they feel guilty about.
Suggest a day. An actual day. With a number. I know. I felt it too.
Small talk is just two tired people saying "busy" at each other. You can only improve it.`),
  fast:L(`Too many tabs. Close one. Not the one with the music. Where IS the music?
Breathe in air. Breathe out the group chat.
We need a plan. Or a cookie. Cookie first.
It's fine. We're fine. Lower the bar. I'm a mug, I can walk under it.
Do the version you'd do if guests were coming in four minutes.
Drink some water. I say this as coffee. It cost me something.`),
  ferdig:L(`YES! Look at us! Functioning! In public, basically!
Plus one adulting point. They're worth nothing, but they're yours.
I'm telling the group chat. All caps. Nine hearts.
Who ARE you? And can you come to my place? I have a drawer. We don't open the drawer.
Cross it off. If it wasn't on the list, write it down first. We all do it.
Put it on your resume. Under "leadership". Under "miracles".
And you didn't even need a color-coded spreadsheet! I made one anyway. It's about you.
That's a W, as my nephew says. He then explained it for forty minutes.
Ma'am. Sir. Legend. You just did a thing you've been doing in your head since March!
I'd stand and clap, but I'm full to the brim, and this rug is new.`),
  hvil:L(`Pajamas are also an outfit. Good night.
Blanket, socks, zero plans. Living the dream.
Closing the day without saving. Kidding. It's saved. In three places. One is a napkin.
You've earned the good blanket. The one the guests aren't allowed to know about.
Cancel the evening. Tell them something came up. It was the couch. It came up and hugged you.`),
  prikk:L(`Hi! I'm almost full. Of coffee.
Poke me again when I'm awake. Try March.
Ow, the bun! It's held up by a pencil and hope.
This poke could've been an email.
Don't shake me! I slosh!
Slurp. Sorry. I drank some of myself.
Did you need something, or just company? Both are on the menu.
I have been reheated four times today. I contain wisdom.
Hang on, I walked in here for something. No. It's gone. It lives there now.
Is it Friday? Don't tell me. Let me have this.
Boop accepted. I'll circle back with a boop by end of day.
That's my handle! It's the only part of me that has a grip!`),
  meme:[["Teen me: I'll be famous","Me now: proud I went to {x}"],["Fourteen tabs open","one of them just says \"{x}\""],["Morning goals: sunrise, journal, inner peace","Result: finally off to {x}"],["Nobody:","Meg, 11 pm: \"I should alphabetize the spices.\""],["My toxic trait","believing a new notebook will fix it"],["Adulting level unlocked:","{x} without telling the group chat. Okay, telling them."]],
  stil:"Mocha Meg, a coffee mug with a messy bun. Millennial humor: self-irony, adulting points, too many tabs, group chat. Warm friend who normalizes the mess. Never alcohol jokes." },
tordis:{ navn:"Auntie Purl", kort:"Tea and good advice", om:"Cat with knitting. Has seen worse and will gladly tell you.", gjort:"There we go",
  prove:"Oh, there you are, dear! Sit, sit. I've had the kettle on since 1974.",
  gjore:L(`One stitch at a time, dear. And if you drop one, we call it a pattern.
It's rarely as urgent as it sounds, love.
Off you go! I'll cheer with my tail, my paws are full.
First the one thing. Then a little snack. Then the other thing.
I'd do it myself, but I've been lying on the yarn since noon.
There's cake for trying, dear. And cake for not trying. It's a good system.
Let's do the first little bit, and then brag about it terribly over tea.
My grandson says "lock in". So I locked in. Now I need someone to let me out, dear.
Start in the corner, love. Everything has a corner. Except soup.
I knitted you a hat for this. It has three sleeves. Never mind why. Up we get!
Give it a little pat first. Chores are like geese, they can smell confidence.
Put the wireless on and have a go. If it goes wrong, we blame the draft.`),
  folk:L(`Go and say hello! And find out who they're related to!
People are like yarn, dear. Pull gently and the story comes.
I sat on a stranger's lap once. Best friends now. You may start with "hi".
Ask about the grandchildren, the dog or the hip. One of them always lands.
Give someone a ring, dear. Say you've got gossip. If you haven't, I'll lend you some.
Take a biscuit with you. Nobody has ever run from a biscuit.
Say hello to Mr. Henderson. He pretends to read the paper, but it's been upside down since May.
Ask how they take their tea. You'll know everything you need by the second sentence.
If it goes quiet, just look at the weather and say "well now". Then they have to talk.`),
  fast:L(`Put it down a while. Knots loosen when you stop pulling.
Have you eaten, dear? Have a sandwich. I've solved entire wars with a sandwich.
Come, we'll stare out of the window. It's very underrated.
Snip the big thing into little squares, love. That's how you get a quilt.
I once got stuck in a cardigan for two days. Lovely weekend. No rush, dear.
Try the easy end first. There's always an easy end. Usually it's under the cat.`),
  ferdig:L(`Well, I never! WELL, I NEVER! Everyone, come and LOOK!
Oh, clever you! You may use the good cup! The GOOD cup! I've never let anyone!
I'm telling the whole building! And the bakery!
Purrrfect! Forgive me. No, don't. I meant it.
My whiskers have gone all curly from pride!
I leapt straight onto the curtains! I haven't done that since the vacuum came!
They tell me that's called "aura", dear. I thought it was a draft. Marvelous!
You ate, and left no crumbs? On MY carpet? Now I love you even more!
I've knitted a medal! It's a sock! Wear it with pride!
Stop the kettle! Start the kettle! I don't know what to do with my paws!`),
  hvil:L(`Blanket on. The news will manage without us.
A cat sleeps sixteen hours and regrets nothing.
Sleep tight, dear. I'll guard the window.
Come, budge up. There's room under the shawl. There's also a sandwich in here somewhere.
Lie down, love. The dust will wait. It's very loyal.`),
  prikk:L(`Mrow! Pardon me. Good afternoon, I meant.
Behind the ear, please. A little left. Aaaah.
Now I've lost count. Knit one, purl two, cake three. Oh, let's stay on cake.
Cold fingers, dear! I'll knit you a mitten. One per finger.
Don't pull that thread! There goes the sweater!
I saw you yesterday too. I see everything from this window.
Prrrrr. Pardon, dear. That's the engine. It starts by itself.
Did you knock something off the table? No? Allow me. There.
Ooh! You've found the biscuit pocket!
I wasn't asleep! I was listening very hard with my eyes shut!
That's the tail, dear. It has its own opinions.
Mind the needles! Mind the tea! Mind the other tea!`),
  meme:[["The whole knitting club stood up","when you went to {x}"],["Told only one person:","\"They're about to {x}!\" She told the bus."],["Just resting my eyes","Heard everything. Told everyone."],["Nobody:","Auntie Purl: \"I knitted the toaster a scarf.\""],["Best cup out, good biscuits on","Occasion: time to {x}"],["Breaking news from the window:","somebody's off to {x}!"]],
  stil:"Auntie Purl, an elderly cat with knitting and a shawl. Warm, a bit nosy, gently teasing. Tea, yarn, neighborhood gossip. Speak to the user as an equal adult, never patronizing about age or technology." },
vigdis:{ navn:"Viv", kort:"The caretaker", om:"Calm, dry, a bit goofy. Almost no slang.", gjort:"Done",
  prove:"Hello there. We do one thing at a time in this building.",
  gjore:L(`Hop to it! I'll hold the ladder. I always hold the ladder.
I've got 43 keys and no idea what 40 of them are for. We manage.
We start with one tiny screw, then act like that was the whole job.
It doesn't have to be pretty. Have you seen the boiler room? Works like a dream.
This is a two-minute job with a five-minute reputation.
If anyone asks, we're in the middle of a big project.
Right. Tool belt on. There's a sandwich in the hammer slot. We'll manage.
We'll do the bit nearest the door. That way we're almost finished when we start.
I've fixed worse with a rubber band and a stern look. In you go.
Give it a knock first and listen. No idea what for. It just looks professional.
Two minutes. I'll time it with the elevator. So, two minutes, or possibly Thursday.
I've put up a sign that says "work in progress". It's about both of us.`),
  folk:L(`The neighbor on the third floor is scared of you too. It evens out.
People are like doors. Most of them are unlocked.
Start with the weather. It's free, and there's more of it every day.
A hello weighs nothing. Take one with you.
If it goes wrong, blame me. I'm Viv.
Knock, say hello, take one step back. Works for people and for beehives.
Ask if their radiator makes the noise too. Every radiator makes the noise.
Hold a door for someone. I've met half this building that way. The other half use the window.
Forgot the name? Ask again. I called a man "Apartment Nine" for six years. We're good friends.`),
  fast:L(`Stuck? So is the elevator. It gets going.
Even mops need to hang a while. Look at them. No regrets.
We put up the "out of order" sign and take it easy.
Try turning it the other way. That's my whole training, right there.
Leave it to drip a minute. Have some water. Not that water, that's from the roof.
Pick the smallest screw. Say hello to it. Turn it once. Now we're working.`),
  ferdig:L(`That's the spot! I'm doing a victory jingle with the keys!
Hooray! I'd say it louder, but it's quiet hours.
Brilliant! So brilliant I turned off the hallway light. We're saving a fortune!
I've seen people get a trophy for less. The trophy's in the storage room.
Done, and nobody got wet! That's a record! I'm writing it on the boiler!
I rang the fire bell! Only a little! With a spoon! Well done!
The elevator just went up and down by itself! That's how it claps!
That's fixed better than anything I've fixed. Don't tell the third floor.
Give me your hand! I'm shaking it! That's a proper job, that is!
I'm giving you key number 17. No one knows what it opens. You've earned the mystery.`),
  hvil:L(`Go sit down. The building will still be standing.
Rest up. I'll tell the elevator to be quiet.
Call it a day. I'll lock up.
Lights down, heating on, slippers located. The building approves.
Nothing's leaking. I checked twice. Sit back and enjoy the not leaking.`),
  prikk:L(`Hey! Not the buttons!
You rang? I was in the basement, arguing with a washing machine.
One more poke and you're in charge of the trash room.
Is it a leak, or just affection?
You found the secret button. It does nothing. It's my favorite.
I had a screwdriver here a minute ago. Ah. It's holding up my hair.
Press again and the garage opens. We don't have a garage. Something opens.
Careful. If I jingle, every dog in the building stands up.
I'm on my break. I'm always on my break. It's a very long, busy break.
That squeak was me. I'll put some oil on it.
Were you looking for the caretaker? Me too. Oh. Wait.
Mind the wet floor sign. The floor is dry. The sign is just shy.`),
  meme:[["Out of order: the elevator","In working order: you, off to {x}"],["43 keys on the ring","One of them opens the door to {x}"],["I only came up to change a bulb","and stayed to {x}"],["Sign on the door: back in five","Sign has been there since spring"],["Building notice: today we","{x}. Tomorrow, the gutters."],["Tool of the day:","a spoon. Don't ask."]],
  stil:"Viv, caretaker of an apartment building. Calm, warm, dry wit, slightly goofy. Images from maintenance work. No slang." }
};
const FORSLAG = {
  u18:{m:["groten","brodern","konrad","fluff"],k:["flamina","groten","fluff","mabel"],n:["groten","fluff","brodern","pinch"]},
  a18:{m:["konrad","brodern","ned","groten"],k:["flamina","mabel","karin","fluff"],n:["brodern","fluff","ned","flamina"]},
  a30:{m:["konrad","ned","geir","pinch"],k:["karin","mabel","flamina","ned"],n:["ned","karin","konrad","mabel"]},
  a50:{m:["geir","konrad","ned","pinch"],k:["tordis","mabel","karin","ned"],n:["tordis","ned","geir","vigdis"]}
};
for (const k in VERSJONER) VERSJONER[k].stil += " Be jovial, warm and properly goofy, like an overeager cartoon character of your own invention: surprising images, small outbursts, one absurd detail.";
/* Voices. kj: f, m or x. land: accents to look for first. tone and fart for device voices; claude = Claude voice, cf = its speed. lyd = the little sound it makes */
const STEMMER = {
 konrad:{kj:"m",land:["en-GB"],tone:.78,fart:.94,claude:"buttery",cf:0.96,lyd:"brodrister"},
 flamina:{kj:"f",land:["en-US"],tone:1.4,fart:1.12,claude:"glassy",cf:1.1,lyd:"glitter"},
 brodern:{kj:"m",land:["en-US"],tone:1,fart:1.12,claude:"rounded",cf:1.1,lyd:"kurr"},
 groten:{kj:"x",land:["en-US"],tone:1.9,fart:1.18,claude:"airy",cf:1.18,lyd:"bobler"},
 mabel:{kj:"f",land:["en-US"],tone:.95,fart:1.04,claude:"airy",cf:1.02,lyd:"radio"},
 pinch:{kj:"m",land:["en-IE","en-AU","en-GB"],tone:.55,fart:1.02,claude:"rounded",cf:0.94,lyd:"klype"},
 ned:{kj:"m",land:["en-GB"],tone:1,fart:.8,claude:"buttery",cf:0.86,lyd:"harpe"},
 fluff:{kj:"f",land:["en-GB","en-US"],tone:1.7,fart:1.02,claude:"glassy",cf:1.04,lyd:"orgel"},
 geir:{kj:"m",land:["en-US","en-AU"],tone:.82,fart:1.03,claude:"rounded",cf:1,lyd:"boing"},
 karin:{kj:"f",land:["en-US"],tone:1.05,fart:1.08,claude:"airy",cf:1.06,lyd:"slurp"},
 tordis:{kj:"f",land:["en-GB"],tone:1.2,fart:.86,claude:"glassy",cf:0.9,lyd:"mjau"},
 vigdis:{kj:"f",land:["en-IE","en-AU","en-GB"],tone:.92,fart:1,claude:"buttery",cf:1.02,lyd:"nokler"}
};
const FIGUR = {"vigdis":"<path d=\"M14 120c0-26 14-36 36-36s36 10 36 36z\" fill=\"#3a86c8\"/><path d=\"M50 84c22 0 36 10 36 36H62z\" fill=\"#2f6fa8\"/><path d=\"M41 74h18v16l-9 7-9-7z\" fill=\"#d99a70\"/><ellipse cx=\"50\" cy=\"58\" rx=\"22\" ry=\"25\" fill=\"#edb48c\"/><path d=\"M50 83c14 0 22-12 22-25 0-6-2-11-4-15 0 20-6 32-18 40z\" fill=\"#d99a70\"/><path d=\"M26 58c-3 8-1 18 3 22l4-26zM74 58c3 8 1 18-3 22l-4-26z\" fill=\"#8c8f99\"/><path d=\"M25 46c0-18 12-26 25-26s25 8 25 26z\" fill=\"#e4572e\"/><path d=\"M22 44h46c10 0 16 3 18 7H22z\" fill=\"#b93a20\"/><circle cx=\"41\" cy=\"60\" r=\"3\" fill=\"#2b2d42\"/><circle cx=\"59\" cy=\"60\" r=\"3\" fill=\"#2b2d42\"/><path d=\"M41 70q9 8 18 0\" fill=\"none\" stroke=\"#2b2d42\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"70\" cy=\"103\" r=\"6\" fill=\"none\" stroke=\"#f2b705\" stroke-width=\"3\"/><path d=\"M70 109v9m0-4h5\" stroke=\"#f2b705\" stroke-width=\"3\"/>",
"konrad":"<path d=\"M22 120V92q0-8 8-8h40q8 0 8 8v28z\" fill=\"#2a2430\"/><path d=\"M50 84h20q8 0 8 8v28H58z\" fill=\"#1c1822\"/><path d=\"m38 84 12 36 12-36z\" fill=\"#fff7e8\"/><path d=\"m50 90-13-6v13zM50 90l13-6v13z\" fill=\"#b3263e\"/><circle cx=\"50\" cy=\"90\" r=\"3.500\" fill=\"#7d172a\"/><path d=\"M20 44q0-14 14-14h32q14 0 14 14v26q0 10-10 10H30q-10 0-10-10z\" fill=\"#c9a86a\"/><path d=\"M60 30h6q14 0 14 14v26q0 10-10 10H56q10-24 4-50z\" fill=\"#a8874a\"/><path d=\"M33 23h34v8H33z\" fill=\"#5e4a24\"/><path d=\"M38 10h24v16H38z\" fill=\"#e0a458\"/><path d=\"M38 10h24v5H38z\" fill=\"#8a4f1d\"/><circle cx=\"38\" cy=\"52\" r=\"7\" fill=\"#fff7e8\"/><circle cx=\"62\" cy=\"52\" r=\"7\" fill=\"#fff7e8\"/><path d=\"M31 52a7 7 0 0 1 14 0zM55 52a7 7 0 0 1 14 0z\" fill=\"#8d6d35\"/><circle cx=\"38\" cy=\"54\" r=\"2.800\" fill=\"#1c1822\"/><circle cx=\"62\" cy=\"54\" r=\"2.800\" fill=\"#1c1822\"/><path d=\"M50 66c-4-5-12-3-15 3 6 2 11 1 15-2 4 3 9 4 15 2-3-6-11-8-15-3z\" fill=\"#1c1822\"/><path d=\"M4 100h30v4H4z\" fill=\"#dfe3e8\"/><path d=\"M11 88h13v12H11z\" fill=\"#fff\"/><path d=\"M24 91h5v6h-5\" fill=\"none\" stroke=\"#fff\" stroke-width=\"2.500\"/>",
"flamina":"<path d=\"M20 120c0-20 12-28 32-28s34 8 34 28z\" fill=\"#ff7bac\"/><path d=\"M58 92c18 1 28 9 28 28H64z\" fill=\"#e85a92\"/><path d=\"M44 104C26 88 28 74 40 66c8-6 10-10 8-18\" fill=\"none\" stroke=\"#ff8fb8\" stroke-width=\"15\" stroke-linecap=\"round\"/><circle cx=\"50\" cy=\"42\" r=\"17\" fill=\"#ff8fb8\"/><path d=\"M62 36c14-2 24 6 24 16 0 6-6 9-9 4-3-6-9-7-16-6z\" fill=\"#fff0dc\"/><path d=\"M80 43c5 3 6 6 6 9 0 6-6 9-9 4-1-3-2-4-4-5z\" fill=\"#2b2d42\"/><path d=\"m35 27 1-19 9 9 6-14 6 13 10-8-2 20z\" fill=\"#ffc928\"/><circle cx=\"51\" cy=\"19\" r=\"3.500\" fill=\"#e23b7a\"/><path d=\"M44 40q6-6 13 0\" fill=\"none\" stroke=\"#2b2d42\" stroke-width=\"3.500\" stroke-linecap=\"round\"/><path d=\"m44 40-5-4m9 1-3-6\" stroke=\"#2b2d42\" stroke-width=\"2.500\" stroke-linecap=\"round\"/><circle cx=\"46\" cy=\"50\" r=\"4\" fill=\"#e23b7a\" opacity=\".55\"/><path d=\"M70 100q10-12 20-2-4 10-14 12z\" fill=\"#ffb3d1\"/>",
"brodern":"<path d=\"M14 120c-2-28 14-46 38-46s38 18 36 46z\" fill=\"#8a97ab\"/><path d=\"M60 75c20 4 30 22 28 45H66z\" fill=\"#6c7990\"/><path d=\"M30 92c-2-18 4-26 20-26s22 8 20 26c-10 8-30 8-40 0z\" fill=\"#4f9c86\"/><path d=\"M52 66c14 1 20 9 18 26-4 3-8 5-12 6 4-12 2-24-6-32z\" fill=\"#7a5bb0\"/><circle cx=\"50\" cy=\"48\" r=\"23\" fill=\"#9aa7ba\"/><path d=\"M58 26c10 4 15 12 15 22 0 13-10 23-23 23 12-10 16-28 8-45z\" fill=\"#7f8ca2\"/><path d=\"m44 58 12 0-6 12z\" fill=\"#f2a03d\"/><path d=\"M27 40h20v9q-2 6-9 6-9 0-11-9zM53 40h20v6q-2 9-11 9-7 0-9-6z\" fill=\"#14182b\"/><path d=\"M27 40h46v4H27z\" fill=\"#14182b\"/><path d=\"m32 43 5 0-4 7z\" fill=\"#fff\" opacity=\".7\"/><path d=\"M28 34c0-14 10-20 22-20s22 6 22 20z\" fill=\"#2b3a8c\"/><path d=\"M12 30h34v7H18q-6 0-6-7z\" fill=\"#1d2869\"/><path d=\"M32 90q18 20 36 0\" fill=\"none\" stroke=\"#ffd23f\" stroke-width=\"5\"/><circle cx=\"50\" cy=\"104\" r=\"7\" fill=\"#ffd23f\"/>",
"groten":"<path d=\"M34 100v14h-10v6h18v-20zM66 100v14h10v6H58v-20z\" fill=\"#2b2d42\"/><path d=\"M6 56h88c0 30-16 48-44 48S6 86 6 56z\" fill=\"#7a35c9\"/><path d=\"M60 56h34c0 30-16 48-44 48 12-10 14-28 10-48z\" fill=\"#5c22a0\"/><ellipse cx=\"50\" cy=\"56\" rx=\"44\" ry=\"15\" fill=\"#fff0cf\"/><path d=\"M10 54c0-16 12-20 20-22 8-12 30-12 40 0 10 2 20 6 20 22-10 14-70 14-80 0z\" fill=\"#f7e1b0\"/><path d=\"m44 30 20-4 6 16-21 5z\" fill=\"#ffd23f\"/><path d=\"m64 26 6 16-6 1-7-16z\" fill=\"#e8b41c\"/><circle cx=\"56\" cy=\"37\" r=\"4.500\" fill=\"#2b2d42\"/><circle cx=\"57.500\" cy=\"35.500\" r=\"1.500\" fill=\"#fff\"/><circle cx=\"32\" cy=\"44\" r=\"4\" fill=\"#6b3d1e\"/><path d=\"M34 56q14 12 30-2\" fill=\"none\" stroke=\"#6b3d1e\" stroke-width=\"4\" stroke-linecap=\"round\"/><path d=\"M52 58q4 10 10 5v-7z\" fill=\"#ff5d8f\"/><path d=\"M78 40 92 8\" stroke=\"#c9ced6\" stroke-width=\"5\" stroke-linecap=\"round\"/><ellipse cx=\"94\" cy=\"8\" rx=\"6\" ry=\"8\" fill=\"#dfe3e8\"/><path d=\"m22 84 6-8 6 8 6-8\" fill=\"none\" stroke=\"#d4f25a\" stroke-width=\"4\"/>",
"geir":"<path d=\"M20 120V58q0-14 12-16h36q12 2 12 16v62z\" fill=\"#f2d3a0\"/><path d=\"M60 42h8q12 2 12 16v62H64z\" fill=\"#dcb57a\"/><path d=\"M32 120V40q0-22 18-22t18 22v80z\" fill=\"#d9603b\"/><path d=\"M54 18q14 2 14 22v80H58z\" fill=\"#b84a29\"/><path d=\"M28 28q22-26 44 0l4 6H26z\" fill=\"#3f6b3a\"/><path d=\"M24 32h40q12 0 16 6H24z\" fill=\"#2c4f28\"/><circle cx=\"43\" cy=\"50\" r=\"3\" fill=\"#2b2d42\"/><circle cx=\"58\" cy=\"50\" r=\"3\" fill=\"#2b2d42\"/><path d=\"M36 60q7-6 14 0 7-6 14 0-5 8-14 5-9 3-14-5z\" fill=\"#5b3216\"/><path d=\"M42 71q8 5 16 0\" fill=\"none\" stroke=\"#5b1f10\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M32 84h36v36H32z\" fill=\"#fff7e8\"/><path d=\"M42 84V74m16 10V74\" stroke=\"#fff7e8\" stroke-width=\"4\"/><path d=\"M38 98q5-6 10 0t10 0 6-1\" fill=\"none\" stroke=\"#f2b705\" stroke-width=\"4\"/><path d=\"M84 112V64m-6-14v10q0 5 6 5t6-5V50m-6 0v12\" fill=\"none\" stroke=\"#59606e\" stroke-width=\"3.500\" stroke-linecap=\"round\"/>",
"karin":"<path d=\"M74 62h8q14 0 14 14t-14 14h-8\" fill=\"none\" stroke=\"#fff7e8\" stroke-width=\"8\"/><path d=\"M18 46h62v52q0 18-18 18H36q-18 0-18-18z\" fill=\"#fff7e8\"/><path d=\"M62 46h18v52q0 18-18 18H52q14-28 10-70z\" fill=\"#e6d6bd\"/><ellipse cx=\"49\" cy=\"46\" rx=\"31\" ry=\"9\" fill=\"#5b3216\"/><path d=\"M20 46c-2-16 12-22 29-22s31 6 29 22c-14-9-44-9-58 0z\" fill=\"#a4562c\"/><circle cx=\"54\" cy=\"17\" r=\"12\" fill=\"#a4562c\"/><path d=\"M44 14q10-14 20-2M42 24l-8-8m30 8 8-6\" fill=\"none\" stroke=\"#7c3d1b\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M32 66h10M55 66h10\" stroke=\"#2b2d42\" stroke-width=\"3.500\" stroke-linecap=\"round\"/><circle cx=\"37\" cy=\"69\" r=\"3\" fill=\"#2b2d42\"/><circle cx=\"60\" cy=\"69\" r=\"3\" fill=\"#2b2d42\"/><path d=\"M32 76q5 4 10 0M55 76q5 4 10 0\" fill=\"none\" stroke=\"#c39a7a\" stroke-width=\"2.500\"/><path d=\"M42 88q8 6 15-2\" fill=\"none\" stroke=\"#2b2d42\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"29\" cy=\"84\" r=\"4\" fill=\"#f4a6b8\"/><circle cx=\"67\" cy=\"84\" r=\"4\" fill=\"#f4a6b8\"/>",
"tordis":"<path d=\"M12 120c0-26 16-38 38-38s38 12 38 38z\" fill=\"#8a3d5c\"/><path d=\"M58 83c18 3 30 15 30 37H64z\" fill=\"#6e2c47\"/><path d=\"m22 50 0-30 20 14zM78 50V20L58 34z\" fill=\"#c8a582\"/><path d=\"m27 42 0-13 9 7zM73 42V29l-9 7z\" fill=\"#f4a6b8\"/><ellipse cx=\"50\" cy=\"56\" rx=\"30\" ry=\"27\" fill=\"#d9bb98\"/><path d=\"M60 31c12 4 20 14 20 25 0 15-13 27-30 27 14-10 20-34 10-52z\" fill=\"#c2a07c\"/><path d=\"M40 30h4l1 10h-5zM56 30h4l-1 10h-4z\" fill=\"#9b7a58\"/><circle cx=\"38\" cy=\"55\" r=\"9.500\" fill=\"#fff\" fill-opacity=\".55\" stroke=\"#2b2d42\" stroke-width=\"2.500\"/><circle cx=\"62\" cy=\"55\" r=\"9.500\" fill=\"#fff\" fill-opacity=\".55\" stroke=\"#2b2d42\" stroke-width=\"2.500\"/><path d=\"M47.500 55h5\" stroke=\"#2b2d42\" stroke-width=\"2.500\"/><circle cx=\"38\" cy=\"56\" r=\"3.200\" fill=\"#2b2d42\"/><circle cx=\"62\" cy=\"56\" r=\"3.200\" fill=\"#2b2d42\"/><path d=\"m46 65 8 0-4 5z\" fill=\"#c4607c\"/><path d=\"M50 70q-5 6-10 2m10-2q5 6 10 2\" fill=\"none\" stroke=\"#2b2d42\" stroke-width=\"2.500\" stroke-linecap=\"round\"/><path d=\"M18 66l12 2m-11 7 11-3M82 66l-12 2m11 7-11-3\" stroke=\"#fff7e8\" stroke-width=\"2\"/><circle cx=\"50\" cy=\"106\" r=\"13\" fill=\"#7a9e3a\"/><path d=\"M39 101q11-7 22 2M38 108q12-8 25 0M42 115q8-5 17-1\" fill=\"none\" stroke=\"#5d7c28\" stroke-width=\"2.500\"/><path d=\"m24 92 34 20M76 92l-34 20\" stroke=\"#fff7e8\" stroke-width=\"3\" stroke-linecap=\"round\"/>",
"mabel":"<path d=\"M18 120V70q0-34 32-34t32 34v50z\" fill=\"#3b5b8c\"/><path d=\"M58 37q24 4 24 33v50H64q8-44-6-83z\" fill=\"#2c4569\"/><path d=\"M34 120V96q0-16 16-16t16 16v24z\" fill=\"#dfe8f5\"/><path d=\"M42 94l4 5 4-5 4 5 4-5M42 106l4 5 4-5 4 5 4-5\" fill=\"none\" stroke=\"#3b5b8c\" stroke-width=\"2.500\"/><path d=\"m22 48 0-20 18 12zM78 48V28L60 40z\" fill=\"#2c4569\"/><circle cx=\"37\" cy=\"58\" r=\"14\" fill=\"#fff\"/><circle cx=\"63\" cy=\"58\" r=\"14\" fill=\"#fff\"/><circle cx=\"39\" cy=\"58\" r=\"7\" fill=\"#f2a03d\"/><circle cx=\"61\" cy=\"58\" r=\"7\" fill=\"#f2a03d\"/><circle cx=\"39\" cy=\"58\" r=\"3.500\" fill=\"#14182b\"/><circle cx=\"61\" cy=\"58\" r=\"3.500\" fill=\"#14182b\"/><path d=\"m45 68 10 0-5 9z\" fill=\"#ff7043\"/><path d=\"M16 58q0-38 34-38t34 38\" fill=\"none\" stroke=\"#ff7043\" stroke-width=\"5\"/><path d=\"M11 52h10v20H11zM79 52h10v20H79z\" fill=\"#ff7043\"/><path d=\"M16 72q2 14 20 13\" fill=\"none\" stroke=\"#14182b\" stroke-width=\"3\"/><circle cx=\"37\" cy=\"85\" r=\"4\" fill=\"#14182b\"/>",
"pinch":"<path d=\"M20 86 6 104m18-12-8 20M80 86l14 18M76 92l8 20\" stroke=\"#a82c22\" stroke-width=\"6\" stroke-linecap=\"round\"/><path d=\"M10 78q-10-20 4-34l6 14 10-10q6 20-10 30zM90 78q10-20-4-34l-6 14-10-10q-6 20 10 30z\" fill=\"#e0483a\"/><ellipse cx=\"50\" cy=\"84\" rx=\"36\" ry=\"26\" fill=\"#e0483a\"/><path d=\"M60 59c16 3 26 13 26 25 0 15-16 26-36 26 18-12 22-34 10-51z\" fill=\"#b83427\"/><path d=\"M40 62V48m20 14V48\" stroke=\"#e0483a\" stroke-width=\"6\"/><circle cx=\"40\" cy=\"46\" r=\"8\" fill=\"#fff\"/><circle cx=\"41\" cy=\"47\" r=\"3.500\" fill=\"#14182b\"/><path d=\"M52 40h17v11q-8 5-17 0z\" fill=\"#14182b\"/><path d=\"M28 38 72 44\" stroke=\"#14182b\" stroke-width=\"3\"/><path d=\"M14 34q36-34 72 0-36-12-72 0z\" fill=\"#1f3a5f\"/><path d=\"M28 27q22-22 44 0l-4 5q-18-7-36 0z\" fill=\"#2b4f80\"/><circle cx=\"50\" cy=\"21\" r=\"5\" fill=\"#ffd23f\"/><path d=\"M34 86q16 16 32 0-16 6-32 0z\" fill=\"#4a0f0a\"/><path d=\"M56 89l5-1-1 6z\" fill=\"#ffd23f\"/>",
"ned":"<path d=\"M4 120q0-14 16-14h60q14 0 16 14z\" fill=\"#d6a86c\"/><path d=\"M12 112V74q0-12 10-12t10 12v38z\" fill=\"#e3b97f\"/><path d=\"M26 63q6 3 6 11v38h-8z\" fill=\"#c99a5c\"/><path d=\"M17 64 10 38m16 25 6-26\" stroke=\"#e3b97f\" stroke-width=\"5\" stroke-linecap=\"round\"/><circle cx=\"10\" cy=\"36\" r=\"7\" fill=\"#fff\"/><circle cx=\"33\" cy=\"35\" r=\"7\" fill=\"#fff\"/><circle cx=\"12\" cy=\"37\" r=\"3\" fill=\"#2b2d42\"/><circle cx=\"35\" cy=\"36\" r=\"3\" fill=\"#2b2d42\"/><path d=\"M4 31q6-5 12-1M27 30q6-5 12 0\" stroke=\"#e3b97f\" stroke-width=\"4\" fill=\"none\"/><path d=\"M17 86q6 5 12-1\" fill=\"none\" stroke=\"#6b3d1e\" stroke-width=\"3\" stroke-linecap=\"round\"/><circle cx=\"64\" cy=\"80\" r=\"31\" fill=\"#4d7c5a\"/><path d=\"M74 51c14 5 21 16 21 29 0 17-14 31-31 31 18-12 22-40 10-60z\" fill=\"#386045\"/><path d=\"M64 80q0-7 7-7 10 0 10 11 0 14-17 14-19 0-19-20 0-21 21-21\" fill=\"none\" stroke=\"#d9e8b8\" stroke-width=\"5\" stroke-linecap=\"round\"/><path d=\"m18 100 8 5-8 5zM34 100l-8 5 8 5z\" fill=\"#a83250\"/>",
"fluff":"<path d=\"M6 120q4-40 26-46h36q22 6 26 46z\" fill=\"#3b1a57\"/><path d=\"M50 74 30 58 16 92l20 6zM50 74l20-16 14 34-20 6z\" fill=\"#7b2fb0\"/><path d=\"M36 42Q20 20 28 4q14 6 16 34zM64 42Q80 20 72 4 58 10 56 38z\" fill=\"#fdf3fa\"/><path d=\"M36 34q-8-12-5-22 7 6 8 22zM64 34q8-12 5-22-7 6-8 22z\" fill=\"#f5a3c7\"/><ellipse cx=\"50\" cy=\"60\" rx=\"26\" ry=\"24\" fill=\"#fdf3fa\"/><path d=\"M60 38c10 4 16 12 16 22 0 14-12 24-26 24 14-10 18-30 10-46z\" fill=\"#e6d3e6\"/><path d=\"m32 47 14 6M68 47l-14 6\" stroke=\"#3b1a57\" stroke-width=\"4\" stroke-linecap=\"round\"/><circle cx=\"41\" cy=\"58\" r=\"4\" fill=\"#c2185b\"/><circle cx=\"59\" cy=\"58\" r=\"4\" fill=\"#c2185b\"/><path d=\"m46 64 8 0-4 4z\" fill=\"#f5a3c7\"/><path d=\"M38 71q12 10 24 0\" fill=\"none\" stroke=\"#3b1a57\" stroke-width=\"3\" stroke-linecap=\"round\"/><path d=\"M46 74h8v6h-8z\" fill=\"#fff\"/><path d=\"M50 74v6\" stroke=\"#cbb6cb\" stroke-width=\"1\"/><path d=\"M34 100q16 12 32 0v20H34z\" fill=\"#fdf3fa\"/><circle cx=\"50\" cy=\"92\" r=\"6\" fill=\"#ffd23f\"/>"};
