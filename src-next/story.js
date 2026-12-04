/* ═══════════ CHAPTER ONE · THE THAW ═══════════
   Scene: { bg, who, place, title, text | pages:[{ bg, who, title, text, next }], choices }
   Choice: { t, h, req, hide, fx, out, img, who, go, fight, ask, reply, refund }            */
const BREATH_WORD = { fire:'flame', shadow:'black fire', gold:'molten gold', fluid:'scalding steam' };
const SCENES = {

/* ── Opening ── */
egg: { place:'The Spring', title:'The Last Egg',
  pages:[
    { bg:'C01', text:[
      'Dark. Warm water, then cold water, then warm again, for longer than anything has ever been anything.',
      'The egg has been cooling for three hundred years. It has forgotten it was ever an egg.',
      'Then a hot spring shifts under the mountain. A stone cracks. Light comes in through the crack, orange and impossible, and something inside remembers how to burn.',
    ], next:'Push' },
    { bg:'C01b', text:[
      'You push. The shell pushes back.',
      'You push again, with your whole body, which is mostly head, and the world splits open in a burst of steam.',
      'Air. Cold air. You have never felt cold before. You decide at once that you do not like it.',
    ] },
  ],
  choices:[ { t:'Break the shell', go:'create' } ] },

firstWarmth: { place:'The Spring', title:'Water, Running',
  pages:[
    { bg:'C02', text: (s) => [
      'You crawl to the mouth of the cave on legs that do not yet agree with each other. Outside, the whole world is white and silent and dead.',
      LOOK_FLAVOUR[s.look.temper || 'curious'],
      `You open your jaws for the first time, mostly to complain, and a thread of ${BREATH_WORD[s.look.element]} comes out. It is thin as a candle and twice as surprised.`,
      'Where it touches, the snow goes soft. An icicle drips. Then another. Then, behind you, a sound no one in Emberveld has heard in living memory: water, running.',
    ] },
    { bg:'C27', text:[
      'Far to the north, in a hall of grey ice, a bell begins to ring. You do not know what a bell is. You know that it is ringing for you.',
      'Closer, much closer, something has smelled the warmth.',
    ] },
    { bg:'C03', text:[
      'It stands in the mouth of your cave: white fur, too many teeth, eyes like two cold coins. A frost wolf, young and thin and very hungry.',
      'It has never seen a dragon. Nobody has. It does not know what you are. It knows you are warm, and small, and alone.',
      'It lowers its head. You lower yours. Neither of you has done this before.',
    ] },
  ],
  choices:[
    { t:'Hiss at it', ask:true, reply:['You hiss. It comes out as a sort of squeak with smoke in it. The wolf\'s ears go back, then forward again. It is not impressed. It is, if anything, hungrier.'] },
    { t:'Face it', h:'Your first fight', fight:{ enc:'pup', win:'afterPup', lose:'afterPup' } },
  ] },

afterPup: { place:'The Spring', title:'A Lair, Of Sorts',
  pages: (s) => [
    s.flags.pupSpared ? { bg:'C04', text:[
      'The wolf yelps, spins and bolts into the pines with its tail between its legs and its fur smoking. Twice it looks back over its shoulder. You stand very tall in the cave mouth, which is not very tall at all.',
      'Somewhere in the forest, the whole pack hears it howl. They will remember the smell of you. One of them, at least, will remember that you let it go.',
    ] } : { bg:'A1', text:[
      'The wolf does not get up. You eat, because you are a dragon and you are hungry and nobody has ever taught you anything else.',
      'Somewhere in the forest, the pack hears the silence where its howl should have been. They will remember the smell of you.',
    ] },
    { bg:'C05', text:[
      'You learn three things before the first night is out.',
      'Gold, even a little, stays warm long after you have breathed on it. There are three old coins at the bottom of your spring, and they glow when you sleep on them.',
      'Warmth spreads from wherever you sleep, further the more you hoard. And outside the reach of that warmth, the world is dying of cold.',
      'You can fly twice before the season turns. Use the flights well.',
      'And then, on the third morning, the rock under your spring begins to knock.',
    ] },
  ],
  choices:[ { t:'Something is coming up out of the rock', fx:{ ach:'hatch' }, go:'warren' } ] },

/* ── The Warren ── */
warren: { place:'The Spring', title:'A Kneeling Warren',
  pages:[
    { bg:'C06', text:[
      'They come up out of a crack beside your spring, in a line: forty goblins in mismatched furs, carrying torches, carrying spears, carrying a chair.',
      'On the chair sits the oldest goblin you have ever seen, which is also the only goblin you have ever seen. He is wearing a crown made of bones and bottle caps, and he is the only one of them not shaking.',
      'The procession stops at a very respectful distance. Then it takes three more steps back, for luck.',
    ] },
    { bg:'A5', who:'P1', text:[
      '"Old Gnash," says the old goblin, and points at himself in case it was unclear. "Chief of the Warren, Keeper of the Deep Stair, Victor of the Mushroom War. Mostly."',
      '"We felt you wake. The rock got warm. The rock has not been warm since my grandmother\'s grandmother." He leans forward. "So. You are a dragon."',
      'Behind him, a thin goblin with cracked spectacles is writing everything down in a little book. He looks up, sees you looking, and drops the quill.',
      '"We are here," says Old Gnash, "to negotiate."',
    ] },
  ],
  choices:[
    { t:'"What is there to negotiate?"', ask:true, reply:['"Everything," says Old Gnash happily. "Who digs. Who eats. Who gets eaten. We find it best to settle that last one early."','"We have tunnels, we have hands, we have a very small amount of gold. You have fire. Fire is the thing we do not have. So."'] },
    { t:'"Who is the one with the book?"', ask:true, reply:['"That is Snikkit," says Old Gnash. "My nephew. He can count."','"Up to very high numbers," says Snikkit, from behind the chair.','"He is writing down everything you say, so that if you eat us, there will be a record."','"For posterity," says Snikkit.'] },
    { t:'"What happened to the other dragons?"', ask:true, reply:['The goblins go very quiet. Old Gnash looks at his hands.','"The grey people drowned them," he says at last. "In the Lake of Ash, three hundred years ago. My grandmother\'s grandmother saw the steam from the top of the mountain. She said it rose for a week."','"And then it got cold," says Snikkit softly. "And it never stopped."'] },
    { t:'Take them under your wing', h:'Allies. They will dig for you.', fx:{ flags:{ goblins:'allied' }, hope:4, done:'warren', note:'The map is open' }, img:'C08',
      out:['Old Gnash bows so low his chair tips over. The warren cheers. Someone starts a song with no tune and a great many verses about your teeth.','"Snikkit," says Gnash from the floor, "write down that we are allies." Snikkit writes it down. Then he underlines it twice. Then he draws a small, slightly inaccurate dragon next to it.'] },
    { t:'Demand tribute', h:'More gold, less love.', fx:{ flags:{ goblins:'vassal' }, gold:20, dread:6, done:'warren', note:'The map is open' }, img:'C09',
      out:['Old Gnash nods slowly, like a goblin who has paid tribute to worse things than you and outlived all of them.','A sack of rough gold nuggets is placed in the snow. Forty goblins walk backwards into the rock, very carefully, not turning around. By the time you pick it up, the gold is warm.'] },
    { t:'Lunge at the one with the spectacles', h:'They will never forget it.', fx:{ flags:{ goblins:'terrified' }, gold:30, dread:12, wild:8, done:'warren', note:'The map is open' }, img:'C09',
      out:['Snikkit faints. Old Gnash does not. He simply holds up a bag of gold, roughly the weight of a spectacled nephew, and keeps holding it until you take it.','"Rounding," he says. The warren will serve you. It will also never, ever turn its back on you.'] },
  ] },

snikkit: { bg:'A5', who:'P2', place:'The Warren', title:'Fiscal Responsibility',
  pages:[
    { text:[
      'Snikkit arrives with his ledger, three quills and an abacus that is mostly rat bones. He has written a speech. You can tell because he is reading it.',
      '"With respect, great one," he says, not looking at your teeth, "your hoard is a heap. A heap is not a hoard. A hoard is counted. A counted hoard stays warmer, everyone knows that."',
      'Nobody knows that. You suspect he has just made it up. You also suspect he is right.',
    ] },
  ],
  choices:[
    { t:'"How do you know gold stays warmer?"', ask:true, reply:['"I measured it," says Snikkit. "With my hands. For a week." He shows you his hands. They are slightly singed.','"Counted coins lie flat. Flat coins touch. Touching coins share heat. It is," he pushes his spectacles up, "basically mathematics."'] },
    { t:'Let him count it', img:'C32', fx:{ gold:15, done:'snikkit', flags:{ steward:true }, ach:'steward' },
      out:['Snikkit counts for two days without sleeping. He finds coins under coins. He finds a ring you did not know you had. He finds, somehow, fifteen more gold than there was.','"Rounding," he says, and will not elaborate. From then on he sleeps in a little hollow at the edge of your hoard, with his ledger for a pillow.'] },
    { t:'Tell him the heap is fine', fx:{ done:'snikkit', wild:3 },
      out:['Snikkit closes his ledger with the expression of a goblin watching a fire burn down an unpaid bill.'] },
  ] },

/* ── Kettle ── */
kettle: { place:'Kettle', title:'Forty Chimneys, Nine Smoking',
  pages:[
    { bg:'C10', text:[
      'Kettle is a ring of low stone huts around a frozen well. When your shadow crosses it, every door in the village slams. All but one.',
      'An old woman stands in that doorway with a lantern held high, as if a lantern were any use against a dragon. Her hands do not shake. Her voice does, a little.',
    ] },
    { bg:'C10', who:'P9', text:[
      '"Edda," she says. "I am the oldest, so I am the one who gets eaten first. That is the rule."',
      '"If you have come to eat us, I would start with the mayor. He has been hoarding the firewood. He is also the fattest."',
      'From behind a shutter somewhere, a man\'s voice says, "Edda!"',
    ] },
  ],
  choices:[
    { t:'"I am not here to eat anyone."', ask:true, reply:['"Hm," says Edda. "That is what the wolves say, right before."','She looks at you for a long time. "You are warm," she says. "I can feel it from here. Like standing near a hearth." Something in her face crumples, very briefly. "We have not had a fire in the hall since my husband died. Seven winters."'] },
    { t:'"Show me your hearth."', ask:true, img:'C11', reply:['She leads you to the village hall. The great hearth inside is big enough to roast an ox, and it is cold. There is ice on the inside of the chimney. There is frost on the benches where people used to sit.','"We burn what we can find in the houses," Edda says. "Doors, mostly. And chairs. We are running out of chairs."'] },
    { t:'Breathe into their hearth', h:'Kindle the village. It will survive the winter.', fx:{ kindle:'kettle', hope:12, done:'kettle' }, img:'C12', who:'P9',
      out:['You put your head through the hall door, which is not easy, and breathe.','The hearth catches. Then the chimney. Then, somehow, the stones of the floor. Ice runs down the walls in streams. By nightfall the whole village is standing in the hall in their shirtsleeves, crying, and the mayor is handing out firewood.','"Well," says Edda, wiping her eyes with her shawl. "That is a rule I will have to change."'] },
    { t:'Warm them, for a price', h:'Kindle the village, take a tithe.', fx:{ kindle:'kettle', gold:15, hope:4, dread:5, done:'kettle' }, img:'C12', who:'P9',
      out:['The hearth roars. The tithe is paid in candlesticks, a silver spoon and the mayor\'s good belt buckle.','"Fair," says Edda, and you can tell she means it. "Fire was never free. At least yours is honest about it."'] },
    { t:'Take a goat and go', h:'Food. Nothing else.', fx:{ hp:12, wild:5, dread:7, done:'kettle' }, img:'C13',
      out:['The goat is delicious. The village stays cold.','Edda watches you go. She does not close her door until you are out of sight. Then she goes back inside and breaks up another chair.'] },
  ] },

kettleWinter: { bg:'C12', who:'P9', place:'Kettle', title:'The Winter Feast',
  text:[
    'Kettle has not had a winter feast in living memory. It is not sure how they go. It has decided they involve every candle in the village, a whole sheep and a song about you that rhymes "scales" with "scales".',
    '"We saved you the best seat," says Edda, and points at the roof.',
  ],
  choices:[
    { t:'Accept their offering', img:'C33', fx:{ gold:12, hope:4, hp:10, done:'kettleWinter' }, out:['Ham, ale, a cart of copper pots. You eat the ham. You keep the pots. Both are warm by morning.'] },
    { t:'Ask them to send food to the other villages', img:'C34', fx:{ hope:10, done:'kettleWinter' }, out:['They load two sledges for the far villages before the feast is over. When they toast you, they mean it. Edda makes the mayor pull the first sledge.'] },
  ] },

/* ── Wolf Pines ── */
pines: { place:'Wolf Pines', title:'Hunting Ground',
  pages: (s) => [
    { bg:'C14', text: s.season >= 2 ? [
      'The pack has doubled since the thaw. Hungry wolves have come down from the north, following the smell of warm meat. Your warmth is drawing everything in Emberveld towards it, good and bad.',
      'Between the black pines, a dozen pale eyes open at once.',
    ] : [
      'The pines here grow so close that the snow never reaches the ground. It is dark under the branches, and quiet, and the quiet is listening to you.',
      'Then, between the trunks, eyes. Two. Six. Ten. Pale blue and patient.',
      'One of them has a scorched patch on its fur. It remembers you.',
    ] },
  ],
  choices:[
    { t:'Hunt them', fight:{ enc:'__pines', win:'pinesWin', lose:'defeat' } },
    { t:'Leave them be', h:'You keep the flight.', go:'map', refund:true },
  ] },
pinesWin: { bg:'C15', place:'Wolf Pines', title:'Well Fed',
  text:['The pack breaks and scatters across the moonlit snowfield, running flat out, not one of them looking back.','What is left of the slow ones feeds you for a week. You can feel yourself growing on it: your bones aching at night, your scales pushing out, your breath coming hotter.'],
  choices:[ { t:'Fly home', fx:{ maxHp:4, hp:10, wild:2 } } ] },

/* ── Mirelle ── */
hut: { place:"Mirelle's Hut", title:'Somebody Who Remembers',
  pages:[
    { bg:'A6', text:[
      'A single warm window in the western woods, where no warm window should be. Smoke from the chimney. The smell of bread.',
      'The door opens before you land. An old woman in four shawls looks up at you, then further up, and smiles like someone being handed back something she lost.',
    ] },
    { bg:'C16', who:'P3', text:[
      '"Three hundred years," says Mirelle. "I kept the light on."',
      'Inside, on the table, a single dragon scale smoulders in a bowl of sand. It is the only fire for twenty miles. It is the colour of your own.',
      '"Sit," she says. "Well. Lie down. Mind the herbs."',
    ] },
  ],
  choices:[
    { t:'"Who are you?"', ask:true, reply:['"Mirelle. A witch, they would say in the villages. A friend of dragons, I would say. The same thing, these days."','"I was young when they drowned your kind. I was there. I stole one scale from the shore before the Quench saw me." She looks at it. "I have been keeping it warm ever since. Waiting for something to give it back to."'] },
    { t:'"What happened at the Lake of Ash?"', ask:true, img:'C17', reply:['Mirelle is quiet for a long time.','"The Quench called fire a sin. They said the winter was punishment for it. So they took the dragons, one by one, with chains and water and prayers, and drowned them in the lake under the Grey Hold. The steam rose for a week."','"The next year, the winter came, and it never quite left. They told everyone it was the last of the dragons\' wickedness, still in the world." She snorts. "It was the absence of them."'] },
    { t:'"Why do dragons hoard gold?"', ask:true, reply:['"Ah." Mirelle smiles. "Everyone thinks it is greed."','"Gold remembers fire. Breathe on it, and it stays warm for a hundred years. A dragon\'s hoard was never a treasure. It was a hearth. The bigger the hoard, the warmer the valley."','"Mostly," she adds. "Some of them were also greedy."'] },
    { t:'Take the ember scale', img:'C35', h:'Your warmth reaches further (+5 range).', fx:{ flags:{ ember:true }, done:'hut', ach:'ember' },
      out:['The scale settles into your hoard like it has always been there. The warmth around your spring pushes out, a full mile in one night.','"It was your mother\'s," Mirelle says, after you have taken it.'] },
    { t:'Ask for her ward', img:'C36', h:'Start every fight shielded.', fx:{ flags:{ ward:true }, done:'hut' },
      out:['She paints a sign on your chest in soot and spit. It itches. It will also, she promises, turn the first blow of every fight.'] },
    { t:'Ask about the bell in the north', img:'C37', h:'Knowledge. A calmer mind.', fx:{ flags:{ knowsVexar:true }, wild:-8, hope:3, done:'hut' },
      out:['"The Grey Hold," she says. "The Quench rang that bell the day they drowned the last of you. They ring it again now because they know you are here."','She hesitates. "There is a story that they kept one egg. That they hatched it in the dark and raised it on cold water and chains. I hope it is only a story."'] },
  ] },

/* ── Ashby ── */
ashby: { place:'Ashby', title:'Riders at the Ford',
  pages:[
    { bg:'C18', text:[
      'Five riders in grey ice-steel have the villagers of Ashby lined up on the frozen river. Their banners show a candle with no flame.',
      'One of them, in a tall helm with a narrow visor, rides slowly down the line. "A warmth, in the south. Snow melting in the wrong season. Wolves running from something. Someone here has seen something."',
      'Nobody here has seen anything. Then a child looks up, and points, and they all see you.',
    ] },
  ],
  choices:[
    { t:'Drive them off', h:'A saga battle against a knight of the Quench.', fight:{ enc:'patrol', win:'ashbyWin', lose:'defeat' } },
    { t:'Stay in the clouds and watch', img:'C38', h:'They leave. Ashby stays cold.', fx:{ done:'ashby', dread:-2 },
      out:['The riders search the village, take two sacks of grain for their trouble and ride north before dark.','Ashby saw you. Ashby will talk.'] },
  ] },
ashbyWin: { place:'Ashby', title:'A Knight on the Ice',
  pages: (s) => [
    { bg:'C19', text: s.flags.yielded ? [
      'He stands there a long moment, breathing hard, with his helm under his arm. Then he lets his sword fall onto the ice, and goes down on one knee beside it.',
      'Behind him the other riders are already a grey smudge on the north road. He does not look round at them.',
    ] : s.flags.caught ? [
      'You catch him by the cloak a heartbeat before the black water does, and drag him up onto the ice. He lies there, coughing up river, his lance in two pieces beside him.',
      'He looks up at you. Under the wet hair is a face younger than you expected, white with fear and trying very hard not to be.',
    ] : [
      'The others fled. The knight did not, which says something about the knight. Now he lies on the cracked ice with his lance in two pieces.',
      'He pushes up his visor. Under it is a face younger than you expected, white with fear and trying very hard not to be.',
    ] },
    { bg:'C19', who:'P10', text:[
      '"Ser Aldric of the Quench," he says. "Fourth company. I would get up, but I think the ice would not like it."',
      '"Do it, then. Fire-thing. They told us you would."',
      'Ashby is watching. All of it.',
    ] },
  ],
  choices:[
    { t:'"Why do you hate fire?"', ask:true, reply:['"It is in the Book," says Aldric automatically. "Fire is the first sin. The cold is our penance."','He looks at the steam rising around him, at the water running under the cracked ice, at the villagers with colour in their faces for the first time in years. "That is what it says," he says, less certainly.'] },
    { t:'"Who sent you?"', ask:true, reply:['"High Warden Ysolde Marr. The bell rang the night you hatched. She has not slept since."','"She keeps something in the cellars," he adds, before he can stop himself. "Something that cries at night. We are not supposed to talk about it."'], fx:{ flags:{ knowsVexar:true } } },
    { t:'Spare him', img:'C39', fx:{ hope:8, flags:{ spared:true }, done:'ashby', ach:'merciful' },
      out:['You step back. It takes Aldric a long time to understand. When he does, he stands up, slowly, and takes his helm off entirely, and holds it under his arm like a man in church.','He walks north without his horse. Ashby talks about it for years.'] },
    { t:'Devour him', fx:{ dread:10, wild:6, hp:15, done:'ashby' },
      out:['Ashby will not forget the sound. Neither will the Quench.'] },
    { t:'Send him home with a message', img:'C40', fx:{ dread:5, flags:{ message:true }, done:'ashby' },
      out:['You breathe a ring of fire into the ice around him and let him go. He will tell the Grey Hold exactly what he saw.','That is the message.'] },
  ] },
ashbyKindle: { bg:'C20', place:'Ashby', title:'The Frozen Ford',
  text:['Ashby\'s ferry has been locked in the ice for nine years. The ferryman still oils its ropes every morning, out of habit, or hope.'],
  choices:[
    { t:'Breathe on the river', h:'Kindle the village.', fx:{ kindle:'ashby', hope:10 }, img:'C20',
      out:['The ice groans, cracks, and lets go. By evening the ferry is moving for the first time in nine years, and the ferryman is too stunned to charge anyone.','He charges them the next day, though. Double.'] },
    { t:'Not now', go:'map', refund:true },
  ] },

/* ── Hollin ── */
hollin: { place:'Hollin', title:'Fewer Chimneys Every Week',
  pages:[
    { bg:'C21', text:[
      'Hollin is too far from your spring to feel it. The snow here is up to the windows. Children watch you land from the roof of the grain store, which is empty.',
      'One of them, a girl with a scarf over her mouth, climbs down and walks right up to you. She holds out her hands, the way you would to a fire.',
      'If anything in this village is going to live through the winter, it will need a fire of its own.',
    ] },
  ],
  choices:[
    { t:'Kindle every hearth in Hollin', h:'It will survive the winter.', fx:{ kindle:'hollin', hope:12 }, img:'C22',
      out:['It takes all night. You go from house to house, breathing into one cold hearth after another, while the village follows you with buckets of snow in case you overdo it.','You do not overdo it. Mostly. By dawn there is smoke from every chimney, and the girl with the scarf is asleep against your side.'] },
    { t:'There is not enough of you. Not now.', go:'map', refund:true },
  ] },

/* ── Season openings ── */
summer: { place:'The Spring', title:'Six Weeks of Summer',
  pages: (s) => [
    { bg:'C25', text:[
      'Summer lasts six weeks in Emberveld. This year it lasts a little longer around your spring, and everybody notices.',
      'Flowers come up in the snowmelt near your cave. Nobody in Kettle knows their names. Edda says her grandmother would have.',
    ] },
    { bg:'A5', who: s.flags.goblins ? 'P2' : null, text:[
      s.flags.goblins ? 'Snikkit comes up from the warren with news, read from his ledger: "Two villages beyond your warmth. Hollin, far to the north-east. Ashby, at the ford. Riders in grey asking questions at Ashby. And a light in the western woods, where there has been no light for as long as there have been goblins."' : 'The goblins leave a note at your cave, written in charcoal on a door: "VILAGES. HOLIN NORTH-EAST. ASHBY FORD. GRAY RIDERS. ALSO A LITE IN THE WEST WOODS."',
      'Winter is two seasons away. Whatever is outside your warmth when it comes will not see the spring.',
    ] },
    { bg:'C18', text:[
      'Then a goblin runner comes up the slope at a sprint, falls over, gets up and falls over again at your feet.',
      '"Ashby," he gasps. "The grey riders. They have the whole village out on the ice. They are asking about you."',
    ] },
  ],
  choices:[ { t:'Fly to Ashby', go:'ashby' } ] },

ashfall: { place:'The Spring', title:'Ashfall',
  pages: (s) => [
    { bg:'C26', text:[
      'Ash drifts down from your mountain and mixes with the first snow. The goblins call it ashfall. Everyone else calls it the last warning.',
      'You are bigger now. Your wings block the cave mouth when you stretch. Your breath melts stone.',
    ] },
    { bg:'C23', text:[
      s.flags.message || s.flags.spared ? 'And the Quench is coming. Not a patrol this time. Columns of grey, marching south, with water barrels on carts and chains on their shoulders.' : 'And far to the north, the bell of the Grey Hold rings again. Closer, somehow. Columns of grey are on the move.',
      'They do not stop at the villages. They come straight up the valley, towards the steam of your spring.',
    ] },
  ],
  choices:[ { t:'Meet them', go:'raid' } ] },

raid: { place:'Raid', title:'The Quench Comes South',
  pages: (s) => [
    { bg:'C23', text:[
      `They come at dawn: a knight in ice-steel and a warden in grey robes with chains around her arms, and behind them a novice with a lantern, a girl of maybe twenty, snow in her dark hair.`,
      `They are not here for ${s.places.kettle === 'kindled' ? 'Kettle' : 'the warren'}. They are here for you.`,
    ] },
    { bg:'A4', who:'P4', text:[
      'The warden raises her chained hands. "In the name of the Quench," she calls, "we come to put out the fire."',
      'Behind her, the girl with the lantern is not looking at you at all. She is looking at the ground, where the snow has melted, with an expression you cannot read.',
    ] },
  ],
  choices:[ { t:'Show them fire', h:'A saga battle', fx:{ done:'raid' }, fight:{ enc:'raid', win:'raidWin', lose:'raidLost' } } ] },
raidWin: { place:'After the Raid', title:'The Girl With the Lantern',
  pages: (s) => [
    { bg:'C24', text: s.flags.plea === 'burned' ? [
      'The knight runs. The warden does not get up. The novice kneels beside her for a long time, and you let her.',
      'Then she takes off one glove and touches the ground between her boots. There is grass there. Green grass, under the melted snow, a hand\'s width from her teacher.',
    ] : [
      'The knight runs. The warden is carried. The novice does not move at all. She has knelt down, and taken off one glove, and is touching the ground between her boots.',
      'There is grass there. Green grass, under the melted snow.',
    ] },
    { bg:'A4', who:'P4', text:[
      '"I have never seen it," she says, to nobody. "In the Book it says grass is a sin of the old world. It does not look like a sin."',
      s.flags.plea === 'heard' ? 'Then, to you, very quietly: "Thank you for her." And then: "I am Aurelia Marr. My mother is the High Warden of the Quench. She will send more. She will send everything."' : 'Then, to you, without looking up: "I am Aurelia Marr. My mother is the High Warden of the Quench. She will send more. She will send everything."',
    ] },
  ],
  choices:[
    { t:'"Why did you come?"', ask:true, reply:['"Because I was told to," says Aurelia. "Because everyone in the Hold is told to. Because the bell rang and my mother said it was the end of the world."','She looks at the grass again. "It does not look like the end of the world either."'] },
    { t:'Let her go', img:'C41', fx:{ hope:6, flags:{ aurelia:'free' }, ach:'free' },
      out:['She takes a handful of the grass with her, wrapped in her glove. She does not say thank you. She does look back, twice.'] },
    { t:'Keep her as a guest', img:'C42', h:'A hostage, politely.', fx:{ dread:6, gold:25, flags:{ aurelia:'held' } },
      out:['The Quench pays a ransom in silver before the week is out, with a letter that says the money is "for her keep". Aurelia stays anyway, by her own choice, to see what spring looks like.','Snikkit gives her a ledger of her own. She fills it with drawings of grass.'] },
    { t:'Ask her about the Grey Hold', fx:{ flags:{ aurelia:'free', knowsVexar:true }, hope:3 },
      out:['"They have a dragon," she says. "In the cellars. Blue fire. Cold fire. My mother calls it the Answer. I have heard it crying at night."','Then she walks north, to tell her mother nothing.'] },
  ] },
raidLost: { bg:'A4', place:'After the Raid', title:'Driven Back',
  text:['The chains bite, the water hisses, and you have to retreat to the spring to lick your wounds. The Quench leave satisfied, and they take the goblins\' winter stores with them.'],
  choices:[ { t:'Endure', fx:{ hope:-6, gold:-20 } } ] },

winter: { place:'The Spring', title:'The Long Winter',
  pages: (s) => {
    const lost = VILLAGES.filter(v => s.places[v] === 'lost').map(v => PLACES[v].name);
    return [
      { bg:'C27', text:[
        'The frost comes back in one night, the way it always has. It flows down from the north like water, racing across roofs and windows, and stops, hissing, at the edge of your warmth.',
        lost.length ? `${lost.join(' and ')} ${lost.length > 1 ? 'were' : 'was'} outside it. By morning there is no smoke from ${lost.length > 1 ? 'those chimneys' : 'that chimney'}. Some of the survivors reach your spring. Not all.` : 'Every village in the south is inside it. For the first time in three hundred years, the frost has to go around.',
      ] },
      { bg:'C28', text:[
        'And in the long dark, something big comes down from the pass.',
        'You hear it before you see it: a dragging, scraping sound, ice on stone, and under it, chewing.',
      ] },
    ];
  },
  choices:[ { t:'Fly', go:'map' } ] },

/* ── The Grinder ── */
grinderPass: { place:"Grinder's Pass", title:'The Grinder',
  pages:[
    { bg:'C28', text:[
      'He comes nose-first, the way trolls always come, stupid with hunger: a hunched mountain of grey-blue hide crusted with rime, dragging a club of solid ice.',
      'The Grinder has hunted the long nights of Emberveld for longer than anyone has been counting. Sunlight turns trolls to stone. In a land without sun, trolls have had it very good.',
    ] },
    { bg:'A8', text:[
      'He sniffs. He smiles. Warm meat.',
      '"Little fire," he says. His voice is like a rockslide that has learned three words. "Little fire. Crunchy."',
      'Dawn is nine hours away.',
    ] },
  ],
  choices:[
    { t:'"You will turn to stone at dawn."', ask:true, reply:['The Grinder considers this for a long time. You can see the thought moving through his skull like a boulder through mud.','"Dawn," he says eventually, "is far."','He is not wrong. But it is coming.'] },
    { t:'Fight him', h:'The last saga battle of the chapter. Kill him, or hold him until the sun comes up.', fight:{ enc:'grinder', win:'grinderDead', lose:'grinderLost' } },
  ] },
grinderAttack: { bg:'C28', place:'The Spring', title:'Knock, Knock',
  text:[
    'You did not go to the Grinder. So the Grinder comes to you, on the last night of winter, following the warmth down the mountain like a dog following a cook.',
    '"Little fire," he says, at the mouth of your cave. "Found you."',
    'Dawn is nine hours away.',
  ],
  choices:[ { t:'Fight him', fight:{ enc:'grinder', win:'grinderDead', lose:'grinderLost' } } ] },
grinderDead: { place:"Grinder's Pass", title:'The Pass Is Open',
  pages: (s) => s.flags.dawned ? [
    { bg:'C29', text:[
      'The sun comes over the mountains. The Grinder sees it, too late, and raises one huge hand to cover his eyes.',
      'He stays like that. He will stay like that for a thousand years: a troll of grey stone at the top of the pass, shielding his face from the morning.',
      'The goblins come up the next day with chisels and a ladder. By spring he has a hat.',
    ] },
  ] : [
    { bg:'A8', text:[ 'The Grinder goes down like a landslide and does not get up.' ] },
    { bg:'C30', text:[ 'In his cave at the top of the pass you find what trolls always hoard: bones, mostly, and under the bones, a century of travellers\' purses.' ] },
  ],
  choices:[ { t:'Go home', fx:(s) => s.flags.dawned ? { hope:8, done:'grinder', ach:'sunrise' } : { gold:60, dread:4, done:'grinder', ach:'slayer' }, go:'ending' } ] },
grinderLost: { bg:'A8', place:"Grinder's Pass", title:'Long Night',
  text: (s) => [
    'The club comes down and the world goes white. When you wake, the Grinder is gone, and so is half a winter of food from the nearest village.',
    s.places.kettle === 'saved' ? 'Kettle will survive. Barely. Edda sends word that she is very disappointed in you, and also a basket of bread.' : 'Nobody is left to tell you what he took.',
  ],
  choices:[ { t:'Limp home', fx:{ hope:-8, done:'grinder' }, go:'ending' } ] },

/* ── Ending of chapter one ── */
ending: { place:'The Grey Hold', title:'The Answer',
  pages: (s) => [
    { bg:'A7', text:[
      'On the first morning of spring, the bell of the Grey Hold rings once, and stops.',
      'The silence after it is worse.',
    ] },
    { bg:'C31', who:'V5', text:[
      'Then something flies over the mountains from the north. It is long and pale and steel-blue, and it trails chains from its collar like broken wings. Its breath, when it roars, is blue. The snow it passes over does not melt. It freezes harder.',
      s.flags.knowsVexar ? 'You know what it is. You have heard the story enough times now. The Quench did keep an egg.' : 'You do not know what it is. You know it is a dragon. You know it is looking for you.',
      'It circles your mountain once. Then it lands on the pass, folds its wings, and waits.',
    ] },
  ],
  choices:[ { t:'End of chapter one', go:'end' } ] },

defeat: { bg:'A3', place:'The Spring', title:'Back to the Spring',
  text:['You make it home on one wing and a great deal of stubbornness, and sleep on your hoard until the bleeding stops.','The hoard is a little smaller when you wake. Some of it went into the snow on the way back.'],
  choices:[ { t:'Rest', fx:(s) => ({ hp: Math.round(s.maxHp * .4) - s.hp, gold: -Math.round(s.gold * .15) }) } ] },
};

/* ═══════════ SAGA MODE · chapter one ═══════════ */
Object.assign(SCENES, {
ashbyDrowned: { bg:'C45', place:'Ashby', title:'Black Water',
  text:['The river takes him without a sound. For a moment there is a hand on the edge of the ice, and then there is not. His helm turns slowly on the black water, and then it goes too.','Ashby says nothing at all. Nobody comes out to thank you. When you fly home, every shutter in the village is closed.','In the north, they will hear that a knight of the Quench went into the river at Ashby, and that the fire-thing watched him go.'],
  choices:[ { t:'Fly home', fx:{ done:'ashby', flags:{ drowned:true } } } ] },

/* ── Evenings at the spring ── */
talk_snikkit1: { bg:'C51', who:'P2', place:'The Spring', title:'The Little Ledger',
  text:['Snikkit sits on a warm stone at the edge of your hoard with his ledger on his knees. He writes by the light of your breath, when you let him have it.','"Why do I write everything down?" He looks at the page. "Because goblins forget. Not on purpose. We live short and fast and in the dark, and when somebody dies, everything they knew goes into the dirt with them."','"My mother knew forty songs. I remember three." He taps the ledger. "So now I write it down. You, especially. Somebody should remember that there was a dragon."'],
  choices:[
    { t:'"Read me something."', ask:true, reply:['He clears his throat. "Day nine. The dragon ate a goat. Edda says it was the mayor\'s goat. The mayor says it was a good goat. The dragon says nothing, but looks pleased."','"It is not poetry," he admits. "Yet."'] },
    { t:'"Sing me one of the three songs."', ask:true, reply:['He goes very red. Then he sings, badly and very quietly, a song about a mushroom who wanted to see the sun.','It is a sad song. The mushroom gets its wish. Snikkit does not explain the ending, and you do not ask.'] },
    { t:'"Keep writing."', fx:{ hope:2, flags:{ snikkitBond:true } }, out:['He does. Long after you have fallen asleep, you can hear the small scratch of his quill, keeping you.'], go:'lair' },
  ] },
talk_snikkit2: { bg:'C51', who:'P2', place:'The Spring', title:'Two Hundred Lanterns',
  text:['Snikkit has stopped writing. That is how you know he is frightened.','"The Grinder," he says. "He ate my other uncle. Not Gnash. The other one. He used to come down to the warren in the long nights and just... reach in."','"Trolls hate light. Not only sunlight. Any light. It makes them slow and stupid. Slower and stupider." He looks up. "The warren has two hundred lanterns. If you fight him, we could light the whole pass."'],
  choices:[
    { t:'"Light the pass."', h:'The goblins will be there when you fight him.', fx:{ flags:{ lanternPlan:true } }, out:['Snikkit writes it down. Then he underlines it. Then, after a moment, he draws a very small troll, and crosses it out.'], go:'lair' },
    { t:'"Stay in the warren. Stay safe."', fx:{ hope:2 }, out:['"Safe," says Snikkit, as if trying the word out. He writes it down too. He does not look as if he believes it.'], go:'lair' },
  ] },
talk_gnash: { bg:'C51', who:'P1', place:'The Spring', title:'The Mushroom War',
  text:['Old Gnash arrives on his chair, carried by four goblins who put him down as close to your fire as they dare and then a little further away.','"I have come," he announces, "to tell you about the Mushroom War. Every ally of the warren must hear it. It is the law. I made the law this morning."'],
  choices:[
    { t:'"Who won the Mushroom War?"', ask:true, reply:['"We did," says Gnash. "Mostly. The mushrooms did not have any hands, which helped us a great deal."','"Also," he admits, "they did not know there was a war. But that is how you win wars, young dragon. Start them before the other side knows."'] },
    { t:'"Thank you, Chief."', fx:{ gold:8, hope:2 }, out:['Gnash leaves you a small bag of gold as a "war bond". When you ask what war, he winks, which at his age takes some time.'], go:'lair' },
  ] },
talk_edda1: { bg:'C51', who:'P9', place:'The Spring', title:'The Rule',
  text:['Edda walks up from Kettle with a basket of bread, sits down on a rock by your spring, and takes her boots off to warm her feet in the water, as if she has been doing it all her life.','"The rule about the oldest being eaten first," she says. "My Harl made that up. The first winter it got bad. Somebody had to go out at night to fetch the wood, past the wolves, and he said: the oldest, because the oldest has had the most of everything already."','"He was the oldest, then." She looks at the water. "Then I was."'],
  choices:[
    { t:'"Tell me about Harl."', ask:true, reply:['"Big. Loud. Terrible singer. Built the hall hearth with his own hands, so it would be big enough for everyone." She smiles. "It has not been big enough for everyone in years. Now it is."'] },
    { t:'"Nobody is getting eaten."', fx:{ hope:4, flags:{ eddaBond:true } }, out:['"Hm," says Edda. "That is a better rule." She leaves the bread. She leaves her boots, too, by accident, and has to come back for them in the morning.'], go:'lair' },
  ] },
talk_edda2: { bg:'C51', who:'P9', place:'The Spring', title:'If the Troll Comes',
  text:['Edda does not take her boots off this time.','"Everyone in Kettle knows about the Grinder," she says. "He took my sister\'s boy, nine winters ago. He takes someone most winters. We put out food on the pass, like an offering, and pray he is not hungry for more."','"But this winter we have a dragon." She folds her arms. "And Kettle has eighty people and a great many torches, and we are done being eaten."'],
  choices:[
    { t:'"Then come. Bring the torches."', h:'Kettle will join the fight.', fx:{ flags:{ kettleOath:true } }, out:['"Good," says Edda, as if you had agreed to fix a roof. "I will tell the mayor. He will be at the front. I will make sure of it."'], go:'lair' },
    { t:'"Stay home. Stay warm."', fx:{ hope:3 }, out:['Edda looks at you for a long time. "Fine," she says. "But we will be watching from the hill. And if you lose, I am going to be very disappointed in you."'], go:'lair' },
  ] },
talk_mirelle1: { bg:'C51', who:'P3', place:'The Spring', title:'Your Mother',
  text:['Mirelle comes to the spring on a borrowed mule, wrapped in all four shawls, and sits close to your fire with her hands out.','"You want to know about her," she says, before you can ask. "Everyone does, eventually."','"Her name was Caldra. She was red, like a forge. She was the last of them to be taken, because she was the hardest to catch. She was not afraid of the Quench. She was only afraid of the cold."'],
  choices:[
    { t:'"How did they catch her?"', ask:true, reply:['Mirelle is quiet for a while.','"She came back for an egg," she says. "She had hidden it in a hot spring under a mountain, in the south, where nobody would think to look. And she came back to check on it. Just once." She looks at you. "Dragons, in the end, are not so different from mothers."'] },
    { t:'"Thank you for keeping her light on."', fx:{ hope:3, wild:-4, flags:{ mirelleBond:true } }, out:['"Somebody had to," says Mirelle. She pats your nose, the way you would pat a horse, and you let her.'], go:'lair' },
  ] },
talk_mirelle2: { bg:'C51', who:'P3', place:'The Spring', title:'How to Fight a Troll',
  text:['"Trolls," says Mirelle, "are not clever. But they are patient. They will wait out anything. Except the morning."','"So do not fight him to win. Fight him to keep him busy. Keep him turning, keep him talking, keep him angry. Every minute he spends on you is a minute closer to sunrise."','She taps her nose. "And keep moving east. The sun comes up in the east. Trolls never remember that."'],
  choices:[ { t:'"Keep him turning. Keep moving east."', h:'The night will go faster in the fight.', fx:{ flags:{ trollTip:true } }, out:['You remember it. You will need to.'], go:'lair' } ] },
talk_aurelia1: { bg:'C51', who:'P4', place:'The Spring', title:'The High Warden',
  text:['Aurelia sits at the edge of the warmth with her ledger of grass drawings in her lap. She has drawn forty-one kinds so far. Snikkit says there are not forty-one kinds of grass. She has told him to count again.','"My mother," she says, without being asked. "You want to know if she is cruel. She is not cruel. She is certain. It is worse."','"She has never once in her life been warm on purpose."'],
  choices:[
    { t:'"What is in the cellars of the Hold?"', ask:true, fx:{ flags:{ knowsVexar:true } }, reply:['Aurelia closes the ledger.','"A dragon," she says. "Like you, but not. They hatched him in the dark on cold water and chains. He breathes frost. They call him the Answer, as in: the answer to you."','"When I was small I used to sit by the grate and listen to him. I thought he was singing." She looks at her hands. "He was not singing."'] },
    { t:'"You can stay as long as you like."', fx:{ hope:3, flags:{ aureliaBond:true } }, out:['"I know," says Aurelia. "That is the strange part." She goes back to her drawing. Grass number forty-two.'], go:'lair' },
  ] },
talk_aurelia2: { bg:'C51', who:'P4', place:'The Spring', title:'The Lantern',
  text:['Aurelia has polished her lantern until it shines. It is a Quench lantern, grey iron, made to carry a flame that gives no heat.','"I have been reading," she says. "The Book says the Grinder is a punishment, sent to eat the sinful." She snorts. "He ate a baker last winter. The baker was not sinful. He made very good bread."','"I want to come," she says. "When you fight him. I can hold a light. I have held a light my whole life."'],
  choices:[
    { t:'"Bring the lantern."', h:'Aurelia will be there in the fight.', fx:{ flags:{ aureliaLantern:true } }, out:['She nods once, the way her mother must nod, and then spoils it completely by grinning.'], go:'lair' },
    { t:'"Not this fight."', fx:{ hope:2 }, out:['"Fine," says Aurelia. "Then I will hold it here. For when you come back."'], go:'lair' },
  ] },
talk_scorch: { bg:'C52', place:'The Spring', title:'At the Edge of the Warmth',
  text:['Every night this season there has been a wolf at the edge of your warmth. White, thin, with a scorched patch on its flank that has healed into a pale scar.','It does not come closer. It does not go away. It lies in the snowmelt with its chin on its paws, and watches you, and when you look back, it looks away.'],
  choices:[
    { t:'Share your kill with it', h:'A wolf that remembers mercy.', fx:{ flags:{ scorch:true }, wild:2 }, out:['You push half a goat to the edge of the warmth and go back to your hoard. In the morning the goat is gone, and the wolf is still there.','The next night it is a little closer. The night after that, it sleeps with its back against the warm rock of your cave. You name it Scorch, because Snikkit insists on writing something down.'], go:'lair' },
    { t:'Chase it off', fx:{ dread:2 }, out:['You roar. It runs. It does not come back.','Some nights, very far off in the pines, you hear one wolf howling on its own.'], go:'lair' },
  ] },
});

/* who may sit by the fire, and when (season index) */
const TALKS1 = [
  { id:'scorch',   name:'A white wolf', t:'At the edge of the warmth', from:1, req:(s) => !!s.flags.pupSpared },
  { id:'snikkit1', who:'P2', t:'Why do you write everything down?', from:1, req:(s) => s.flags.goblins === 'allied' },
  { id:'edda1',    who:'P9', t:'The rule about being eaten first', from:1, req:(s) => ['kindled','saved'].includes(s.places.kettle) },
  { id:'mirelle1', who:'P3', t:'Your mother', from:1, req:(s) => !!s.done.hut },
  { id:'gnash',    who:'P1', t:'The Mushroom War', from:2, req:(s) => s.flags.goblins === 'allied' },
  { id:'aurelia1', who:'P4', t:'The High Warden', from:2, req:(s) => s.flags.aurelia === 'held' },
  { id:'snikkit2', who:'P2', t:'Two hundred lanterns', from:3, req:(s) => s.flags.goblins === 'allied', h:'Before the troll comes' },
  { id:'edda2',    who:'P9', t:'If the troll comes', from:3, req:(s) => ['kindled','saved'].includes(s.places.kettle), h:'Before the troll comes' },
  { id:'mirelle2', who:'P3', t:'How to fight a troll', from:3, req:(s) => !!s.done.hut, h:'Before the troll comes' },
  { id:'aurelia2', who:'P4', t:'The lantern', from:3, req:(s) => s.flags.aurelia === 'held', h:'Before the troll comes' },
];

/* ── Saga battles: moments inside the fight ── */
const F0 = (B) => B.foes[0];
ENCOUNTERS.pup.beats = [
  { id:'whimper', guard:0, img:'C43', kicker:'Your first fight', title:'It Whimpers',
    when:(B) => F0(B).hp > 0 && F0(B).hp <= F0(B).max * .5,
    text:['The wolf yelps and goes down on its belly in the snow, smoking, ears flat against its skull. Up close it is barely bigger than you.','It is not hunting any more. It is shaking.'],
    choices:[
      { t:'Let it run', h:'Mercy. Wolves remember.', end:'win', fx:{ flags:{ pupSpared:true }, hope:2, wild:-2 } },
      { t:'Finish it', h:'Food. The pack will remember too.', end:'win', fx:{ flags:{ pupKilled:true }, hp:8, wild:5 } },
    ] },
];
ENCOUNTERS.patrol.beats = [
  { id:'helm', img:'C44', who:'P10', kicker:'Ser Aldric', title:'The Helm Comes Off',
    when:(B) => F0(B).hp > 0 && F0(B).hp <= F0(B).max * .6,
    text:['Your fire catches his visor and he tears the helm off with a shout, throwing it smoking onto the ice. Under it is a face no older than twenty, blistered on one cheek, terrified and furious at being terrified.','"Ser Aldric of the Quench!" he shouts, mostly to himself. "Fourth company! I do not run!"','Behind him, the rest of the riders are running.'],
    choices:[
      { t:'Fight on', h:'He will come again, harder.', log:'He jams the helm back on and comes at you again, roaring.', act:(B) => { F0(B).st.fury = (F0(B).st.fury || 0) + 1; } },
      { t:'Lower your head and wait', h:'Give him the chance to stop.', end:'win', fx:{ flags:{ yielded:true }, hope:3 } },
    ] },
  { id:'ice', guard:0, img:'C45', kicker:'The river', title:'The Ice Gives Way',
    when:(B) => F0(B).hp > 0 && F0(B).hp <= F0(B).max * .25,
    text:['Your heat has been in the river all fight. Now the river answers. The ice under Aldric groans, cracks across in a long white line, and drops him into the black water up to his chest.','He grabs at the edge. The edge breaks. His armour is pulling him down.'],
    choices:[
      { t:'Catch him', h:'Drag him out.', end:'win', fx:{ flags:{ caught:true }, hope:4 } },
      { t:'Let the river have him', h:'It would be quick.', end:'win', fx:{ dread:8, wild:4 }, act:(B) => { B.win = 'ashbyDrowned'; } },
    ] },
];
ENCOUNTERS.raid.beats = [
  { id:'plea', guard:1, img:'C46', who:'P4', kicker:'The novice', title:'Aurelia Steps Between',
    when:(B) => B.foes[1] && B.foes[1].hp > 0 && B.foes[1].hp <= B.foes[1].max * .4,
    text:['The warden is down on one knee, her chains gone dull, when the novice with the lantern drops it in the snow and runs. Not away. Between.','She stands in front of the warden with her arms out, shaking so hard you can hear her teeth. "Please," she says. "She taught me my letters."'],
    choices:[
      { t:'Hold your fire', h:'The warden lives.', end:'win', fx:{ flags:{ plea:'heard' }, hope:4 } },
      { t:'Burn through', h:'Finish the warden.', log:'You burn past the girl. She will never forget it.', fx:{ flags:{ plea:'burned' }, dread:8, wild:3 }, act:(B) => { B.foes[1].hp = 0; } },
    ] },
];
ENCOUNTERS.grinder.beats = [
  { id:'scorch', img:'C47', kicker:'Out of the dark', title:'A Scorched Wolf',
    when:(B, s) => B.turn >= 2 && !!s.flags.scorch,
    text:['A white shape comes out of the dark at a dead run: Scorch, the wolf you let go, the wolf you fed. And behind Scorch, the whole pack.','They do not go for you. They go for the Grinder\'s heels.'],
    choices:[ { t:'Together', log:'The wolves hang off the Grinder\'s heels. He roars and stumbles, flailing at them.', act:(B) => { hit(B, F0(B), 10); F0(B).st.fear = 2; } } ] },
  { id:'lanterns', img:'C48', kicker:'The warren', title:'Two Hundred Lanterns',
    when:(B, s) => F0(B).hp > 0 && F0(B).hp <= F0(B).max * .7 && !!s.flags.lanternPlan,
    text:['On the cliffs above the pass, a light comes on. Then another. Then two hundred, all at once, in a ring: the goblins of the warren, every one of them holding up a lantern, and Snikkit at the front with two.','The Grinder throws an arm over his eyes and screams like a rockslide.'],
    choices:[ { t:'"Light it all!"', log:'The light hurts him. The night feels shorter.', act:(B) => { B.dawn = Math.max(1, B.dawn - 2); F0(B).st.blind = 2; } } ] },
  { id:'aurelia', img:'C50', who:'P4', kicker:'A Quench lantern', title:'Aurelia\'s Light',
    when:(B, s) => B.turn >= 3 && s.flags.aurelia === 'held' && !!s.flags.aureliaLantern,
    text:['Aurelia climbs onto a boulder right in front of the Grinder, which is the bravest and stupidest thing you have ever seen, and holds her grey lantern up into his face.','"In the name of the Quench," she says, "go away."'],
    choices:[ { t:'Strike while he is blind', log:'He reels back, blinking, swinging at nothing.', act:(B) => { F0(B).st.blind = 3; hit(B, F0(B), 6); } } ] },
  { id:'kettle', img:'C49', who:'P9', kicker:'Kettle', title:'Eighty Torches',
    when:(B, s) => F0(B).hp > 0 && F0(B).hp <= F0(B).max * .4 && !!s.flags.kettleOath && s.places.kettle !== 'lost',
    text:['Up the pass comes a river of fire: eighty torches, and under them all of Kettle, in their shirtsleeves, with pitchforks and pans. Edda is at the front. The mayor is next to her, very pale, holding the biggest torch.','"We are done being eaten!" Edda shouts.'],
    choices:[
      { t:'"Let them help!"', h:'Fire from all sides.', log:'Eighty torches go into the Grinder at once. The smell is indescribable.', fx:{ hope:3 }, act:(B) => { hit(B, F0(B), 16); B.dawn = Math.max(1, B.dawn - 1); } },
      { t:'"Get back! Stay safe!"', h:'They will cheer you on from the rocks.', log:'They pull back to the rocks and cheer. You fight better for it.', fx:{ hope:5, hp:15 } },
    ] },
];
