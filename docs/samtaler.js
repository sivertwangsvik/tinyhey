/* Extra practice conversations, three or four per floor in VEIEN. Same shape as `ov`, plus nabo (index in NABOER) and t (title). Score 2 great, 1 fine, 0 ends the chat.
   A line in parentheses is a scene, not speech, and must be wrapped in ( ) all the way. */
const OVMER = [
/* 1 Be seen */
[
{ nabo:5, t:"Four floors with a moose", sted:"Storm the Moose is giving the elevator one more chance.", tur:[
  {n:"(The doors open. Storm breathes in to make room for you.)", v:[
    ["Hi! Room for one more?",2,"A hi and a tiny question. That's the whole entrance."],
    ["Squeeze in with a nod",1,"A nod counts as a hello. Add a quiet \"hey\" and it's complete."],
    ["Say you'll take the next one, to skip the small talk",0,"We've all waited for an empty elevator. But this one had a friendly moose in it."]]},
  {n:"The stairs and I are on a break. Which floor?", v:[
    ["Four, please. How are the stairs taking it?",2,"You answered and played along. Storm has waited years for someone to ask about the stairs."],
    ["Four, thanks.",1,"Perfectly good elevator talk. Look up while you say it and it gets warmer."],
    ["Reach past the antlers and press it yourself",0,"Quick, but Storm was offering. Letting someone push a button for you is a kind of hello."]]},
  {n:"(Silence. The elevator hums. It has been four seconds.)", v:[
    ["Let it be quiet",2,"Silence in an elevator isn't a problem. It's most of what elevators do."],
    ["\"Slow one, this elevator.\"",1,"A classic, and it works. Just know that quiet was allowed too."],
    ["Apologize for being so quiet",0,"Nobody was upset. A sorry makes the other person wonder what they missed."]]},
  {n:"This is me. If the doors agree.", v:[
    ["Good luck! See you!",2,"Short, warm, and on Storm's side against the doors."],
    ["Bye.",1,"Does the job. A smile on top is free."],
    ["Start a long story, now that it finally feels easy",0,"It does get easy right at the end! Save the story. Now you've got one for next time."]]}]},

{ nabo:28, t:"The hi that got no answer", sted:"7:40 a.m. You're going out. Night Badger is coming home.", tur:[
  {n:"(You say hi. Night Badger stares at the wall and says nothing.)", v:[
    ["Try once more, a bit louder: \"Morning!\"",2,"Lots of missed hellos are just a volume problem. One more try is plenty."],
    ["Let it go and keep walking",1,"Also fine. You said hi, and that was the job."],
    ["Decide you did something wrong and sneak out",0,"Your brain filled in the blank. At 7:40, \"half asleep\" is a better guess."]]},
  {n:"Hm? What? Oh. It's you.", v:[
    ["Long night?",2,"Two words, kind, and you checked instead of guessing."],
    ["Did I do something?",1,"Honest, and you're allowed to ask. \"Long night?\" finds out the same with less weight."],
    ["Wow. Sorry for existing.",0,"It stings to be met like that. But this is a sleepy voice, not a verdict on you."]]},
  {n:"Very long. These socks are the only thing holding me together.", v:[
    ["Great socks, though. Sleep well!",2,"You noticed the joke and let a tired badger go to bed. Kind twice."],
    ["That sounds rough.",1,"Kind. Add \"sleep well\" and they know they're free to go."],
    ["You should really fix your sleep schedule.",0,"You mean well. But tired people mostly want a kind word, and the advice can wait."]]},
  {n:"Sorry I was grumpy. That wasn't about you. That was about Tuesday.", v:[
    ["No worries. Tuesday does that to me too.",2,"You took the sorry and made it light. Now you're two against Tuesday."],
    ["It's okay!",1,"Simple and friendly. That's enough before breakfast."],
    ["It was pretty rude, actually.",0,"You can say that when someone keeps doing it. This one had an explanation and a sorry."]]}]},

{ nabo:29, t:"Someone says something nice", sted:"Imran has dressed up to get the mail. Bow tie and all.", tur:[
  {n:"(Imran looks up from the mailbox, straight at you.)", v:[
    ["Hey, Imran!",2,"A name makes a small hi feel big. Costs nothing."],
    ["Smile and nod",1,"Clear and friendly. A \"hey\" on top makes it hard to miss."],
    ["Search your bag for keys you don't need yet",0,"The famous key trick. It works, but Imran will think you didn't see the bow tie."]]},
  {n:"Good evening! That is a truly great jacket.", v:[
    ["Thank you! That made my day.",2,"You just took it. That's the nicest thing you can do with a compliment."],
    ["Oh, thanks. Yours too!",1,"Kind reflex. You're also allowed to just keep it. It was for you."],
    ["This? It's ancient. It was on sale.",0,"So many of us do this. But Imran gave you something nice, and it got handed back."]]},
  {n:"That green is doing great work in this hallway. I had to say it.", v:[
    ["I never know what to say to that, but thank you!",2,"You said it like it is. Nobody is waiting for a smooth answer."],
    ["Haha, thanks.",1,"Totally fine. A laugh is a real reply."],
    ["Are you making fun of me?",0,"Makes sense if people have done that before. Here, a plain \"thanks\" is safe to try."]]},
  {n:"Well, the mail won't fetch itself. Enjoy your evening!", v:[
    ["You too! And that bow tie is excellent.",2,"You noticed something Imran chose. That one will be remembered."],
    ["You too!",1,"Friendly and finished. Some goodbyes only need two words."],
    ["Hurry inside before it gets awkward",0,"It wasn't awkward yet! \"You too!\" takes one second, and then you're free."]]}]},

{ nabo:32, t:"Week two, same place", sted:"Your second Thursday at game night. Zofia is by the window, holding an umbrella.", tur:[
  {n:"(She looks up. You're fairly sure you saw her here last week.)", v:[
    ["\"Hey! You were here last week too, right?\"",2,"You remembered a face. That's how strangers turn into regulars."],
    ["Nod and sit down nearby",1,"A nod counts. Sitting close enough to talk does half the work."],
    ["Act like you've never seen her before",0,"She may be wondering if you remember her. You do. You're allowed to let it show."]]},
  {n:"I remember you! I lost four games last week. Tonight I'm going for five.", v:[
    ["Can I lose with you?",2,"A joke and a question in one. That's a seat at the table."],
    ["Ha, good luck with that.",1,"Friendly. Add \"can I join?\" and you won't be watching from the side."],
    ["Explain what she should have done differently",0,"You could be right. She came for company, though, not a review."]]},
  {n:"Sit! I'm Zofia. I think I told you last time.", v:[
    ["You did, and it fell right out of my head. Zofia. I'll keep it this time.",2,"Honest, and you got to say the name out loud. No harm done."],
    ["Hi, Zofia!",1,"Simple and right. Say your own name too, so she gets the same chance."],
    ["Laugh, and hope she never finds out you forgot",0,"She just handed you the name for free. Take it."]]},
  {n:"(It's nine. You're tired, and they're setting up another game.)", v:[
    ["\"I'm heading home. See you next Thursday!\"",2,"Short exit, and she knows you're coming back. Next week just got easier."],
    ["\"Bye! That was fun.\"",1,"Warm and done. Mention next week if you'd like someone to save you a chair."],
    ["Slip out while nobody's looking",0,"It works, but then nobody knows you had a good time. A wave from the door is plenty."]]}]}
],
/* 2 Go first */
[
{ nabo:36, t:"Waiting for the same bus", sted:"The bus stop. Tekle is standing there with both eyes shut.", tur:[
  {n:"(Tekle is very clearly not looking for the bus.)", v:[
    ["Hi! Has the bus been here yet?",2,"You both want the same bus. That's all the reason you need."],
    ["Buses, huh.",1,"Odd and charming. Turn it into a question and it's easier to answer."],
    ["Polish your opening line until it's perfect",0,"The perfect line always misses the bus. \"Has it been here yet?\" is good enough."]]},
  {n:"No idea. I'm practicing waiting without looking. Day nine.", v:[
    ["How's day nine going?",2,"You picked up the best part and asked. Tekle has been hoping someone would."],
    ["Haha, okay!",1,"Friendly. \"Day nine\" was sitting right there, though, begging for a question."],
    ["You know there's an app for that, right?",0,"Useful, but it pops the balloon. Tekle has a project. Ask about the project."]]},
  {n:"It's hard. A truck came by earlier and I nearly peeked.", v:[
    ["I'd never manage. I check every ten seconds.",2,"One small thing about you, still on topic. Now you're in it together."],
    ["Stay strong!",1,"Warm and quick. Good for when the bus is close."],
    ["Speaking of trucks, let me tell you about my uncle's.",0,"Trucks were only a detail here. Answer Tekle first, then your uncle gets a turn."]]},
  {n:"Do you see it? Don't tell me. Actually, tell me.", v:[
    ["Do you want the truth or a hint?",2,"You're playing along, and that's half of all good chats."],
    ["Yes, it's coming.",1,"Helpful! Tekle did ask. Day ten starts tomorrow."],
    ["Say \"yeah\", because you missed the question",0,"It happens all the time. \"Sorry, what was that?\" beats guessing."]]}]},

{ nabo:39, t:"Phoning to move an appointment", sted:"You're calling the hair salon. Marit answers the phone there.", tur:[
  {n:"Salon, this is Marit! They don't let me near the scissors, but I do phones.", v:[
    ["Hi! I'd like to move my appointment on Thursday.",2,"Why you're calling, in the very first sentence. Now Marit does the rest."],
    ["Hi, sorry to bother you, it's about an appointment.",1,"Gets you there. You're not a bother, though. The phone is Marit's whole job."],
    ["Hang up, and plan to just not show up",0,"Phones are a lot. But then Thursday sits in your stomach all week. This takes a minute."]]},
  {n:"Sure! What's the name, what time was it, and when can you come instead?", v:[
    ["That was three things! The name first.",2,"Three questions at once is a lot for anyone. Taking them one by one is smart."],
    ["Um, any time, really.",1,"Polite, but now Marit has to guess. Name one day and it goes faster."],
    ["Explain from the start why Thursday won't work",0,"You don't owe anyone the reason. They move appointments all day. Name and day will do."]]},
  {n:"I've got Tuesday 2:15, Wednesday 4:40 or Friday at nine. Sharp. Well, sharpish.", v:[
    ["Can you say those again? I'm writing them down.",2,"Numbers fall out of most heads. Asking again is how you end up there on the right day."],
    ["Wednesday, I think?",1,"Decision made! Say the time as well, so you both have the same one."],
    ["\"Perfect, thanks!\" though you caught none of it",0,"It feels polite, but now you have a secret appointment. Ask one more time."]]},
  {n:"Wednesday 4:40 it is. Anything else?", v:[
    ["Wednesday 4:40. That's all, thank you!",2,"You said it back. Now it's in the book and a little bit in your head."],
    ["No, that's it. Bye!",1,"Done and polite. Put it in your phone before you put the phone away."],
    ["Say sorry for the trouble three more times",0,"One thanks covers it. You moved an appointment, not a house."]]}]},

{ nabo:25, t:"The name you really should know", sted:"The laundry room. You've said hi to this neighbor for a year.", tur:[
  {n:"(You know the face. You know the socks. The name is gone.)", v:[
    ["Hey! I'm sorry, your name fell out of my head. What was it?",2,"One brave sentence, and you never have to dodge it again."],
    ["\"Hey, you!\" with a big smile",1,"Friendly, and it buys time. But asking is easier today than in another year."],
    ["Study your phone so you don't need a name",0,"Very understandable. But then one missing word costs you a nice chat."]]},
  {n:"Nasra! Don't worry. I collect words, so I know they escape.", v:[
    ["Nasra. Nasra. Okay, it's staying this time.",2,"Saying it out loud helps it stick. And Nasra can tell it matters to you."],
    ["Right, of course!",1,"Fine. Say the name back too, and it has a better chance of staying."],
    ["I'm the worst. I'm so bad at this. I'm awful.",0,"Nasra already let it go. If you keep going, they have to start cheering you up."]]},
  {n:"This week's word is \"spatula\". It's winning by a lot.", v:[
    ["What came second?",2,"Three words, and you're in the middle of the best topic in the building."],
    ["Good word.",1,"It is! Ask how it won, and Nasra will happily walk you through the season."],
    ["Why would anyone collect words?",0,"You may just be curious, but it can sound like a no. Try \"how did that start?\""]]},
  {n:"\"Wobble\". It's a tough league. Do you have one for me? I take donations.", v:[
    ["\"Noodle\". Take good care of it.",2,"First word that showed up, no overthinking. Exactly how the game works."],
    ["Can I get back to you on that?",1,"Sure! And now you have a reason to say hi next time. Write it down."],
    ["Nah, I'm not really a word person.",0,"Nasra held a door open there. Any word will do. \"Sock\" is right in front of you."]]}]},

{ nabo:46, t:"A group that's already talking", sted:"The backyard. Goran and two others are standing around a grill.", tur:[
  {n:"(They're laughing about something. You have a hot dog and no plan.)", v:[
    ["\"Hey! Is there room on the grill?\"",2,"One question, and a reason to stay. Now you're standing there with everyone else."],
    ["Walk over, stand there, and listen for a minute",1,"Works more often than you'd think. Add a word when there's a gap."],
    ["Stand by the fence and look busy with your phone",0,"We've all rented that spot by the fence. But the phone says \"not now\", even when you don't mean it."]]},
  {n:"...and that was in March! I was only going to look!", v:[
    ["Wait, look at what?",2,"Coming in halfway is normal. Asking is how you catch up."],
    ["Laugh along with the others",1,"Laughing together counts. Ask afterwards, and you get the story too."],
    ["Start on a different story right away",0,"Your story can wait two minutes. Let him land this one first."]]},
  {n:"At the apartment! Now I live here, and I own four chairs. Who are you, by the way?", v:[
    ["I'm on the second floor. I own one chair.",2,"Short, and in the same tone as his. Now you're part of the chair thing."],
    ["Just a neighbor.",1,"True. Add your name, and you're not \"just\" anything."],
    ["Tell them everything since kindergarten",0,"They asked who you are, not for the box set. The rest can come later."]]},
  {n:"Welcome to the grill, then! You can have one of my chairs. Mustard?", v:[
    ["Yes to both!",2,"An easy yes to a small offer. Now you have a reason to come back."],
    ["Just the mustard, thanks.",1,"Perfectly good. The chair will be there next time."],
    ["No, no, I couldn't possibly",0,"He's trying to get rid of a chair. You'd be helping."]]}]}
],
/* 3 Keep it going */
[
{ nabo:24, t:"The story with nine guys in it", sted:"Leif Arne has stopped you by the front door.", tur:[
  {n:"So I know a guy, Terje, who knows the guy who painted this hallway. Now, the brother...", v:[
    ["Hang on. Whose brother?",2,"Asking early keeps you in the story. It also shows you want to be in it."],
    ["Oh, wow.",1,"Shows you're there. A small question now makes it easier to keep listening."],
    ["I know a guy too! This one time...",0,"You found a match, and that's fun. Let the brother finish first, then you're up."]]},
  {n:"(You've been thinking about noodles for a while. Leif Arne is waiting for an answer.)", v:[
    ["I lost the thread. Can you take that last bit again?",2,"Honest and quick. It says you actually want to hear it."],
    ["Sorry, what was the question?",1,"Works well. Mention the last thing you did catch, and it's easy to pick up from there."],
    ["\"Ha, yeah, totally!\"",0,"Everyone has done it. But if the question was \"can you dog-sit nine dogs\", you said yes."]]},
  {n:"No problem! I asked if you've ever met someone with eleven ladders.", v:[
    ["Eleven? What are they all for?",2,"And you're back, right at the good part. Nobody remembers the noodles."],
    ["No, never.",1,"True and fine. But eleven ladders! One question and you're all the way back in."],
    ["Is this going to take long?",0,"Fair to wonder, just a bit sharp. \"I've got five minutes, go!\" says it kindly."]]},
  {n:"Ah. For that, I have to go back to 1987. Got half an hour?", v:[
    ["Not today, but save me the ladders for next time.",2,"Clear no to today, warm yes to the story. Leif Arne walks off happy."],
    ["I sort of have to go, I think.",1,"Good that you said it. Drop the \"sort of\" and you both know you're leaving."],
    ["\"Sure!\", though you're already late",0,"You're being nice, but you'd be listening to the clock. A kind no is better company."]]}]},

{ nabo:21, t:"You cut in. Now what?", sted:"Yusuf is on the stairs with a book, starting on the last page.", tur:[
  {n:"I always begin at the end. So in this one, it turns out the gardener...", v:[
    ["Wait for it",2,"One breath of nothing, and Yusuf gets to land it. Harder than it looks."],
    ["Mhm?",1,"Little sounds are good company for a story. They say \"keep going\"."],
    ["...did it! It's always the gardener!",0,"Quick brain! But Yusuf was two words from the good part. Hold it for one breath."]]},
  {n:"(A minute later you cut in anyway. It just came out. Yusuf stops.)", v:[
    ["Oops, I cut you off. You were at the greenhouse?",2,"You caught it, fixed it and found the place for them. Five seconds, all good."],
    ["Sorry, go on.",1,"Good save. Say where they were, and it's easier to pick up again."],
    ["Finish your point, since you've already started",0,"It feels like it'll vanish if you stop. Keep one word of it, and give the turn back."]]},
  {n:"Thanks. So the gardener is innocent. I acted very surprised.", v:[
    ["How surprised? Show me.",2,"You're right there in Yusuf's story. That's what listening looks like from outside."],
    ["Nice, I like a twist.",1,"Friendly. Ask one thing more and you'll get the whole performance."],
    ["I'm so sorry about before, I always do that, it's awful.",0,"The \"oops\" was enough. Yusuf is back in the greenhouse, and you're welcome there too."]]},
  {n:"Like this: \"The GARDENER?\" What were you going to say before, by the way?", v:[
    ["It's gone. But it was brilliant.",2,"Lost thoughts are allowed. You said so with a smile, and nobody has to go digging."],
    ["Just that I always suspect the gardener.",1,"There it is, and it survived the wait. Good thing you handed the turn back."],
    ["Nothing. Forget it.",0,"Yusuf asked because they want to know. A small answer beats a closed door."]]}]},

{ nabo:26, t:"When someone is sad", sted:"Duc is standing in the stairwell with an empty fishbowl.", tur:[
  {n:"Whale died on Sunday. Our goldfish. We aimed high with the name.", v:[
    ["Oh no, I'm sorry. How are you doing?",2,"Simple words are the right ones here. And you asked about Duc."],
    ["Oh no. Poor Whale.",1,"Warm. Ask how Duc is doing too, and there's room for more."],
    ["At least it was just a goldfish.",0,"You're trying to make it hurt less. For Duc it was Whale. \"I'm sorry\" is enough."]]},
  {n:"It's silly, but the kitchen is so quiet now.", v:[
    ["It's not silly. What was Whale like?",2,"Now Duc gets to talk about Whale, and not only about losing Whale."],
    ["Yeah, I get that.",1,"Good to hear when you feel silly. One question about Whale would open it up."],
    ["You could get a new one this weekend?",0,"A kind thought, and maybe later. Right now Duc wants company more than a solution."]]},
  {n:"Grumpy. Only came out for peas. Stared at the fridge a lot.", v:[
    ["Ha! I think I'd have liked Whale.",2,"Duc made a small joke, and you met it. Sad and funny can share a stairwell."],
    ["Peas?",1,"One word, said back. Duc can go on or let it be."],
    ["When my hamster died, it was even worse.",0,"You want to show you understand, but it became a contest. Stay with Whale a bit longer."]]},
  {n:"(It goes quiet. Duc looks down into the bowl.)", v:[
    ["Stay, and say nothing for a bit",2,"You didn't run and you didn't fix it. Sometimes that's all anyone wants."],
    ["\"Want some company for a while?\"",1,"Sweet, and you asked first. The quiet would have been okay too."],
    ["Fill the silence with goldfish facts",0,"Silence can itch. But this is Duc's pause, not a hole you have to fill."]]}]}
],
/* 4 Share a little */
[
{ nabo:41, t:"Everyone has seen it but you", sted:"The stairwell group chat: 64 new messages about one movie.", tur:[
  {n:"THE ENDING!!! And I laughed so hard at the ads. Who else has seen it??", v:[
    ["Not me yet! Is it good? No spoilers.",2,"Not having seen it is also something to say. And you got yourself a way in."],
    ["React with a laughing face",1,"Shows you're there. Add one line and you're part of it."],
    ["\"So good!\" (You haven't seen it.)",0,"Wanting to join in is normal. But the next message is \"what was your favorite part?\""]]},
  {n:"GO. Bring a person who can handle volume.", v:[
    ["I cry at cartoons. Will I survive this?",2,"One small, true thing about you, and a question. That's sharing, and it took one line."],
    ["Okay, noted!",1,"Good. Say who you'd bring or what you usually watch, and they've got something to ask."],
    ["You could've asked me to come.",0,"Being left out hurts, and you can say so. It goes better with one person than in a group."]]},
  {n:"(Now it's all inside jokes from the movie. You get none of them.)", v:[
    ["Put the phone down and check back later",2,"The jokes are about the movie, not about you. There'll be a new topic by dinner."],
    ["\"I understood none of that. Carry on.\"",1,"Honest and funny. Once is perfect, then let them have their thing."],
    ["Leave the group, since nobody wants you there",0,"The feeling is real, but the conclusion is quick. Mute it tonight and look tomorrow."]]},
  {n:"New topic! What is everyone watching? I need something for tonight.", v:[
    ["A show about people fixing old boats. It's weirdly great.",2,"One thing, and why you like it. Now somebody can ask about boats."],
    ["Too many things to list!",1,"True for lots of us. Pick just one, and it's easier to answer you."],
    ["Write a long answer, delete it, send nothing",0,"The draft was probably good. One title is enough. Hit send before the committee in your head meets."]]}]},

{ nabo:11, t:"You've been talking for a while", sted:"Ingeborg's kitchen. The parrot is half asleep.", tur:[
  {n:"So, what have you been up to? The parrot is asking too, I think.", v:[
    ["I've started baking bread. It's very flat. You?",2,"A thing, a flaw, a question. Lovely start."],
    ["Oh, a bit of this and that.",1,"Easy to say, hard to answer. Pick one \"this\" and Ingeborg has something to ask about."],
    ["Start with when you were seven, for context",0,"The backstory is tempting! Begin with today. If they want more, they'll ask."]]},
  {n:"(You got going about bread. That was six minutes ago. Ingeborg's tea is cold.)", v:[
    ["Whoa, I got carried away! What's new with you?",2,"You noticed, laughed and passed the ball. That's all it takes to make it even."],
    ["\"Anyway. That's bread.\"",1,"Good landing. Put a question after it, and Ingeborg gets a turn."],
    ["Talk faster, so you can get to the end",0,"It's hard to stop when you're almost there. The short version and a question works better."]]},
  {n:"Oh, I liked it, you lit up! Me, I'm teaching the parrot to say hello.", v:[
    ["What does it say instead?",2,"You guessed there was a story, and you left room for it."],
    ["That's cute.",1,"Kind. Ask how the lessons are going too. With a parrot, there's always news."],
    ["That's just like sourdough, actually.",0,"Your brain built a bridge back to bread. Impressive. Give the parrot two minutes first."]]},
  {n:"\"The moon has no pockets.\" I get about half.", v:[
    ["I'm going to think about that all night.",2,"You enjoyed it out loud. That beats a clever answer, and the parrot takes it as praise."],
    ["Haha, what?",1,"Honest reaction, and Ingeborg gets to laugh with you."],
    ["Parrots only repeat things, you know.",0,"You know things, and that's great. But this was a funny moment. Facts can come second."]]},
  {n:"Same time next week? The parrot has more to say.", v:[
    ["Yes! I'll bring bread. Flat bread.",2,"You said yes and made it yours. Put it in your phone before you're down the stairs."],
    ["Maybe, I'll have to see.",1,"Honest, if you're not sure. Text when you know, so nobody has to wonder. Least of all the parrot."],
    ["Are you sure? I talked so much today.",0,"Ingeborg just asked you back. That is the answer to what you're worried about."]]}]},

{ nabo:6, t:"How are you, really?", sted:"Fatima is on the bench, knitting something close to a tent.", tur:[
  {n:"Sit, sit. There's room under the sock. How are you?", v:[
    ["Bit of a rough week, to be honest.",2,"True, and small. Fatima can ask more or just move the yarn over."],
    ["Fine, thanks. You?",1,"Always allowed. You choose who gets the longer version."],
    ["Tell everything that has gone wrong since August",0,"You may really need to get it out. Start with one thing, and see if there's time for more."]]},
  {n:"Rough how? You don't have to say.", v:[
    ["I forgot a deadline, and I feel dumb about it.",2,"What happened and how it feels, in one line. That's easy to be kind to."],
    ["Just tired, I think.",1,"That's real too. And you get to stop there."],
    ["Never mind, it's nothing.",0,"Fatima did mean it. \"I'd rather not get into it\" is just as short, and it's true."]]},
  {n:"I once knitted a sweater with three arms. Do you want advice, or just an ear?", v:[
    ["Just an ear, please.",2,"You know what you need, and you said it. That helps the one who's trying to help."],
    ["I don't know. Maybe both?",1,"Good enough! You can work it out along the way."],
    ["You don't have to. Others have it worse.",0,"That's considerate, but it's not a contest. Fatima offered, and you're allowed to say yes."]]},
  {n:"(You tell the deadline story. Fatima nods and knits a whole row.)", v:[
    ["Thanks, that helped. What about you, how's your week?",2,"You got some room, and now you're giving some. That's how two people get closer."],
    ["Thanks for listening.",1,"Warm and plenty. You can ask about Fatima's week another day."],
    ["Sorry for dumping all this on you.",0,"You shared one thing, and they asked. \"Thanks\" fits better here than \"sorry\"."]]}]}
],
/* 5 Exit and reconnect */
[
{ nabo:30, t:"The text from 11 days ago", sted:"Synnøve texted 11 days ago. You read it, smiled, and forgot.", tur:[
  {n:"Found a new bench for my map! View of a very angry duck. Want to see it?", v:[
    ["Yes! Is the duck still angry?",2,"Straight to what they wrote. Nobody asked for a report on the 11 days."],
    ["I'm so late, sorry! I'd love to see the bench.",1,"Warm, and you got the yes in. One short sorry is plenty."],
    ["Skip it. Eleven days is too late.",0,"It feels that way. But an 11-day-old bench is still a bench, and a late text is still nice."]]},
  {n:"You're alive! And yes, furious. I figured you weren't interested.", v:[
    ["I was! I read it, got happy, and forgot to answer.",2,"The true version, and a good one. Now Synnøve knows it wasn't about them."],
    ["No no, I am!",1,"Clears it up. Add \"I just forgot to answer\" and there's nothing left to wonder about."],
    ["You could've sent me a reminder.",0,"Maybe, but now it sounds like it was their fault. Just say you'd like to come."]]},
  {n:"Ha, I know that one. So, when?", v:[
    ["Thursday at five?",2,"Three words and it's a plan. The duck has been informed."],
    ["Sometime this week, maybe?",1,"Getting closer. A day and a time saves you both another 11 days."],
    ["I'll check and get back to you!",0,"You mean it. But this is how the last 11 days started. Pick a day while you're here."]]},
  {n:"Thursday at five. If you don't show, I'll have to talk to the duck.", v:[
    ["Deal. Alarm is set. Poke me if I go quiet, I won't mind.",2,"You made it easy to reach you. That beats promising never to forget anything."],
    ["Great, see you there!",1,"Nice. Set an alarm in the same minute, and you've done your future self a favor."],
    ["I'll probably forget, I always do.",0,"Might be a joke, but it can sound like you don't care. \"I'm setting an alarm\" says more."]]}]},

{ nabo:27, t:"Leaving a party", sted:"Ragnhild's party. It's nobody's birthday, but there is cake.", tur:[
  {n:"(It's loud, your head is full, and you'd like to go home.)", v:[
    ["Find Ragnhild and say bye",2,"You noticed in time. Leaving while it's nice makes it easier to come next time."],
    ["Get five minutes of air first",1,"Smart. Sometimes that's all you needed. If not, going home is still fine."],
    ["Stay two more hours, so nobody thinks you're boring",0,"People remember that you came. Exactly when you left is mostly a blur by morning."]]},
  {n:"There you are! Have you tried the cake? It's very real.", v:[
    ["It was so good. I'm heading home now, thanks for having me!",2,"Something nice, that you're going, and thanks. The whole recipe in one breath."],
    ["Yes! I think I have to go soon.",1,"Good start. \"I'm going now\" is easier for both of you than \"soon\"."],
    ["Say that someone is waiting for you outside",0,"You don't need a cover story. \"I'm done for today\" is a perfectly good reason."]]},
  {n:"Already? But the quiz is about to start!", v:[
    ["Tempting! But I'm out of battery. Tell me who wins!",2,"You kept your no, and Ragnhild got a reason to text you."],
    ["Yeah, sorry. Next time!",1,"Clear and friendly. You don't have to be sorry, though. It's a quiz, not a court date."],
    ["Oh. Okay, then I'll stay.",0,"Ragnhild was being nice, not giving orders. You can skip a quiz and still be liked."]]},
  {n:"It'll be me. I wrote the questions. Take some cake with you!", v:[
    ["Yes, please! Bye!",2,"Cake in hand, out the door. A flawless exit."],
    ["No, I'm good. Thanks, bye!",1,"Fine too. No to cake is a full sentence, however rare."],
    ["Stand in the doorway and chat for 25 more minutes",0,"The long doorway goodbye gets us all. You've said bye, so let your feet join in."]]},
  {n:"(The next morning.)", v:[
    ["Text: \"Thanks for yesterday! Did you win?\"",2,"Ten seconds, and Ragnhild knows you had a good time. That's how you get asked again."],
    ["Think \"that was nice\" and get on with your day",1,"Good way to wake up. Ragnhild would like to hear it too, if you've got ten seconds."],
    ["Go through everything you said, looking for mistakes",0,"Brains love a replay. The other guests are most likely busy replaying themselves."]]}]},

{ nabo:17, t:"You forgot you had plans", sted:"Jonas is at your door in a bike helmet, out of breath.", tur:[
  {n:"Hey. I waited by the lake for 40 minutes. It was a tailwind day and everything.", v:[
    ["I forgot. I'm really sorry you stood there waiting.",2,"Short, true, and about Jonas. That's what a good sorry is made of."],
    ["Oh no! I'm so sorry!",1,"Good start. Say what you're sorry for, and it lands even better."],
    ["I've had such a crazy week, you have no idea.",0,"Probably true. But Jonas was the one waiting, so start there. The reason can come after."]]},
  {n:"I was kind of annoyed, honestly.", v:[
    ["Yeah, I would be too.",2,"You let it be true without defending yourself. Now it can get smaller."],
    ["I know. Sorry again.",1,"Good. And now you can stop. Two sorries is enough for one bike ride."],
    ["I'm a terrible friend. I ruin everything.",0,"It's an awful feeling. But now Jonas has to comfort you. You forgot one plan, that's all."]]},
  {n:"Okay. Thanks. Did you even want to go?", v:[
    ["Yes! I forgot the day, not you.",2,"That's the part that hurts most, and you cleared it up."],
    ["Of course I did.",1,"Good to hear. Say what you were looking forward to, and it's easier to believe."],
    ["Sure, but it was only a bike ride.",0,"You want to make it smaller. For Jonas it was the plan for the whole day."]]},
  {n:"Good. I still have two sandwiches. They've seen things.", v:[
    ["Try again Sunday? I'll put it in my phone while you watch.",2,"A new day, and something that helps you remember. Better than a big promise."],
    ["I'll make it up to you somehow!",1,"Kind. Turn \"somehow\" into a day and a thing, and it's a plan."],
    ["I promise I'll never forget anything again.",0,"You mean it, but nobody can keep that one. An alarm is a better promise."]]}]},

{ nabo:31, t:"An old friend, out of nowhere", sted:"Mohamed. You were always together. Then came four years of nothing.", tur:[
  {n:"(You're holding your phone. His name is still in there.)", v:[
    ["\"Hey, you popped into my head. How are you?\"",2,"One line, no big reason. Tip: text someone easy first, so your thumbs are warm."],
    ["Put a heart on an old photo of his",1,"A soft knock on the door. A few words make it easier for him to open."],
    ["Write nine paragraphs about why you disappeared",0,"He'd have to read all that before he could say hi. Hi comes first."]]},
  {n:"WOW, is this really you? I just found a key in the attic!", v:[
    ["It's me! What does the key open?",2,"Straight to the fun part. Four years just got a lot shorter."],
    ["Yeah, it's me. Long time!",1,"True and friendly. Ask about the key, and you're off."],
    ["I'm so sorry, I'm the worst friend ever",0,"Now he has to cheer you up. He wanted to talk about a key."]]},
  {n:"I've tried the key in every door in the building. Nothing! Where have you been all this time?", v:[
    ["Life got loud, and I got bad at texting. I've missed this.",2,"True, short, and no court case. That's enough explaining."],
    ["Oh, you know. Here and there.",1,"Light, and it works. One real detail gives him something to hold on to."],
    ["Well, you didn't text either!",0,"Maybe so. But he wasn't keeping score, and now it sounds like someone is."]]},
  {n:"Same here, honestly. We should do something!", v:[
    ["Saturday? I'll bring a lock, just in case.",2,"\"Should\" just became Saturday. That was the hard part."],
    ["Yes! Soon, for sure.",1,"Soon is sweet, but it isn't in any calendar. Name a day."],
    ["Put the phone down and reply in four more years",0,"It happens to good people. Send a thumbs up now, and suggest a day tonight."]]}]}
],
/* 6 Take up space */
[
{ nabo:10, t:"Saying no without a speech", sted:"Harpreet is stuck on the stairs. So is the sofa.", tur:[
  {n:"Perfect timing! Can you help me get this up on Saturday? All day, probably.", v:[
    ["I can't on Saturday. I'm rooting for you, though!",2,"A clear no with a warm ending. Harpreet can go straight to asking someone else."],
    ["Can I let you know tonight?",1,"Smart if yes tends to fly out by itself. Set an alarm, so you do answer."],
    ["\"Sure!\" while your stomach says no",0,"The yes got out before you'd checked. \"Let me get back to you\" buys you time."]]},
  {n:"Are you sure? The sofa does most of the work.", v:[
    ["I'm sure. I'm saving that day for doing nothing.",2,"Rest is a real reason, and you didn't dress it up."],
    ["Yeah, I'm sure. Sorry!",1,"You held on to it, well done. The sorry is optional."],
    ["Well... okay, if you can't find anyone else.",0,"Half a yes is hard to plan with, for both of you. A clear no is kinder."]]},
  {n:"Fair enough. We have time, the sofa and I.", v:[
    ["Hope it goes well!",2,"The no has landed, and you can leave it there. That's a skill."],
    ["I could do half an hour on Sunday?",1,"Generous! Just check that you want to, and that it isn't only guilt talking."],
    ["Give four more reasons why you can't",0,"Harpreet already said fair enough. No more evidence needed, the case is closed."]]},
  {n:"You and I are good, by the way. The sofa is another matter.", v:[
    ["Glad to hear it. Say hi to the sofa.",2,"You took it at face value and kept it light. Friendship: fine. Sofa: unclear."],
    ["Phew. Good.",1,"Honest, and a bit funny. Lots of people feel exactly that after a no."],
    ["Are you sure you're not mad? Like, really sure?",0,"It's an easy worry to have. But Harpreet just told you, without being asked."]]}]},

{ nabo:18, t:"Asking to hang out again", sted:"Last week you and Samira looked at clouds. It was nice.", tur:[
  {n:"(You'd like to do it again. Neither of you has texted since.)", v:[
    ["\"Last week was fun. More clouds on Sunday?\"",2,"It was nice, here's a day. Easy to say yes to, easy to say no to."],
    ["Send Samira a photo of a good cloud",1,"Lovely hello. Add a day, and it turns into a plan."],
    ["Wait for Samira to ask, so you don't seem needy",0,"Samira may be sitting there thinking the same. Someone has to go first."]]},
  {n:"I'd love to! But Sunday I'm painting a big gray one. It's sitting still for once.", v:[
    ["Tuesday after five, then?",2,"You heard \"I'd love to\" and gave it a new day. That's all it needed."],
    ["No stress, another time!",1,"Relaxed and kind. Name a day too, or \"another time\" tends to wander off."],
    ["Oh. Okay, I get it.",0,"It sounds like you heard \"no, never\". Samira said \"I'd love to\". Go with that part."]]},
  {n:"Tuesday works! Can Kacper come too? There'll be some standing on one foot.", v:[
    ["Sure! Which foot?",2,"Room for one more, and a good question. This group is going places."],
    ["Yeah, that's fine.",1,"Good. If you'd rather be just the two of you, that's also okay to say."],
    ["So it's boring with just me?",0,"That thought comes fast. But people mostly bring friends to things they look forward to."]]},
  {n:"The left. What if the sky is totally blue, though? Then we have nothing to look at.", v:[
    ["Then we'll complain about it together.",2,"The clouds were never the main thing. You're saying the plan holds either way."],
    ["Then we'll find something else to do.",1,"Solid backup. Say what, like a walk or a snack, and the sky can do as it pleases."],
    ["Maybe we should just drop it, then?",0,"Samira is worried about the sky, not looking for a way out. Keep the plan."]]}]},

{ nabo:35, t:"Getting a word in", sted:"Neighbor meeting about the backyard. Everyone talks at once.", tur:[
  {n:"So we carry the old bench out, in one trip, and then...", v:[
    ["Raise a hand and wait for a gap",2,"Now they know you want in, and your idea doesn't crash into anyone's sentence."],
    ["Write down your idea so you don't lose it",1,"Great trick, now you can listen in peace. Just say it before the meeting is over."],
    ["Say it right now, before it disappears",0,"That rush is real. One word on your hand, and the idea will still be there in a minute."]]},
  {n:"I see four hands. Three are mine. Yes, you there?", v:[
    ["What if we keep the bench and paint it?",2,"One sentence, right on topic. You don't need more than that to take up space."],
    ["This may be dumb, but could we keep the bench?",1,"Good idea! It doesn't need a warning label in front."],
    ["Oh, it was nothing. Someone else can go.",0,"The nerves got there first. But it was your turn, and one short sentence is plenty."]]},
  {n:"(Someone talks right over you. Now it's all about gravel.)", v:[
    ["\"I wasn't quite done. Keep the bench, and paint it.\"",2,"Calm and clear. You're allowed to finish your sentence, even near gravel."],
    ["Tell Åttar about it after the meeting",1,"Works well, and one person is easier than ten. Your idea still gets out."],
    ["Go quiet, and never come to a meeting again",0,"Being talked over stings, and it wasn't okay. Your idea was still good. Try once more."]]},
  {n:"Paint it! I like that. I can hold eight brushes. Who's in?", v:[
    ["Me. Saturday at noon?",2,"You went from idea to plan in four words."],
    ["I can help, if you need someone.",1,"Kind. Eight arms may not need you, but they'd like you there. Just say \"I'm in\"."],
    ["Promise to do the whole thing by yourself",0,"The spark is great! But Åttar just offered eight arms. Share the job."]]}]},

{ nabo:45, t:"Maybe isn't no", sted:"You've asked Anjali to come along to the flea market on Sunday.", tur:[
  {n:"Ooh, maybe! It depends on the waffles.", v:[
    ["I'm going at noon either way. Jump in if you can.",2,"Your plan stands, and she gets an open door. Nobody has to wait for anybody."],
    ["Cool, let me know!",1,"Relaxed. Give her a time too, so there's something to say yes to."],
    ["Never mind, forget it.",0,"She said maybe, and it landed as no. Let maybe be maybe."]]},
  {n:"(Saturday evening. She hasn't said anything.)", v:[
    ["\"Flea market tomorrow at noon. Still up for it?\"",2,"One reminder is a favor. Some people keep their plans in the waffle iron."],
    ["\"Are you coming tomorrow or not?\"",1,"Clear, at least. A softer start makes it easier for her to say yes."],
    ["Send five question marks",0,"Waiting is itchy, no doubt. One kind line does more than five of those."]]},
  {n:"Oh no, I thought it was next Sunday! There's batter everywhere.", v:[
    ["Ha! Next Sunday, then?",2,"You took it as a mix-up, which it was. New day, same plan."],
    ["No stress. Enjoy the batter!",1,"Kind. If you still want her along, throw in a new day."],
    ["You always do this.",0,"It stung, and that's fair. But she mixed up the days. She didn't turn you down."]]},
  {n:"Next Sunday. I'm writing it on my hand. Are you still going tomorrow?", v:[
    ["I am. I'll send you a photo of the weirdest thing there.",2,"You go anyway, and she gets a piece of it. Good Sunday, for both of you."],
    ["Maybe. I'll see how I feel.",1,"Totally allowed. And now you know what her maybe meant, too."],
    ["No, there's no point without you",0,"Flattering, but a lot to put on one waffle maker. The flea market is yours too."]]}]}
]
];

/* Thoughts that show up before, during and after social things. tanke = the thought, snu = a likelier reading, prov = one tiny thing to do */
const TANKER = [
/* before */
{tanke:"They'll notice I'm nervous right away.", snu:"They may be busy hoping you won't notice that they are. Nerves tend to feel louder than they look.", prov:"Find one thing in the room to be curious about."},
{tanke:"I have nothing interesting to say.", snu:"You don't have to bring a show. People tend to like the one who asks one more question.", prov:"Have one ready: \"What's been the best part of your week?\""},
{tanke:"It's been two years. It would be weird to text now.", snu:"Lots of people feel that way about old friends. Hearing from someone who thought of you is rarely bad.", prov:"Send: \"I just thought of you. How are you?\""},
{tanke:"They only invited me to be polite.", snu:"Possible, but inviting people is work. Most of us only do it for people we'd like to see.", prov:"Say yes to one hour. You can leave after that."},
{tanke:"What if I don't know anyone there?", snu:"Then you're in the same boat as the person standing by the chips.", prov:"Plan one sentence: \"Hi, how do you know everyone?\""},
{tanke:"I have to rehearse this phone call first.", snu:"You need one sentence. The person on the other end does this all day and will steer the rest.", prov:"Write down why you're calling. Read it out loud. Call."},
{tanke:"If I say no, they'll be hurt.", snu:"People usually take a no better than we fear. And they'd rather have a no than a maybe that melts.", prov:"Try: \"I can't this time, but thanks for asking!\""},
{tanke:"I'm too tired to be fun.", snu:"You were invited, not booked. Tired people are allowed in most living rooms.", prov:"Say it at the door: \"I'm low on battery, but glad to be here.\""},
{tanke:"I'm late. I might as well not go.", snu:"Twenty minutes late is a small thing. Not turning up is what they'll wonder about.", prov:"Text: \"Running late, there at ten past.\" Then go."},
{tanke:"I have to have the perfect opening line.", snu:"Nobody remembers opening lines. They remember that someone came over.", prov:"Say hi, and mention one thing you can both see."},
/* during */
{tanke:"It went quiet. I killed the conversation.", snu:"It takes two people to make a silence. Usually one is thinking and the other one is chewing.", prov:"Take one breath, then ask about something they said earlier."},
{tanke:"I interrupted. Now they think I don't care.", snu:"People often cut in because they're interested. Handing it back shows the rest.", prov:"Say: \"Sorry, you were saying?\" Then wait."},
{tanke:"I've lost track, and it's too late to ask.", snu:"It's not too late. It gets more awkward if they ask what you think.", prov:"Say: \"I lost you there. What happened after the bus?\""},
{tanke:"I can't remember their name. I'm awful.", snu:"Names slip for nearly everyone. Asking says you'd like to know it.", prov:"Say: \"Remind me of your name?\" Then use it once."},
{tanke:"They looked at their phone. I'm boring.", snu:"Phones buzz, and hands obey. It could be a message, the time, or nothing at all.", prov:"Pause a second. If they look up, carry on."},
{tanke:"I'm talking too much.", snu:"Could be. It's also easy to fix, and you just noticed it.", prov:"Finish the sentence, then ask: \"What about you?\""},
{tanke:"Everyone here knows each other except me.", snu:"It looks that way from the edge. Up close, somebody is always someone's cousin's plus one.", prov:"Find someone who's also standing alone, and say hi."},
{tanke:"They look annoyed. It must be me.", snu:"Faces are bad at explaining themselves. Hungry, tired and tight shoes all look alike.", prov:"If it matters, ask once: \"Long day?\""},
{tanke:"My joke died. I should go live in the woods.", snu:"Jokes die every day. Two seconds later, people are thinking about lunch again.", prov:"Say \"well, that one's gone\" and move on."},
{tanke:"Someone complimented me. They don't mean it.", snu:"Making up a compliment takes effort. Keeping quiet is free. So it probably slipped out because it's true.", prov:"Say \"thank you\". Stop there, even if it itches."},
{tanke:"I can't leave now, it'll be rude.", snu:"They may be wondering how to wrap it up, too. Conversations often run longer than someone wanted.", prov:"Say: \"This was nice, I have to run!\" Then go."},
{tanke:"I don't get what they're all laughing at.", snu:"Probably an old joke with a long backstory. You missed that episode, and people love giving recaps.", prov:"Ask the person next to you: \"What's the story there?\""},
{tanke:"I went blank when they asked me something.", snu:"A blank is just a pause without a sign on it. So put up the sign.", prov:"Say: \"Good question, give me a second.\""},
{tanke:"I have to say this now or I'll forget it.", snu:"You might forget it. But good ideas often come back, and people like finishing their sentences.", prov:"Write down one word. Then listen to the end."},
/* after */
{tanke:"They took four hours to reply. They hate me.", snu:"Four hours is a meeting, a nap and a lost phone. You've probably done it too, hating nobody.", prov:"Put the phone in another room for half an hour."},
{tanke:"They answered \"ok\". Just \"ok\".", snu:"With some people, \"ok\" is a love letter to efficiency. Text has no tone, so your brain adds one.", prov:"Scroll up. Do they usually write short?"},
{tanke:"I said something dumb, and they'll remember it forever.", snu:"You're the one watching the rerun. They've most likely changed the channel.", prov:"Name one dumb thing someone else said last week. Hard, right?"},
{tanke:"I told them way too much.", snu:"It feels bigger on the way home. Many people like getting the real version now and then.", prov:"Next time you meet, begin with a question about them."},
{tanke:"I forgot to reply, and now it's been weeks.", snu:"For you it's a mountain. For them it's a text that shows up on a Tuesday and is nice to get.", prov:"Answer what they wrote. One line. Send it before you polish it."},
{tanke:"They said no. They don't want to be friends.", snu:"They said no to Thursday. Thursday has always been difficult.", prov:"Suggest one other day. After that, it's their turn."},
{tanke:"I was too much today.", snu:"Maybe you were a lot today. Some people get tired by that, and some look forward to it all week.", prov:"Write down one moment when somebody smiled or laughed."},
{tanke:"They met up without me. I'm out.", snu:"It can sting, even if nobody meant it to. Often it's just the two who happened to text.", prov:"Suggest something yourself: a day, a thing, one person."},
{tanke:"They were quiet with me today. I did something.", snu:"Maybe they slept badly, or got a bill. You see their face, not their whole day.", prov:"Text: \"You seemed a bit quiet. All good?\" Once is enough."},
{tanke:"I forgot our plans. They'll never forgive me.", snu:"When someone gets forgotten, they often wonder if they matter to you. You can answer that today.", prov:"Say: \"I forgot, and I'm sorry you waited.\" Offer a new day."},
{tanke:"It's always me who texts first.", snu:"Some people never text first, and are happy every time you do. Others have let it slide. Worth a look.", prov:"Ask: \"Will you pick the day next time?\" See what happens."},
{tanke:"I didn't say a word all evening. What a failure.", snu:"A group where everyone talks is just noise. Someone has to be the one who heard it all.", prov:"Text one of them about something they said."},
{tanke:"I seemed so awkward. They can't have liked me.", snu:"In studies, people often guess too low here. Your inner critic had the best seat, not the best view.", prov:"Find one sign that it went okay. A question they asked counts."},
/* here the thought may be right */
{tanke:"They make fun of me, and I'm the only one not laughing.", snu:"Then it isn't much of a joke. If it hurts, that counts, even if they say they're kidding.", prov:"Say: \"I don't like that. Stop.\" And tell someone you trust."},
{tanke:"They only get in touch when they need something.", snu:"You may be right. If it's been like that for a long time, noticing it isn't being difficult.", prov:"Say no to the next favor, and see if they still want to hang out."},
{tanke:"They're nice when we're alone, and mean around others.", snu:"You're not imagining a pattern you keep seeing. You deserve the nice version in both places.", prov:"Tell someone you trust what happened, with one example."}
];
