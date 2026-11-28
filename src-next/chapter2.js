/* ═══════════ CHAPTER TWO · THE GREY HOLD ═══════════ */
Object.assign(ENEMIES, {
  hunter: { name:'Frost Huntsman', art:'V6', sil:'knight', hp:26, tags:['human'], moves:['spear','net','spear'], silver:14 },
  vexar:  { name:'Vexar',          art:'V5', sil:'troll',  hp:130, tags:['frost','boss','dragon'], moves:['coldfire','wingbeat','vchains','brood','coldfire','wingbeat'] },
});
Object.assign(MOVES, {
  spear:    { k:'atk', dmg:8,  t:'thrusts a boar-spear' },
  net:      { k:'spc', dmg:4,  t:'throws a weighted net', label:'Net' },
  coldfire: { k:'spc', dmg:11, t:'breathes cold fire', label:'Cold fire' },
  wingbeat: { k:'atk', dmg:8,  t:'batters you with his wings' },
  vchains:  { k:'spc', dmg:5,  t:'lashes you with his chains', label:'Chains' },
  brood:    { k:'def', blk:14, t:'folds his wings around himself', label:'Brood' },
});
Object.assign(ENCOUNTERS, {
  vexarDuel: { foes:['vexar'], bg:'A8', flee:false, breakAt:.55 },
  hunters:   { foes:['hunter','hunter'], bg:'A10', flee:false },
  siege:     { foes:['knight','knight','warden'], bg:'A4', flee:false },
  gate:      { foes:['knight','warden','knight'], bg:'A7', flee:false },
  vexar:     { foes:['vexar'], bg:'A11', flee:false, redeem:true },
});
BG_FALLBACK.A10 = 'radial-gradient(30% 30% at 60% 60%,rgba(240,160,80,.3),transparent 70%),linear-gradient(180deg,#26313b,#10161c)';
BG_FALLBACK.A11 = 'radial-gradient(40% 40% at 50% 30%,rgba(166,212,238,.35),transparent 70%),linear-gradient(180deg,#1c2630,#0a0e12)';
PEOPLE.P6 = { name:'Lord Harrow', mono:'H' };
PEOPLE.P5 = PEOPLE.P5 || { name:'Ysolde Marr', mono:'Y' };
PLACES.rimeholt = { name:'Rimeholt', x:24, y:70, icon:'⛫', kind:'site', ch:2, blurb:'A stockade of ice-blocks and furs. Lord Harrow sells winter to anyone who can pay, and winter has been very good for business.' };
ACH.push(
  { id:'brother',  t:'Brother',             d:'Break Vexar\'s chains with fire freely given.' },
  { id:'bell',     t:'The Bell Falls Silent', d:'Take the Grey Hold.' },
  { id:'undermine',t:'Undermined',          d:'Enter the Grey Hold through a goblin tunnel.' },
  { id:'mercy2',   t:'Not Like Them',       d:'Spare the High Warden.' },
);
const SEASON_OPEN_2 = { 1:'ch2summer', 2:'ch2ashfall' };
const canRedeem = (s = S) => s.hope >= 40 && (s.flags.knowsVexar || s.flags.chainsLore);

function startChapter2(){
  const keep = S.flags;
  S.chapter = 2; S.season = 0; S.flights = 3; S.done = {}; S.hunted = -1; S.chapterDone = false;
  S.flags = Object.assign({}, keep, { dawned: keep.dawned });
  S.hp = S.maxHp;
  openScene('ch2open');
}

function eventAt2(id, s = S){
  const f = s.flags, d = s.done, se = s.season;
  switch(id){
    case 'pass': if(!d.vexarSeen) return { scene:'ch2open', label:'Vexar is waiting.' }; return null;
    case 'rimeholt':
      if(!d.harrow) return { scene:'harrow', label:'Lord Harrow wants to talk business.' };
      if(f.harrow === 'pact' && se >= 1 && !d.harrowBetray) return { scene:'harrowBetray', label:'Smoke over Rimeholt. Something is wrong.' };
      return null;
    case 'warren':
      if(!d.tunnel && f.goblins) return { scene:'tunnel', label:'Old Gnash has a plan involving shovels.' };
      return null;
    case 'hut': if(!d.chains) return { scene:'chainsLore', label:'Mirelle knows something about chains.' }; return null;
    case 'kettle': case 'ashby': case 'hollin': {
      if(s.places[id] === 'lost') return null;
      if(!d.refugees && se === 0 && id === firstSaved(s)) return { scene:'refugees', label:'Refugees from the north are at the gate.' };
      if(id === 'ashby' && f.aurelia && !d.aureliaMeet && se <= 1) return { scene: f.aurelia === 'held' ? 'aureliaHeld' : 'aureliaFree', label:'Aurelia wants to talk.' };
      if(se === 2 && !d['kindle2_' + id] && s.places[id] === 'frozen') return { scene:'kindleLate_' + id, label:'It could still be warmed.' };
      return null; }
    case 'pines': if(s.hunted === se) return null; return { scene:'pines', label:'The wolves are back.' };
    case 'hold': if(se === 2 && !d.hold) return { scene:'holdApproach', label:'The Grey Hold. It is time.' }; return null;
  }
  return null;
}
function firstSaved(s){ return ['kettle','ashby','hollin'].find(v => s.places[v] === 'saved' || s.places[v] === 'kindled') || 'kettle'; }

Object.assign(SCENES, {
/* ── Opening: Vexar on the pass ── */
ch2open: { place:"Grinder's Pass", title:'The Answer',
  pages: (s) => [
    { bg:'D01', text:[
      'He is waiting on the pass where you left the Grinder, coiled around the rock like frost around a branch. Snow has settled on him in the night and he has not shaken it off.',
      'Up close he is smaller than you expected, and older somehow, and the chains have worn grooves in his scales: at the neck, the wrists, the base of each wing. Old grooves. Healed and reopened and healed again.',
    ] },
    { bg:'D01', who:'V5', text:[
      '"They told me you would come," says Vexar. His voice is cold and quiet, a voice that has only ever been allowed to whisper. "They told me what you are. A fire. A sin. The thing that ends the world."',
      s.flags.knowsVexar ? 'You know his story. The egg they kept. The cellar. The cold water. Hearing it from his own mouth is worse.' : 'He looks like you. Under the frost, under the chains, the shape of his skull is your shape. The set of his eyes is your eyes.',
      '"High Warden Ysolde says I may bring you back alive," he says. "Or not. She says it does not matter which."',
    ] },
  ],
  choices:[
    { t:'"Do you want to?"', ask:true, reply:['Vexar opens his mouth to answer and then closes it again. It is clearly not a question anyone has ever asked him.','"I want," he says slowly, testing the word, "for the bell to stop."'] },
    { t:'"Why are your flames blue?"', ask:true, reply:['"Cold water," he says. "Every day. From the Lake of Ash. They pour it down my throat at dawn and at dusk, so the fire never takes."','He breathes out. The snow in front of him does not melt. It freezes harder, into little blue crystals. "This is what is left."'] },
    { t:'Fight him', h:'He is strong, and he does not want to stop.', fight:{ enc:'vexarDuel', win:'vexarBreaks', lose:'vexarWins' } },
    { t:'Call him brother', h:'He has never heard the word.', req:(s) => !!s.flags.knowsVexar, fx:{ hope:4, flags:{ calledBrother:true }, done:'vexarSeen' }, img:'D24', who:'V5',
      out:['Vexar flinches as if you had struck him. For a long moment the cold fire in his throat goes out entirely, and he is just a thin, frightened dragon on a mountain.','"I have no brother," he says, and leaves. He flies badly. He has never been allowed to fly far. You watch him all the way to the horizon.'] },
    { t:'Let him go', fx:{ done:'vexarSeen' }, img:'D24', out:['You turn your back. It is either the bravest or the stupidest thing you have ever done.','Behind you, chains rattle. Wings open. Then nothing but the wind, and a trail of blue frost leading north.'] },
  ] },
vexarBreaks: { bg:'A7', place:"Grinder's Pass", title:'The Bell Calls',
  text:['Far to the north, the bell of the Grey Hold rings three times. Vexar freezes mid-strike, as if the sound were a hand on his collar.','"Not yet," he says, to the bell or to you, and his voice cracks on it. Then he is gone, trailing frost and chains, and the pass is yours.'],
  choices:[ { t:'Fly home', fx:{ done:'vexarSeen', flags:{ duelled:true }, dread:3 } } ] },
vexarWins: { bg:'D01', place:"Grinder's Pass", title:'Cold',
  text:['You wake in the snow with frost in your lungs. Vexar is gone. He could have dragged you north in chains. He did not.','In the snow beside you, very carefully, someone has drawn the shape of a dragon with one claw. Then scratched it out.'],
  choices:[ { t:'Limp home', fx:{ done:'vexarSeen', hope:-3 } } ] },

/* ── Lord Harrow ── */
harrow: { place:'Rimeholt', title:'A Man Who Sells Winter',
  pages:[
    { bg:'A10', text:[
      'Rimeholt is a stockade of ice-blocks and black timber in a frozen valley. Sledges loaded with ice and furs come and go through its gate all day. The guards do not run when they see you. They send a runner inside, and then they open the gate.',
    ] },
    { bg:'D03', who:'P6', text:[
      'Lord Harrow receives you in a hall made of ice, wearing more furs than any one animal has ever owned. He does not seem afraid of you. He seems to be pricing you.',
      '"The Quench sell the north its faith," he says. "I sell it everything else. Furs. Ice. Grain, to the villages that can still pay. Winter is my trade, dragon. You are very bad for trade."',
      '"So. A proposal."',
    ] },
  ],
  choices:[
    { t:'"Who buys ice in a land made of it?"', ask:true, reply:['Harrow smiles, delighted. "Clean ice, cut and stored. For meat, for medicine, for the Quench\'s holy water. The Grey Hold alone takes forty sledges a month."','"Also," he adds, "nobody else is allowed to cut it. That helps."'] },
    { t:'"What happens to the villages that cannot pay?"', ask:true, reply:['"They pay later," says Harrow. "With interest." He shrugs, a mountain of fur rising and falling. "Or they pay with their land. Or their sons, for my huntsmen. Everyone pays, dragon. That is what winter is."'] },
    { t:'"What is the proposal?"', ask:true, reply:['"You keep your south. I keep my north. And every season, a little something from me to you, to keep us both reasonable." He snaps his fingers and a servant brings a chest. It is full of gold.','"Think of it," says Harrow, "as rent."'] },
    { t:'Take his gold', img:'D27', h:'A pact. 30 gold now, 10 each season.', fx:{ gold:30, flags:{ harrow:'pact' }, done:'harrow' },
      out:['He smiles like a man who has just bought something cheap. The gold is real, at least. It is cold when it arrives, and warm by morning.','Snikkit counts it twice. "It is all there," he says. "That is what worries me."'] },
    { t:'Burn his ice stores', h:'His huntsmen will fight.', fight:{ enc:'hunters', win:'harrowBurned', lose:'defeat' } },
    { t:'Tell him the winter is ending', img:'D28', fx:{ dread:5, flags:{ harrow:'warned' }, done:'harrow' },
      out:['"Everything ends," says Harrow. "The trick is to sell before it does."','He is already writing to the Grey Hold before your shadow leaves his wall.'] },
  ] },
harrowBurned: { bg:'D04', place:'Rimeholt', title:'Meltwater',
  text:['Rimeholt\'s ice-stores go up in a roar of steam that you can see from Kettle. Twelve years of hoarded winter runs down the hill as water, and the river below, for the first time in a decade, rises.','The villages Harrow starved will hear of this by nightfall. So will Harrow\'s friends in the Grey Hold. Harrow himself is last seen on a sledge, going north very fast, still wearing all of his furs.'],
  choices:[ { t:'Fly home', fx:{ hope:10, dread:4, gold:20, flags:{ harrow:'burned' }, done:'harrow' } } ] },
harrowBetray: { bg:'D05', place:'Rimeholt', title:'Business Is Business',
  text:['Rimeholt is empty. Harrow is gone, and so are his furs, his ledgers and his huntsmen. On the gate, nailed with an icicle, is a receipt from the Grey Hold.','For information regarding the dragon\'s lair, the location of its hoard and the names of its allies: paid in full.','Snikkit reads it twice. Then he writes "HARROW" in his ledger, in a column he has labelled "LATER".'],
  choices:[ { t:'Remember this', fx:{ flags:{ betrayed:true }, done:'harrowBetray', hope:-2 } } ] },

/* ── The tunnel ── */
tunnel: { place:'The Warren', title:'Shovels',
  pages:[
    { bg:'D06', who:'P1', text:[
      'Old Gnash unrolls a map across the warren floor. It is mostly gravy stains. One of the gravy stains is, apparently, the Grey Hold.',
      '"The Grey Hold sits on rock," he says. "Rock has insides. Goblins are very good at insides."',
    ] },
    { bg:'D06', who:'P2', text:[
      'Snikkit coughs. "It would take a season. And forty gold. Shovels are not free. Neither are goblins, technically, under the new arrangements."',
      '"What new arrangements?" says Old Gnash.',
      '"The ones where you pay us," says Snikkit. "I wrote them down."',
    ] },
  ],
  choices:[
    { t:'"How do you know where to dig?"', ask:true, reply:['"The Quench have a chapel," says Old Gnash. "Chapels have bells. Bells ring. Rock carries the sound." He taps the side of his very large ear. "We have been listening to that bell for three hundred years. We could dig to it blindfolded."','"We will be digging blindfolded," says Snikkit. "It is a tunnel."'] },
    { t:'Pay for the tunnel', h:'40 gold. A way into the Hold.', req:(s) => s.gold >= 40, fx:{ gold:-40, flags:{ tunnel:true }, done:'tunnel' }, img:'D07',
      out:['The warren disappears underground for a season. Occasionally you hear singing through the rock, far to the north, and once, faintly, an argument about who forgot the lunch.'] },
    { t:'Not now', go:'map', refund:true },
  ] },

/* ── Mirelle and the chains ── */
chainsLore: { place:"Mirelle's Hut", title:'Cold Iron',
  pages:[
    { bg:'C16', who:'P3', text:[
      'Mirelle is waiting with tea, which you cannot drink, and a book, which she reads to you.',
      '"His chains were forged on the shore of the Lake of Ash," she says, "from the same iron that drowned your mother. Quench iron. They feed on fire."',
    ] },
    { bg:'D08', who:'P3', text:[
      '"Burn them, and they drink it, and grow colder. The harder you breathe, the tighter they hold. That is how they kept your kind down for long enough to drown them."',
      'She closes the book. "But fire that is given, not taken. Given freely, to someone who does not ask for it, by someone who wants nothing back..." She shrugs. "No one has ever tried. No dragon has ever cared enough about a Quench dragon to try."',
    ] },
  ],
  choices:[
    { t:'"How would I give it?"', ask:true, reply:['"The way you gave it to Kettle," says Mirelle. "To Hollin. To that ferry. Slowly. Without wanting to win."','"And he has to believe you. That is the hard part. People who are loved are easier to believe. Do you understand? It is not only about him. It is about what the world thinks of you, by then."'] },
    { t:'Remember every word', img:'D29', h:'With enough hope, you could free him.', fx:{ flags:{ chainsLore:true }, done:'chains', hope:2 },
      out:['When you leave, Mirelle calls after you from the doorway: "And bring him here after. He will need a warm room and somebody who does not want anything from him."'] },
  ] },

/* ── Refugees ── */
refugees: { place:'Refugees', title:'Out of the North',
  pages:[
    { bg:'D09', text:[
      'They come in a long grey line out of the north: families from villages under Harrow\'s ice and the Quench\'s bells, pulling sledges, carrying children, carrying what they could. They have heard there is a place in the south where the snow melts.',
      'There are a lot of them. More every day. Your villages are not large.',
    ] },
    { bg:'D09', who:'P9', text:[
      'Edda meets you at the edge of the column, wrapped in three shawls and very angry.',
      '"Two hundred," she says. "Two hundred mouths, and more behind them. We can feed half. Maybe. If nobody eats."',
      '"I am not telling them to go back," she adds. "I am telling you so you know. You decide."',
    ] },
  ],
  choices:[
    { t:'"Where are they from?"', ask:true, reply:['"Everywhere north of the pass," says Edda. "Villages Harrow bought. Villages the Quench drowned for keeping a fire. One woman walked from the coast. Forty days." She shakes her head. "Forty days, with a baby, because somebody told her a dragon had come back."'] },
    { t:'Take them in', h:'Hope, and more mouths.', fx:{ hope:12, gold:-15, done:'refugees' }, img:'D10',
      out:['It is crowded. It is loud. It is warm. By the end of the season the refugees are digging new houses and the old villagers are pretending to complain about it.','Edda has adopted at least four of them. She denies this.'] },
    { t:'Send them to the warren', req:(s) => s.flags.goblins === 'allied', fx:{ hope:8, done:'refugees', flags:{ warrenGrew:true } }, img:'D11',
      out:['Old Gnash takes one look and says the warren could use more hands that are not goblin-shaped. Within a week the humans are mining and the goblins are learning to bake.','The bread is terrible. Everyone eats it anyway.'] },
    { t:'Turn them away', img:'D30', fx:{ hope:-8, dread:4, gold:10, done:'refugees' },
      out:['They go on south, past your warmth, into the dark. Some of them leave payment anyway, for the night they spent near your fire.','Edda does not speak to you for a season.'] },
  ] },

/* ── Aurelia ── */
aureliaFree: { place:'Ashby', title:'A Letter, and Then a Girl',
  pages:[
    { bg:'D12', who:'P4', text:[
      'Aurelia is waiting at the ford with her hood down and her mother\'s seal on a stolen letter. She looks thinner. She looks like she has not slept.',
      '"She is going to march," she says. "Three companies. Before the summer is out. And after that she is going to bring Vexar against you." She hesitates. "I can open the north gate of the Hold. If you come."',
    ] },
  ],
  choices:[
    { t:'"Why would you betray your mother?"', ask:true, reply:['Aurelia is quiet for a long time.','"I took the grass home," she says. "In my glove. I planted it in a pot in my room and I kept it by the window. My mother found it. She poured holy water on it until it died, and then she made me watch her burn the pot."','"It is not betrayal," she says, "if you are right."'] },
    { t:'"What is Vexar to her?"', ask:true, reply:['"The Answer," says Aurelia. "That is what she calls him. Her answer to you. She has been raising him for this since before I was born."','"She talks to him more than she talks to me."'] },
    { t:'Accept her help', img:'D31', fx:{ flags:{ inside:true }, done:'aureliaMeet', hope:3 },
      out:['"Ashfall," she says. "When the bell rings for evening prayer. I will be at the north gate with a lantern."','Then she is gone, back to a fortress where she is the only person who knows what green grass looks like.'] },
    { t:'Tell her to stay safe', fx:{ done:'aureliaMeet', hope:5 },
      out:['She laughs, for the first time since you have known her. "Nothing in the Grey Hold is safe," she says. "But thank you."'] },
  ] },
aureliaHeld: { place:'Your lair', title:'The Guest',
  pages:[
    { bg:'A3', who:'P4', text:[
      'Aurelia has spent the winter teaching Snikkit to read faster and learning to sleep in a warm room. She has a ledger full of drawings now: grass, mostly, and goblins, and one very careful study of your left foot.',
      'Now she stands at the mouth of your cave, looking north.',
      '"Send me back," she says. "My mother will believe I escaped. I can open the north gate when you come."',
    ] },
  ],
  choices:[
    { t:'"Will she believe you?"', ask:true, reply:['"She will believe I hate you," says Aurelia. "That is the only thing she has ever believed about me." She smiles, without much happiness in it. "It will be the first time it was useful."'] },
    { t:'Send her back', img:'D32', fx:{ flags:{ inside:true, aurelia:'free' }, done:'aureliaMeet' }, out:['She leaves at dawn with a story about a daring escape. Snikkit has helped her rehearse it. It is a very good story. It involves a rope made of goblin socks.'] },
    { t:'Keep her safe here', img:'D33', fx:{ done:'aureliaMeet', hope:4 }, out:['She does not argue. She does look north for a long time, every evening, until the light goes.'] },
  ] },

/* ── The siege ── */
siege: { place:'The siege', title:'Three Companies',
  pages: (s) => [
    { bg:'D13', text:[
      `The Quench come in the last week of summer: three companies in ice-steel, marching under the snuffed candle, with water barrels on carts and chains on their shoulders. They stop outside ${PLACES[firstSaved(s)].name}, and they begin pouring water on the snow.`,
      'It freezes where it lands. They are building a wall of ice around the village. Around your warmth.',
    ] },
    { bg:'D13', who:'P5', text:[
      'At their head rides a woman with short grey hair and a scar across her chin. She does not look up at you. She does not need to.',
      '"In the name of the Quench," says High Warden Ysolde Marr, "this fire ends today."',
    ] },
  ],
  choices:[
    { t:'"Why do you hate fire?"', ask:true, reply:['Ysolde Marr looks up at you, at last.','"I was nine," she says, "when the last of the fire-priests burned my village for hiding a Quench novice. I watched my mother try to put out our roof with snow." Her voice does not change at all. "Fire takes. That is all it has ever done. Your kind only taught it to smile while it did."'] },
    { t:'Defend the village', fight:{ enc:'siege', win:'siegeWon', lose:'siegeLost' } },
  ] },
siegeWon: { bg:'D14', who:'P5', place:'The siege', title:'The Retreat',
  text:['The ice wall melts in a single breath. The companies break. Ysolde Marr is the last to leave the field, walking, her horse dead in the slush behind her.','"Come to the Hold, then," she calls up to you, not loudly. "Come and see what we built to answer you."'],
  choices:[ { t:'Fly home', fx:{ hope:8, flags:{ siegeWon:true }, done:'siege' } } ] },
siegeLost: { bg:'D15', place:'The siege', title:'Water and Ash',
  text: (s) => [`They drive you off with water and chains, and spend the night drowning every hearth in ${PLACES[firstSaved(s)].name}. The people survive. The fires do not.`, 'When you return, the villagers are already relighting them, one by one, with coals they hid in their boots.'],
  choices:[ { t:'Endure', fx:{ hope:-10, gold:-15, done:'siege' } } ] },

/* ── Season openings ── */
ch2summer: { place:'The Spring', title:'The Second Summer',
  pages: (s) => [
    { bg:'D16', text:[
      'The summer is longer this year. Everyone says so. In the south they have started planting things that need more than six weeks, just to see.',
      'Around your spring, the snow does not come back at all.',
    ] },
    { bg:'A5', who: s.flags.goblins ? 'P2' : null, text:[
      s.flags.goblins ? 'Snikkit reads the reports aloud from his ledger: Quench companies gathering at the Grey Hold. Harrow\'s riders on every road. And one line underlined twice: "the blue one has been seen flying at night, alone, in circles."' : 'The goblins leave another charcoal note: "GRAY ARMY COMING. ALSO BLU DRAGON FLYS AT NITE. ALONE. IN CIRCLS."',
    ] },
  ],
  choices:[ { t:'Fly', go:'map' } ] },
ch2ashfall: { place:'The Grey Hold', title:'The Bell',
  pages: (s) => [
    { bg:'D17', text:[
      'Ash falls again, and with it, the bell of the Grey Hold starts ringing and does not stop. Day and night. It rings for prayer, for war, for the dragon in its cellar.',
      'In Kettle, people stuff their ears with wool. In the warren, the goblins sing louder to drown it out.',
      'Before winter comes back, one of you will have to silence it.',
    ] },
    ...(s.flags.tunnel ? [{ bg:'D07', who:'P1', text:['Old Gnash sends word, by way of a very dusty goblin who has clearly come all the way up the tunnel at a run: it is finished. It comes up under the chapel floor.','"Directly under the altar," pants the goblin. "Gnash says it is very satisfying."'] }] : []),
  ],
  choices:[ { t:'Fly', go:'map' } ] },

kindleLate_kettle:  { bg:'C11', place:'Kettle', title:'Last Chance', text:['Kettle shivers at the edge of your warmth. Edda is breaking up chairs again.'], choices:[ { t:'Kindle it', fx:{ kindle:'kettle', hope:6, done:'kindle2_kettle' }, img:'C12' }, { t:'Not now', go:'map', refund:true } ] },
kindleLate_ashby:   { bg:'A9', place:'Ashby', title:'Last Chance', text:['Ashby shivers at the edge of your warmth. The ferry is frozen in again.'], choices:[ { t:'Kindle it', fx:{ kindle:'ashby', hope:6, done:'kindle2_ashby' }, img:'C20' }, { t:'Not now', go:'map', refund:true } ] },
kindleLate_hollin:  { bg:'C21', place:'Hollin', title:'Last Chance', text:['Hollin shivers under the peaks. The children are back on the roof.'], choices:[ { t:'Kindle it', fx:{ kindle:'hollin', hope:6, done:'kindle2_hollin' }, img:'C22' }, { t:'Not now', go:'map', refund:true } ] },

/* ── The assault ── */
holdApproach: { place:'The Grey Hold', title:'Under the Bell',
  pages: (s) => [
    { bg:'D18', text:[
      'The Grey Hold stands on its cliff like a tombstone with towers. Every window is lit. Every wall is wet: they have been pouring water down the stones for days, to make them hard to burn.',
      'The bell is still ringing. Up close, you can feel it in your teeth.',
    ] },
    { bg:'D18', text:[
      s.flags.tunnel ? 'Somewhere under the chapel, forty goblins are waiting with shovels and a great deal of excitement.' : '',
      s.flags.inside ? 'At the north gate, one lantern swings back and forth. Back and forth. Aurelia.' : '',
      !s.flags.tunnel && !s.flags.inside ? 'There is no secret way in. There is only the gate, and the wall, and a great many lances.' : '',
      'Above it all, in the highest tower, something blue moves behind the bell.',
    ] },
  ],
  choices:[
    { t:'Come up through the goblin tunnel', h:'Skip the walls.', req:(s) => !!s.flags.tunnel, fx:{ ach:'undermine', done:'hold' }, go:'holdTower', img:'D19',
      out:['The chapel floor bursts upward in a shower of flagstones and goblins. By the time the Quench understand what has happened, you are already inside, and Old Gnash is ringing the bell himself, very badly, and laughing.'] },
    { t:'Fly to Aurelia\'s gate', h:'She opens it from inside.', req:(s) => !!s.flags.inside, fx:{ done:'hold', hope:3 }, go:'holdTower', img:'D20', who:'P4',
      out:['The north gate swings open on oiled hinges. Aurelia stands in it with her lantern, white-faced and furious and very brave.','"Up," she says. "He is in the bell tower. With her."'] },
    { t:'Break the gate', h:'The hard way.', fight:{ enc:'gate', win:'gateWon', lose:'gateLost' } },
  ] },
gateWon: { bg:'D21', place:'The Grey Hold', title:'Through the Gate',
  text:['The gate goes down in steam and splinters. Beyond it, in the courtyard, the Quench lay down their lances one by one. Some of them are crying. One of them, you notice, is Ser Aldric.','Above you, the bell has stopped. In the silence you can hear chains moving, high in the tower.'],
  choices:[ { t:'Climb the tower', fx:{ done:'hold' }, go:'holdTower' } ] },
gateLost: { bg:'D18', place:'The Grey Hold', title:'Driven Off',
  text:['The walls are too wet and the lances too many. You fall back into the snow with ice in your wings.','But they are exhausted too. When you rise again at dusk, the gate is still broken from your first attack.'],
  choices:[ { t:'Go again, through the breach', fx:(s) => ({ hp: Math.max(0, Math.round(s.maxHp * .6) - s.hp), done:'hold' }), go:'holdTower' } ] },

holdTower: { place:'The bell tower', title:'The High Warden',
  pages: (s) => [
    { bg:'D22', text:[
      'At the top of the tower, under the great bronze bell, Vexar is chained to the beams. Every chain is pulled tight. He cannot lift his head.',
      'In front of him stands High Warden Ysolde Marr, with a lantern in one hand and an iron key in the other.',
    ] },
    { bg:'A11', who:'P5', text:[
      '"Three hundred years," says Ysolde. "Three hundred years we kept the fire out of the world. Do you know what it cost? Do you know who paid?"',
      'She laughs, without any warmth at all. "Not us. Never us. The Ledger in the south paid for every lance, every chain, every barrel of water. We only did the drowning. They did the counting."',
    ] },
    { bg:'D22', who:'V5', text:[
      'She turns the key. The chains fall away from Vexar\'s collar, and only from his collar. The rest stay.',
      '"Answer," she says to him. "Put it out."',
      canRedeem(s) ? 'You remember what Mirelle said. Fire that is given, freely. And you think, for the first time, that he might believe you.' : 'Vexar rises. His eyes are wet. His breath is blue.',
    ] },
  ],
  choices:[
    { t:'"The Ledger paid you?"', ask:true, reply:['"For everything," says Ysolde. "For three hundred years. You think a church can afford an army?" She shakes her head. "Dragon gold, dragon. They took your mothers\' hoards and they paid us with them to drown the rest. Every coin has a mark on it. An open book. A quill."','"Go and look in the cellar," she says, "when this is over. If you are still alive."'] },
    { t:'"Vexar. You do not have to."', ask:true, reply:['Vexar looks at you, and then at Ysolde, and then at the bell.','"I do," he says. "I always have." But his breath, for one moment, is not quite as blue.'] },
    { t:'Face your brother', fight:{ enc:'vexar', win:'vexarDown', lose:'vexarLost' } },
  ] },

vexarDown: { place:'The bell tower', title: (s) => s.flags.vexarFreed ? 'Fire, Given' : 'The Answer, Silenced',
  pages: (s) => s.flags.vexarFreed ? [
    { bg:'D23', text:[
      'You do not breathe on him to hurt him. You breathe on the chains, slowly, the way you breathed into Kettle\'s hearth, the way you warmed Hollin house by house.',
      'The iron drinks it, and drinks it, and then, all at once, cannot hold any more. The chains go red, then white, then they are only water running down the tower stairs.',
    ] },
    { bg:'D23', who:'V5', text:[
      'Vexar stands up. He has never stood up without chains before. He does not know what to do with his wings. He opens them, very slowly, as far as they will go, and they keep going.',
      '"Brother," he says. He is trying the word out. It seems to fit.',
    ] },
  ] : [
    { bg:'D22', text:['Vexar goes down across the bell, and the bell rings one last time, cracked and terrible.'] },
    { bg:'D24', text:['He is alive. The chains are not broken, but he tears free of the beams, and with one long look at you he throws himself from the tower and flies north, badly, into the dark.','You will see him again. You are not sure which of you that thought frightens.'] },
  ],
  choices:[ { t:'Turn to the High Warden', fx:(s) => s.flags.vexarFreed ? { hope:12, ach:'brother', flags:{ vexar:'freed' } } : { dread:6, flags:{ vexar:'fled' } }, go:'ysolde' } ] },
vexarLost: { bg:'D24', place:'The bell tower', title:'Cold Fire',
  text:['The cold fire takes you full in the chest and you crash through the tower roof into the snow below.','When you climb back up, the tower is empty. Vexar is gone north. Ysolde Marr stands alone under the bell, as if waiting.'],
  choices:[ { t:'Face her', fx:{ flags:{ vexar:'fled' }, hope:-4 }, go:'ysolde' } ] },

ysolde: { bg:'A11', who:'P5', place:'The bell tower', title:'The Last of the Quench',
  text:[
    'Ysolde Marr has not moved. She has no lance, no chains, no dragon. Just a lantern, and the cracked bell over her head.',
    '"Well?" she says. "Finish it. That is what fire does."',
  ],
  choices:[
    { t:'"Not always."', ask:true, reply:['"Kettle has a fire in its hall," you tell her. "Hollin has smoke from every chimney. There is grass at Ashby. Your daughter planted some."','For the first time, Ysolde Marr looks away.'] },
    { t:'Spare her', img:'D34', h:'Let her live with what she did.', fx:{ hope:8, ach:'mercy2', flags:{ ysolde:'spared' } }, who:'P4',
      out:['"No," you say, and walk past her to the window. Behind you, after a long time, you hear her sit down on the tower floor.','Aurelia finds her there in the morning. What they say to each other, nobody else hears. But that afternoon, for the first time in three hundred years, someone lights a fire in the Grey Hold\'s great hall, and nobody puts it out.'], go:'ch2end' },
    { t:'Exile her north', img:'D35', fx:{ hope:3, dread:4, flags:{ ysolde:'exiled' } },
      out:['She walks out of the Grey Hold at dawn with nothing but her lantern, into the winter she spent her life defending. Nobody follows her.'], go:'ch2end' },
    { t:'Do what fire does', fx:{ dread:14, wild:8, flags:{ ysolde:'burned' } }, img:'D25',
      out:['The bell tower burns for three days. When it is done, there is no bell, no tower and no High Warden.','The north will never forget it. It will never stop being afraid of you. Some nights, neither will you.'], go:'ch2end' },
  ] },

ch2end: { place:'The Grey Hold', title:'The Bell Falls Silent',
  pages: (s) => [
    { bg:'D26', text:[
      'The Grey Hold is yours. In its cellars you find the Quench\'s treasury, and in the treasury, gold. Chests of it, cold, untouched for three hundred years.',
      'Every coin is stamped with the same mark: an open book, and a quill. The seal of the Ledger of Veyrmark, far in the south, where they still say that every coin in the realm was once a dragon\'s.',
    ] },
    { bg:'D26', who: s.flags.vexar === 'freed' ? 'V5' : null, text:[
      s.flags.vexar === 'freed' ? 'Vexar picks up one coin and holds it until it is warm. "Our mother\'s," he says. "Some of these are hers. I can feel it."' : 'One coin, when you touch it, hums. Faintly. Like something trying to remember its name.',
      'The winter is breaking. The south is waiting.',
    ] },
  ],
  choices:[ { t:'End of chapter two', fx:{ ach:'bell' }, go:'end' } ] },
});
