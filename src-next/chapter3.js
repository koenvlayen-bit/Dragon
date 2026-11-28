/* ═══════════ CHAPTER THREE · THE GILDED DEBT ═══════════ */
const SEASONS3 = [ { id:'harvest', name:'Harvest', flights:3 }, { id:'rains', name:'The Rains', flights:3 }, { id:'frost', name:'First Frost', flights:3 } ];
function SEAS(s = S){ return (s.chapter || 1) >= 3 ? SEASONS3 : SEASONS; }
function PL(s = S){ return (s.chapter || 1) >= 3 ? PLACES3 : PLACES; }
const LAIR3 = { x:22, y:78 };
const PLACES3 = {
  crown:      { name:'The Hollow Crown', x:22, y:78, icon:'♨', kind:'lair', blurb:'An ancient dragon tomb inside a hollow hill. The bones are old. The hoard around them is older.' },
  greywater:  { name:'Greywater',  x:45, y:68, icon:'⌂', kind:'town',  blurb:'A river village drowning in debt. Every roof has a Ledger mark painted on the door.' },
  road:       { name:'The Gold Road', x:44, y:44, icon:'⇄', kind:'site', blurb:'Treasure wagons roll from the mint to the capital every week, guarded by coin-knights.' },
  tarrow:     { name:'Tarrow Mint', x:18, y:38, icon:'◎', kind:'vault', blurb:'Chimneys, furnaces, and a vault where dragon gold is melted into crowns.' },
  shaft:      { name:'The Deep Shaft', x:20, y:14, icon:'◒', kind:'site', blurb:'Goblin mines in the north-western hills, dug under contract to the Ledger.' },
  assay:      { name:'The Old Assay', x:7,  y:57, icon:'✧', kind:'site', blurb:'A ruined tower on the moor where the Ledger once tested gold. Someone still lives there.' },
  ledgerhall: { name:'Ledgerhall', x:64, y:44, icon:'♜', kind:'city',  blurb:'The capital, and under its golden dome, the Ledger. Every debt in the realm is written here.' },
  saltbridge: { name:'Saltbridge', x:82, y:80, icon:'◎', kind:'vault', blurb:'The harbour. Its customs house keeps a vault for everything that comes in by sea.' },
};
Object.assign(ENEMIES, {
  coinknight: { name:'Coin-Knight',    art:'V7', sil:'knight', hp:36, tags:['human'], moves:['mace','tithe','shield','mace'], silver:30 },
  golem:      { name:'Vault Guardian', art:'V8', sil:'troll',  hp:72, tags:['construct'], moves:['windup','slam','grind'] },
  auditor:    { name:'The Auditor',    art:'V9', sil:'troll',  hp:170, tags:['construct','boss'], moves:['audit','windup','smash','grind','mace'] },
  vexarGilt:  { name:'Vexar, in gold chains', art:'V5', sil:'troll', hp:140, tags:['frost','boss','dragon'], moves:['coldfire','wingbeat','vchains','brood','coldfire'] },
});
Object.assign(MOVES, {
  mace:  { k:'atk', dmg:10, t:'swings a gilded mace' },
  tithe: { k:'spc', dmg:3,  t:'takes a tithe of your fire', label:'Tithe' },
  slam:  { k:'atk', dmg:15, t:'brings both fists down' },
  grind: { k:'def', blk:16, t:'locks its gears', label:'Lock' },
  audit: { k:'spc', dmg:6,  t:'reads your debts aloud', label:'Audit' },
});
Object.assign(ENCOUNTERS, {
  tithemen:  { foes:['coinknight'], bg:'A14', flee:false },
  caravan:   { foes:['coinknight','coinknight'], bg:'A14', flee:true },
  mint:      { foes:['golem'], bg:'A15', flee:false },
  customs:   { foes:['coinknight','golem'], bg:'A17', flee:false },
  bounty:    { foes:['coinknight','hunter','coinknight'], bg:'A16', flee:false },
  auditor:   { foes:['auditor'], bg:'A15', flee:false },
  vexarGilt: { foes:['vexarGilt'], bg:'A15', flee:false, redeem:true },
});
Object.assign(BG_FALLBACK, {
  A12:'linear-gradient(180deg,#3a2e18,#1a140a)',
  A13:'radial-gradient(40% 40% at 60% 30%,rgba(240,196,74,.35),transparent 70%),linear-gradient(180deg,#2a2236,#120e16)',
  A14:'linear-gradient(180deg,#e0a050 0%,#7a5420 45%,#2a1c0c)',
  A15:'radial-gradient(50% 40% at 50% 70%,rgba(240,196,74,.4),transparent 70%),linear-gradient(180deg,#1a160e,#0a0806)',
  A16:'radial-gradient(30% 30% at 50% 20%,rgba(255,220,150,.3),transparent 70%),linear-gradient(180deg,#2a2016,#100c08)',
  A17:'radial-gradient(30% 20% at 60% 60%,rgba(240,160,80,.35),transparent 70%),linear-gradient(180deg,#1c2a3a,#0a1018)',
});
Object.assign(PEOPLE, { P7:{ name:'Oriel Vance', mono:'O' }, P8:{ name:'Madam Selk', mono:'S' }, Q:{ name:'Brother Quill', mono:'Q' }, P11:{ name:'Brakka', mono:'B' } });
ACH.push(
  { id:'memory3',  t:'Blood Remembers',   d:'Reclaim three ancestral memories.' },
  { id:'debtfree', t:'Debts Forgiven',    d:'Burn the Ledger\'s books.' },
  { id:'returned', t:'Gilded Liberation', d:'Give the Last Hoard back to the people.' },
  { id:'eternal',  t:'The Eternal Hoard', d:'Keep every coin of the Last Hoard.' },
  { id:'unsigned', t:'Read the Small Print', d:'Refuse to sign the Ledger.' },
);

const PERKS = {
  furnace:  { t:'Deep Furnace',   d:'+1 heat every turn.' },
  breath:   { t:"Mother's Breath", d:'Your breath hits 3 harder.' },
  hide:     { t:'Gilded Hide',     d:'Start every fight with 8 block.' },
  hunger:   { t:'Old Hunger',      d:'Devour works below 35% and heals 16.' },
  song:     { t:'Song of Gold',    d:'+12 gold every season.' },
  longlife: { t:'Long Memory',     d:'+15 max health.' },
};
const perk = (id, s = S) => !!(s.c3 && s.c3.perks.includes(id));
function offerPerks(){
  const left = Object.keys(PERKS).filter(k => !S.c3.perks.includes(k));
  const a = left.splice(Math.floor(Math.random() * left.length), 1)[0], b = left[Math.floor(Math.random() * left.length)];
  S.c3.offer = [a, b].filter(Boolean);
}

function startChapter3(){
  S.chapter = 3; S.season = 0; S.flights = 3; S.done = {}; S.hunted = -1; S.chapterDone = false;
  S.c3 = { perks:[], greed:10, bounty:0, offer:[], vaults:{ tarrow:'sealed', saltbridge:'sealed' }, greywater:'indebted' };
  S.sel = 'greywater'; S.hp = S.maxHp;
  openScene('ch3open');
}
function placeState3(id, s = S){
  const k = PLACES3[id].kind;
  if(k === 'lair') return 'warm';
  if(k === 'vault') return s.c3.vaults[id] === 'open' ? 'reclaimed' : 'sealed';
  if(id === 'greywater') return s.c3.greywater === 'free' ? 'free' : 'indebted';
  if(id === 'shaft') return s.flags.shaft ? 'ally' : 'site';
  if(id === 'ledgerhall') return s.done.great ? 'fallen' : 'ledger';
  return 'site';
}
function eventAt3(id, s = S){
  const d = s.done, se = s.season, f = s.flags;
  switch(id){
    case 'greywater': if(!d.greywater) return { scene:'greywater', label:'The tithe-men are collecting.' }; return null;
    case 'road': if(d['caravan' + se]) return null; return { scene:'caravan', label: d.selk ? 'A treasure convoy is on the road.' : 'Wagons, and an old woman with a lot of rings.' };
    case 'shaft': if(!d.shaft) return { scene:'shaft', label:'The rock here sings. So do the goblins.' }; return null;
    case 'assay': if(!d.quill) return { scene:'quill', label:'A light in the ruined tower.' }; return null;
    case 'tarrow': if(s.c3.vaults.tarrow === 'sealed' && (f.vaultsKnown || se >= 1)) return { scene:'tarrow', label:'The mint vault. Your blood is in there.' }; return null;
    case 'saltbridge': if(s.c3.vaults.saltbridge === 'sealed' && (f.vaultsKnown || se >= 1)) return { scene:'saltbridge', label:'The customs vault at the harbour.' }; return null;
    case 'ledgerhall':
      if(!d.oriel) return { scene:'oriel', label:'An invitation, sealed in gold wax.' };
      if(se === 2 && !d.great) return { scene:'greatVault', label:'The Great Vault. It is time.' };
      return null;
  }
  return null;
}
const SEASON_OPEN_3 = { 1:'ch3rains', 2:'ch3frost' };

Object.assign(SCENES, {
/* ── Arrival ── */
ch3open: { place:'The Hollow Crown', title:'South, Following the Gold',
  pages: (s) => [
    { bg:'E01', place:'Over Veyrmark', text:[
      'You fly south for nine days with a Ledger coin in your claws, and the coin hums louder every day. On the sixth day the snow thins to grey. On the eighth there is grass under it. On the tenth morning the snow simply ends, as if someone had drawn a line.',
      'Below you lies Veyrmark: gold fields, white roads, rivers full of barges, and on the horizon a marble city with a dome that catches the sun like a hoard.',
      'You have never seen so much warmth that you did not make yourself.',
    ] },
    { bg:'A16', text:[
      'The coin leads you to a hollow hill in the south-west. Its entrance is a crack in the turf, half hidden by brambles, and inside it is dark and dry and very, very old.',
      'Curled around a scatter of dusty gold lie the bones of a dragon bigger than any living thing you have seen. Her ribs arch over you like the roof of a hall. Her skull is the size of Edda\'s whole house.',
      'The coins in the dust hum the same note as the one in your claws. When you set it down among them, the humming changes. It becomes, very faintly, a chord.',
    ] },
    s.flags.vexar === 'freed' ? { bg:'A16', who:'V5', text:[
      'Vexar lands beside you and goes very still. He has never seen another dragon, living or dead, except you.',
      '"This was a dragon\'s lair," he says. "Before the Ledger. Before the Quench." He touches the great skull with one claw, as gently as if it might wake. "We should sleep here. It feels... polite."',
    ] } : { bg:'A16', text:[
      'You sleep there that night, in the curve of the old ribs, and you dream in someone else\'s memories: a sky full of wings, a dome without gold on it, a voice that sounds like yours but older.',
    ] },
    s.flags.goblins === 'allied' ? { bg:'A16', who:'P2', text:[
      'In the morning something wriggles in your saddle-bag, and Snikkit climbs out, spectacles first. He has apparently been in there for nine days.',
      '"Do not look at me like that," he says, brushing crumbs off his ledger. "You are about to fly into the richest country in the world with no one to count for you. Somebody," he says, with great dignity, "has to count."',
    ] } : null,
  ].filter(Boolean),
  choices:[
    { t:'"Whose bones are these?"', ask:true, reply:[
      'Nobody answers. But when you lay your claw on the old gold, the humming swells, and for a heartbeat you see her: copper-red and enormous, asleep on this same hill with the whole south spread out below her like a blanket.',
      'Then she is bones again. The gold, though, is still warm where you touched it.'], img:'E02' },
    { t:'"What is the Ledger?"', ask:true, hide:(s) => s.flags.goblins !== 'allied', reply:[
      'Snikkit pushes his spectacles up his nose. "A bank," he says. "The biggest one. It lends money to kings, and to farmers, and to the Quench. Everyone in the south owes it something."',
      '"And where," he says, holding up the humming coin, "do you think a bank gets that much gold?"'] },
    { t:'Look out over Veyrmark', fx:{ note:'A new map: Veyrmark' }, go:'map' },
  ] },

/* ── Greywater ── */
greywater: { place:'Greywater', title:'Every Door Marked',
  pages:[
    { bg:'E03', text:[
      'Greywater is a river village of tall narrow houses that lean on each other like tired people. Every door has the same mark painted on it in gold: an open book and a quill.',
      'The Ledger\'s mark. It means: this house owes.',
      'Some doors have the mark twice. One has it seven times, the newest still wet.',
    ] },
    { bg:'E04', text:[
      'Two coin-knights in gilded plate are walking the street with a scribe, collecting. Outside a blue door, a family stands in the mud while the knights carry out their table, their chairs, their cradle.',
      'The father is not shouting. He has clearly done his shouting already. His wife holds a baby, and the baby is the only one making any noise.',
      '"Debts are sacred," the scribe tells the father, not unkindly. "Sacred things must be paid." He makes a small neat tick in his book.',
    ] },
  ],
  choices:[
    { t:'Ask the scribe what they owe', ask:true, reply:[
      'The scribe does not seem to find it strange to be questioned by a dragon. He finds the page at once.',
      '"Seed grain, borrowed by his grandfather in the bad year. Eleven crowns." He turns pages. "Interest. Interest on the interest. A fee for late payment of the interest." He looks up. "Three hundred and four crowns. It is all quite correct."'] },
    { t:'Ask the father', ask:true, reply:[
      '"My grandfather borrowed it," he says. "My father paid on it his whole life. So have I." He looks at the cradle on the cart. "So will she, I suppose."',
      '"The Ledger never takes everything," he adds. "Just enough. So you keep working."'] },
    { t:'Pay their debt from your hoard', h:'40 gold. Greed falls, hope rises.', req:(s) => s.gold >= 40, img:'E05', fx:(s) => { s.c3.greed = Math.max(0, s.c3.greed - 10); s.c3.greywater = 'free'; return { gold:-40, hope:12, done:'greywater', note:'Greywater is free of the Ledger' }; },
      out:['You drop forty gold on the scribe\'s ledger. Then, while he is still staring, a little more for the house next door, and the next, until the coins run out and the street is very quiet.','He writes PAID IN FULL with a hand that is shaking badly.','By evening someone has painted over every Ledger mark in Greywater. In its place, rough and red: a dragon.'] },
    { t:'Throw the knights out', fight:{ enc:'tithemen', win:'greywaterWon', lose:'defeat' } },
    { t:'This is not your fight', fx:{ done:'greywater', hope:-4 }, out:['The cradle goes onto the cart. The family watches you leave.','So does the scribe, and he writes down which way you flew.'] },
  ] },
greywaterWon: { bg:'E06', place:'Greywater', title:'Paid in Fire',
  text:['The coin-knight goes into the river in his gilded plate and comes out much less gilded. The scribe drops his ledger in the mud and runs, which is the first time anyone in Greywater has seen a scribe run.','That night Greywater burns the ledger in the square. Somebody fetches a fiddle. By midnight the whole village is dancing round the fire, and the blue-door baby is asleep in her cradle, back where it belongs.'],
  choices:[ { t:'Fly home', fx:(s) => { s.c3.greywater = 'free'; s.c3.bounty += 10; return { hope:10, dread:3, done:'greywater', note:'Bounty on your head rises' }; } } ] },

/* ── Madam Selk and the Gold Road ── */
caravan: { place:'The Gold Road', title: (s) => s.done.selk ? 'Treasure Wagons' : 'Madam Selk',
  pages: (s) => s.done.selk ? [
    { bg:'E08', text:[
      'Six iron-banded wagons roll towards Ledgerhall in a cloud of white dust, each pulled by four horses and guarded by two coin-knights. The wagons are heavy. You can tell by the ruts.',
      'Every wagon hums. Every coin in them was once a dragon\'s.',
      s.flags.selk ? 'Madam Selk was right about the time and the road. She is always right about roads.' : 'Nobody told you they would be here. You simply heard them coming, from a mile off, singing.',
    ] },
  ] : [
    { bg:'A14', text:[
      'The Gold Road runs white and straight from the mint at Tarrow to the capital, and every mile of it is watched. There are tollhouses, and watchtowers, and gibbets, and a sign every league that says DEBTS ARE SACRED.',
      'An old woman sits on the lead wagon of a caravan that is very obviously not a Ledger caravan.',
    ] },
    { bg:'E07', who:'P8', text:[
      'Painted wheels, six goats, a great deal of laundry, and a parrot. She watches you land in the road in front of her and does not stop knitting.',
      '"Madam Selk," she says. "Forty years on these roads. I know when every Ledger convoy leaves the mint, which knights are drunk, which bridges are rotten and which tollmen can be bribed with cake."',
      'She holds up the knitting. It is, possibly, a scarf. "Information has a price, dragon. A cut of whatever you take. Fair?"',
    ] },
  ],
  choices:[
    { t:'"Why would you help a dragon?"', ask:true, req:(s) => !s.done.selk, hide:(s) => !!s.done.selk, reply:[
      '"I had six ships once," says Selk. "Saltbridge to the islands. Good ships." The needles click. "The Ledger lent me money for a seventh. Then it changed the interest, which it is allowed to do, because it wrote the rules."',
      '"Now I have a parrot," she says. "The parrot I kept."'] },
    { t:'"What is the parrot saying?"', ask:true, req:(s) => !s.done.selk, hide:(s) => !!s.done.selk, reply:[
      '"Nothing you would want repeated," says Selk.','The parrot repeats it anyway.'] },
    { t:'Deal: she gets a cut', img:'E33', req:(s) => !s.done.selk, hide:(s) => !!s.done.selk, fx:{ flags:{ selk:true, vaultsKnown:true }, done:'selk', note:'Selk will report the convoys and the vaults' },
      out:['"Lovely," says Selk, and spits on her palm, and holds it out. You touch it with one claw. It seems to count.','"First thing for free: the mint at Tarrow and the customs house at Saltbridge both keep dragon gold in their vaults. Old gold. Yours, I suspect." She tilts her head. "You can hear it, can\'t you. Every time it passes, the goats go mad."'] },
    { t:'No deals', req:(s) => !s.done.selk, hide:(s) => !!s.done.selk, fx:{ done:'selk' }, out:['"Suit yourself," says Selk, and drives round you, goats and all.','The parrot says something rude about dragons. Then, from much further down the road, something even ruder.'] },
    { t:'Raid the convoy', req:(s) => !!s.done.selk, hide:(s) => !s.done.selk, fight:{ enc:'caravan', win:'caravanWon', lose:'defeat' } },
    { t:'Let it pass', req:(s) => !!s.done.selk, hide:(s) => !s.done.selk, go:'map', refund:true },
  ] },
caravanWon: { bg:'E09', place:'The Gold Road', title:'Wagons on Their Sides',
  text:['The convoy lies scattered across the Gold Road, wagons on their sides, wheels still turning. The horses you set loose. The coin-knights you set loose too, eventually, a bit singed.','The gold is cold when you gather it up and warm by the time you get it home. It always is.'],
  choices:[ { t:'Fly home', fx:(s) => { s.done['caravan' + s.season] = true; s.c3.bounty += 8; s.c3.greed += 6; const cut = s.flags.selk ? 15 : 0; return { gold:55 - cut, note: cut ? 'Selk takes her cut' : 'The Ledger raises your bounty' }; } } ] },

/* ── The Deep Shaft ── */
shaft: { place:'The Deep Shaft', title: (s) => s.flags.goblins ? 'Cousins' : 'The Deep Shaft',
  pages: (s) => [
    { bg:'E10', text:[
      'The Deep Shaft goes down into the north-western hills like a spoon into porridge. Ropes, ladders, carts on rails, and goblins: hundreds of them, thin and grey with dust, digging gold for the Ledger under a contract nobody can read, because the Ledger wrote it.',
      'They sing while they work. It is the same note the coins sing.',
    ] },
    { bg:'E10', who:'P11', text: s.flags.goblins ? [
      'Their forewoman is a goblin with a pickaxe taller than she is. She takes one look at Snikkit and shrieks.',
      '"Gnash\'s nephew! The one who can count!" Half the shaft stops digging to stare. Snikkit turns a dignified purple.',
      '"Brakka," says Brakka, to you, shaking your claw with both hands. "Cousin of a cousin. Everyone in the north writes to us about you."',
    ] : [
      'Their forewoman is a goblin with a pickaxe taller than she is. She looks at you for a long time without blinking.',
      '"Brakka," she says at last. "You hear it too, don\'t you. The singing." She taps the rock. "The gold down here sings like that. So does the gold in the mint. And so," she says, looking at your chest, "do you."',
    ] },
  ],
  choices:[
    { t:'"What does the contract say?"', ask:true, reply:[
      '"We dig until the debt is paid," says Brakka. "The debt is for our picks, and our lamps, and our food, and the rent on the shaft we dig in."','"We dig gold to pay for digging gold." She spits. "The debt is never paid. That is the point of it."'] },
    { t:'"Why does the gold sing?"', ask:true, reply:[
      '"Because it was alive once," says Brakka, as if that were obvious. "Well. It sat under something alive, for a very long time. Hoard-gold, we call it. It remembers."','"The Ledger melts it down into crowns," she says. "It still sings. Quieter, though. Like someone humming through a gag."'] },
    { t:'Buy out their contract', h:'50 gold. They dig for you instead.', req:(s) => s.gold >= 50, img:'E11', fx:{ gold:-50, flags:{ shaft:true, vaultsKnown:true }, done:'shaft', hope:6 },
      out:['Brakka tears the contract in half, then in quarters, then eats a quarter for good measure.','The Deep Shaft is yours. They will dig gold, and they will tell you where every vault in Veyrmark sings loudest.'] },
    { t:'Tell them to walk out', h:'Free. The Ledger will notice.', img:'E12', fx:(s) => { s.c3.bounty += 8; return { flags:{ shaft:true, vaultsKnown:true }, done:'shaft', hope:8, dread:2 }; },
      out:['They walk out singing, four hundred goblins with pickaxes over their shoulders, straight past the Ledger\'s overseer, who wisely says nothing at all.','By nightfall the shaft is empty, and the gold is still in the ground, where it can wait for someone who will listen to it.'] },
  ] },

/* ── Brother Quill ── */
quill: { place:'The Old Assay', title:'Brother Quill',
  pages:[
    { bg:'E13', text:[
      'The ruined tower on the moor is full of books, and the books are full of numbers. They are stacked on the stairs, wedged into the windows, holding up the roof where the beams have given out.',
      'In the middle of them sits an old man with ink up to his elbows and a candle stuck to his hat.',
    ] },
    { bg:'E13', who:'Q', text:[
      '"Brother Quill. Former assayer to the Ledger. Former believer." He does not get up. He shows you a page instead.',
      '"Every coin the Ledger owns, listed. Weight. Purity. Origin." His finger taps a column. "Origin. Dragon. Dragon. Dragon. Three hundred years of stolen hoards, and they kept the receipts."',
      '"Gold remembers," he says. "If you listen to it right, it will tell you who it belonged to. And what they knew."',
    ] },
  ],
  choices:[
    { t:'"Why did you leave the Ledger?"', ask:true, reply:[
      '"I tested the gold," says Quill. "That was my job. Weigh it, scratch it, burn a sample. And one day a sample did not burn. It sang."','"I asked where it came from. They told me it did not matter. I asked again." He spreads his inky hands. "So now I live in a tower with no roof, and I am the only man in Veyrmark who knows where the money came from."'] },
    { t:'"What happened to the dragons?"', ask:true, reply:[
      '"The Quench drowned them. Up north, in the Lake of Ash. You know that part."','"What they do not tell you in the north," says Quill, "is who paid for the iron. And the boats. And the water." He closes the book. "Every crusade needs a banker, little dragon."'] },
    { t:'Teach me to listen', h:'Your first ancestral memory.', fx:(s) => { offerPerks(); return { done:'quill', flags:{ vaultsKnown:true } }; }, go:'memory' },
  ] },

memory: { bg:'E14', place:'A memory', title:'The Gold Remembers',
  text:['You lie on the old gold and listen. Under the humming there are voices, and under the voices there are lives: dragons who flew before the Quench, who hatched and grew and slept and woke and knew things you were never taught, because there was no one left to teach you.','For a moment the hill is full of them, faint as breath on a window.','Two memories rise to meet you. You can only hold one.'],
  choices: (s) => (s.c3.offer || []).map(k => ({ t:PERKS[k].t, h:PERKS[k].d, fx:(st) => { st.c3.perks.push(k); if(k === 'longlife'){ st.maxHp += 15; st.hp += 15; } if(st.c3.perks.length >= 3) unlock('memory3'); return { note:`Memory: ${PERKS[k].t}` }; } })) },

/* ── The vaults ── */
tarrow: { place:'Tarrow Mint', title:'The Furnaces of Tarrow',
  pages:[
    { bg:'E15', text:[
      'Tarrow is a town of chimneys. They smoke day and night, and the smoke is yellow, and the river below the mint runs warm.',
      'This is where dragon gold comes to stop being dragon gold. It goes into the furnaces as hoard and comes out as crowns, each one stamped with an open book and a quill.',
    ] },
    { bg:'A15', text:[
      'Under the mint, behind a round iron door, lies the vault that holds the gold not yet melted. You can hear it from the street: a chorus, all on one note, getting louder as you go down.',
      'In front of the door stands a guardian of brass and coins, older than the Ledger, with a keyhole in its chest. As you come down the last stair, the keyhole begins to glow.',
    ] },
  ],
  choices:[
    { t:'"Let me pass."', ask:true, reply:['The guardian\'s head turns towards you with a sound like a hundred locks.','"ACCOUNT NUMBER," it says.'] },
    { t:'Break the vault', fight:{ enc:'mint', win:'tarrowWon', lose:'defeat' } },
  ] },
tarrowWon: { bg:'E16', place:'Tarrow Mint', title:'Unmelted',
  text:['The guardian comes apart in a rain of coins, ringing on the stone like a hundred bells.','Behind it the round door swings open on its own. In the vault, heaped on the floor in the dark, is a hoard that has been waiting for you for three hundred years. It stops singing the moment you touch it, as if it had finally been heard.'],
  choices:[ { t:'Take it home, and listen', fx:(s) => { s.c3.vaults.tarrow = 'open'; s.c3.bounty += 10; offerPerks(); return { gold:70 }; }, go:'memory' } ] },

saltbridge: { place:'Saltbridge', title:'The Customs House',
  pages: (s) => [
    { bg:'A17', text:[
      'Saltbridge is all masts and lanterns and the smell of tar. Its customs house stands on the quay like a fist, and its vault lies underneath, below the waterline, where the Ledger keeps everything that comes in from the sea.',
      'Including, you can hear, a great deal of very old gold.',
    ] },
    s.flags.selk ? { bg:'A17', who:'P8', text:[
      'Madam Selk is on the quay, knitting, as if she had always been there. "My nephew Tam has the night watch," she says. "The side door is unlocked."',
      '"The thing in the vault is not," she adds. "Tam will not go down there. Nobody goes down there."',
    ] } : { bg:'A17', text:[
      'A coin-knight paces the quay with a lantern. Below your feet, through stone and water, something heavy turns its gears.',
    ] },
  ],
  choices:[
    { t:'"What is down there?"', ask:true, req:(s) => !!s.flags.selk, hide:(s) => !s.flags.selk, reply:['"Something the Ledger built when there were still dragons to steal from," says Selk. "Something to stand between the gold and anyone who might want it back."','"Tam calls it the clerk," she says. "Because it never sleeps and never smiles."'] },
    { t:'Go in', fight:{ enc:'customs', win:'saltbridgeWon', lose:'defeat' } },
  ] },
saltbridgeWon: { bg:'E17', place:'Saltbridge', title:'Below the Waterline',
  text:['The vault floods as you break it. Black harbour water pours in through the cracks, and the gold comes up out of it, singing, coin after coin rising on the bubbles like something coming up for air.','Up on the quay, the whole of Saltbridge has come out in its nightclothes to listen.'],
  choices:[ { t:'Take it home, and listen', fx:(s) => { s.c3.vaults.saltbridge = 'open'; s.c3.bounty += 10; offerPerks(); return { gold:80 }; }, go:'memory' } ] },

/* ── Oriel Vance ── */
oriel: { place:'Ledgerhall', title:'An Invitation',
  pages:[
    { bg:'A13', text:[
      'The invitation is delivered by a coin-knight who keeps his mace on his belt and his eyes on his boots. It is written in gold ink on heavy cream paper.',
      'Assayer-General Oriel Vance requests the pleasure of a conversation. Refreshments will be provided. Safe conduct is guaranteed, in writing, with interest.',
    ] },
    { bg:'E18', who:'P7', text:[
      'She meets you on the steps of the golden dome, alone, with a ledger under her arm. She is younger than you expected, and very tidy, and not at all afraid.',
      '"We are not the Quench," she says. "We do not hate you. We do not hate anything. Hate is very bad for business. We simply keep accounts."',
      '"So: an account. Sign your name in the Ledger, and you will be paid two hundred gold every season for as long as you live. In return you will not touch our vaults." She opens the book. There is a line waiting, and a quill. "It is a very good offer. It is a very long life."',
    ] },
  ],
  choices:[
    { t:'"That gold was ours."', ask:true, reply:['"It was," Oriel Vance agrees at once. "And before that it was in the ground, and before that it was in a river, and before that, I suppose, it was in a star."','"Ownership is not a feeling, dragon. It is a line in a book. Today the line says Ledger." She turns the page towards you. "I am offering you a line of your own."'] },
    { t:'"Who paid for the Quench\'s iron?"', ask:true, reply:['For the first time she hesitates. Only for a breath.','"Every war needs a lender," she says. "Every lender needs a war. The Ledger has financed both sides of every war in Aurendal for three hundred years." She smiles. "We always win. That is rather the point of a bank."'] },
    { t:'"Is there small print?"', ask:true, reply:['"There is always small print," says Oriel Vance. "It is very small."','She does not offer to read it.'] },
    { t:'Sign', h:'Gold every season. Read the small print?', img:'E19', fx:{ flags:{ signed:true }, done:'oriel', gold:60 },
      out:['You sign. The ink is warm. Oriel Vance smiles for the first time and closes the book very gently, the way you would close a box with something alive in it.','Only later does Snikkit read the clause on the next page, the one in very small letters: a dragon who signs the Ledger is itself an asset of the Ledger, to be collected upon default.'] },
    { t:'Refuse', img:'E34', fx:{ done:'oriel', hope:4, ach:'unsigned' }, out:['"A pity," says Oriel Vance, and closes the book, and means it.','"Debts are sacred, dragon," she says, going back up the steps. "Even the ones you refuse to owe."'] },
    { t:'Burn the book in her hands', img:'E20', fx:(s) => { s.c3.bounty += 15; return { done:'oriel', dread:10, wild:5 }; },
      out:['The book goes up in your fire. Oriel Vance does not let go of it. She holds it, burning, until it is ash and her gloves are ash too.','Then she looks at her burned hands, and then at you, and writes something on her cuff with a fingertip of soot.','Every coin-knight in Veyrmark is looking for you by nightfall.'] },
  ] },

/* ── The bounty ── */
bounty: { bg:'E21', place:'The Hollow Crown', title:'Collectors',
  text: (s) => [`The Ledger has put a price on your head: ${100 + s.c3.bounty * 5} crowns, payable on delivery, in whole or in parts.`,'The collectors come at night, into your hollow hill, with lanterns and nets and gilded maces, stepping very carefully between the old bones. They do not whisper. They are professionals. They have done this before.'],
  choices:[ { t:'Defend your lair', fight:{ enc:'bounty', win:'bountyWon', lose:'defeat' } } ] },
bountyWon: { bg:'A16', place:'The Hollow Crown', title:'Returned to Sender',
  text:['You send the collectors back to Ledgerhall without their maces, their nets or, in one case, their trousers.','Their lanterns you keep. The old dragon\'s bones look better with a little light on them.'],
  choices:[ { t:'Rest', fx:{ gold:30, dread:4, done:'bounty' } } ] },

/* ── Seasons ── */
ch3rains: { place:'Veyrmark', title:'The Rains',
  pages: (s) => [
    { bg:'E22', text:[
      'The autumn rains come, and with them, news. The Ledger has doubled the guard on every road. The price of bread in Ledgerhall has risen twice in a month: there is less gold moving than there used to be, and everyone knows why.',
      'There are queues outside the bakeries now, under umbrellas, all the way down the hill.',
    ] },
    { bg: s.c3.greed >= 40 ? 'E22' : 'E06', text:[
      s.c3.greed >= 40 ? 'In Greywater, people have started saying the dragon is no better than the bank. Just bigger, and with worse manners.' : 'In Greywater, children play dragon-and-knights in the mud, and the dragon always wins. The knights have to be played by the smallest children. There have been complaints.',
      s.flags.selk ? 'Madam Selk sends word by goat: the Ledger is moving its gold at night now, in plain wagons, and it is nervous. "Nervous banks," she writes, "make mistakes."' : '',
    ].filter(Boolean) },
  ],
  choices:[ { t:'Fly', go:'map' } ] },
ch3frost: { place:'Ledgerhall', title:'First Frost',
  pages: (s) => [
    { bg:'E23', text:[
      'The first frost silvers the golden dome. Oriel Vance has closed the city gates, and the coin-knights on the walls stand so close together that their shields overlap.',
    ] },
    { bg:'E23', who:'P7', text:[
      s.flags.signed ? 'A letter arrives under gold seal: the Ledger finds you in breach of contract, and will be collecting the asset in person.' : 'A letter arrives under gold seal. It contains a single line, in a very tidy hand: Come and audit us, then.',
      'Under Ledgerhall lies the Great Vault, and in it, they say, the Last Hoard: the gold of every dragon the Quench ever drowned, all in one place, waiting.',
    ] },
  ],
  choices:[ { t:'Fly', go:'map' } ] },

/* ── The Great Vault ── */
greatVault: { place:'The Great Vault', title:'The Last Hoard',
  pages: (s) => [
    { bg:'A15', text:[
      'The Great Vault is not a room. It is a cathedral underground: gold in hills, in drifts, in frozen rivers, under a painted ceiling that goes up and up into the dark.',
      'On the ceiling, every dragon the Quench ever drowned, painted life-size. Beside each one, in neat gold numbers, its weight in crowns.',
      'The singing is so loud down here that you can feel it in your teeth.',
    ] },
    { bg:'E24', who:'P7', text:[
      'Oriel Vance stands on a balcony of ledgers, high above the gold, with a lamp. Her hands are bandaged.',
      '"Three hundred years of accounts," she says. "Every coin a dragon. Every dragon a coin. It balances. It always balances."',
    ] },
    s.flags.vexar === 'fled' ? { bg:'E25', who:'P7', text:[
      'Below her, chained in gold instead of iron, crouches Vexar. His eyes find yours and slide away.',
      '"The Ledger bought him from what was left of the Quench," says Oriel Vance. "At a very reasonable price. An asset," she says, "to collect an asset."',
    ] } : { bg:'E26', who:'P7', text:[
      s.flags.vexar === 'freed' ? 'Behind you, Vexar\'s breath goes blue in the dark.' : 'Behind you, the vault door closes on its own.',
      'From the far end of the vault, something enormous and brass begins to turn its gears, one after another, like a city waking up.',
      '"The Auditor," says Oriel Vance. "It has never once been wrong."',
    ] },
  ],
  choices:[
    { t:'"What is my mother worth?"', ask:true, reply:['Oriel Vance does not have to look it up.','"Nine thousand four hundred and twelve crowns," she says. "A fine specimen. Her teeth were sold separately." She looks down at you. "You will be worth more. Fire is rarer now."'] },
    { t:'Fight', fx:{ done:'great' }, fight:{ enc:'__great', win:'greatWon', lose:'greatLost' } },
  ] },
greatWon: { bg: (s) => s.flags.giltFreed ? 'E27' : 'A15', who: (s) => s.flags.giltFreed ? 'V5' : null, place:'The Great Vault', title: (s) => s.flags.giltFreed ? 'Brothers' : 'The Accounts Close',
  text: (s) => s.flags.giltFreed ? [
    'Gold chains melt the way iron ones do, if the fire is given and not taken. They run off Vexar in bright rivers and pool on the vault floor, and he shakes the last of them from his wings like water.',
    'He looks at you. Then up at Oriel Vance on her balcony. And for the first time in his life his breath is not blue. It is the colour of yours.',
  ] : [
    'The Auditor comes down like a cathedral falling, one gear at a time, and the last of it rolls across the floor and spins and settles.',
    'The vault is silent but for the humming of three hundred years of gold. On her balcony, Oriel Vance turns a page.',
  ],
  choices:[ { t:'Climb to the balcony', fx:(s) => s.flags.giltFreed ? { hope:12, flags:{ vexar:'freed' }, ach:'brother' } : {}, go:'lastHoard' } ] },
greatLost: { bg:'E28', place:'The Great Vault', title:'Collected',
  text:['You wake in chains of gold, in a cage of gold, while Oriel Vance writes the date in her ledger in a very tidy hand.','It takes Snikkit, the goblins of the Deep Shaft and half of Greywater three days to dig you out. They come up through the floor of the vault with shovels and pans and one fiddle.','When they do, Oriel Vance is waiting at the vault door, alone. She has not run. Accountants do not run.'],
  choices:[ { t:'Face her', fx:{ hope:-6 }, go:'lastHoard' } ] },
lastHoard: { place:'The Great Vault', title:'The Eternal Hoard',
  pages:[
    { bg:'E24', who:'P7', text:[
      'Oriel Vance closes her ledger. Up close she looks very tired, and very young, and her bandaged hands are shaking.',
      '"Well," she says. "It is yours. Every coin. What will you do with it? Lend it out? Spend it? Sleep on it, like your mother did?" She smiles thinly. "Or burn the books, and let the whole realm forget what it owes?"',
      '"Choose carefully. Whoever holds this gold holds Veyrmark."',
    ] },
  ],
  choices:[
    { t:'"What would you do?"', ask:true, reply:['"Me?" Oriel Vance seems genuinely surprised to be asked. She thinks about it.','"I would keep it," she says. "And keep accounts. And be fair, mostly, when it did not cost too much." She shrugs. "That is all the Ledger ever was, dragon. Someone sensible, holding the gold. It is very easy to start. It is very hard to stop."'] },
    { t:'"Snikkit, what do the numbers say?"', ask:true, req:(s) => s.flags.goblins === 'allied', hide:(s) => s.flags.goblins !== 'allied', reply:['Snikkit has been counting since you came in. He has used up two pencils.','"The numbers say," he says slowly, "that there is enough here to pay every debt in Veyrmark three times over." He takes off his spectacles. "The numbers do not say what you should do. That is the thing about numbers. People think they do."'] },
    { t:'Give it back to the people', h:'Every village, every debt. Greed falls to nothing.', img:'E29', fx:(s) => { s.c3.greed = 0; return { hope:20, gold:100, flags:{ last:'returned' }, ach:'returned' }; }, go:'ch3end' },
    { t:'Burn the Ledger\'s books', h:'All debts forgotten. The realm in chaos, and free.', img:'E30', fx:{ hope:12, dread:8, gold:300, flags:{ last:'burned' }, ach:'debtfree' }, go:'ch3end' },
    { t:'Keep it. All of it.', h:'The Eternal Hoard. You become the bank.', img:'E31', fx:(s) => { s.c3.greed = 100; return { gold:1000, dread:15, hope:-10, flags:{ last:'kept' }, ach:'eternal' }; }, go:'ch3end' },
  ] },
ch3end: { place:'Ledgerhall', title:'The Gilded Debt',
  pages: (s) => [
    { bg:{ returned:'E29', burned:'E30', kept:'E31' }[s.flags.last] || 'A13', text: {
      returned:['For a month, every village in Veyrmark wakes up to find gold on its doorstep, warm to the touch. Greywater gets so much that it has to build a second bridge to carry it.','The golden dome is turned into a granary. Oriel Vance is given a desk in it, and a ledger, and the job of counting bread. By all accounts she is very good at it, and very fair, and smiles more than she used to.'],
      burned:['The Ledger burns for a week. Three hundred years of debts go up the chimneys of Ledgerhall as a fine grey snow, and nobody in Veyrmark knows who owns what anymore.','Nobody owes anybody. It is chaos. It is the happiest chaos the south has ever known. In Greywater they dance for nine nights, and on the tenth the fiddler collapses and they carry on without him.'],
      kept:['You sleep on the Last Hoard under the golden dome, and Veyrmark learns to pay its debts to you instead. The coin-knights bow when you pass. Oriel Vance keeps your accounts, and keeps them perfectly.','The gold is very warm. The realm is very quiet. Some nights, very faintly, you hear the coins singing your mother\'s name, and you cannot remember whether they ever sang anything else.'],
    }[s.flags.last] || [] },
    { bg:'E32', text:[
      'Deep in the vault, under the last drift of gold, your claws strike something that is not a coin.',
      'It is a stone tablet, older than the Ledger and older than the Quench, older perhaps than the bones in your hollow hill. It is carved with a single word in the old tongue of dragons and men, and the gold around it has never once sung.',
      'Covenant.',
    ] },
  ],
  choices:[ { t:'End of chapter three', go:'end' } ] },
});
