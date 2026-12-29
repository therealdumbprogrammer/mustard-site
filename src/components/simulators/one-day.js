
(function(){
"use strict";
function $(id){return document.getElementById(id)}
function share(btn,text,label){
  function done(){btn.textContent='Copied — pass it on 🌱';setTimeout(function(){btn.textContent=label},2600)}
  function copy(){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done).catch(done)}
    else{var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(_){}ta.remove();done()}}
  if(navigator.share){navigator.share({text:text}).catch(function(e){if(!e||e.name!=='AbortError')copy()})}else copy();
}

/* ===== One day under Torah ===== */
var OD=[
 {hour:'Dawn',kick:'the day begins',title:'“Hear, O Israel…”',sky:'#f2cf9a',sun:[60,120],
  copy:'Before the field, the words. You bind them on your hand, fix them between your eyes, write them on your doorpost — the LORD is one, and you shall love Him with all your heart. Today the Law will not stay on the doorpost. It will walk into your field, your road, your market, your house.',
  ref:'Deuteronomy 6:4–9',badge:'Traditional · set morning recitation',
  choices:[{t:'Begin the day listening',s:'The words first, then the work',fb:'“These words… shall be on your heart.” Whatever today costs, it starts here — not with the harvest, but with hearing.',cost:'a quiet quarter-hour before work',shelter:'your own household, under the words'}]},
 {hour:'Morning · the field',kick:'leave the corners',title:'Stop before the edge.',sky:'#f7e9c4',sun:[110,74],
  copy:'The barley is ripe and your sickle is quick. The corners of the field could be another basket of grain — yours, by every ordinary reckoning. But at the field’s edge, a widow waits with an empty basket, because the Law gave her a right to what you leave.',
  ref:'Leviticus 19:9–10',chunk:['leave-the-corners','Leave the corners'],
  choices:[{t:'Leave the corners standing',s:'And the fallen heads where they fall',fb:'You stop before the edge. Behind you, gleaners gather what your restraint left. Ruth once ate because a field-owner obeyed this.',cost:'grain you grew but will not gather',shelter:'the widow and the stranger gleaning behind you'},
           {t:'Reap to the very edge',s:'It is your field, after all',fb:'The basket is fuller; the edge is bare. The Law’s question hangs in the air: was the corner ever only yours? “I am the LORD your God.”',cost:'nothing today',shelter:'no one at this corner'}]},
 {hour:'Mid-morning · the road',kick:'bird’s nest',title:'The smallest mercy.',sky:'#f7e9c4',sun:[168,48],
  copy:'On the road to the village, a nest in the hedge — a mother bird settled on her eggs, close enough to take both. Nobody would know. Nobody, that is, except the Law, which noticed even this.',
  ref:'Deuteronomy 22:6–7',chunk:['birds-nest','Bird’s nest'],
  choices:[{t:'Send the mother away',s:'Take only what the Law allows',fb:'She bursts up in a flutter and circles, alive. “That it may go well with you, and that you may live long.” Mercy scales down to a bird.',cost:'an easy meal, let go',shelter:'the mother bird, free to return'},
           {t:'Take mother and eggs together',s:'Why leave anything?',fb:'The hedge is quiet behind you. The Law protected even a bird’s future — and asked what kind of man takes everything he can reach.',cost:'nothing today',shelter:'no one in this hedge'}]},
 {hour:'Late morning · the road',kick:'enemy’s donkey',title:'His donkey. Your enemy.',sky:'#f6dfae',sun:[216,40],
  copy:'Around the bend: a donkey down under its load, legs scrabbling — and holding the rope, the man who has hated you for years. He cannot lift it alone. The Law already decided this moment: “You shall help him with it.”',
  ref:'Exodus 23:4–5',chunk:['enemys-donkey','Enemy’s donkey'],
  choices:[{t:'Get under the load with him',s:'Shoulder to shoulder, enemies lifting',fb:'Together you heave; the donkey scrambles up. He does not thank you well. Something between you is, perhaps, one stone lighter.',cost:'pride, and a strained shoulder',shelter:'your enemy — and his donkey'},
           {t:'Walk past on the far side',s:'Let him feel it for once',fb:'His shouting fades behind you. The Law refused to let hatred set the terms of the road — it protected even an enemy’s animal, and an enemy.',cost:'nothing today',shelter:'no one on this road'}]},
 {hour:'Midday · the market',kick:'honest scales',title:'Two weights in the pouch.',sky:'#f7e9c4',sun:[258,52],
  copy:'Market. Your grain sells by weight, and in your pouch sit two stones — a heavy one for buying, a light one for selling. Everyone does it. The buyer across the scales is a poor man counting coins twice.',
  ref:'Leviticus 19:35–36 · Deuteronomy 25:13–16',chunk:['honest-scales','Honest scales'],
  choices:[{t:'Use the true weight',s:'“A full and fair weight you shall have”',fb:'The beam settles level. He pays for exactly what he carries home. “I am the LORD your God, who brought you out of Egypt” — honest scales remember slavery.',cost:'the quiet profit of the light stone',shelter:'the poor buyer, charged fairly'},
           {t:'Use the light weight',s:'A little extra, who measures?',fb:'The coins are yours; the short measure is his. Torah calls differing weights “an abomination” — strong words for a small stone.',cost:'nothing today',shelter:'no one at these scales'}]},
 {hour:'Afternoon · a neighbour',kick:'interest-free loan',title:'An open hand, or a shut one?',sky:'#f2d49a',sun:[300,78],
  copy:'Your neighbour’s crop failed; his children are thin. He asks for a loan of grain until next harvest. You could lend at interest and profit from his trouble — the Law forbids it to a poor brother: lend, and let recovery be the return.',
  ref:'Exodus 22:25 · Deuteronomy 15:7–8',chunk:['interest-free-loan','Interest-free loan'],
  choices:[{t:'Lend, expecting no interest',s:'Rescue, not business',fb:'Grain changes hands; no tally of increase. “You shall open your hand to him.” His family eats, and his dignity survives the asking.',cost:'grain at risk, with no profit on it',shelter:'your neighbour’s household, fed'},
           {t:'Lend at interest',s:'Risk deserves reward',fb:'He accepts — hunger negotiates poorly. The Law saw this moment coming and barred the door: a brother’s trouble is not your income.',cost:'nothing today',shelter:'no one at this door'}]},
 {hour:'Late afternoon · home',kick:'roof parapet',title:'Build the guardrail.',sky:'#eec493',sun:[332,106],
  copy:'Home. Guests will sleep on your flat roof in the cool of the evening, and children play up there. A parapet of stones costs you an hour of tired labour — before anyone falls, not after.',
  ref:'Deuteronomy 22:8',chunk:['roof-parapet','Roof parapet'],
  choices:[{t:'Build the parapet now',s:'Love, measured in stones',fb:'Stone by stone, a low wall around the edge. Nobody will ever know whose fall it prevented. That is the point of it.',cost:'an hour of tired labour',shelter:'guests and children on your roof'},
           {t:'Leave the roof as it is',s:'Everyone knows to be careful',fb:'The edge stays open. Torah made safety the owner’s duty, not the victim’s luck — “that you may not bring guilt upon your house.”',cost:'nothing today',shelter:'no one on this roof'}]},
 {hour:'Sunset approaching · the field',kick:'wages by sundown',title:'He eats tonight — or not.',sky:'#e8a878',sun:[352,140],
  copy:'Your day-labourer has worked since dawn. His wage is small, and it is tonight’s bread for his family. You could pay tomorrow, when it suits your accounts. The sun, however, is going down, and the Law sets the deadline by it.',
  ref:'Deuteronomy 24:14–15 · Leviticus 19:13',chunk:['wages-by-sundown','Wages by sundown'],
  choices:[{t:'Pay him before sunset',s:'“For he is poor and counts on it”',fb:'Coins in his hand while light remains. He walks home able to buy bread. “Lest he cry against you to the LORD.”',cost:'cash today, not tomorrow',shelter:'the labourer’s family, eating tonight'},
           {t:'Pay him tomorrow',s:'The money is not going anywhere',fb:'He walks home empty-handed to a table with nothing on it. Delay, for the poor, is not a small thing — it is dinner.',cost:'nothing today',shelter:'no one at this sunset'}]},
 {hour:'Evening · the door',kick:'cloak by sunset',title:'His only covering.',sky:'#c97e5e',sun:[366,172],
  copy:'Last thing: the poor man who borrowed from you left his cloak as a pledge, and it sits in your house. Night is coming cold. The cloak is your security — and his only blanket. “In what else shall he sleep?”',
  ref:'Exodus 22:26–27',chunk:['cloak-by-sunset','Cloak by sunset'],
  choices:[{t:'Send the cloak home before dark',s:'Security returned, every night',fb:'The cloak goes back over his shoulders before the cold. “If he cries to me, I will hear, for I am compassionate.”',cost:'your security, handed back nightly',shelter:'the debtor, warm tonight'},
           {t:'Keep it until he pays',s:'A pledge is a pledge',fb:'Your house is warm; his night is not. The Law put a sunset limit on leverage over the poor — mercy before dark.',cost:'nothing today',shelter:'no one under this cloak'}]},
 {hour:'Sundown',kick:'the day closes',title:'What it cost. Who it sheltered.',sky:'#33414e',sun:[380,210],close:true,
  copy:'The lamps are lit. The field, the road, the market and the roof are quiet. One ordinary day — and the Law touched every hour of it, always in the same direction: toward the person with less.',
  ref:'Matthew 5:17 · Galatians 3:24',choices:[]}
];
/* ===== One day under Torah: the widow =====
   Same sun, Law from underneath. choices: gathered / shelter feed the meters. */
var OD_WIDOW=[
 {hour:'Dawn',kick:'the day begins',title:'“Hear, O Israel…”',sky:'#f2cf9a',sun:[60,120],
  copy:'Before the field, the words — the same words the farmer binds on his hand, spoken in a house with no land attached to it. Your husband is gone; the basket by the door is empty. The Law that will meet you today keeps naming you on purpose: the widow, the orphan, the stranger. Not as an afterthought. By name.',
  ref:'Deuteronomy 6:4–9 · Exodus 22:22',badge:'Traditional · set morning recitation',
  choices:[{t:'Pray the words aloud',s:'Trust, spoken before there is bread',fb:'“You shall not mistreat any widow or fatherless child. If you do mistreat them, and they cry out to me, I will surely hear their cry.” Your day begins with a Defender already named.',gathered:'trust, spoken aloud at dawn',shelter:'the God who hears the widow’s cry'},
           {t:'Rise and go to the field',s:'Trust with your feet',fb:'Faith and work in the same motion — Ruth’s way. “Where you go I will go… your God my God.” The basket is empty; the corners, by law, are not.',gathered:'resolve, and an empty basket',shelter:'the Law’s promise waiting in the field'}]},
 {hour:'Morning · the field',kick:'glean the corners',title:'The corners are yours.',sky:'#f7e9c4',sun:[110,74],
  copy:'The reapers move ahead of you, sickles flashing, and the field’s corners stand unreaped — left standing because the Law ordered it: “You shall leave them for the poor and for the sojourner.” This is not charity you must beg for. It is a right written into harvest itself. Where will you glean?',
  ref:'Leviticus 19:9–10 · Ruth 2:2–3',chunk:['leave-the-corners','Leave the corners'],
  choices:[{t:'Glean boldly, close behind the reapers',s:'Near the sheaves, where the fallen heads are thick',fb:'You work close, head high. Ruth gleaned this way, and the field’s owner noticed — “Do not go to glean in another field… keep close to my young women.” Boldness, answered with protection.',gathered:'fallen heads, thick behind the reapers',shelter:'the foreman’s eye, watching over you'},
           {t:'Stay at the far edge',s:'Quiet, unnoticed, unhurried',fb:'The edge is thinner gleaning, but it is yours and no one can move you from it. The Law drew this boundary for you; dignity does not require an audience.',gathered:'a thinner basket, gathered in peace',shelter:'the corner itself, kept for you by law'}]},
 {hour:'Mid-morning · the field',kick:'the forgotten sheaf',title:'A sheaf, left behind.',sky:'#f7e9c4',sun:[168,48],
  copy:'There — a whole sheaf, bound and forgotten where the reapers passed. The owner may not come back for it: “When you reap your harvest in your field and forget a sheaf in the field, you shall not go back to get it. It shall be for the sojourner, the fatherless, and the widow.” That is you. It is, by law, already yours.',
  ref:'Deuteronomy 24:19',chunk:['leave-the-corners','Leave the corners'],
  choices:[{t:'Gather the whole sheaf',s:'Receive what the Law set aside for you',fb:'It is heavy on your shoulder — a day’s bread and more. Receiving without shame is also obedience; the sheaf was left for you before you ever saw it.',gathered:'a whole forgotten sheaf',shelter:'the Law, remembering you in advance'},
           {t:'Take half, leave half',s:'Another gleaner is working the far rows',fb:'You split the sheaf where it lies. The woman at the far rows will find her half and wonder who thought of her. The sheltered, sheltering — the fence holds from both sides.',gathered:'half a sheaf, enough and to share',shelter:'the gleaner behind you, fed by your half'}]},
 {hour:'Late morning · the field',kick:'water from the jar',title:'“Drink, and rest.”',sky:'#f6dfae',sun:[216,40],
  copy:'The sun climbs; your throat is dust. At the field’s edge stand the water jars drawn for the reapers. In Ruth’s story the owner himself spoke: “When you are thirsty, go to the vessels and drink what the young men have drawn.” The invitation stands here too — the foreman nods toward the jars, and the shade.',
  ref:'Ruth 2:9, 14',
  choices:[{t:'Drink deep and rest in the shade',s:'Receive the kindness whole',fb:'Cool water, bread at the meal break, a place among the reapers — Ruth “ate until she was satisfied, and she had some left over.” Rest is not idleness; it is strength for the afternoon.',gathered:'water, bread, and strength back',shelter:'the owner’s table, opened to a gleaner'},
           {t:'Drink quickly and keep gleaning',s:'Every head counts today',fb:'A mouthful, and back to the rows while the light is good. No one faults you — the basket fills a little fuller. But the shade will still be there tomorrow; so will the invitation.',gathered:'a fuller basket by midday',shelter:'your own endurance, honoured'}]},
 {hour:'Midday · your door',kick:'cloak by sunset',title:'Your cloak, returned.',sky:'#f7e9c4',sun:[258,52],
  copy:'Home at midday, and the creditor is at your door — the man who holds your cloak as a pledge for the grain you borrowed. The Law has already ruled on this hour: “If you take your neighbour’s cloak in pledge, you shall return it to him before the sun goes down, for that is his only covering… in what else shall he sleep?” He holds it out. It comes back before dark, every night, because God said so.',
  ref:'Exodus 22:26–27',chunk:['cloak-by-sunset','Cloak by sunset'],
  choices:[{t:'Take it and name the law aloud',s:'“Before the sun goes down — as it is written”',fb:'You speak the words plainly, without flinching, and he hears them. A right named aloud is harder to quietly break tomorrow. “If he cries to me, I will hear, for I am compassionate.”',gathered:'your cloak, and your voice',shelter:'the sunset deadline, guarding your sleep'},
           {t:'Take it, and thank him',s:'Grace toward the man who obeyed',fb:'He did what the Law asked when keeping it would have been easier. Your thanks costs nothing and may make tomorrow’s return come gladly. Mercy, practised in both directions.',gathered:'your cloak for the night',shelter:'a creditor learning compassion'}]},
 {hour:'Afternoon · the market',kick:'honest scales',title:'Weighed fairly.',sky:'#f2d49a',sun:[300,78],
  copy:'Market. Your gathered grain is not quite enough, so you buy a measure more with the coins you have — counted twice, because they must stretch. The merchant’s pouch, you know, may hold two stones: a heavy one for buying, a light one for selling. The Law forbids it in words aimed at exactly this stall: “You shall have a full and fair weight.”',
  ref:'Leviticus 19:35–36 · Deuteronomy 25:13–16',chunk:['honest-scales','Honest scales'],
  choices:[{t:'Ask for the true weight, openly',s:'“A full and fair measure, please”',fb:'A pause — then the true stone comes out, and the beam settles level. You carry home exactly what you paid for. Honest scales were written for buyers who could not afford to be cheated.',gathered:'a full, fair measure of grain',shelter:'the Law standing at the scales with you'},
           {t:'Watch the beam, and say nothing',s:'Count the cost of a quarrel',fb:'The measure looks honest today. Perhaps it is. The Law’s anger at false weights — “an abomination to the LORD” — means the question never rests on your courage alone.',gathered:'grain, and coins still in hand',shelter:'a warning written over every stall'}]},
 {hour:'Late afternoon · the town',kick:'the stored tithe',title:'“Eat, and be filled.”',sky:'#eec493',sun:[332,106],
  copy:'This is the third year — the year of the tithe stored within the town, not carried away: “the Levite… the sojourner, the fatherless, and the widow, who are within your towns, shall come and eat and be filled.” A table is being set in the town storehouse, and your name — your kind — is on the guest list by law, “that the LORD your God may bless you in all the work of your hands.”',
  ref:'Deuteronomy 14:28–29 · 26:12',chunk:['weeks-pentecost','Weeks / Pentecost'],
  choices:[{t:'Sit and eat with the town',s:'Levites, strangers, orphans — and you',fb:'You eat and are filled, at a table you did not have to earn. The feast guest lists of Torah always read the same: the ones with land, and the ones without, rejoicing together.',gathered:'a full meal, eaten in company',shelter:'the town, keeping its tithe at home'},
           {t:'Carry your portion home',s:'For tomorrow, and the day after',fb:'The portion travels home in your basket — provision stored against a thinner week. The Law said eat and be filled; it never said the filling must all happen today.',gathered:'a portion stored for the week',shelter:'tomorrow, provided for in advance'}]},
 {hour:'Sunset approaching · the road',kick:'bird’s nest',title:'The smallest mercy.',sky:'#e8a878',sun:[352,140],
  copy:'On the road home, a nest in the hedge — a mother bird settled on her eggs, close enough to take both. You, of all people, know what an empty table feels like; nobody would blame you, and nobody would know. But the Law noticed even this, and it speaks to you as a neighbour, not only as one who receives: “You shall let the mother go.”',
  ref:'Deuteronomy 22:6–7',chunk:['birds-nest','Bird’s nest'],
  choices:[{t:'Send the mother away',s:'Mercy from the one who received it',fb:'She bursts up in a flutter and circles, alive. Today the fence sheltered you; now your hand holds it for someone smaller. “That it may go well with you, and that you may live long.”',gathered:'a blessing, and clean hands',shelter:'the mother bird, free to return'},
           {t:'Take mother and eggs together',s:'Hunger is a hard counsellor',fb:'The hedge is quiet behind you, and the walk home heavier than the eggs. The Law protected even a bird’s future — and it will still be there tomorrow, teaching the same small mercy.',gathered:'eggs for tonight’s pot',shelter:'no one in this hedge'}]},
 {hour:'Evening · home',kick:'the evening meal',title:'Bread from the corners.',sky:'#c97e5e',sun:[366,172],
  copy:'Home. The gathered grain is threshed and beaten out — Ruth did the same at evening, “about an ephah of barley” — and bread is on the fire. There is enough for tonight, and some over. A neighbour’s orphan has been watching your doorway, the way hungry children do. The day’s gathering is in your hands now. What is it for?',
  ref:'Ruth 2:17–18 · Deuteronomy 24:19–22',
  choices:[{t:'Call the child in to eat',s:'The corners, shared onward',fb:'Bread breaks, and the table is not lonely. “Remember that you were a slave in the land of Egypt” — the Law’s reason for the corners becomes your reason for the open door.',gathered:'a table with company at it',shelter:'the orphan, fed from your gathering'},
           {t:'Keep the extra for tomorrow',s:'Prudence is also a virtue',fb:'The leftover is wrapped and stored; tomorrow’s gleaning is never guaranteed, and providing for your own house is its own faithfulness. The bread keeps. So does the blessing over it.',gathered:'bread stored for tomorrow',shelter:'your household, provided for'}]},
 {hour:'Sundown',kick:'the day closes',title:'What you gathered. Who sheltered you.',sky:'#33414e',sun:[380,210],close:true,
  copy:'The lamp is lit, the cloak is around your shoulders, and the basket that left empty this morning is not empty now. One ordinary day — and at every hour the Law had already been there before you, leaving corners, sheaves, water, a deadline, a true weight, a table. You were never an afterthought in it.',
  ref:'Psalm 68:5 · James 1:27',choices:[]}
];
/* ===== One day under Torah: the merchant =====
   Same sun, Law at the scales. choices: gained / name feed the meters.
   A crooked choice fills the purse and leaves the name meter empty. */
var OD_MERCHANT=[
 {hour:'Dawn · the stall',kick:'the day begins',title:'“Hear, O Israel…”',sky:'#f2cf9a',sun:[60,120],
  copy:'Before the market wakes, the words — spoken over a stall of grain and oil, a pouch of weights, and a ledger of who owes what. Today the Law will not stay on the doorpost. It will sit on your scales, in your loan book, at the town gate, and in the last hour before Sabbath.',
  ref:'Deuteronomy 6:4–9',badge:'Traditional · set morning recitation',
  choices:[{t:'Pray the words over the stall',s:'The LORD is one — and the weights are His concern',fb:'“These words… shall be on your heart.” A merchant who begins here has already decided what kind of day the scales will have.',gained:'nothing yet but a clear conscience',name:'a name begun clean at dawn'},
           {t:'Open early, catch the first buyers',s:'First stall open, first coins in',fb:'The early trade is honestly taken, and the words can be prayed between customers. The question the day will ask is not whether you profit, but how.',gained:'first sales before neighbours open',name:'an early start, honestly taken'}]},
 {hour:'Morning · the market',kick:'honest scales',title:'Two weights in the pouch.',sky:'#f7e9c4',sun:[110,74],
  copy:'Your first real customer is a widow, coins counted twice because they must stretch. In your pouch sit two stones — a heavy one for buying, a light one for selling. Everyone does it, the other stallholders say. The Law has a word for differing weights, and it is not a mild one.',
  ref:'Leviticus 19:35–36 · Deuteronomy 25:13–16',chunk:['honest-scales','Honest scales'],
  choices:[{t:'Use the true weight',s:'“A full and fair weight you shall have”',fb:'The beam settles level; she carries home exactly what she paid for. “A false balance is an abomination to the LORD, but a just weight is his delight.”',gained:'a fair price, and no more',name:'a widow who will trust your stall'},
           {t:'Use the light weight',s:'A little extra, who measures?',fb:'The coins are yours; the short measure is hers. Torah calls differing weights “an abomination” — strong words for a small stone, aimed at exactly this stall.',gained:'extra coins from a short measure',name:'no one — the beam lied for you'}]},
 {hour:'Mid-morning · the stall',kick:'interest-free loan',title:'Rescue, or revenue?',sky:'#f7e9c4',sun:[168,48],
  copy:'A neighbour whose crop failed asks for a loan of grain until next harvest. You have the store to lend, and every instinct of trade says risk deserves interest. The Law forbids it to a poor brother: “You shall not charge interest on loans to your brother… that the LORD your God may bless you in all that you undertake.”',
  ref:'Exodus 22:25 · Deuteronomy 15:7–8 · 23:19–20',chunk:['interest-free-loan','Interest-free loan'],
  choices:[{t:'Lend, expecting no interest',s:'His recovery is the return',fb:'Grain changes hands; no tally of increase. His family eats, his dignity survives the asking, and the blessing the Law promised is left in God’s hands, where it was always safest.',gained:'nothing but a neighbour still standing',name:'a brother rescued, not harvested'},
           {t:'Lend at interest',s:'Risk deserves reward',fb:'He accepts — hunger negotiates poorly. The Law saw this moment coming and barred the door: a brother’s trouble is not your income.',gained:'interest promised on his trouble',name:'no one — his trouble became your revenue'}]},
 {hour:'Midday · the stall',kick:'cloak by sunset',title:'His only covering.',sky:'#f6dfae',sun:[216,40],
  copy:'Another debtor, poorer still, offers his cloak as a pledge for a small loan. It is his only covering — the thing he sleeps in. The Law allows the pledge and limits it in the same breath: “If you take your neighbour’s cloak in pledge, you shall return it to him before the sun goes down… in what else shall he sleep?”',
  ref:'Exodus 22:26–27 · Deuteronomy 24:12–13',chunk:['cloak-by-sunset','Cloak by sunset'],
  choices:[{t:'Take it, and return it before dark',s:'Security by day, mercy by night',fb:'The cloak will go back over his shoulders before the cold, every night, until the debt clears. “If he cries to me, I will hear, for I am compassionate.”',gained:'security held only until sunset',name:'a debtor who will sleep warm tonight'},
           {t:'Keep it until he pays',s:'A pledge is a pledge',fb:'Your strongbox gains leverage; his night loses its only covering. The Law put a sunset limit on leverage over the poor — mercy before dark.',gained:'a pledge kept through the cold night',name:'no one under that cloak tonight'}]},
 {hour:'Afternoon · the road',kick:'enemy’s ox',title:'His ox. Your enemy.',sky:'#f2d49a',sun:[258,52],
  copy:'A stray ox wanders past the market toward the hills — and you know the brand. It belongs to the man who has hated you for years, the one who undercut you and slandered you at the gate. Nobody has seen you notice. The Law already decided this moment: “If you meet your enemy’s ox going astray, you shall bring it back to him.”',
  ref:'Exodus 23:4 · Deuteronomy 22:1–3',chunk:['enemys-donkey','Enemy’s donkey'],
  choices:[{t:'Lead the ox back to him',s:'Lost selling time, returned enemy property',fb:'You walk it home through the heat. He takes the rope without a good word. Something between you is, perhaps, one stone lighter — and the Law never asked him to deserve it.',gained:'nothing but lost selling time',name:'an enemy treated as a neighbour'},
           {t:'Pen it and say nothing',s:'Let him search the hills',fb:'The ox stands in your pen, eating your fodder, worth real money. Torah protected even an enemy’s animal — because hatred was never to set the terms of the road, or the market.',gained:'an ox that was never yours',name:'no one — hatred kept the animal'}]},
 {hour:'Late afternoon · the gate',kick:'no bribe',title:'A gift, slipped sideways.',sky:'#eec493',sun:[300,78],
  copy:'At the town gate a dispute is being heard, and you are called as a witness — you weighed the grain in question. On the way in, one party presses a gift into your hand, warm and heavy, with a look that needs no words. “You shall take no bribe, for a bribe blinds the clear-sighted and subverts the cause of those who are in the right.”',
  ref:'Exodus 23:8 · Deuteronomy 16:19',
  choices:[{t:'Refuse the gift, testify straight',s:'Clean hands at the gate',fb:'The gift goes back; your testimony stays level, like your scales this morning. Justice at the gate is only as straight as the witnesses who refuse to bend.',gained:'nothing but clean hands',name:'a gate that stayed straight because you did'},
           {t:'Take it, and shade the truth',s:'Just a little shading',fb:'The coins settle in your pouch and the cause of the man in the right settles nowhere. The Law named this exactly: a bribe blinds the clear-sighted — first of all, the one who took it.',gained:'a gift that bought your tongue',name:'no one — justice bent at your word'}]},
 {hour:'Sunset approaching · the stall',kick:'wages by sundown',title:'He eats tonight — or not.',sky:'#e8a878',sun:[332,106],
  copy:'Your porter has carried sacks since dawn. His wage is small, and it is tonight’s bread for his family. You could pay tomorrow, when the accounts are settled. The sun, however, is going down, and the Law sets the deadline by it: “You shall give him his wages on the same day, before the sun sets, for he is poor and counts on it.”',
  ref:'Deuteronomy 24:14–15 · Leviticus 19:13',chunk:['wages-by-sundown','Wages by sundown'],
  choices:[{t:'Pay him before sunset',s:'Coins in hand while light remains',fb:'He walks home able to buy bread, and will carry for you again gladly. “Lest he cry against you to the LORD, and you be guilty of sin.”',gained:'nothing kept back overnight',name:'a labourer eating tonight'},
           {t:'Pay him tomorrow',s:'The money is not going anywhere',fb:'He walks home empty-handed to a table with nothing on it. Delay, for the poor, is not a small thing — it is dinner. Your cash flow kept what his family needed.',gained:'coins kept one more night',name:'no one at his table tonight'}]},
 {hour:'Evening · the stall',kick:'Sabbath approaching',title:'Close the stall?',sky:'#c97e5e',sun:[352,140],
  copy:'It is the sixth day, and the sun is lowering toward Sabbath. Customers are still coming — the last hour before rest is the busiest of the week, and every coin now is a coin your rivals will take if you close. “Remember the Sabbath day, to keep it holy… on it you shall not do any work.” The stall shutter is in your hand.',
  ref:'Exodus 20:8–10 · Deuteronomy 5:12–14',chunk:['sabbath','Sabbath'],
  choices:[{t:'Close before sundown',s:'Rest received, not squeezed',fb:'The shutter comes down while buyers still call. Your household enters rest unhurried, and the porter, the servant and the stranger rest too — the command named them all. Profit has a sunset; so does the week.',gained:'nothing from the last busy hour',name:'a household entering rest unhurried'},
           {t:'Stay open into the Sabbath',s:'One more hour of trade',fb:'The coins keep coming as the lamps are lit in other houses. The Law gave Israel a day that could not be bought — and asked merchants, of all people, to prove money was not their master.',gained:'last sales taken from the Sabbath',name:'no one resting because of you'}]},
 {hour:'Night · the ledger',kick:'the evening reckoning',title:'Count it all.',sky:'#8a5a4a',sun:[366,172],
  copy:'By lamplight, the day’s reckoning: coins counted, ledger ruled, the pouch of weights beside the strongbox. Proverbs will one day say it plainly — “A false balance is an abomination to the LORD, but a just weight is his delight” — and again, “the just weight and balance are the LORD’s.” The books can be made to balance either way tonight. The question is whether they tell the truth.',
  ref:'Proverbs 11:1 · 16:11',
  choices:[{t:'Put right anything crooked',s:'Check the pouch; plan restitution where needed',fb:'You weigh the weights themselves. Whatever today bent, tomorrow can straighten — restitution is the merchant’s repentance, and it is never too late to begin it.',gained:'a ledger that can bear daylight',name:'a name worth more than the strongbox'},
           {t:'Lock the strongbox and sleep',s:'Every coin kept, questions unasked',fb:'The lid closes on the day exactly as it was traded. The strongbox is full or it is not; the name you carry into tomorrow’s market is the real balance.',gained:'every coin kept, questions unasked',name:'no one — the books balanced, the name did not'}]},
 {hour:'Sundown',kick:'the day closes',title:'What you gained. What your name is worth.',sky:'#33414e',sun:[380,210],close:true,
  copy:'The stall is shuttered, the ledger closed, the pouch of weights put away. One ordinary day of trade — and the Law touched every transaction of it, always asking the same question in different coin: will this profit cost a neighbour, or shelter one?',
  ref:'Proverbs 11:1 · Luke 19:1–10',choices:[]}
];
/* ===== One day under Torah: the Levite =====
   Same sun, belonging without owning. choices: received / served feed the meters. */
var OD_LEVITE=[
 {hour:'Dawn',kick:'the day begins',title:'“Hear, O Israel…”',sky:'#f2cf9a',sun:[60,120],
  copy:'Before the town wakes, the words — spoken in a house with no field beyond it, no vineyard, no inheritance to inspect at first light. Your tribe was set apart for another portion entirely. Today the Law will meet you as teacher, gatekeeper, receiver and servant, sometimes in the same hour.',
  ref:'Deuteronomy 6:4–9 · Numbers 18:20',badge:'Traditional · set morning recitation',
  choices:[{t:'Sing the words as a psalm',s:'The Levites’ trade is praise',fb:'“These words… shall be on your heart.” For your tribe, worship is not the decoration on the work; it is the work, and the day begins inside it.',received:'the words, sung before they are taught',served:'a household woken by praise'},
           {t:'Prepare today’s teaching',s:'Scroll open, children coming',fb:'You unroll the Law and find the place. “They shall teach Jacob your rules and Israel your law” — Moses’ blessing on Levi was a job description.',received:'the Law, fresh in your own heart first',served:'the children who will ask questions today'}]},
 {hour:'Morning · the town',kick:'no inheritance',title:'“I am your portion.”',sky:'#f7e9c4',sun:[110,74],
  copy:'A neighbour is selling a good plot at the town’s edge, and he offers it to you first, cheap, because your tithe grain has been steady this year. Every other tribe measures security in land. To yours, God said something stranger: “You shall have no inheritance in their land, neither shall you have any portion among them. I am your portion and your inheritance.”',
  ref:'Numbers 18:20 · Deuteronomy 10:9',
  choices:[{t:'Decline, and trust the portion',s:'Belonging without owning',fb:'The plot goes to another buyer. Your security stays where God put it — not in soil you can fence, but in a portion no drought can repossess. It is the Levite’s strange wealth.',received:'the LORD Himself as your portion',served:'a household learning contentment'},
           {t:'Buy the plot quietly',s:'A little security of your own',fb:'The deed is yours, and with it a worry your tribe was spared: fences, yields, boundaries. The Law did not forbid you bread; it freed you from needing land to be somebody.',received:'a plot that was never your portion',served:'no one — security, grasped'}]},
 {hour:'Mid-morning · the doorway',kick:'teach the children',title:'“When your son asks…”',sky:'#f7e9c4',sun:[168,48],
  copy:'The town’s children gather in the shade, as they do most mornings. Some are quick, some fidget, one asks the same question every day. The Law commands the teaching to be woven into ordinary life — “You shall teach them diligently to your children, and shall talk of them when you sit in your house, and when you walk by the way.”',
  ref:'Deuteronomy 6:6–7 · 33:10',
  choices:[{t:'Tell the story, then the rule',s:'“We were slaves in Egypt, and the LORD brought us out”',fb:'Eyes widen at the sea, the manna, the mountain. Rules with a story inside them are remembered; the child who asks every day asks a new question. This is how a nation keeps its memory.',received:'children who ask real questions',served:'the next generation, taught the Law'},
           {t:'Drill the rules until they stick',s:'Repetition, order, no wandering',fb:'The words are learned, after a fashion. But Torah’s own method was story at the table and talk on the road — memory carried by love, not only by drill.',received:'quiet, and the lesson finished on time',served:'the children, given rules without the rescue'}]},
 {hour:'Late morning · the gate',kick:'city of refuge',title:'Running feet at the gate.',sky:'#f6dfae',sun:[216,40],
  copy:'A man comes sprinting up the road, dust to his knees, shouting that he has killed a man by accident — the axe-head flew, his friend is dead, and the avenger of blood is behind him. Your town is a city of refuge, and the gate duty is yours today. The Law is precise: the manslayer “shall flee to one of these cities and live,” and stand trial before the congregation.',
  ref:'Numbers 35:9–15 · Joshua 20:1–6',chunk:['city-of-refuge','City of refuge'],
  choices:[{t:'Open the gate and bring him in',s:'Refuge first, trial in order',fb:'The gate swings, the man collapses inside it, and the avenger stops at the boundary the Law drew. Mercy and justice in one motion: he lives, and he will still face the elders’ judgment.',received:'a gate that opened in time',served:'a fugitive kept alive for trial'},
           {t:'Demand the full story first',s:'Caution before mercy',fb:'Every question costs breath he does not have, and hooves are audible on the road. The Law built refuge for exactly this panic — the gate was to open before the hearing, not after it.',received:'caution, and a story half-heard',served:'no one sheltered at your gate'}]},
 {hour:'Midday · the storehouse',kick:'tithe received, tithe given',title:'The best of it, onward.',sky:'#f2d49a',sun:[258,52],
  copy:'Farmers have brought the tithe to the storehouse — grain, wine, oil — “to the Levites… in return for their service.” Your household will eat from it, as God appointed. But the Law turns the receiver into a giver in the same paragraph: “When you receive from the people of Israel the tithe… you shall present a contribution from it to the LORD, a tithe of the tithe… of all the best of them.”',
  ref:'Numbers 18:21–29',
  choices:[{t:'Give the best tenth onward',s:'First and finest to the priests',fb:'The best grain leaves your store before your own bread is baked. Receiving well and giving well are the same obedience — the Levite’s table is fed by trust in both directions.',received:'tithe grain for your household',served:'the priests, given your best'},
           {t:'Give from what is left over',s:'The poorer grain will do',fb:'The contribution is made, technically. But the Law asked for “the best of them,” because God’s servants were never to be fed on a tribe’s leftovers — a lesson every receiver needs.',received:'tithe grain, and the best kept back',served:'no one honoured by the leftovers'}]},
 {hour:'Afternoon · the sanctuary',kick:'service by lot',title:'The lot falls where it falls.',sky:'#eec493',sun:[300,78],
  copy:'Your course is on duty, and the lots are cast for the day’s service: some will sing, some will carry, some will keep the gates, some will tend the lamps. The lot falls to you for gatekeeping — the least seen, most necessary work. “Blessed is the one you choose and bring near, to dwell in your courts.”',
  ref:'Numbers 3–4 · Psalm 65:4',chunk:['morning-tamid','Morning tamid'],
  choices:[{t:'Take the gate gladly',s:'“I would rather be a doorkeeper in the house of my God”',fb:'You stand where the worshippers enter, and every face passes your blessing. The psalmist meant it: a day in these courts outvalues a thousand elsewhere, gate included.',received:'a place near the courts of God',served:'every worshipper who entered past you'},
           {t:'Angle for a more visible duty',s:'Singing is seen; gates are not',fb:'A word here, a favour called in there, and the roster bends. The service gets done, but the lot was meant to kill exactly this — the quiet ranking of holy work.',received:'a duty people will notice',served:'no one — the gate, kept by another'}]},
 {hour:'Late afternoon · the road',kick:'widow and stranger',title:'Stop, or hurry past?',sky:'#e8a878',sun:[332,106],
  copy:'On the road home, a widow is struggling with a bundle too heavy for her, and a stranger is asking the way to the next town in broken Hebrew. You are expected back for the evening service, and the sun is not waiting. The Law that feeds you at the tithe table always seats you beside these two: “the Levite… the sojourner, the fatherless, and the widow… shall come and eat and be filled.”',
  ref:'Deuteronomy 14:28–29 · Leviticus 19:33–34',
  choices:[{t:'Stop, carry, and guide',s:'Service on the road is still service',fb:'The bundle rides on your shoulder; the stranger walks the right road. You arrive breathless for the evening offering — having spent the afternoon inside the Law you serve.',received:'a road that became a sanctuary',served:'the widow and the stranger, helped home'},
           {t:'Hurry on to the service',s:'The offering will not wait',fb:'The sanctuary receives your punctuality; the road keeps its two travellers. Torah never set the altar against the neighbour — the same God commanded both, and notices which one we drop.',received:'an unhurried arrival at the courts',served:'no one on this road'}]},
 {hour:'Evening · the sanctuary',kick:'Sabbath service',title:'Rest that serves.',sky:'#c97e5e',sun:[352,140],
  copy:'Sabbath is coming in with the sunset, and for Israel it means tools down and lamps lit. For your course it means the opposite motion: the Sabbath offering is doubled, the showbread is set fresh, the lamps are tended — “besides the regular burnt offering.” Your rest is not idleness; it is making rest holy for everyone else.',
  ref:'Numbers 28:9–10 · Leviticus 24:5–9',chunk:['sabbath','Sabbath'],
  choices:[{t:'Serve the Sabbath gladly',s:'Doubled offering, fresh bread, tended lamps',fb:'While the town rests, your hands prepare the signs of God’s provision. It is the Levite’s paradox, and its honour: the day of rest is kept by those who work at worship.',received:'the honour of the Sabbath service',served:'a whole town, resting under tended lamps'},
           {t:'Serve, but resent the roster',s:'Everyone else rests tonight',fb:'The bread is set and the lamps burn, but the heart keeps accounts. The Law gave your tribe no land and this service instead; resentment turns a portion into a burden.',received:'the service done, the joy withheld',served:'the town, served without gladness'}]},
 {hour:'Night · home',kick:'the evening blessing',title:'“The LORD bless you…”',sky:'#8a5a4a',sun:[366,172],
  copy:'Home, lamps lit, the household gathered before sleep. The blessing God gave Aaron to speak over Israel is on your lips by inheritance of service: “The LORD bless you and keep you; the LORD make his face to shine upon you and be gracious to you; the LORD lift up his countenance upon you and give you peace.”',
  ref:'Numbers 6:22–27',
  choices:[{t:'Speak the blessing aloud',s:'Over children, household, and the day itself',fb:'“So shall they put my name upon the people of Israel, and I will bless them.” The name you carried all day at gate and altar is laid, gently, on your own house for the night.',received:'words older than you, still warm',served:'a household sent to sleep blessed'},
           {t:'Rest in silence tonight',s:'Too tired for words',fb:'The house sleeps unblessed aloud, though not unloved. The blessing will keep until morning — but it was made to be spoken, and speaking it is your tribe’s oldest gift.',received:'rest, though unspoken',served:'no one blessed aloud tonight'}]},
 {hour:'Sundown',kick:'the day closes',title:'What you received. Who you served.',sky:'#33414e',sun:[380,210],close:true,
  copy:'The lamps are tended, the gate is shut, the blessing spoken or saved for morning. One ordinary day with no land to your name — and at every hour you were fed, placed, and needed. Belonging, it turns out, was never the same as owning.',
  ref:'Numbers 18:20 · 1 Peter 2:9',choices:[]}
];
var OD_ROLES={
 farmer:{beats:OD,
  lede:'You are a farmer near Bethlehem, with land, a labourer, neighbours — and a Law that keeps interrupting your day with mercy. Dawn to sundown, eight ordinary moments. Two quiet meters, no score: what it cost, who it sheltered.',
  meter1:'What it cost you',meter2:'Who it sheltered',
  empty1:'Nothing yet. The day is young.',empty2:'No one yet — watch who appears.',
  hint:'Choose, and watch the meters. There is no score — only cost, and shelter.',
  closeKicker:'sundown · the fence around the vulnerable',
  closeBody:'Look at who the Law kept naming today: the widow, the stranger, the worker, the debtor, even the mother bird. Torah built a fence around people with the least power to protect themselves — and asked the man with land to pay for the fence.',
  closeVerse:'“Do not think that I have come to abolish the Law or the Prophets; I have not come to abolish them but to fulfill them.” — Matthew 5:17',
  closeBody2:'“The law was our guardian until Christ came, in order that we might be justified by faith.” — Galatians 3:24. You felt one day. Israel lived it for centuries.',
  note:'Honesty note: today you walk as the farmer; the widow, the merchant and the Levite are open in the role picker above — the same sun, different laws. Every moment here is also a full chunk of its own; follow “play the full scene” at any hour. Morning Shema recitation is labelled Traditional: Deuteronomy 6 commands the words on heart, hand and doorpost; the set daily recitation grew in later Jewish practice.',
  restart:'Live the day again'},
 widow:{beats:OD_WIDOW,
  lede:'You are a widow near Bethlehem, with no land of your own — and a Law that keeps naming you before you ever reach the field. Dawn to sundown, nine ordinary moments. Two quiet meters, no score: what you gathered, who sheltered you.',
  meter1:'What you gathered',meter2:'Who sheltered you',
  empty1:'Nothing yet. The basket is empty — for now.',empty2:'No one yet — watch who appears.',
  hint:'Choose, and watch the meters. There is no score — only gathering, and shelter.',
  closeKicker:'sundown · defended, not pitied',
  closeBody:'Look at the shape of the day from underneath: corners left standing, a sheaf forgotten on purpose, water offered, a cloak returned before dark, a true weight, a tithe table with your name on the guest list. Torah did not ask you to beg for any of it. It wrote your protection into harvest, market and sunset — and then honoured you as a neighbour who could shelter others, too.',
  closeVerse:'“Father of the fatherless and protector of widows is God in his holy habitation.” — Psalm 68:5',
  closeBody2:'“Religion that is pure and undefiled before God the Father is this: to visit orphans and widows in their affliction, and to keep oneself unstained from the world.” — James 1:27. The fence the Law built, the church is asked to keep.',
  note:'Honesty note: the widow’s day is woven from the Torah’s own provisions — corners and fallen heads (Lev 19:9–10), the forgotten sheaf (Deut 24:19), the cloak returned by sunset (Exod 22:26–27), honest scales, and the third-year tithe stored in town (Deut 14:28–29), so this day falls in a tithe year. The water jar and the evening threshing echo Ruth’s story (Ruth 2); not every field had a Boaz, and the text does not pretend otherwise. Morning Shema recitation is labelled Traditional.',
  restart:'Live her day again'},
 merchant:{beats:OD_MERCHANT,
  lede:'You are a merchant in Bethlehem’s market, with a stall, a pouch of weights and a name everyone knows — and a Law that audits every transaction. Dawn to sundown, nine ordinary moments. Two quiet meters, no score: what you gained, what your name is worth.',
  meter1:'What you gained',meter2:'What your name is worth',
  empty1:'Nothing yet. The stall is just opening.',empty2:'No name made yet — watch the scales.',
  hint:'Choose, and watch the meters. There is no score — only gain, and a name.',
  closeKicker:'sundown · a just weight is his delight',
  closeBody:'Look at the shape of the day at the stall: the same hands could fill the strongbox or the name, and rarely both at once. Torah never condemned profit — it condemned profit taken from a widow’s measure, a brother’s trouble, a porter’s dinner, a witness’s tongue. Honest trade was worship with weights.',
  closeVerse:'“A false balance is an abomination to the LORD, but a just weight is his delight.” — Proverbs 11:1',
  closeBody2:'Centuries later a chief tax collector named Zacchaeus would climb a tree, then climb down and do the merchant’s repentance in public: half to the poor, fourfold to anyone defrauded. “Today salvation has come to this house” (Luke 19:9). The ledger, put right, is still how the story ends.',
  note:'Honesty note: the merchant’s day is woven from the Torah’s own market law — honest weights (Lev 19:35–36; Deut 25:13–16), interest-free loans to a brother (Exod 22:25; Deut 23:19–20), the cloak returned by sunset, the enemy’s stray ox (Exod 23:4), no bribe at the gate (Exod 23:8), wages before sundown, and Sabbath rest that includes servants (Exod 20:8–10). Proverbs 11:1 and 16:11 are later wisdom looking back at the same scales. This day falls on the sixth day, so Sabbath approaches at evening. Morning Shema recitation is labelled Traditional.',
  restart:'Trade the day again'},
 levite:{beats:OD_LEVITE,
  lede:'You are a Levite, with no inheritance of land and a tribe set apart for service — teacher, gatekeeper, receiver of tithes, servant of the sanctuary. Dawn to sundown, nine ordinary moments. Two quiet meters, no score: what you received, who you served.',
  meter1:'What you received',meter2:'Who you served',
  empty1:'Nothing yet. The portion is promised, not yet seen.',empty2:'No one yet — watch who comes to the gate.',
  hint:'Choose, and watch the meters. There is no score — only receiving, and serving.',
  closeKicker:'sundown · belonging without owning',
  closeBody:'Look at the shape of the day without land: fed by tithe, placed by lot, needed at the gate, trusted with the blessing. Every other tribe’s security could be fenced and measured; yours could only be received. Torah built a whole tribe on that trust, so Israel would always have teachers and servants who owned nothing but their portion.',
  closeVerse:'“You shall have no inheritance in their land… I am your portion and your inheritance among the people of Israel.” — Numbers 18:20',
  closeBody2:'The New Testament picks up the Levite’s strange wealth and hands it to a whole people: “You are a chosen race, a royal priesthood, a holy nation, a people for his own possession” (1 Peter 2:9). Belonging without owning was never only Levi’s story.',
  note:'Honesty note: the Levite’s day follows the Torah’s own provisions — no land inheritance, the LORD as portion (Num 18:20), teaching Israel (Deut 33:10; 6:6–7), refuge-city gate duty (Num 35; Josh 20), tithe received and a tithe of the tithe given from the best (Num 18:21–29), sanctuary service (Num 3–4), the doubled Sabbath offering and fresh showbread (Num 28:9–10; Lev 24:5–9), and Aaron’s blessing (Num 6:22–27). Service by lot and courses are described more fully later (1 Chronicles 24); the lot here reflects that later ordering. This day falls on the sixth day, so Sabbath service begins at evening. Morning Shema recitation is labelled Traditional.',
  restart:'Serve the day again'}
};
var odRole='farmer';
function odBeats(){return OD_ROLES[odRole].beats}

var odIdx=0,odPicked={},odArcLen=0;
function odMeters(){
  var costs=[],shelters=[],paid=0,role=OD_ROLES[odRole];
  odBeats().forEach(function(b,i){var c=odPicked[i];if(c===undefined)return;var ch=b.choices[c];
    var m1=ch.cost!==undefined?ch.cost:(ch.gathered!==undefined?ch.gathered:(ch.gained!==undefined?ch.gained:ch.received));
    var m2=ch.shelter!==undefined?ch.shelter:(ch.name!==undefined?ch.name:ch.served);
    if(m1.indexOf('nothing')!==0){costs.push(m1);paid++}
    if(m2.indexOf('no one')!==0)shelters.push(m2);});
  $('odCostFill').style.width=Math.min(100,paid/9*100)+'%';
  $('odShelterFill').style.width=Math.min(100,shelters.length/9*100)+'%';
  $('odCostText').textContent=costs.length?costs.join(' · '):role.empty1;
  $('odShelterText').textContent=shelters.length?shelters.join(' · '):role.empty2;
  return {costs:costs,shelters:shelters,paid:paid};
}
function odRender(){
  var beats=odBeats(),last=beats.length-1,b=beats[odIdx],svg=$('odSvg');svg.setAttribute('data-beat',odIdx+1);svg.setAttribute('data-role',odRole);
  $('odSky').setAttribute('fill',b.sky);
  var sun=$('odSun');sun.setAttribute('cx',b.sun[0]);sun.setAttribute('cy',b.sun[1]);sun.style.opacity=odIdx===last?0:1;
  $('odStars').setAttribute('opacity',odIdx===last?1:0);
  var arc=$('odArc');if(!odArcLen&&arc.getTotalLength)odArcLen=arc.getTotalLength();
  if(odArcLen){arc.style.strokeDasharray=odArcLen;arc.style.strokeDashoffset=odArcLen*(1-odIdx/last);
    var pt=arc.getPointAtLength(odArcLen*odIdx/last),as=$('odArcSun');as.setAttribute('cx',pt.x);as.setAttribute('cy',pt.y);}
  $('odHour').textContent=b.hour;$('odKicker').textContent=b.kick;$('odTitle').textContent=b.title;
  $('odCopy').innerHTML=window.mustardExplain(b.copy);$('odRef').textContent=b.ref;
  var badge=$('odBadge');badge.hidden=!b.badge;badge.textContent=b.badge||'';
  var act=$('odActions');act.innerHTML='';
  b.choices.forEach(function(ch,i){
    var btn=document.createElement('button');btn.type='button';
    btn.className='po-choice is-one'+(odPicked[odIdx]===i?' picked':'');
    btn.innerHTML=ch.t+'<small>'+ch.s+'</small>';
    btn.setAttribute('aria-pressed',odPicked[odIdx]===i?'true':'false');
    btn.addEventListener('click',function(){odPicked[odIdx]=i;odRender();});
    act.appendChild(btn);
  });
  var fb=$('odFeedback'),picked=odPicked[odIdx];
  if(picked!==undefined){fb.hidden=false;fb.innerHTML=window.mustardExplain(b.choices[picked].fb);}else fb.hidden=true;
  $('odChunkLink').innerHTML=b.chunk?('This hour in full: <a href="/simulators/'+b.chunk[0]+'/">play the full scene · '+b.chunk[1]+' →</a>'):'';
  var m=odMeters();
  var isClose=!!b.close;
  $('odClose').hidden=!isClose;$('odNav').hidden=isClose;
  if(isClose){
    if(odRole==='merchant'){
      $('odSummary').innerHTML=window.mustardExplain('Today you gained '+(m.costs.length?m.costs.join(', '):'nothing you can hold')+'. And your name is worth '+(m.shelters.length?m.shelters.join(', '):'very little in this market tonight')+'. That is the shape of the Law at the scales, in a single day.');
      $('odShareLine').textContent='I lived one day under Torah as the merchant, dawn to sundown — scales, loans, a bribe at the gate, Sabbath shutter. I gained '+(m.costs.length?m.costs.length+' things':'little')+'; my name is worth '+(m.shelters.length?m.shelters.length+' honest dealings':'a hard look')+'. “A just weight is his delight.” (Prov 11:1) — mustard.';
    }else if(odRole==='levite'){
      $('odSummary').innerHTML=window.mustardExplain('Today you received '+(m.costs.length?m.costs.join(', '):'only the promise of a portion')+'. And you served '+(m.shelters.length?m.shelters.join(', '):'no one you can name tonight')+'. That is the shape of the Law without land, in a single day.');
      $('odShareLine').textContent='I lived one day under Torah as the Levite, dawn to sundown — teaching, refuge gate, tithe of the tithe, Sabbath lamps. I received '+(m.costs.length?m.costs.length+' gifts':'a portion unseen')+'; I served '+(m.shelters.length?m.shelters.length+' neighbours':'fewer than I hoped')+'. “I am your portion.” (Num 18:20) — mustard.';
    }else if(odRole==='widow'){
      $('odSummary').innerHTML=window.mustardExplain('Today you gathered '+m.costs.join(', ')+'. And you were sheltered by '+m.shelters.join(', ')+'. That is the shape of the Law from underneath, in a single day.');
      $('odShareLine').textContent='I lived one day under Torah as the widow, dawn to sundown — gleaning corners, a forgotten sheaf, my cloak back before dark. I gathered '+(m.costs.length?m.costs.length+' small mercies':'enough')+'; I was sheltered, again and again. “Father of the fatherless and protector of widows is God in his holy habitation.” (Ps 68:5) — mustard.';
    }else{
      $('odSummary').innerHTML=window.mustardExplain(m.shelters.length?
        ('Today it cost you '+m.costs.join(', ')+'. And it sheltered '+m.shelters.join(', ')+'. That is the shape of the Law in a single day.'):
        'Today the meters stayed empty — every corner reaped, every pledge kept. Read the day again slowly; the Law was asking for people by name: the widow, the worker, the debtor. The fence is still there to build.');
      $('odShareLine').textContent='I lived one day under Torah, dawn to sundown — field, road, market, roof. It cost '+(m.costs.length?m.costs.length+' small things':'me a hard look')+'; it sheltered '+(m.shelters.length?m.shelters.length+' neighbours':'no one, and that stung')+'. “I have not come to abolish them but to fulfill them.” (Matt 5:17) — mustard.';
    }
  }
  $('odBack').disabled=odIdx===0;
  var needChoice=b.choices.length&&picked===undefined;
  $('odNext').disabled=!!needChoice;
  $('odNext').textContent=odIdx===last-1?'Sundown →':'Next →';
  $('odHint').textContent=needChoice?OD_ROLES[odRole].hint:(picked!==undefined&&b.choices.length>1?'You can change your mind — Next locks it in. The meters follow your final choice.':'');
}
$('odBack').addEventListener('click',function(){if(odIdx>0){odIdx--;odRender();}});
$('odNext').addEventListener('click',function(){if(odIdx<odBeats().length-1){odIdx++;odRender();window.scrollTo({top:0,behavior:'smooth'});}});
$('odRestart').addEventListener('click',function(){odIdx=0;odPicked={};odRender();window.scrollTo({top:0,behavior:'smooth'});});
$('odShare').addEventListener('click',function(){share(this,$('odShareLine').textContent,'Share this day');});
function odSetRole(role){
  odRole=role;odIdx=0;odPicked={};
  var r=OD_ROLES[role];
  $('odRoleFarmer').setAttribute('aria-pressed',role==='farmer'?'true':'false');
  $('odRoleWidow').setAttribute('aria-pressed',role==='widow'?'true':'false');
  $('odRoleMerchant').setAttribute('aria-pressed',role==='merchant'?'true':'false');
  $('odRoleLevite').setAttribute('aria-pressed',role==='levite'?'true':'false');
  $('odLede').textContent=r.lede;
  $('odMeter1Title').textContent=r.meter1;
  $('odMeter2Title').textContent=r.meter2;
  $('odCloseKicker').textContent=r.closeKicker;
  $('odCloseBody').innerHTML=window.mustardExplain(r.closeBody);
  $('odCloseVerse').textContent=r.closeVerse;
  $('odCloseBody2').innerHTML=window.mustardExplain(r.closeBody2);
  $('odNote').innerHTML=window.mustardExplain(r.note);
  $('odRestart').textContent=r.restart;
  $('odSvg').setAttribute('aria-label','Animated scene for this hour of the '+role+'’s day');
  odRender();
}
$('odRoleFarmer').addEventListener('click',function(){odSetRole('farmer');});
$('odRoleWidow').addEventListener('click',function(){odSetRole('widow');});
$('odRoleMerchant').addEventListener('click',function(){odSetRole('merchant');});
$('odRoleLevite').addEventListener('click',function(){odSetRole('levite');});
odRender
})();
