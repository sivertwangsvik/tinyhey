/* The path: six skills. laer = short cards, ov = practice with a neighbor, opp = missions. Score 2 great, 1 fine, 0 ends the chat */
const VEIEN = [
{ navn:"Say hi", mal:"Say hi without holding a ten-minute meeting in your head first.", nabo:34, hvis:"No answer? They probably didn't hear you. Keep walking. You said hi, and that was the job.",
  laer:[
    {t:"Look, smile, say hi", b:"Order matters. Look up first, so they get a second to realize you mean them.", e:"Hey!"},
    {t:"Louder than you think", b:"Nerves turn the volume down. Aim for their ears, not your own shoes."},
    {t:"Look at them, not at yourself", b:"Notice one thing: the color of the jacket, whether they smile. It gives you something to do besides grading yourself."},
    {t:"And you're done", b:"A hi doesn't have to become a conversation. Keep walking. That's how people turn into familiar faces."}],
  ov:{sted:"You meet Kjell in the hallway.", tur:[
    {n:"(Kjell comes down the stairs with a toolbox.)", v:[["Look up and say hi",2,"He can see you mean him. That's the entire skill."],["Study your phone until he's gone",0,"Safe choice. Kjell didn't notice a thing."],["Say hi into your scarf",1,"Points for saying it. Look up while you do, and he'll hear it too."]]},
    {n:"Hey, hey! Cold out there today.", v:[["Freezing. Have a good one!",2,"Short, friendly, done. Nobody needs more in a stairwell."],["Yep.",1,"Totally fine. A \"see you\" at the end warms it up."],["Sorry!",0,"You did nothing wrong. \"Yeah, brr\" is plenty."]]},
    {n:"See you around!", v:[["See you!",2,"There. Next time you're two people who say hi."],["Wave and go",2,"A wave counts just as much."],["Run",0,"Fast, at least. Try normal speed next time."]]}]},
  opp:["h04","h05","b01","b02","b03","b04","b05","j01","j02","j03","u01","u02","u03","u04","u05","s01","s02","s05"] },
{ navn:"Start a chat", mal:"Start a chat with something you can both see.", nabo:42, hvis:"Short answer? They're busy or tired. Say \"have a good one\" and go. Your opener was fine.",
  laer:[
    {t:"Use what you both see", b:"You don't need to be clever. Pick something that's there: the line, the weather, the dog, the food.", e:"Wow, long line today."},
    {t:"Ask something easy", b:"A question they can answer without thinking makes it easy to say yes to talking.", e:"Do you know if this one's any good?"},
    {t:"Compliment something they chose", b:"The hat, the bag, the book. Not the body. People know what to say about things they picked.", e:"That hat is great."},
    {t:"Count to three and go", b:"The longer you wait, the more excuses show up. Count down, and speak on \"go\"."}],
  ov:{sted:"Per Olav is by the gate with a dog.", tur:[
    {n:"(The dog is sniffing your shoe.)", v:[["Hey! What's the dog's name?",2,"Easy to answer, and dog people will happily talk all day."],["Nice dog.",1,"Good start. Add a question and it's his turn."],["Say nothing and wait",0,"Then he has to do all the work. One word about the dog is enough."]]},
    {n:"This is Bamse. She runs most things around here.", v:[["Ha! What's she in charge of?",2,"You used what he just said. That's how people feel heard."],["Okay.",0,"And it stopped. Grab one word he said and ask about it."],["I'm more of a cat person.",1,"Honest, and could get funny. Ask a little about Bamse first."]]},
    {n:"Which way we walk. I'm just there for support.", v:[["Have a good walk, both of you!",2,"Lovely exit. Short and warm."],["Is it a long walk, then?",2,"Still alive, and you're steering."],["Leave without a word",0,"A small \"see you\" makes next time easier."]]}]},
  opp:["h01","h02","h03","b06","b07","b08","b09","b11","j05","j08","u06","u07","u08","u09","u10","s04","s10"] },
{ navn:"Keep talking", mal:"Know what to say when it goes quiet.", nabo:4, hvis:"Zoned out? Say \"wait, I lost you, say that again\". Way better than nodding and hoping.",
  laer:[
    {t:"Grab one word and ask about it", b:"Listen for one word that's a bit interesting. Ask about exactly that. No other prep needed.", e:"Them: I was at the lake. You: Which lake?"},
    {t:"One more question before your story", b:"When they say something relatable, it's tempting to jump straight to your version. Ask one question first. Then it's your turn."},
    {t:"Interrupted? Hand it back", b:"It happens. Say it short and move on. No apology speech.", e:"Oops, I cut you off. What were you saying?"},
    {t:"Silence is allowed", b:"Two seconds feels like ten. Breathe, look around, and pick up something from earlier.", e:"You mentioned work before. What do you do?"}],
  ov:{sted:"Linh is watering her plant by the window.", tur:[
    {n:"Hey! I just got a new job.", v:[["Amazing! What will you be doing?",2,"You grabbed the word \"job\" and asked about it. Exactly that."],["I hate my job.",0,"Now it's about you before she finished. Ask once first."],["Congrats!",1,"Warm. Add a question and she gets to tell you."]]},
    {n:"I'll be at a plant nursery. Roger is very proud.", v:[["Hold on, who's Roger?",2,"She left a hook and you took it."],["Plants always die at my place.",1,"Funny and honest. Ask her for advice right after."],["Nod without hearing the last bit",0,"Try: \"I drifted. Who's proud?\" Totally normal thing to say."]]},
    {n:"That's my plant. He's four.", v:[["How do you keep him alive that long?",2,"Now she gets to talk about something she's good at. People love that."],["Four years! Mine lasted four days.",2,"You shared a little and stayed on topic. Nice balance."],["Can we talk about something else?",0,"A bit sudden. Use a bridge: \"Speaking of jobs …\""]]}]},
  opp:["h07","j04","j06","j07","j10","j15","s06","s07","s09","s12","s15"] },
{ navn:"Talk about yourself", mal:"Tell people one thing about yourself.", nabo:15, hvis:"Said too much? \"I talked a lot, what about you?\" And you're even.",
  laer:[
    {t:"One thing, then pass it back", b:"Tell one thing about yourself, then ask them the same. It stops the chat from turning into an interview or a monologue.", e:"I'm hooked on chess right now. What are you into?"},
    {t:"Start with the light stuff", b:"Begin with something you like, saw or did. The deeper stuff can wait until you know each other."},
    {t:"Enthusiasm is a strength", b:"People remember the one who lit up. If you notice you've been going a while, land it with a question."},
    {t:"The fails are the best part", b:"A small story about something that went wrong is easier to answer than something impressive.", e:"I got on the wrong bus today. Twice."}],
  ov:{sted:"Rolf is fishing from the balcony below yours.", tur:[
    {n:"Evening! What are you up to these days?", v:[["Trying to learn guitar. It sounds awful. You?",2,"One thing, one joke, one question."],["Nothing much.",0,"That closes the door. One small thing is enough: a show, a dish."],["Lots of stuff, really.",1,"Pick one of those things, so he has something to ask about."]]},
    {n:"Guitar! What do you play?", v:[["Three chords. But I play them loud.",2,"Honest and funny. He doesn't have to be impressed, and that's relaxing."],["Explain guitars for ten minutes",0,"The joy is great. Give him a taste and see if he wants more."],["You wouldn't recognize it.",1,"Funny but a bit closed. Add what you dream of playing."]]},
    {n:"I've been fishing here for three years. Caught one mitten.", v:[["Ha! What kind of mitten?",2,"You gave his story room. Now you're both sharing."],["That's not a good place to fish.",0,"Maybe true, but he was inviting a laugh, not advice."],["Then we're about even.",2,"You linked his story to yours. That's how people get close."]]}]},
  opp:["h08","h09","h10","b10","b12","b15","j09","u11","s13"] },
{ navn:"Say bye, stay in touch", mal:"Leave a chat without fleeing, and find your way back to people.", nabo:45, hvis:"No reply? It may have drowned in their inbox. You can send one more in a week or two. Then it's their turn.",
  laer:[
    {t:"Nice, reason, bye", b:"Say something nice, say you have to go, and go. No elaborate excuse needed.", e:"So nice talking to you! I have to run. Bye!"},
    {t:"Leave while it's good", b:"You don't have to stay until your battery dies. Short chats are easier to repeat."},
    {t:"Forgot to reply? Just reply", b:"Skip the explanation. Answer what they wrote as if it was yesterday.", e:"Yes! How did the move go?"},
    {t:"Write down one thing they said", b:"Put it in a note right away: \"Anjali, exam Friday\". Next time you've got a question ready.", e:"How did the exam go?"}],
  ov:{sted:"You've been chatting with Anjali on the steps for ten minutes.", tur:[
    {n:"… and then I burned the third waffle too.", v:[["Ha! I have to head in, but this was fun.",2,"You laughed, wrapped it up, and were warm about it. Ten seconds."],["Check the time and hope she gets it",0,"Hints are hard to read. One sentence is kinder to both of you."],["I have to go.",1,"Clear and fine. \"Nice talking to you\" in front softens it."]]},
    {n:"Same here! I've got an exam on Friday, by the way.", v:[["Good luck! I'll ask you how it went.",2,"Now you have a reason to talk again."],["Good luck!",2,"Nice. Write it down so you remember to ask on Saturday."],["Ugh, exams are the worst.",1,"Sympathy is good. A \"good luck\" helps her more."]]},
    {n:"(Saturday. You remember her exam.)", v:[["Text: \"How did it go yesterday?\"",2,"You remembered. That's how people become friends."],["Don't, it's kind of weird",0,"Most people underestimate how happy others are to be remembered."],["Wait until you bump into her",1,"Works, but the text takes ten seconds right now."]]}]},
  opp:["h06","h11","h13","h15","b14","s03","s08","s14"] },
{ navn:"Invite and join in", mal:"Invite, join in, and speak up when more people are listening.", nabo:16, hvis:"A no is about that day or that plan. Say \"no stress, another time\", and ask someone else too.",
  laer:[
    {t:"Invite with a time and a place", b:"\"We should hang out\" rarely becomes anything. A day and a plan are easy to answer.", e:"Walk on Thursday, around five?"},
    {t:"Make it easy to say no", b:"Add an exit. Then nobody feels cornered.", e:"No worries if it doesn't work."},
    {t:"Joining a group: listen first", b:"Stand next to them, smile, listen for ten seconds. Then join in on the same topic.", e:"Is this about the new season?"},
    {t:"Same people, many times", b:"Friendship comes from hours together. A class, a team or a weekly coffee does the work for you."}],
  ov:{sted:"Thuy has made way too many buns.", tur:[
    {n:"(Thuy and two neighbors are chatting in the hall.)", v:[["Walk over, smile, listen a bit",2,"You're already in. Words can come later."],["Burst in with something else entirely",0,"Great energy. Wait ten seconds and it lands better."],["Walk past and regret it all night",0,"Familiar feeling. Next time, just stop for ten seconds."]]},
    {n:"Hey! We're talking about what to do this weekend.", v:[["I want to go for a walk Saturday. Anyone in?",2,"Day and plan in one sentence. Easy to answer."],["We should do something sometime!",1,"Good intentions. Add a day and it may actually happen."],["Nothing, as usual.",0,"Maybe true. Try: \"Nothing yet. What about you?\""]]},
    {n:"Saturday's tricky for me, sorry.", v:[["No stress! Sunday, or another week?",2,"You took the no calmly and left the door open."],["Okay.",1,"Perfectly fine. One more suggestion shows you meant it."],["Forget it, dumb idea.",0,"She said no to Saturday, not to you."]]}]},
  opp:["h12","h14","b13","j11","j12","j13","j14","u12","u13","u14","u15","s11"] }
];
/* Four steps per mission. A star means: show the example lines here. */
const OPPSTEG = Object.fromEntries(`
h01|Think of the first person who pops up|*Type hey, and maybe one more sentence|Hit send before you reread it|Put the phone away. The answer comes when it comes.
h02|Go to the nearest window|Take one photo. The first one is good enough.|*Pick a friend and write one line|Hit send
h03|Open a chat with someone you like|*Hold the mic and talk for ten seconds|Let go and send it without listening back|Done. They can hear it's you.
h04|Open your messages|Find one you read but never answered|*React to it|Close the app. It's not a debt anymore.
h05|Stand in front of the mirror|Look yourself in the eye and smile a bit|*Say it out loud|Once more, a little louder
h06|Find the oldest message you still want to answer|Read what they actually wrote|*Answer that, without saying sorry|Hit send
h07|Pick someone you haven't talked to in a while|*Ask what they're watching or listening to|When they answer, ask what's good about it|Put the title in a note so you remember
h08|Think of what took up most of your time this week|*Tell them about it in two sentences|Ask what they're into|If they want more, they'll ask. Then go wild.
h09|Think of something you two laughed about|*Write it down the way you remember it|Hit send|If a memory comes back, you've got a chat going
h10|Think of one thing someone did for you|Remember what happened because of it|*Say thanks and name that exact thing|Hit send
h11|Pick someone you usually text|Decide on your first sentence|*Call. Say why you're calling right away.|Say "that was all, good to hear you" when you want to hang up
h12|Pick one day and one time|Pick where to walk|*Send the invite with both|If it's a no: "No stress, another day"
h13|Find someone you've told "soon"|Open your calendar and pick one day|*Suggest that day|If it's a yes, put it in right away
h14|Open the group that fell asleep|*Write something that's easy to answer|Hit send and close the app|When the first person answers, answer them
h15|Text hey to two people you already talk to|Find your old friend in your contacts|*Write that they popped into your head|Hit send. No need to explain the gap.
b01|Put your phone away before it's your turn|Look at the person at the register|*Say hi|Pay like normal. That was it.
b02|Pay and take your bag|Look up one more time|*Say it|Walk
b03|See if someone has fewer items than you|Catch their eye|*Wave them ahead|Notice what they say back
b04|Look up from the shelf|Meet their eyes for a second|*Nod or say something short|Find your thing and move on
b05|Glance over your shoulder on the way out|Hold the door|*Say something short if you want|Walk on when they've got it
b06|Find two things on the menu you might want|*Ask what they'd pick|Listen, and feel free to ask why|Get whatever you like and say thanks
b07|Decide what you're looking for|Find staff who aren't in the middle of something|*Ask where it is|Say thanks and go there
b08|Look for something you actually like|*Say it right away, and keep it short|If they answer, ask where they got it|Turn back to the line. Done.
b09|Pick up the thing|*Ask if they've tried it|Listen to the answer|Say thanks for the tip, whatever you choose
b10|Think of what you forgot|*Say it out loud at the register|Laugh a little if they answer|Go get it, or let it go
b11|Put your phone away|Find something you're both waiting for|*Say something about it|When your coffee's ready: "Have a good one!"
b12|Pick a place where they know your face|Wait until it's quiet|*Say your name and ask theirs|Write the name in a note on your way out
b13|Look for a table with a free chair|Make eye contact before you sit|*Ask if it's free|Want to chat? Ask about something on the table. If not, just sit.
b14|Think back to what they helped you with|Ask for the manager or whoever's in charge|*Tell them in one sentence|Say bye and go
b15|Think of a book, show or movie you liked|*Say it and ask for a suggestion|Ask what they like about it|Take a photo of the book. You don't have to buy it.
j01|Take your earbuds out before you go in|Spot the first person you meet|*Say hi|Carry on to your seat
j02|Think of someone you usually just nod to|Find out their name if you're not sure|*Say hi with the name|Carry on
j03|Pack your bag|Stop in the doorway|*Say it to the whole room|Go. No need to wait for answers.
j04|Listen for something you agree with|Wait until they finish|*Say it out loud|Optional: ask them to say more
j05|Look for a free seat next to someone|*Ask, or nod at the chair|Sit down|No talking needed. Sitting there is enough.
j06|Notice that you drifted|Wait for a small pause|*Just say it|Repeat the main point in your own words
j07|Pick someone who isn't mid-task|*Ask what they're working on|Grab one word from the answer and ask about it|Say "good luck with it" when you go
j08|Look at what they made|Find one detail you like|*Say what it is and why|Let them answer. That's all you need.
j09|Write down what you're stuck on in one sentence|Pick someone who may have done it before|*Ask if they have two minutes|Say thanks, and tell them later if it worked
j10|Think of something they mentioned last time|*Ask how it went|Hear the whole answer before you speak|Write down the new thing. That's your next question.
j11|Pick a person and a day|Ask a bit before lunch, not in the middle of it|*Ask if they want to eat together|Have one question ready: "What did you do this weekend?"
j12|Write down one thing you could say|Say it early, so you don't have to dread it|*Say what you wrote|Breathe out. You don't have to say more.
j13|Pick something you both have to do|*Suggest half an hour and a place|Say what each of you will work on|When time's up, ask how it went
j14|Walk over and stand next to them|Listen for ten seconds|*Say something about the topic|When you want to go: "Catch you later!"
j15|Find the new person|*Ask how it's been so far|Ask if there's anything they're wondering about|Tell them where you sit
u01|Look up when you hear someone|*Say hi|Notice one thing, like their jacket|Keep walking
u02|Get ready before your stop|Look toward the driver|*Say thanks|Hop off
u03|Look up when they're a few steps away|Make eye contact|*Say hi|Carry on
u04|Look at the dog first, that's allowed|Look at the owner|*Say hi|Keep walking
u05|Check that the car has fully stopped|Look at the driver|*Lift a hand|Cross
u06|Stop a few steps away|*Ask what the dog is called|Ask one more thing, like how old|Say bye to both
u07|Stand where other people are waiting|*Ask if the bus has left yet|Say thanks|Optional: "Is it ever on time?"
u08|Wait until they take a break|Make eye contact|*Ask if it's free|Say thanks, or ask how much they have left
u09|Stand next to someone|Look at the sky|*Say something about the weather|Green light means the chat is over. Very handy.
u10|Look for something they've put work into|*Say what you like about it|Ask how they did it|Wish them a nice day
u11|Wait until you meet on the stairs or outside|*Say hi and where you live|Ask how long they've lived there|Write the name down when you get in
u12|Pick someone who just finished a set|*Ask if they can show you the exercise|Try once while they watch|Say thanks and let them get back to it
u13|Make eye contact first|*Ask if they want help|Wait for a yes before you touch anything|Lift together, then wish them a good day
u14|Stand by the field and watch for a bit|Wait for a break|*Ask if there's room for one more|Say your name as you walk on
u15|Look for a familiar face|*Ask if the seat is free|Ask where they're headed|Say bye when one of you gets off
s01|Hang up your jacket|Spot whoever is closest|*Say hi|Find something to drink. You're in.
s02|Turn toward the person talking|Look at them, not around the room|*Nod when you're with them|If you drift, you're allowed to ask
s03|Find the host|Think of one thing you liked|*Say thanks and mention it|Leave while it's good
s04|Pick someone who isn't mid-chat|*Say your name|Repeat the name they say|Ask how they know everyone
s05|Take the bowl|Turn to the person next to you|*Offer|Take some yourself
s06|Notice the story on the tip of your tongue|*Ask one question first|Listen to the whole answer|Now tell yours
s07|Notice that you interrupted|Stop mid-sentence|*Hand it back|Listen until they're done
s08|Wait for a small pause|*Say you forgot, and ask|Say the name out loud right away|Use it once more before you leave
s09|Pick someone you've said hi to|*Ask how they ended up here|Grab one word from the answer and ask about it|Tell them briefly how you ended up here
s10|Taste the food|Find one thing you like|*Tell whoever made it|Ask if it's a recipe or a secret
s11|Look for someone standing alone|Walk over and stand at an angle, not right in front|*Say hi and mention something in the room|If it gets slow: "I'm getting a drink, want one?"
s12|Notice who hasn't said anything|Wait for a pause|*Ask them something easy|Help if they get stuck, or let it move on
s13|Pick a small thing that went wrong|*Start with where you were|Jump straight to the disaster|Ask: "Have you ever done something like that?"
s14|Wait until they finish their sentence|*Say something nice, and that you're moving on|Say bye|Walk away without looking back
s15|Ask what they like doing|*Ask them to explain it|Ask about the part you don't get|Tell them what surprised you
`.trim().split("\n").map(l=>{const[i,...s]=l.split("|");return[i,s]}));
