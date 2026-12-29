/* Original memes, drawn as one SVG each so they can be saved as a picture. {x} = "clean the bathroom", {N} = the character's name */
const MEMES = {
 klassisk: null, // uses the character's own top/bottom lines
 nyhet: [
  ["Local human said they'd {x}. Then actually did.","Couch files missing person report"],
  ["Experts baffled as someone decides to {x}","\"We had a whole graph,\" says sad expert"],
  ["Witness: \"They just got up. No warning.\"","Suspect was last seen going to {x}"],
  ["Procrastination down 400 percent after one person dares to {x}","Tomorrow resigns: \"I'm no longer needed\""],
  ["Scenes of joy as hero goes to {x}","Weather today: smug, with a chance of snacks"],
  ["Area legend chooses to {x} on purpose","Neighbors: \"suspiciously functional\""]],
 chat: [
  ["The Chores (5)",["Dishes: guys they're standing up","Laundry: relax they always do that","Dishes: NO THEY HAVE SOCKS ON","You: {x}","Laundry left the chat"]],
  ["Group chat: Excuses",["Too Tired: we got this","Tomorrow: always worked before","You: brb gonna {x}","Too Tired: BRB?? BRB??","Tomorrow has muted the group"]],
  ["Your Brain (11 tabs)",["Tab 4: play that song again","Tab 9: remember 2014?","You: we're going to {x}","Tab 9: who gave them admin","Tab 4: still playing the song"]],
  ["Couch",["Couch: come back","Couch: I'm warm","You: can't, have to {x}","Couch: who is SHE","Couch: I made you a dent"]],
  ["Future You",["Future You: did you do it","You: {x}? done","Future You: STOP","Future You: I'm telling everyone","Future You: we get a snack now"]]],
 trofe: [
  ["Did The Thing","Rarity: 3% of humans, 0% of pigeons"],
  ["Speedrun: Any Percent Effort","New record. Old record: \"later\""],
  ["Stood Up Without A Cutscene","Bonus: knees made one noise only"],
  ["Emotional Damage: Blocked","The chore has been sent to its room"],
  ["Unskippable Dialogue: Skipped","You didn't even argue with yourself. Much."],
  ["Final Boss Had 1 HP","It was all intro music this whole time"]],
 graf: [
  ["Reasons not to {x}","Reasons that survived","A chart by someone with one crayon"],
  ["How big it felt","How big it was","Source: trust me, I was there"],
  ["Time spent dreading it","Time spent doing it","Peer reviewed by a pigeon"],
  ["Motivation","Did it anyway","Science has left the building"]],
 anmeldelse: [
  ["Was minding my business. Got handled in two minutes. Rude. Efficient, but rude.","The chore","1"],
  ["I'd planned to haunt them until March. Now I have nothing. NOTHING.","The chore","1"],
  ["They hummed the whole time. I feel seen, and also gone.","The chore","2"],
  ["Came with a dramatic sigh. The sigh was longer than the job.","The chore","1"],
  ["Would not be done again. I mean it. Please. I have a family of smaller chores.","The chore","1"]],
 plakat: [
  ["For crimes against laziness","Last seen going to {x}","Reward: one lukewarm fry"],
  ["For being weirdly productive","Told nobody. Went to {x}. Left no crumbs.","Reward: the good blanket"],
  ["For posing as a functioning adult","Method: decided to {x}","Reward: three compliments and a nap"],
  ["For leaving the couch unattended","Motive: had to {x}","Reward: half a cookie, slightly held"]],
 pakke: [
  ["\"I'm gonna {x}\" starter pack",["One sock. Emotional support sock.","Water bottle from last Tuesday","Song stuck since breakfast","The face of a small king"]],
  ["Person who just did it: starter pack",["Hands on hips","Says \"welp\" to nobody","Tells the dog about it","Refuses to sit down. Sits down."]],
  ["Main character starter pack",["Hoodie of power","Snack in the wrong pocket","Eleven tabs, one is music","A plan to {x}"]]]
};
const AURAGRUNN = ["for standing up like that","the judges are crying","for not asking a single follow-up question","because the socks matched. Almost.","for finishing before the overthinking loaded","awarded by a panel of pigeons","for walking in like rent was due","for the sigh. Beautiful sigh.","the couch says hi, it misses you","your ancestors just nodded","for doing it with zero warm-up","tax free","for main character posture","because nobody clapped, so we did","for ending its whole career","found it in your other pants","for being a menace to your own to-do list","as foretold by the oatmeal"];
const AURAPROV = ["double points, because trying is scarier","bravery refund","for walking in anyway","the flop was art","awkward is just courage with bad lighting","for collecting a story for later"];
const RANG = [[0,"Unhatched legend"],[500,"Couch graduate"],[1500,"Licensed yapper"],[3000,"Menace to chores"],[5000,"Side character with a theme song"],[8000,"Main character (pending paperwork)"],[12000,"Regional hero"],[18000,"Feared by laundry"],[26000,"Final boss of Tuesday"],[40000,"Known to pigeons"],[67000,"Six seven thousand. It is done."]];
const SIDEQUEST = ["Say \"bread\" out loud to nobody.","Point at an object and name it Kevin.","Walk through a doorway like you're late for your own parade.","Thank a chair for its service.","Put on one sock with full eye contact.","Salute the fridge.","Drink water like it's a plot twist.","Whisper \"not today\" to your laundry.","Do a tiny bow after closing a door.","Wave at a bird. Await instructions.","Narrate your next move in a documentary voice.","High five a wall. Politely.","Stand up, forget why, sit down. You're warmed up.","Look out a window and nod like you know something.","Give your water bottle a job title.","Do your best walk to the kitchen. Judges are watching.","Tell a plant one piece of gossip.","Stretch until you make a noise. Name the noise.","Compliment your own handwriting.","Turn a light on like you invented it.","Find the oldest thing in your pocket. Retire it with honors.","Say \"interesting\" and leave the room.","Balance something harmless on your head for five seconds.","Close one browser tab. Say a few kind words.","Smile at yourself in a spoon."];
/* Extra unhinged lines, and what happens when you poke too many times */
const KAOS = {
konrad:{mer:["I asked the young people for a joke. They said \"skibidi\". I called an ambulance.","I am in my flop era. I flopped a crepe. It was delicious.","Someone told me to touch grass. I had it brought in on a platter.","I have opened fourteen tabs. They are all recipes for toast. I AM the recipe.","Rizz? No thank you, sir, I have eaten."],kombo:["Sir. SIR. That is five pokes. I have a union.","I am becoming UNTOASTED!","EJECT! EJECT! BAGELS EVERYWHERE! TELL MY SPOONS I LOVED THEM!"]},
flamina:{mer:["I'm not dramatic. *falls down eleven stairs in slow motion*","My therapist is a mirror and she says I'm THRIVING.","I don't have red flags, I have a parade.","I woke up like this. At noon. Upside down.","If confidence was a crime I'd plead guilty in sequins."],kombo:["Babe. Boundaries. Okay ONE more.","I'm spinning! It's an ERA! It's a SPIN era!","AAAAH! I've ascended! I can see my own CREDITS!"]},
brodern:{mer:["I did a background check on that sandwich. It's clean.","Bro I've been locked in since 6 am. Like, in a garage. Please help.","My toxic trait is thinking every statue is a chair.","I don't have beef with anyone. I have beef with a window.","They said dress to impress so I wore the same feathers again."],kombo:["Bro. Bro. BRO. Personal space is like three bricks.","Yo I'm crashing out! I'm crashing OUT! Into a WINDOW!","COO COO COO COO! THE FLOCK HAS BEEN SUMMONED! THERE IS NO UNDO!"]},
groten:{mer:["I looked up my symptoms. It says I'm breakfast.","My password is oats. Don't tell oats.","I have a PhD in lukewarm.","Yesterday I was a liquid. Growth.","A raisin just whispered your name. I told him you're busy."],kombo:["Stop stirring me I'll get lore.","BLUB OVERFLOW! THE BOWL HAS A BASEMENT!","SIX SEVEN SIX SEVEN SIX SEVEN I CAN TASTE THE NUMBER BLUE!"]},
mabel:{mer:["Houston has blocked my number. Moving on.","We've lost visual on your other sock. It has achieved orbit.","I turned my head all the way around to check on you. Then once more for fun.","The snacks have breached the hull.","Mission briefing: vibes. Any questions? No? Same."],kombo:["Console is getting warm. Please stop poking the console.","ALARM! ALARM! WHO PUT A DISCO IN THE ESCAPE POD!","WE HAVE LIFTOFF! I DIDN'T AUTHORIZE LIFTOFF! HOOT!"]},
pinch:{mer:["Arr, I be having beef with the sea. It started it.","Me map says X marks the spot. The spot be a parking garage.","I be not lost. The ocean be lost. I be right here.","I once pinched a cloud. Got rained on. Worth it.","Me therapist says I come at things sideways. HOW DARE SHE be right."],kombo:["That be five pokes! Five be me whole left claw!","SEND IN THE LOBSTERS! They be on lunch? SEND IN THE SHRIMP!","ABANDON SHIP! ABANDON SOCKS! EVERY CRAB FOR HIMSELF!"]},
ned:{mer:["The human has opened the fridge for the ninth time. Nothing has changed. It hopes.","Here, a wild charger cable, tangled for reasons known only to itself.","The human says \"I'm five minutes away\". It is in the shower.","Observe: it has walked into a room and forgotten why. The circle begins anew.","The human laughs at its phone, then sends the same picture to nine others. Culture."],kombo:["The finger is now part of the ecosystem.","The snail is... sprinting? No. No, it only feels that way.","EXTRAORDINARY! THE SNAIL HAS LEFT ITS SHELL! IT IS NAKED AND FREE! CUT THE FEED!"]},
fluff:{mer:["I tried to be evil today! I got distracted by a butterfly! It is my general now!","My lair has mold! It is called Gregory! He does taxes!","I sent a threatening letter! I dotted the i with a heart! HABIT!","I have stolen the moon! It was a lamp! I have stolen a LAMP!","My evil laugh woke the neighbors! They brought MUFFINS! Curse them! Delicious!"],kombo:["You have poked the cape FIVE times! I am adding you to the OTHER list!","THE HOPPING HAS BEGUN! I CANNOT STOP THE HOPPING!","MWAHAHA! MWA! HA! *hic* MWAHA! SOMEBODY HOLD ME!"]},
geir:{mer:["I used to hate facial hair, but then it grew on me.","My wifi went down, so I talked to my family. They seem nice.","I'm on a seafood plan. I see food, I make a pun about it.","I told my suitcase there's no trip this year. Now I've got emotional baggage.","I asked for a joke about paper. It was tearable."],kombo:["Hey, that's five! High five! Get it? GET IT?","I'M ROLLING! I'M ROLLING OFF THE GRILL! IT'S A HILL! WHY IS THERE A HILL!","SOMEBODY CATCH ME! I'M ON A ROLL! HAHAHA! NO SERIOUSLY!"]},
karin:{mer:["I have a skincare routine. It's called lying down.","I meal prepped. It's one lemon.","My love language is canceled plans.","I opened the app to close the app. Forty minutes ago.","I'm not late, I'm on a private timeline with one user."],kombo:["Okay, that's five pokes and I'm decaf. Emotionally.","I'M SPILLING! NOT THE TEA! ACTUAL ME! I'M SPILLING ME!","ALL FOURTEEN TABS ARE PLAYING MUSIC! ALL OF THEM! IT'S JAZZ!"]},
tordis:{mer:["I joined the social media, dear. I liked everyone's lunch by accident. I'm famous now.","I knitted a hat for the kettle. It looks smug.","The young man said my scarf \"goes hard\". So I washed it on gentle.","I pushed a vase off the shelf. For science. The results were loud.","I don't gossip, dear. I do community radio."],kombo:["Goodness, dear, I'm not an elevator.","I'VE GOT THE ZOOMIES! AT MY AGE! HOLD THE YARN!","I'M ON THE CURTAINS! I'M ON THE CEILING! TELL THE BAKERY I'LL BE LATE!"]},
vigdis:{mer:["Somebody put a sofa in the elevator. The sofa seems happy. We'll leave it.","I found the leak. It was me. Long story.","The basement made a noise. I made one back. We're even.","The fuse box and I aren't speaking. It knows what it did.","I fixed the door by staring at it. Old trade secret."],kombo:["Five pokes. That's a building code violation.","You've set off the sprinklers. On me. Indoors.","EVERY KEY IS JINGLING! ALL FORTY-THREE! WE'RE A BAND NOW!"]}
};
/* Unhinged wording for the buttons and headings */
for (const k in KAOS) if (VERSJONER[k]) VERSJONER[k].prikk = [...KAOS[k].mer, ...VERSJONER[k].prikk];
