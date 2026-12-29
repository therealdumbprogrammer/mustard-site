
(function(){
"use strict";
function $(id){return document.getElementById(id)}
function share(btn,text,label){
  function done(){btn.textContent='Copied — pass it on 🌱';setTimeout(function(){btn.textContent=label},2600)}
  function copy(){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done).catch(done)}
    else{var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(_){}ta.remove();done()}}
  if(navigator.share){navigator.share({text:text}).catch(function(e){if(!e||e.name!=='AbortError')copy()})}else copy();
}

/* ===== Three times a year: 3 beats per feast + household carryover ===== */
/* choices: d = [grain, coins, strength, joy] deltas, applied from final picks only */
var TY=[
 {name:'Passover',short:'Pass-\nover',season:'Spring · month 1 · pilgrim feast 1 of 3',sky:'#f7e9c4',sun:[326,52],
  chunk:['passover-night','Passover night'],
  ot:['The Torah year','A lamb for a household, bitter herbs, bread without leaven — eaten remembering the night God brought Israel out of Egypt. In the courts you stand with the people while the priests handle the blood; the meal itself is at home, family by family.'],
  nt:['In Jesus’ day','Jesus keeps this feast in an upper room and gives the bread and cup a new meaning: “This is my body… this cup is the new covenant in my blood” (Luke 22). Paul will call Him “Christ, our Passover lamb” (1 Cor 5:7).'],
  beats:[
   {phase:'Arrive',scene:'road',title:'Passover — the road up.',
    copy:'Spring, and the year opens with rescue. The road to Jerusalem is crowded with families singing the Psalms of Ascent — “I was glad when they said to me, let us go to the house of the LORD.” Three days of hills lie between your door and the city. How does your household travel?',
    ref:'Exodus 12 · Deuteronomy 16:1–8 · Psalm 122',
    choices:[
     {t:'Travel up with the caravan',s:'Neighbours, songs, shared food — slower, safer',d:[-2,-2,-4,3],tag:'went up with the caravan, singing',
      fb:'Three days of road, psalms at every hill, your children carried in turns by neighbours. Pilgrimage was never a solo sport — the feast began on the way up.'},
     {t:'Go quickly, just your household',s:'Save the provisions, keep your own pace',d:[0,0,-9,1],tag:'hurried up alone to save provisions',
      fb:'You arrive sooner and tireder, the songs of other families drifting behind you. The store is untouched; so, mostly, is the joy of the road.'}]},
   {phase:'Bring',scene:'lamb',title:'Not empty-handed.',
    copy:'“They shall not appear before the LORD empty-handed.” A lamb costs real money, and this year has not been generous. But the Law already thought about households like yours: “if he cannot afford a lamb, he shall bring two turtledoves” (Lev 5:7). And a household too small for a lamb may share one with a neighbour (Exod 12:4).',
    ref:'Deuteronomy 16:16–17 · Leviticus 5:7 · Exodus 12:4',
    choices:[
     {t:'Buy the lamb',s:'The full feast, at full price',d:[-1,-11,-1,3],tag:'bought the lamb',
      fb:'The purse is light and the table will be full. “Each one according to the blessing of the LORD your God” — this year, the blessing and the cost are both real.'},
     {t:'Bring two doves',s:'The Law’s own provision for the poor — no shame in it',d:[0,-3,-1,2],tag:'brought two doves, as the Law allows the poor',
      fb:'The Law priced the poor into the feast, not out of it. Nobody is too poor to appear before the LORD — that was written down on purpose.'},
     {t:'Share a lamb with a neighbour',s:'Two small households, one lamb, one table',d:[-3,-6,-1,5],tag:'shared a lamb with a neighbour',
      fb:'Exodus itself suggests it: “if the household is too small… let him and his nearest neighbour take it.” The table is crowded, and so is the story.'}]},
   {phase:'Do',scene:'table',title:'Eat, remember — then what?',
    copy:'The lamb, the bitter herbs, the unleavened bread; the story told to the children as if you yourselves came out of Egypt. Seven days of unleavened bread follow — but at home the barley is ripening, and every day in the city is a day not in the field.',
    ref:'Exodus 12:14–20 · Deuteronomy 16:3–8',
    choices:[
     {t:'Stay the whole feast',s:'Seven days, work waiting at home',d:[-5,0,-3,4],tag:'stayed the whole feast',
      fb:'A week of bread without leaven and neighbours without hurry. The field will be a little behind. The children will remember this week all year.'},
     {t:'Hurry home to the barley',s:'The harvest will not wait',d:[5,0,-4,1],tag:'hurried home to the barley',
      fb:'You are back among the ripening ears while the city still feasts. The store will thank you; something in the remembering feels thinner.'}]}]},
 {name:'Firstfruits',short:'First-\nfruits',season:'Spring · within Passover week · the day after the Sabbath',sky:'#f6dfae',sun:[300,44],
  chunk:['firstfruits','Firstfruits'],
  ot:['The Torah year','The priest waves the sheaf; a lamb and grain offering accompany it. Until that moment, no bread, no parched grain from the new crop. First things first, by law.'],
  nt:['In Jesus’ day','Paul reaches for this feast to explain the resurrection: “Christ has been raised from the dead, the firstfruits of those who have fallen asleep” (1 Cor 15:20) — the first sheaf of a harvest still to come.'],
  sabbath:'<b>Between feasts, the Sabbath rhythm:</b> even in Passover week, the seventh day comes — tools down, lamps lit, rest received. The year is not only feasts; it is feasts held inside Sabbaths.',
  beats:[
   {phase:'Arrive',scene:'field',title:'Firstfruits — into the new barley.',
    copy:'Within Passover week, the first barley stands ripe. One sheaf will be waved before the LORD — and only then may Israel eat of the new harvest. The year’s eating begins with giving. The field is wet with dew; the sheaf must be cut.',
    ref:'Leviticus 23:9–14',
    choices:[
     {t:'Rise before dawn and go',s:'First light, first sheaf',d:[0,0,-4,3],tag:'rose before dawn for the first sheaf',
      fb:'Cold dew, pale sky, the sickle’s first cut of the year. Some things are worth being tired for, and the first of the harvest is one of them.'},
     {t:'Go when the sun is high',s:'Rest first; the barley keeps',d:[1,0,3,1],tag:'went to the field rested, at mid-morning',
      fb:'You arrive rested and a little late to your own gratitude. The sheaf is cut all the same — but the morning felt ordinary, and this day was not meant to.'}]},
   {phase:'Bring',scene:'sheaf',title:'First, or leftover?',
    copy:'Here is the whole feast in one decision: which sheaf do you carry in? The best of the field, heavy-headed — or a small one from the edge, keeping the best grain for your own store? Nobody weighs it but God.',
    ref:'Leviticus 23:10–12 · Proverbs 3:9',
    choices:[
     {t:'Bring the best sheaf',s:'First and finest, before tasting any',d:[-6,0,-1,4],tag:'gave the best sheaf first',
      fb:'The heaviest sheaf leaves your hands first. “Honour the LORD with your wealth and with the firstfruits of all your produce.” The store is smaller; the heart is trained.'},
     {t:'Bring a small sheaf',s:'Keep the best grain at home',d:[-1,0,0,1],tag:'kept the best grain and brought a small sheaf',
      fb:'The sheaf is waved; the best grain stays in your store. It is still firstfruits — but you know, and the Law was aiming at, the difference between first and leftover.'}]},
   {phase:'Do',scene:'bread',title:'Wait to taste.',
    copy:'“You shall eat neither bread nor grain parched or fresh until this same day, until you have brought the offering of your God.” The new bread is almost in your mouth. The count to fifty — seven weeks to Weeks — starts today.',
    ref:'Leviticus 23:14–16',
    choices:[
     {t:'Wait until the sheaf is waved',s:'Gratitude before appetite, then eat',d:[3,0,-2,3],tag:'waited to taste until the sheaf was waved',
      fb:'The sheaf rises and falls before the LORD, and only then does the new bread reach your mouth — sweeter for the waiting. Day one of fifty: you begin the count aloud.'},
     {t:'Taste in the field first',s:'One handful, who would know?',d:[4,0,0,0],tag:'tasted the new grain before the offering',
      fb:'The grain is sweet and the moment is small — which is exactly where the Law was training the heart: at the point of hunger, God first.'}]}]},
 {name:'Weeks',short:'Weeks',season:'Early summer · 50 days on · pilgrim feast 2 of 3',sky:'#f2d49a',sun:[326,40],
  chunk:['weeks-pentecost','Weeks · Pentecost'],
  ot:['The Torah year','Rejoice before the LORD — you, your children, your servants, the Levite, the stranger, the orphan, the widow. The guest list is the theology. Remember you were slaves in Egypt.'],
  nt:['In Jesus’ day','At this feast, in this city, the Spirit falls: wind, fire, languages — Acts 2. The harvest feast becomes a harvest of people, and Peter preaches to pilgrims gathered from every nation under heaven.'],
  sabbath:'<b>Between feasts, the Sabbath rhythm:</b> seven Sabbaths are counted, day by day, from Firstfruits to Weeks. The counting itself is worship — and every seventh day, the field rests whether the wheat is ready or not.',
  beats:[
   {phase:'Arrive',scene:'road',title:'Weeks — up again, with wheat.',
    copy:'Fifty days counted, wheat harvest in, and the road to Jerusalem fills a second time. “You shall rejoice before the LORD your God, you and your son and your daughter, your male servant and your female servant, the Levite… the sojourner, the fatherless, and the widow.” Who travels with you?',
    ref:'Leviticus 23:15–22 · Deuteronomy 16:9–12',
    choices:[
     {t:'Bring the whole household',s:'Children, servants — everyone the Law names',d:[-4,-3,-4,5],tag:'brought the whole household up for Weeks',
      fb:'A noisy, expensive, joyful procession. The feast was never a private harvest party; the guest list was written into the Law.'},
     {t:'Go alone and save the provisions',s:'One traveller, one offering',d:[-1,0,-6,1],tag:'went up to Weeks alone',
      fb:'You arrive with more grain and fewer songs. The Law’s list of rejoicers keeps echoing: son, daughter, servant, stranger, widow…'}]},
   {phase:'Bring',scene:'loaves',title:'Two loaves, and a freewill gift.',
    copy:'Two leavened loaves are waved before the LORD, and freewill offerings are brought “in proportion to the blessing of the LORD your God.” Your wheat year has been middling. The proportion is yours to decide — which is precisely the test.',
    ref:'Leviticus 23:17–20 · Deuteronomy 16:10, 17',
    choices:[
     {t:'Give generously',s:'In proportion to the blessing, honestly reckoned',d:[-7,-4,-1,5],tag:'gave a generous freewill offering at Weeks',
      fb:'Not empty-handed, and not grudging either. Gratitude with arithmetic — the measure is the blessing received, and you measured honestly.'},
     {t:'Give a measured, small gift',s:'The year was middling; so is the offering',d:[-2,-1,0,1],tag:'gave a small, measured gift at Weeks',
      fb:'The loaves are waved; the gift is small. The Law left the proportion to you on purpose — it was always a heart measurement, not a tax.'}]},
   {phase:'Do',scene:'corners',title:'The corners, again.',
    copy:'Tucked into the feast law itself, right after the loaves: “When you reap the harvest of your land, you shall not reap your field right up to its edge… You shall leave them for the poor and for the sojourner.” Back home, your wheat field’s corners are still standing. A widow waits at the edge.',
    ref:'Leviticus 23:22 · Leviticus 19:9–10',
    choices:[
     {t:'Leave the corners, invite her in',s:'Gleaning behind you, a seat at the feast',d:[-6,0,-2,5],tag:'left the corners and invited the widow in',
      fb:'She gathers behind your reapers, then eats at your table. Ruth once ate because a field-owner obeyed this. The corners were never only yours.'},
     {t:'Reap to the very edge',s:'It is your field, after all',d:[6,0,-3,-3],tag:'reaped to the very edge at Weeks',
      fb:'The store fills; the edge is bare. The Law’s question hangs over the full barn: was the corner ever only yours? “I am the LORD your God.”'}]}]},
 {name:'Trumpets',short:'Trum-\npets',season:'Autumn · month 7, day 1',sky:'#eec493',sun:[300,58],
  chunk:['trumpets','Trumpets'],
  ot:['The Torah year','No ordinary work; the shofar over the rooftops. Later tradition hears in it coronation, remembrance and alarm — the King is coming, remember, repent.'],
  nt:['In Jesus’ day','Jesus and Paul both reach for trumpet language for the last day: “the trumpet will sound, and the dead will be raised” (1 Cor 15:52). The autumn blast becomes an echo of a final one.'],
  sabbath:'<b>Between feasts, the Sabbath rhythm:</b> the long summer of work — and every seventh day, rest. By autumn the Sabbaths have taught your household that time is received, not seized. Now the seventh month opens with a sound.',
  beats:[
   {phase:'Arrive',scene:'trumpet',title:'Trumpets — the year turns with a blast.',
    copy:'The seventh month opens not with a harvest but with a sound: “a memorial proclaimed with blast of trumpets, a holy convocation.” You are mid-row in the field when the shofar sounds over the rooftops. Ten days of turning begin, toward Atonement.',
    ref:'Leviticus 23:23–25 · Numbers 29:1–6',
    choices:[
     {t:'Stop work and listen',s:'Solemn rest, by command',d:[-3,0,5,3],tag:'stopped work at the trumpet blast',
      fb:'Tools down for a sound. Israel’s year had alarms built into it — repentance was scheduled, not left to mood. The rest itself is a kind of hearing.'},
     {t:'Finish the row first',s:'The blast can wait ten minutes',d:[3,0,-5,0],tag:'finished the row before listening',
      fb:'The row is done and the echo has faded. The calendar itself was calling you awake; the field, as always, had other ideas.'}]},
   {phase:'Bring',scene:'coins',title:'Bring your accounts with you.',
    copy:'Between trumpet and atonement lies a corridor of ten days — time to set things right. You owe a neighbour money from the summer, and another neighbour owes you an apology you have been rehearsing. What do you bring into these days?',
    ref:'Leviticus 23:24 · Numbers 5:6–7',
    choices:[
     {t:'Settle the debt, seek the neighbour',s:'Coins out, pride down',d:[0,-7,-2,4],tag:'settled debts in the ten days',
      fb:'The debt is paid and the hard conversation is had. Atonement is coming, and you are not carrying other people’s money into it.'},
     {t:'Keep the coins, pray only',s:'God sees the heart, after all',d:[0,0,2,1],tag:'kept the coins and prayed only',
      fb:'The prayers are sincere and the debt remains. The ten days were given as a runway; some of it you spent standing still.'}]},
   {phase:'Do',scene:'reconcile',title:'Ten days to turn.',
    copy:'The shofar has sounded; the fast is coming. In your house there is a grudge with a name on it — your brother, and words from the harvest neither of you has taken back. The calendar gives repentance a runway. Will you use it?',
    ref:'Leviticus 19:17–18 · Psalm 90',
    choices:[
     {t:'Go to your brother',s:'“You shall love your neighbour as yourself”',d:[-2,0,-3,5],tag:'went to your brother before Atonement',
      fb:'It is awkward, then it is not. “You shall not hate your brother in your heart.” The turning the trumpet announced happens at a kitchen table.'},
     {t:'Keep your distance',s:'Let the fast do the work',d:[0,0,2,-3],tag:'kept your distance from your brother',
      fb:'The fast will come, and the grudge will fast with you. The Law scheduled the turning; it could not do the turning for you.'}]}]},
 {name:'Atonement',short:'Atone-\nment',season:'Autumn · month 7, day 10',sky:'#d9c9a8',sun:[280,76],
  chunk:['day-of-atonement','Day of Atonement'],
  ot:['The Torah year','Blood on the mercy seat, sins confessed over the scapegoat, the sanctuary cleansed. You stand in the court and wait — atonement is done for you, not by you.'],
  nt:['In Jesus’ day','Hebrews reads this day and sees its fulfilment: Christ entered “once for all into the holy places… by means of his own blood, thus securing an eternal redemption” (Heb 9:12). The waiting outside is over.'],
  sabbath:'<b>Between feasts, the Sabbath rhythm:</b> Atonement is itself called a Sabbath of solemn rest — the weekly gift, deepened to a yearly one. Rest, here, is not recovery. It is dependence.',
  beats:[
   {phase:'Arrive',scene:'rest',title:'Atonement — the quietest day.',
    copy:'No pilgrim crowds feasting today: “You shall afflict yourselves… It is a Sabbath of solemn rest to you, from evening to evening.” Inside, alone, the high priest will enter the Most Holy Place once a year; outside, a whole people waits. Evening is coming. How does your house enter it?',
    ref:'Leviticus 16 · Leviticus 23:26–32',
    choices:[
     {t:'Set the house in order and rest',s:'Work laid down before the light goes',d:[-2,0,4,2],tag:'entered Atonement rested',
      fb:'Lamps lit, tools down, a quiet house. Solemn rest is not emptiness — it is a people practising dependence for a day.'},
     {t:'Work until the last light',s:'One more row, one more load',d:[3,0,-6,0],tag:'worked until the last light before Atonement',
      fb:'You enter the fast already spent. The day asked for rest as honesty; the field asked for one more hour, and won.'}]},
   {phase:'Bring',scene:'confess',title:'Bring the real list.',
    copy:'Sins will be confessed over the scapegoat today — all of them, named aloud by the high priest over a living animal. In your own heart there is a list: some sins respectable enough to say in public, and the rest. Which list do you bring?',
    ref:'Leviticus 16:21 · Psalm 51',
    choices:[
     {t:'Confess honestly, all of it',s:'The hidden ones too',d:[0,0,-2,4],tag:'confessed honestly, all of it',
      fb:'“Against you, you only, have I sinned.” Honesty is its own relief — the list is finally the true one, and it is being carried away today.'},
     {t:'Bring only the respectable sins',s:'Keep the rest unnamed',d:[0,0,1,-4],tag:'brought only the respectable sins',
      fb:'The goat will carry what was confessed. What you kept unnamed stays exactly where you kept it — with you.'}]},
   {phase:'Do',scene:'goat',title:'Fast, and watch it go.',
    copy:'The goat for Azazel stands before the priest, sins confessed over its head, and is led away into the wilderness — forgiveness made visible enough to watch leaving. Your stomach is empty; the day is long. The whole nation is waiting outside a curtain it cannot pass.',
    ref:'Leviticus 16:20–22 · Hebrews 9:11–12',
    choices:[
     {t:'Fast the whole day and wait',s:'Hunger as honesty, evening to evening',d:[0,0,-8,5],tag:'fasted Atonement, evening to evening',
      fb:'The goat shrinks into the wilderness with a year of confessed sin on its head. You cannot fix this yourself — and today, you do not have to. That is the weight, and the relief, of the day.'},
     {t:'Eat quietly at home',s:'Nobody would know',d:[1,0,4,-3],tag:'ate quietly through Atonement',
      fb:'The body is fed and the day feels thinner. The Law asked a whole people to practise dependence together; alone at your table, you opted out of the practice.'}]}]},
 {name:'Tabernacles',short:'Taber-\nnacles',season:'Autumn · month 7, days 15–22 · pilgrim feast 3 of 3',sky:'#f2cf9a',sun:[326,66],
  chunk:['tabernacles','Tabernacles'],
  ot:['The Torah year','Booths in courtyards and on roofs, fruit and branches in hand, water and lamps in later temple tradition. A people who now have houses sleep outside, to remember when they had none — and lacked nothing.'],
  nt:['In Jesus’ day','At this feast Jesus stands and cries, “If anyone thirsts, let him come to me and drink” (John 7:37–38) — living water, at the water-drawing feast. And John opens his Gospel with the same word: the Word “tabernacled” among us (John 1:14).'],
  sabbath:'<b>Between feasts, the Sabbath rhythm:</b> five days after the fast, joy — and a Sabbath inside the feast week too. Israel’s calendar refuses to choose between solemn and glad; it schedules both, and rests inside both.',
  beats:[
   {phase:'Arrive',scene:'branches',title:'Tabernacles — up with branches.',
    copy:'Five days after Atonement, the most joyful feast of the year: “You shall rejoice in your feast… and be altogether joyful.” The ingathering is in; the road fills a third time, families carrying branches and fruit for booths. How do you travel?',
    ref:'Leviticus 23:33–43 · Deuteronomy 16:13–15',
    choices:[
     {t:'Carry branches and fruit up',s:'Heavy, fragrant, joyful',d:[-2,-1,-5,4],tag:'carried branches up to Tabernacles',
      fb:'Branches on your shoulder, fruit in the basket, children waving palm fronds at every hill. The feast is visible from a mile away.'},
     {t:'Travel light, buy in the city',s:'Branches are sold at the gate',d:[0,-8,-2,3],tag:'bought branches in the city',
      fb:'You arrive unburdened and poorer. The booth will be the same; the road up was quieter than it might have been.'}]},
   {phase:'Bring',scene:'ingather',title:'The ingathering offering.',
    copy:'“They shall not appear before the LORD empty-handed. Every man shall give as he is able, according to the blessing of the LORD your God that he has given you.” The storehouse at home holds whatever your year has left in it. Winter is coming. So is the offering.',
    ref:'Deuteronomy 16:16–17 · Exodus 23:16',
    choices:[
     {t:'Give from the ingathering, gladly',s:'According to the blessing — honestly',d:[-7,-3,-1,5],tag:'gave gladly from the ingathering',
      fb:'Grain and oil leave your hands at the year’s fullest moment. “Altogether joyful” turns out to include an open hand.'},
     {t:'Keep the store full for winter',s:'Prudence, surely',d:[1,0,0,1],tag:'kept the store full for winter',
      fb:'The store stays full and the offering stays small. Prudence and gratitude were both speaking; only one of them was heard.'}]},
   {phase:'Do',scene:'booth',title:'Live in a booth. Rejoice.',
    copy:'Seven days in a booth of branches — stars through the roof, walls that breathe — remembering the wilderness, celebrating the ingathering. A people who now have houses sleep outside, to remember when they had none, and lacked nothing. The house at home, and its work, are waiting.',
    ref:'Leviticus 23:40–43 · Deuteronomy 16:14–15',
    choices:[
     {t:'Build the booth, stay the whole feast',s:'Branches, stars, seven days — with everyone',d:[-4,0,-4,6],tag:'dwelt in a booth the whole feast',
      fb:'The roof leaks light and the table is crowded: servant, Levite, stranger, orphan, widow. Comfort, deliberately surrendered, becomes memory and joy. Altogether joyful.'},
     {t:'One night in the booth, then hurry home',s:'Work is waiting; the house is solid',d:[5,0,-3,1],tag:'hurried home after one night in the booth',
      fb:'One night under the branches, then the solid roof and the waiting work. The store gains a few days; the remembering loses a few nights.'}]}]}
];
var TY_BASE=[68,48,75,35],TY_NAMES=['Grain','Coins','Strength','Joy'];
var tyStep=0,tyLayer='ot',tyPicked={};
function tyHousehold(){
  var h=TY_BASE.slice();
  Object.keys(tyPicked).forEach(function(k){
    var f=TY[Math.floor(k/3)],b=f.beats[k%3],ch=b.choices[tyPicked[k]];
    if(ch)for(var i=0;i<4;i++)h[i]+=ch.d[i];
  });
  return h.map(function(v){return Math.max(0,Math.min(100,v))});
}
function tyDesc(i,v){
  var t=[
   [[70,'a full storehouse'],[50,'enough, and some to share'],[35,'enough, carefully kept'],[20,'lean — winter will be tight'],[0,'nearly empty; mercy will be needed']],
   [[55,'comfortable'],[40,'enough for the road'],[25,'the purse is light'],[12,'only a few coins left'],[0,'the purse is empty']],
   [[75,'strong for the road'],[60,'tired, but willing'],[45,'weary'],[30,'worn thin'],[0,'spent — rest is not optional now']],
   [[85,'altogether joyful'],[65,'a glad heart'],[45,'quiet gladness'],[30,'subdued'],[0,'heavy — the year has cost more than it gave']]][i];
  for(var j=0;j<t.length;j++)if(v>=t[j][0])return t[j][1];
  return t[t.length-1][1];
}
function tyMeters(){
  var h=tyHousehold(),ids=['Grain','Coins','Strength','Joy'];
  ids.forEach(function(id,i){
    $('ty'+id+'Fill').style.width=h[i]+'%';
    $('ty'+id+'Val').textContent=h[i];
    $('ty'+id+'Text').textContent=tyDesc(i,h[i]);
  });
  return h;
}
function tyDeltaText(ch){
  var parts=[];
  ch.d.forEach(function(v,i){if(v)parts.push(TY_NAMES[i]+' '+(v>0?'+':'−')+Math.abs(v))});
  return parts.length?('Your household: '+parts.join(' · ')+'. Change your mind and the readout follows — Next locks it in.'):'';
}
/* --- scene motifs, condensed from the feast chunks --- */
function tyPerson(x,y,c,s){return '<g transform="translate('+x+' '+y+') scale('+(s||1)+')"><circle cx="0" cy="-52" r="13" fill="#c98d58"/><path d="M0 -40 C -16 -30, -20 0, -17 34 L17 34 C 20 0, 16 -30, 0 -40 Z" fill="'+c+'"/></g>'}
function tyHouse(x,y,w,c){var h=w*0.72;return '<path d="M'+x+' '+(y+h)+' L'+x+' '+(y+h*0.34)+' L'+(x+w/2)+' '+y+' L'+(x+w)+' '+(y+h*0.34)+' L'+(x+w)+' '+(y+h)+' Z" fill="'+c+'"/><rect x="'+(x+w/2-13)+'" y="'+(y+h-42)+'" width="26" height="42" rx="3" fill="#5d4429"/><rect class="window-glow" x="'+(x+14)+'" y="'+(y+h*0.44)+'" width="16" height="20" rx="3" fill="#f2c14e"/>'}
function tyCity(){return '<g fill="#c9a86a"><rect x="238" y="120" width="140" height="86" rx="4"/><rect x="252" y="96" width="26" height="110"/><rect x="330" y="96" width="26" height="110"/></g><path d="M292 206 v-44 a14 14 0 0 1 28 0 v44 Z" fill="#5d4429"/><g fill="#a98a5a"><rect x="258" y="88" width="7" height="10"/><rect x="271" y="88" width="7" height="10"/><rect x="336" y="88" width="7" height="10"/><rect x="349" y="88" width="7" height="10"/></g>'}
function tyRoad(){return '<path d="M-10 258 C 110 226, 220 232, 300 208" stroke="#d9bd8a" stroke-width="15" fill="none" stroke-linecap="round"/>'}
function tyWheat(x,y,h){return '<path d="M'+x+' '+y+' q3 '+(-h*0.55)+' 0 '+(-h)+'" stroke="#d9a441" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="'+x+'" cy="'+(y-h-8)+'" rx="6" ry="14" fill="#e8b94e"/>'}
function tyLamb(x,y){return '<g transform="translate('+x+' '+y+')"><ellipse cx="0" cy="0" rx="30" ry="19" fill="#fbf6e9"/><circle cx="-16" cy="-12" r="11" fill="#fbf6e9"/><circle cx="4" cy="-14" r="12" fill="#fbf6e9"/><circle cx="30" cy="-8" r="10" fill="#e8dcc0"/><circle cx="33" cy="-10" r="2" fill="#2e2a20"/><path d="M-16 16 v16 M14 16 v16" stroke="#c9b896" stroke-width="6" stroke-linecap="round"/></g>'}
function tyDove(x,y){return '<g class="bob" transform="translate('+x+' '+y+')"><ellipse cx="0" cy="0" rx="17" ry="12" fill="#fbf6e9"/><circle cx="15" cy="-9" r="8" fill="#fbf6e9"/><path d="M22 -9 l11 3 l-11 4 Z" fill="#e8b94e"/><path d="M-14 -2 l-18 -8 l4 14 Z" fill="#e0d3b4"/><circle cx="17" cy="-11" r="2" fill="#2e2a20"/></g>'}
function tyCoins(x,y){return '<g fill="#e8b94e" stroke="#b57f12" stroke-width="2"><circle cx="'+x+'" cy="'+y+'" r="11"/><circle cx="'+(x+24)+'" cy="'+(y+8)+'" r="11"/><circle cx="'+(x+11)+'" cy="'+(y-13)+'" r="11"/></g>'}
function tySack(x,y){return '<path d="M'+x+' '+y+' L'+(x+8)+' '+(y-34)+' L'+(x+44)+' '+(y-34)+' L'+(x+52)+' '+y+' Z" fill="#c9a86a"/><path d="M'+(x+6)+' '+(y-18)+' h40" stroke="#a98a5a" stroke-width="5"/><g fill="#e8b94e"><circle cx="'+(x+16)+'" cy="'+(y-38)+'" r="8"/><circle cx="'+(x+30)+'" cy="'+(y-42)+'" r="9"/><circle cx="'+(x+42)+'" cy="'+(y-36)+'" r="7"/></g>'}
function tySheaf(x,y,big){var s=big?1.25:0.8,out='<g transform="translate('+x+' '+y+') scale('+s+')">';
  [-22,-11,0,11,22].forEach(function(dx){out+='<path d="M0 0 q'+(dx*0.4)+' -34 '+dx+' -58" stroke="#d9a441" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="'+dx+'" cy="-66" rx="6" ry="14" fill="#e8b94e" transform="rotate('+(dx*0.7)+' '+dx+' -66)"/>'});
  return out+'<path d="M-13 -22 h26" stroke="#a85440" stroke-width="7" stroke-linecap="round"/></g>'}
function tyBooth(x,y){return '<g><path d="M'+x+' '+(y+78)+' v-62 M'+(x+104)+' '+(y+78)+' v-62" stroke="#6b4f31" stroke-width="9" stroke-linecap="round"/><path d="M'+(x-16)+' '+(y+8)+' L'+(x+52)+' '+(y-24)+' L'+(x+120)+' '+(y+8)+' L'+(x+104)+' '+(y+24)+' L'+(x+52)+' '+(y-2)+' L'+x+' '+(y+24)+' Z" fill="#5d8260"/><g fill="#7fa878"><circle cx="'+(x+14)+'" cy="'+(y+2)+'" r="12"/><circle cx="'+(x+52)+'" cy="'+(y-12)+'" r="13"/><circle cx="'+(x+90)+'" cy="'+(y+2)+'" r="12"/></g><rect class="window-glow" x="'+(x+38)+'" y="'+(y+38)+'" width="28" height="34" rx="4" fill="#f2c14e"/></g>'}
function tyGoat(x,y){return '<g transform="translate('+x+' '+y+')"><ellipse cx="0" cy="0" rx="28" ry="17" fill="#a98a5a"/><circle cx="30" cy="-12" r="10" fill="#8a6b48"/><path d="M26 -20 q-4 -14 -14 -16 M34 -21 q2 -14 12 -18" stroke="#5d4429" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M36 -4 l4 12 l-9 -2 Z" fill="#8a6b48"/><circle cx="33" cy="-14" r="2" fill="#2e2a20"/><path d="M-16 14 v18 M14 14 v18" stroke="#8a6b48" stroke-width="6" stroke-linecap="round"/></g>'}
function tyTrumpet(x,y){return '<g transform="translate('+x+' '+y+') rotate(-18)"><path d="M0 0 L86 -13 L86 13 Z" fill="#d9a441"/><ellipse cx="88" cy="0" rx="7" ry="17" fill="#b57f12"/><path d="M-16 0 h18" stroke="#8a6420" stroke-width="7" stroke-linecap="round"/></g><g fill="none" stroke="#b57f12" stroke-width="4" stroke-linecap="round" opacity=".65"><path d="M'+(x+104)+' '+(y-34)+' q14 16 0 34"/><path d="M'+(x+122)+' '+(y-46)+' q20 24 0 48"/></g>'}
function tyTree(x,y){return '<path d="M'+x+' '+y+' C '+(x+4)+' '+(y-46)+' '+(x+2)+' '+(y-78)+' '+(x-6)+' '+(y-112)+'" stroke="#6b4f31" stroke-width="12" fill="none" stroke-linecap="round"/><g fill="#5d8260"><circle cx="'+(x-4)+'" cy="'+(y-128)+'" r="42"/><circle cx="'+(x-38)+'" cy="'+(y-106)+'" r="28"/><circle cx="'+(x+32)+'" cy="'+(y-106)+'" r="29"/></g><g fill="#7a9b76"><circle cx="'+(x-20)+'" cy="'+(y-142)+'" r="22"/><circle cx="'+(x+16)+'" cy="'+(y-136)+'" r="20"/></g>'}
function tyTable(x,y){return '<rect x="'+x+'" y="'+y+'" width="150" height="14" rx="6" fill="#8a6b48"/><path d="M'+(x+16)+' '+(y+14)+' v36 M'+(x+134)+' '+(y+14)+' v36" stroke="#6b4f31" stroke-width="9" stroke-linecap="round"/><ellipse cx="'+(x+42)+'" cy="'+(y-8)+'" rx="27" ry="13" fill="#d9a441"/><path d="M'+(x+24)+' '+(y-13)+' q18 -8 36 0" stroke="#b57f12" stroke-width="4" fill="none"/><g fill="#7a9b76"><circle cx="'+(x+96)+'" cy="'+(y-12)+'" r="9"/><circle cx="'+(x+112)+'" cy="'+(y-8)+'" r="8"/><circle cx="'+(x+104)+'" cy="'+(y-20)+'" r="8"/></g><path class="g-flame" d="M'+(x+132)+' '+(y-30)+' q8 12 0 22 q-8 -10 0 -22" fill="#f2c14e"/>'}
function tyGlow(x,y,r){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#f2c14e" opacity=".28"/>'}
function tySceneHTML(key,picked){
  var s='';
  if(key==='road')s=tyRoad()+tyCity()+'<g class="walkers">'+tyPerson(84,214,'#7a9b76')+tyPerson(138,222,'#c96a55',0.92)+tyPerson(186,210,'#d9a441',0.85)+'</g>'+tyTree(52,248);
  else if(key==='lamb')s=tyCity()+(picked===1?tyDove(120,168)+tyDove(176,140)+tyPerson(96,220,'#7a9b76'):picked===2?tyLamb(170,196)+tyPerson(84,220,'#7a9b76')+tyPerson(268,220,'#c96a55',0.95):tyLamb(168,196)+tyPerson(84,220,'#7a9b76'))+tyCoins(238,150);
  else if(key==='table')s=tyHouse(36,128,128,'#a98a5a')+tyTable(196,196)+tyPerson(176,214,'#7a9b76',0.95)+tyPerson(356,214,'#c96a55',0.9);
  else if(key==='field')s=[36,84,132,268,316,360].map(function(x){return tyWheat(x,246,58)}).join('')+tyPerson(196,216,'#7a9b76')+tyGlow(196,150,54);
  else if(key==='sheaf')s=tyCity()+tySheaf(150,226,picked!==1)+tyPerson(84,220,'#7a9b76')+tyPerson(262,220,'#d9a441',0.95)+tyGlow(150,150,58);
  else if(key==='bread')s=tyTable(120,196)+tyPerson(84,216,'#7a9b76')+tyPerson(316,216,'#c96a55',0.95)+[36,64,340,368].map(function(x){return tyWheat(x,248,44)}).join('');
  else if(key==='loaves')s=tyCity()+tyTable(56,196)+tyPerson(236,220,'#7a9b76')+tySack(286,248);
  else if(key==='corners')s=[30,66,102,138,174].map(function(x){return tyWheat(x,246,60)}).join('')+(picked===0?tyWheat(300,246,60)+tyWheat(336,246,60)+tyWheat(368,246,54)+tyPerson(262,220,'#c96a55',0.92):tyPerson(320,220,'#7a9b76'))+tyPerson(216,218,'#7a9b76');
  else if(key==='trumpet')s=tyHouse(28,140,112,'#b98d4f')+tyPerson(196,218,'#7a9b76')+tyTrumpet(196,158);
  else if(key==='coins')s=tyHouse(36,132,124,'#a98a5a')+tyPerson(216,218,'#7a9b76')+tyPerson(312,218,'#8a6b48',0.95)+tyCoins(248,168);
  else if(key==='reconcile')s=tyHouse(140,116,130,'#b98d4f')+tyPerson(150,220,'#7a9b76')+tyPerson(252,220,'#c96a55',0.97)+tyGlow(201,158,56);
  else if(key==='rest')s=tyHouse(120,108,160,'#7a5c42')+tyTree(66,248)+tyTree(344,248);
  else if(key==='confess')s=tyCity()+tyPerson(130,220,'#7a9b76')+tyGoat(238,204)+tyGlow(130,156,50);
  else if(key==='goat')s='<path d="M-10 252 C 120 232, 260 236, 410 246" stroke="#d9bd8a" stroke-width="13" fill="none" stroke-linecap="round"/>'+(picked===1?tyHouse(140,116,130,'#a98a5a')+tyTable(150,204):tyGoat(288,200)+tyPerson(110,220,'#7a9b76')+tyPerson(168,224,'#c96a55',0.9));
  else if(key==='branches')s=tyRoad()+tyCity()+'<g class="walkers">'+tyPerson(92,216,'#7a9b76')+tyPerson(152,224,'#d9a441',0.9)+'</g><g stroke="#5d8260" stroke-width="7" stroke-linecap="round"><path d="M92 168 q-16 -34 -38 -44"/><path d="M92 168 q2 -38 20 -56"/><path d="M152 176 q-12 -30 -32 -40"/></g><g fill="#7fa878"><circle cx="52" cy="120" r="13"/><circle cx="114" cy="108" r="14"/><circle cx="118" cy="132" r="12"/></g>';
  else if(key==='ingather')s=tyCity()+tySack(70,250)+tySack(132,250)+tyPerson(232,220,'#7a9b76')+tyCoins(282,164);
  else if(key==='booth')s=(picked===1?tyHouse(130,104,150,'#a98a5a'):tyBooth(92,150)+tyPerson(252,222,'#7a9b76')+tyPerson(312,226,'#c96a55',0.9)+tyTable(238,206))+tyTree(52,250);
  else s=tyRoad()+tyCity()+tyPerson(120,218,'#7a9b76');
  return '<g class="ty-in">'+s+'</g>';
}
function tyWheelRender(){
  var w=$('tyWheel');w.innerHTML='';
  var feast=Math.min(5,Math.floor(tyStep/3)),doneCount=tyStep>=18?6:feast;
  var svg='<svg viewBox="0 0 220 220" aria-hidden="true">';
  for(var i=0;i<6;i++){
    var a0=(i*60-90-28)*Math.PI/180,a1=(i*60-90+28)*Math.PI/180,cx=110,cy=110,r1=58,r2=104;
    var x0=cx+r2*Math.cos(a0),y0=cy+r2*Math.sin(a0),x1=cx+r2*Math.cos(a1),y1=cy+r2*Math.sin(a1);
    var x2=cx+r1*Math.cos(a1),y2=cy+r1*Math.sin(a1),x3=cx+r1*Math.cos(a0),y3=cy+r1*Math.sin(a0);
    var cls='seg'+(tyStep<18&&i===feast?' now':(i<doneCount?' done':''));
    svg+='<path class="'+cls+'" d="M'+x0.toFixed(1)+' '+y0.toFixed(1)+' A'+r2+' '+r2+' 0 0 1 '+x1.toFixed(1)+' '+y1.toFixed(1)+' L'+x2.toFixed(1)+' '+y2.toFixed(1)+' A'+r1+' '+r1+' 0 0 0 '+x3.toFixed(1)+' '+y3.toFixed(1)+' Z"/>';
  }
  svg+='</svg>';w.innerHTML=svg;
  var centre=document.createElement('div');centre.className='wheel-centre';
  centre.innerHTML=tyStep>=18?'<b>the year is full</b><span>+ Sabbath, every week</span>':
    '<b>feast '+(feast+1)+' of 6</b><span>'+TY[feast].beats[tyStep%3].phase+' · beat '+(tyStep%3+1)+' of 3</span>';
  w.appendChild(centre);
  TY.forEach(function(f,i){
    var a=(i*60-90)*Math.PI/180;
    var node=document.createElement('div');
    node.className='wheel-node'+(i<doneCount?' done':'')+(tyStep<18&&i===feast?' now':'');
    node.style.left=(110+81*Math.cos(a))+'px';node.style.top=(110+81*Math.sin(a))+'px';
    node.textContent=f.short;
    w.appendChild(node);
  });
}
function tyPick(step){var f=TY[Math.floor(step/3)];return f.beats[step%3].choices[tyPicked[step]]}
function tyEnding(h){
  var tags=[0,1,2,4,6,8,11,14,15,16,17].map(function(s){return tyPick(s).tag});
  var store=h[0]>=55?'the storehouse still has grain to share':h[0]>=35?'the storehouse has enough, carefully kept':h[0]>=20?'the storehouse is lean, and winter will ask for trust':'the storehouse is nearly empty, and you will need your neighbours as they needed you';
  var lede='You travelled up to Jerusalem three times — Passover, Weeks, Tabernacles — and not once empty-handed.';
  var body='This year you '+tags.slice(0,5).join(', ')+'. Then, as the year turned, you '+tags.slice(5).join(', ')+'.';
  var house='And '+store+'. The purse holds '+h[1]+' coins’ worth of room; your body is '+tyDesc(2,h[2])+'; your heart is '+tyDesc(3,h[3])+'. That is not a score. It is the shape of one household’s year under a calendar that kept asking: who eats, who rests, who is forgiven, who rejoices — and with whom?';
  $('tyYearCard').innerHTML='<p class="ty-year-lede">'+lede+'</p>'+window.mustardExplain(body)+window.mustardExplain(house);
  $('tyShareLine').textContent='I walked one pilgrim year — '+tyPick(1).tag+', '+tyPick(4).tag+', '+tyPick(8).tag+', '+tyPick(14).tag+', '+tyPick(17).tag+' — and '+store+'. “These are a shadow of the things to come, but the substance belongs to Christ.” (Col 2:17) — mustard.';
}
function tyRender(){
  var ending=tyStep>=18;
  var feast=ending?5:Math.floor(tyStep/3),beatIdx=ending?2:tyStep%3;
  var f=TY[feast],b=f.beats[beatIdx];
  tyWheelRender();
  $('tySky').setAttribute('fill',ending?'#33414e':f.sky);
  var sun=$('tySun');sun.setAttribute('cx',f.sun[0]);sun.setAttribute('cy',ending?190:f.sun[1]);
  sun.style.opacity=ending?0:1;
  $('tyStars').setAttribute('opacity',ending||b.scene==='booth'?1:0);
  $('tyScene').innerHTML=ending?tySceneHTML('booth',tyPicked[17]):tySceneHTML(b.scene,tyPicked[tyStep]);
  $('tySeason').textContent=ending?'Autumn’s end · the year complete':f.season+' · '+b.phase;
  $('tyTitle').textContent=ending?'Your year, feast to feast.':b.title;
  $('tyCopy').innerHTML=window.mustardExplain(ending?'Spring lamb, first sheaf, wheat and corners, trumpet and turning, a fast and a goat walking away, branches and stars through a booth roof. The wheel is full — and Sabbath held it all, week by week. Here is the year your choices made.':b.copy);
  $('tyRef').textContent=ending?'Deuteronomy 16:16 · Colossians 2:17':b.ref;
  var beatsEl=$('tyBeats');beatsEl.style.display=ending?'none':'flex';
  Array.prototype.forEach.call(beatsEl.children,function(el,i){
    el.className=i<beatIdx?'done':(i===beatIdx?'now':'');
  });
  var sab=$('tySabbath');
  if(!ending&&beatIdx===0&&f.sabbath){sab.hidden=false;sab.innerHTML=window.mustardExplain(f.sabbath)}else sab.hidden=true;
  var h=tyMeters();
  var act=$('tyActions');act.innerHTML='';
  if(!ending)b.choices.forEach(function(ch,i){
    var btn=document.createElement('button');btn.type='button';
    btn.className='po-choice is-one'+(tyPicked[tyStep]===i?' picked':'');
    btn.innerHTML=ch.t+'<small>'+ch.s+'</small>';
    btn.setAttribute('aria-pressed',tyPicked[tyStep]===i?'true':'false');
    btn.addEventListener('click',function(){tyPicked[tyStep]=i;tyRender();});
    act.appendChild(btn);
  });
  var picked=ending?undefined:tyPicked[tyStep];
  var fb=$('tyFeedback'),dl=$('tyDelta');
  if(picked!==undefined){fb.hidden=false;fb.innerHTML=window.mustardExplain(b.choices[picked].fb);
    dl.hidden=false;dl.textContent=tyDeltaText(b.choices[picked]);}
  else{fb.hidden=true;dl.hidden=true;}
  var showLayer=!ending&&beatIdx===2;
  $('tyLayerWrap').hidden=!showLayer;
  if(showLayer){
    var card=$('tyLayerCard'),layer=f[tyLayer];
    card.className='layer-card '+tyLayer;
    card.innerHTML='<h3>'+layer[0]+'</h3>'+window.mustardExplain(layer[1]);
    $('tyLayerOT').setAttribute('aria-pressed',tyLayer==='ot'?'true':'false');
    $('tyLayerNT').setAttribute('aria-pressed',tyLayer==='nt'?'true':'false');
  }
  $('tyChunkLink').innerHTML=ending?'Walk any feast in full: '+TY.map(function(x){return '<a href="/simulators/'+x.chunk[0]+'/">'+x.chunk[1]+'</a>'}).join(' · ')+' · <a href="/simulators/sabbath/">Sabbath</a>':
    'This feast in full: <a href="/simulators/'+f.chunk[0]+'/">play the full scene · '+f.chunk[1]+' →</a> · <a href="/simulators/sabbath/">the Sabbath rhythm under the year →</a>';
  $('tyClose').hidden=!ending;
  $('tyNav').hidden=ending;
  if(ending)tyEnding(h);
  $('tyBack').disabled=tyStep===0;
  var needChoice=!ending&&picked===undefined;
  $('tyNext').disabled=!!needChoice;
  $('tyNext').textContent=tyStep===17?'Complete the year →':(beatIdx===2?'Next feast →':'Next →');
  $('tyHint').textContent=ending?'The wheel is full — spring to autumn, and Sabbath under it all.':
    needChoice?'Choose, and watch your household. Grain, coins, strength and joy carry into every feast after this one.':
    'You can change your mind — Next locks it in. The household readout follows your final choice, never double-counted.';
}
$('tyLayerOT').addEventListener('click',function(){tyLayer='ot';tyRender();});
$('tyLayerNT').addEventListener('click',function(){tyLayer='nt';tyRender();});
$('tyBack').addEventListener('click',function(){if(tyStep>0){tyStep--;tyRender();}});
$('tyNext').addEventListener('click',function(){if(tyStep<18){tyStep++;tyRender();window.scrollTo({top:0,behavior:'smooth'});}});
$('tyRestart').addEventListener('click',function(){tyStep=0;tyPicked={};tyLayer='ot';tyRender();window.scrollTo({top:0,behavior:'smooth'});});
$('tyShare').addEventListener('click',function(){share(this,$('tyShareLine').textContent,'Share this year');});
tyRender();
})();
