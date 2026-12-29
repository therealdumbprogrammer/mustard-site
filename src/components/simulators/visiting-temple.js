(function(){

"use strict";
function $(id){return document.getElementById(id)}
function share(btn,text,label){
  function done(){btn.textContent='Copied — pass it on 🌱';setTimeout(function(){btn.textContent=label},2600)}
  function copy(){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done).catch(done)}
    else{var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(_){}ta.remove();done()}}
  if(navigator.share){navigator.share({text:text}).catch(function(e){if(!e||e.name!=='AbortError')copy()})}else copy();
}
function person(x,y,c,s){return '<g transform="translate('+x+' '+y+') scale('+(s||1)+')"><circle cx="0" cy="-52" r="13" fill="#c98d58"/><path d="M0 -40 C -16 -30, -20 0, -17 34 L17 34 C 20 0, 16 -30, 0 -40 Z" fill="'+c+'"/></g>'}
function temple(x,y,w){var h=w*0.62,s='<g><rect x="'+x+'" y="'+(y+h*0.22)+'" width="'+w+'" height="'+(h*0.78)+'" fill="#e8dcc0"/><path d="M'+(x-8)+' '+(y+h*0.24)+' L'+(x+w/2)+' '+y+' L'+(x+w+8)+' '+(y+h*0.24)+' Z" fill="#c9a86a"/>';
  for(var i=0;i<5;i++){var cx=x+w*0.12+i*w*0.19;s+='<rect x="'+cx+'" y="'+(y+h*0.34)+'" width="'+(w*0.055)+'" height="'+(h*0.6)+'" fill="#fbf6e9"/>'}
  return s+'<rect x="'+(x+w*0.44)+'" y="'+(y+h*0.52)+'" width="'+(w*0.12)+'" height="'+(h*0.48)+'" fill="#5d4429"/></g>'}
function dove(x,y){return '<g class="bob" transform="translate('+x+' '+y+')"><ellipse cx="0" cy="0" rx="17" ry="12" fill="#fbf6e9"/><circle cx="15" cy="-9" r="8" fill="#fbf6e9"/><path d="M22 -9 l11 3 l-11 4 Z" fill="#e8b94e"/><path d="M-14 -2 l-18 -8 l4 14 Z" fill="#e0d3b4"/><circle cx="17" cy="-11" r="2" fill="#2e2a20"/></g>'}
function lamb(x,y){return '<g transform="translate('+x+' '+y+')"><ellipse cx="0" cy="0" rx="30" ry="19" fill="#fbf6e9"/><circle cx="-16" cy="-12" r="11" fill="#fbf6e9"/><circle cx="4" cy="-14" r="12" fill="#fbf6e9"/><circle cx="30" cy="-8" r="10" fill="#e8dcc0"/><circle cx="33" cy="-10" r="2" fill="#2e2a20"/><path d="M-16 16 v16 M14 16 v16" stroke="#c9b896" stroke-width="6" stroke-linecap="round"/></g>'}
function altar(x,y){return '<g><rect x="'+x+'" y="'+y+'" width="86" height="52" rx="5" fill="#a98a5a"/><path d="M'+x+' '+y+' h86" stroke="#8a6b48" stroke-width="9" stroke-linecap="round"/><path class="g-flame" d="M'+(x+43)+' '+(y-34)+' q13 20 0 36 q-13 -16 0 -36" fill="#f2c14e"/><path d="M'+(x+30)+' '+(y-52)+' q6 -14 0 -26 M'+(x+56)+' '+(y-52)+' q-6 -14 0 -26" stroke="#c9d2c6" stroke-width="5" fill="none" stroke-linecap="round" opacity=".8"/></g>'}
function table(x,y){return '<rect x="'+x+'" y="'+y+'" width="150" height="14" rx="6" fill="#8a6b48"/><path d="M'+(x+16)+' '+(y+14)+' v36 M'+(x+134)+' '+(y+14)+' v36" stroke="#6b4f31" stroke-width="9" stroke-linecap="round"/><ellipse cx="'+(x+42)+'" cy="'+(y-8)+'" rx="27" ry="13" fill="#d9a441"/><path d="M'+(x+24)+' '+(y-13)+' q18 -8 36 0" stroke="#b57f12" stroke-width="4" fill="none"/><g fill="#7a9b76"><circle cx="'+(x+96)+'" cy="'+(y-12)+'" r="9"/><circle cx="'+(x+112)+'" cy="'+(y-8)+'" r="8"/><circle cx="'+(x+104)+'" cy="'+(y-20)+'" r="8"/></g>'}
function coins(x,y){return '<g fill="#e8b94e" stroke="#b57f12" stroke-width="2"><circle cx="'+x+'" cy="'+y+'" r="11"/><circle cx="'+(x+24)+'" cy="'+(y+8)+'" r="11"/><circle cx="'+(x+11)+'" cy="'+(y-13)+'" r="11"/></g>'}
function tree(x,y){return '<path d="M'+x+' '+y+' C '+(x+4)+' '+(y-46)+' '+(x+2)+' '+(y-78)+' '+(x-6)+' '+(y-112)+'" stroke="#6b4f31" stroke-width="12" fill="none" stroke-linecap="round"/><g fill="#5d8260"><circle cx="'+(x-4)+'" cy="'+(y-128)+'" r="42"/><circle cx="'+(x-38)+'" cy="'+(y-106)+'" r="28"/><circle cx="'+(x+32)+'" cy="'+(y-106)+'" r="29"/></g>'}
function city(){return '<g fill="#c9a86a"><rect x="238" y="120" width="140" height="86" rx="4"/><rect x="252" y="96" width="26" height="110"/><rect x="330" y="96" width="26" height="110"/></g><path d="M292 206 v-44 a14 14 0 0 1 28 0 v44 Z" fill="#5d4429"/>'}
function road(){return '<path d="M-10 258 C 110 226, 220 232, 300 208" stroke="#d9bd8a" stroke-width="15" fill="none" stroke-linecap="round"/>'}

/* ===== Visiting the temple: one visit day, brought/received carryover ===== */
var VT=[
 {kicker:'beat 1 of 10 · the road up',title:'“Let us go to the house of the LORD.”',sky:'#f2cf9a',sun:[70,96],scene:'road',
  copy:'Dawn on the road up from Bethlehem, the baby asleep against your wife’s shoulder, forty days complete. Ahead, Jerusalem on its hills; behind, neighbours already singing the Psalms of Ascent. A visit to the temple begins before the gate — it begins with gladness, or with hurry. Which will you carry up?',
  ref:'Psalm 122:1–2 · Leviticus 12:6',badge:'',
  choices:[
   {t:'Join the singing caravan',s:'Psalms at every hill, the baby passed hand to hand',tag:'went up singing with the caravan',brought:'a psalm on the road',received:'gladness before you arrived',
    fb:'“I was glad when they said to me, let us go.” By the time the walls rise ahead, your household is already worshipping. The temple visit started on the road.'},
   {t:'Hurry up alone, ahead of the crowd',s:'Beat the queues at the courts',tag:'hurried up alone to beat the crowds',brought:'a head start',received:'a quieter gate, and a lonelier road',
    fb:'You reach the gate first and slightly breathless, the singing of other families drifting up behind you. Efficient. But something the psalm calls gladness stayed on the road.'}]},
 {kicker:'beat 2 of 10 · the courts',title:'How near may you stand?',sky:'#f7e9c4',sun:[150,58],scene:'courts',
  copy:'Inside the great platform, the courts step inward like ripples: the Court of the Gentiles, open to the nations who come to pray; then the balustrade with its warning inscription; the Court of the Women, where your wife may stand with the baby; the Court of Israel, where you may go further; then the priests’ court and the sanctuary itself. Nearness here is measured in doorways.',
  ref:'Josephus, Jewish War 5 · Mishnah Middot',badge:'Schematic · Herod’s courts, not to scale',
  choices:[
   {t:'Stay together in the Court of the Women',s:'Side by side, baby between you, facing the sanctuary',tag:'stayed together in the Court of the Women',brought:'togetherness over distance',received:'the sight of the sanctuary, shared',
    fb:'You stand where she may stand. The sanctuary is further away — and the worship is nearer, because it is shared. The courts sort by distance; love sometimes chooses the further court.'},
   {t:'Go further in, to the Court of Israel',s:'As near as a layman may stand; she watches from behind',tag:'went further in, alone',brought:'yourself, as near as allowed',received:'nearness, and her face turned toward you from the court behind',
    fb:'Stone steps, a great gate, the altar in full view. It is genuinely nearer — and you keep glancing back. Both things are true in these courts, and the tension is part of the architecture.'}]},
 {kicker:'beat 3 of 10 · purification',title:'Declared clean, welcomed back.',sky:'#f7e9c4',sun:[200,46],scene:'purify',chunk:['purification-visit','Purification visit'],
  copy:'Forty days since the birth — days of rest and separation the Law itself prescribed, never a punishment and never shame. Now she comes to the priest with her offering: a lamb for a burnt offering and a bird for a sin offering — or, if the household cannot afford a lamb, two turtledoves or two pigeons, and the priest makes atonement and she is clean. The Law priced the poor into the welcome.',
  ref:'Leviticus 12:6–8 · Luke 2:22–24',badge:'',
  choices:[
   {t:'Bring the lamb',s:'A year-old lamb, and one small dove',tag:'brought the lamb for her purification',brought:'a lamb and a dove',received:'her welcome back, declared clean',
    fb:'The priest receives the offering, and the forty days end the way they were meant to: not with shame, but with a door reopened. She stands again among the worshippers, baby in arms.'},
   {t:'Bring two small doves',s:'The poor offering — Mary’s offering',tag:'brought two small doves, the poor offering',brought:'two small doves',received:'her welcome back, declared clean',
    fb:'Two doves, fluttering in a small cage — exactly what Mary brought for Jesus. The priest makes atonement, and she is clean. In this house, the smallest offering opens the same door as the largest.'}]},
 {kicker:'beat 4 of 10 · the morning tamid',title:'The daily lamb, the rising incense.',sky:'#f7e0ae',sun:[238,52],scene:'tamid',chunk:['morning-tamid','Morning tamid'],
  copy:'Morning, and the temple wakes as it wakes every day: lots cast at dawn, the tamid lamb on the great altar, incense rising inside while the people pray outside — as they prayed when Zechariah saw the angel. Morning and evening, feast or ordinary Tuesday, the offering never stops. “A pleasing aroma… throughout your generations.”',
  ref:'Exodus 29:38–42 · Luke 1:8–10',badge:'',
  choices:[
   {t:'Pray aloud with the crowd',s:'Your voice among hundreds at the incense hour',tag:'prayed aloud at the incense hour',brought:'your voice, aloud',received:'the sense of a people praying as one',
    fb:'As the incense rises, the court fills with prayer — old men, mothers, pilgrims from villages you will never see. Private faith, publicly held. This is what the daily rhythm was for.'},
   {t:'Pray in silence, holding the baby',s:'No words; just standing where prayer rises',tag:'prayed in silence, holding the baby',brought:'silence, and the child',received:'rest in a rhythm older than your worries',
    fb:'You say nothing, and the morning says it for you: lamb, incense, prayer, every day, whether you feel it or not. Some days the rhythm carries the worshipper.'}]},
 {kicker:'beat 5 of 10 · thanksgiving offering',title:'Gratitude too big to keep.',sky:'#f7e9c4',sun:[290,60],scene:'todah',chunk:['thanksgiving-offering','Thanksgiving offering'],
  copy:'The baby is well. Your wife is well. In the frightened night of the birth you promised God a todah — a thanksgiving offering — and its law is beautiful: the meat must be eaten the same day, with bread, in company. Gratitude here cannot be stored. It must be shared before sundown, so the table decides who hears the story.',
  ref:'Leviticus 7:11–15 · Psalm 107:22',badge:'',
  choices:[
   {t:'Invite the stranger and the Levite',s:'A pilgrim with no table, a Levite with no land',tag:'shared the thanksgiving table with stranger and Levite',brought:'a table with room in it',received:'their blessing, and the story told twice over',
    fb:'The stranger tells of his road; the Levite, who owns no field, eats from yours and blesses the child. By sundown nothing is left — which was the point. Thanksgiving that is shared cannot go stale.'},
   {t:'Keep the meal to your household',s:'Just family, just the story as you lived it',tag:'kept the thanksgiving meal to the household',brought:'a family table',received:'a quiet meal, and leftovers the Law will not let you keep',
    fb:'It is a good meal, and an honest one. But the same-day law presses its question all afternoon: who else might have eaten? The todah was designed to overflow.'}]},
 {kicker:'beat 6 of 10 · freewill offering',title:'Not empty-handed.',sky:'#f4ecd7',sun:[322,84],scene:'freewill',chunk:['freewill-offering','Freewill offering'],
  copy:'No one has commanded this next gift and no percentage is fixed: “They shall not appear before the LORD empty-handed. Every man shall give as he is able, according to the blessing of the LORD your God that he has given you.” A freewill offering measures the blessing, not the budget. Your pouch is not heavy. It is not empty either.',
  ref:'Deuteronomy 16:16–17 · Leviticus 22:18–23',badge:'',
  choices:[
   {t:'Give according to the blessing',s:'More than is comfortable; the year has been kind',tag:'gave according to the blessing',brought:'a freewill gift that cost you something',received:'the strange lightness of an open hand',
    fb:'Coins counted out where God and the priest can see, and no one else needs to. “According to the blessing” — you named the blessing by the size of the gift, and walked away lighter in every way.'},
   {t:'Give a small coin, carefully',s:'Something, at least — the road home costs too',tag:'gave a small coin, carefully',brought:'one small coin',received:'a gift given, and a question carried home',
    fb:'The coin rings in the treasury and the day goes on. The Law asked only “as he is able” — but you know what the blessing was, and the arithmetic follows you down the hill.'}]},
 {kicker:'beat 7 of 10 · a vow completed',title:'The promise from the frightened night.',sky:'#f2ddae',sun:[330,118],scene:'vow',chunk:['vow-completed','A vow completed'],
  copy:'Months ago, when the labour went long and the midwife’s face changed, you vowed a Nazirite season: nothing from the vine, hair uncut, separation you could see in every mirror. Mother and child lived. Now the days are complete, and the vow ends as Numbers prescribes — offerings at the altar, and the hair of your consecration shaved and laid on the fire.',
  ref:'Numbers 6:13–21 · Ecclesiastes 5:4–5',badge:'',
  choices:[
   {t:'Complete it fully, and tell the story',s:'Offerings, shaved hair on the fire, witnesses listening',tag:'completed the vow and told the story aloud',brought:'the hair of your consecration',received:'a promise kept, in public',
    fb:'The hair burns under the peace offering, and someone nearby asks why — so you tell it: the night, the fear, the living child. “Better that you should not vow than that you should vow and not pay.” You paid, gladly.'},
   {t:'Complete it quietly, saying little',s:'Everything prescribed, nothing explained',tag:'completed the vow quietly',brought:'the hair of your consecration',received:'a promise kept, between you and God',
    fb:'No audience, no story — just the offerings, the razor, the fire. Some vows are kept the way they were made: in the dark, with God as the only witness who matters.'}]},
 {kicker:'beat 8 of 10 · the Levites sing',title:'Psalms on the steps.',sky:'#eed9a8',sun:[318,152],scene:'sing',
  copy:'Afternoon, and the Levites take their places with harps and cymbals for the psalm of the day. Israel’s worship had a soundtrack, and it was mostly other people’s words given back to God: “Oh give thanks to the LORD, for he is good; for his steadfast love endures forever.” Your child will grow up inside these songs — if someone sings them where she can hear.',
  ref:'1 Chronicles 25 · Psalm 118:1',badge:'',
  choices:[
   {t:'Sing along, child on your shoulder',s:'Half-remembered words, fully meant',tag:'sang along with the Levites, child on shoulder',brought:'your untrained voice',received:'the psalm, settling into the child’s memory',
    fb:'You miss a line and find the refrain again. Years from now she will not remember this day — but the refrain will be in her bones before she knows why. That is how Israel taught its children.'},
   {t:'Listen, and teach her the words',s:'Whisper the refrain into her ear, line by line',tag:'listened, and taught the child the refrain',brought:'attention, and a whispered refrain',received:'the words, learned by teaching them',
    fb:'“His steadfast love endures forever,” you whisper, and she babbles something back. The Levites sing the psalm; you plant it. Both are temple work.'}]},
 {kicker:'beat 9 of 10 · the blessing',title:'“The LORD bless you and keep you.”',sky:'#e8cf9e',sun:[292,182],scene:'bless',
  copy:'As the day turns, the priests lift their hands over the courts and speak the blessing God Himself dictated: “The LORD bless you and keep you; the LORD make his face to shine upon you and be gracious to you; the LORD lift up his countenance upon you and give you peace.” Three lines, widening like ripples. “So shall they put my name upon the people.”',
  ref:'Numbers 6:22–27',badge:'',
  choices:[
   {t:'Receive it with open hands',s:'Face upturned, name placed upon you',tag:'received the blessing with open hands',brought:'open hands',received:'His name, placed upon your household',
    fb:'You came carrying offerings; you leave carrying a name. The blessing is the one thing today you could not bring, buy or complete — only receive.'},
   {t:'Turn and bless your wife and child',s:'Repeat the words over them as the priests speak',tag:'turned and blessed wife and child with the same words',brought:'the blessing, passed on',received:'peace, spoken twice over your house',
    fb:'As the priests bless the courts, you bless your own small household with the same words. The name placed on you does not stop with you. It rarely does.'}]},
 {kicker:'beat 10 of 10 · the road home',title:'Down the hill, changed.',sky:'#d9b48a',sun:[240,208],scene:'home',
  copy:'Evening. The courts empty, the gates swing, and the road down to Bethlehem runs gold in the last light. Your pouch is lighter, your hair is short, your wife is welcomed back, your child has heard the refrain. The temple stays on its hill. The question the day leaves is what travels home with you.',
  ref:'Psalm 84:5–7 · Luke 2:39–40',badge:'',
  choices:[
   {t:'Carry the day home to the neighbours',s:'Tell it at the well; share what is left of the bread',tag:'carried the day home and told it at the well',brought:'the story, and the last of the bread',received:'neighbours who now want to go up themselves',
    fb:'“They go from strength to strength.” By the well that night, three households are planning their own visit. A temple day that ends at your own door was only half finished.'},
   {t:'Keep the day quietly in your heart',s:'Like Mary, treasuring it up',tag:'kept the day quietly in your heart',brought:'a treasured memory',received:'a quiet that lasts longer than the road',
    fb:'You say little on the way down. Some days are not for telling yet — they are for treasuring, and turning over in the heart for years. Mary did the same, on this very road.'}]}
];
function vtSceneHTML(key){
  var s='<g class="vt-in">';
  if(key==='road')s+=road()+city()+person(120,214,'#7a9b76')+person(168,222,'#7a4a7a',.92)+person(84,226,'#c96a55',.85);
  else if(key==='courts')s+='<g font-family="Outfit,sans-serif" font-size="11" font-weight="700" fill="#5a6d5b" text-anchor="middle">'
    +'<rect x="36" y="52" width="328" height="178" rx="10" fill="#e8dcc0"/><text x="200" y="70">Court of the Gentiles</text>'
    +'<rect x="84" y="82" width="232" height="128" rx="8" fill="#f4ecd7"/><text x="200" y="99">Court of the Women</text>'
    +'<rect x="128" y="110" width="144" height="82" rx="6" fill="#fffdf4"/><text x="200" y="126">Court of Israel</text>'
    +'<rect x="168" y="134" width="64" height="44" rx="4" fill="#c9a86a"/><text x="200" y="160" fill="#3a2c08">sanctuary</text></g>'
    +person(104,196,'#7a4a7a',.72)+person(148,196,'#7a9b76',.72);
  else if(key==='purify')s+=temple(120,58,170)+dove(120,196)+dove(176,208)+person(262,212,'#7a4a7a')+person(312,212,'#e6d7b8',.95);
  else if(key==='tamid')s+=altar(150,168)+person(96,216,'#7a9b76')+person(292,216,'#c96a55')+person(336,224,'#3a5a8a',.88);
  else if(key==='todah')s+=table(118,176)+person(84,212,'#7a9b76')+person(308,212,'#7a4a7a')+person(348,220,'#8a6b48',.88);
  else if(key==='freewill')s+=temple(132,52,150)+coins(150,204)+person(238,212,'#7a9b76');
  else if(key==='vow')s+=altar(146,168)+person(96,212,'#7a9b76')+'<path d="M238 150 q30 26 12 58 q-24 -20 -12 -58" fill="#3a2c08"/>';
  else if(key==='sing')s+='<g stroke="#8a6b48" stroke-width="7" stroke-linecap="round"><path d="M70 226 h260 M92 204 h216 M114 182 h172"/></g>'
    +person(150,168,'#e6d7b8',.9)+person(205,168,'#e6d7b8',.9)+person(260,168,'#e6d7b8',.9)
    +'<g fill="#b57f12" font-family="Georgia,serif" font-size="26"><text x="118" y="96">♪</text><text x="196" y="76">♪</text><text x="272" y="100">♪</text></g>'
    +person(200,240,'#7a9b76',.8);
  else if(key==='bless')s+=temple(120,48,170)+person(140,222,'#7a9b76',.9)+person(200,228,'#7a4a7a',.9)+person(262,222,'#c96a55',.9)
    +'<circle cx="200" cy="120" r="46" fill="#f2c14e" opacity=".25"/>';
  else s+=road()+city()+person(130,216,'#7a9b76')+person(178,224,'#7a4a7a',.92);
  return s+'</g>';
}

/* ===== shared collection engine: options raised + changeable, readout flat ===== */
function makeCollection(cfg){
  var p=cfg.prefix,beats=cfg.beats,step=0,picked={};
  function ending(){return step>=beats.length}
  function render(){
    var end=ending(),beat=beats[Math.min(step,beats.length-1)];
    $(p+'Sky').setAttribute('fill',end?cfg.endSky:beat.sky);
    var sun=$(p+'Sun');
    if(end||!beat.sun[0]){sun.style.opacity=0}
    else{sun.style.opacity=1;sun.setAttribute('cx',beat.sun[0]);sun.setAttribute('cy',beat.sun[1])}
    $(p+'Stars').setAttribute('opacity',(end?cfg.endStars:beat.sky==='#33414e'||beat.sky==='#2e3a4a')?1:0);
    $(p+'Scene').innerHTML=cfg.scene(end?cfg.endScene:beat.scene);
    $(p+'Kicker').textContent=end?cfg.endKicker:beat.kicker;
    $(p+'Title').textContent=end?cfg.endTitle:beat.title;
    $(p+'Copy').innerHTML=window.mustardExplain(end?cfg.endCopy:beat.copy);
    $(p+'Ref').textContent=end?cfg.endRef:beat.ref;
    var badge=$(p+'Badge');badge.hidden=end||!beat.badge;badge.textContent=(!end&&beat.badge)||'';
    cfg.readout(picked,step,end);
    var act=$(p+'Actions');act.innerHTML='';
    if(!end)beat.choices.forEach(function(ch,i){
      var btn=document.createElement('button');btn.type='button';
      btn.className='po-choice is-one'+(picked[step]===i?' picked':'');
      btn.innerHTML=ch.t+'<small>'+ch.s+'</small>';
      btn.setAttribute('aria-pressed',picked[step]===i?'true':'false');
      btn.addEventListener('click',function(){picked[step]=i;render();});
      act.appendChild(btn);
    });
    var pick=end?undefined:picked[step],fb=$(p+'Feedback');
    if(pick!==undefined){fb.hidden=false;fb.innerHTML=window.mustardExplain(beat.choices[pick].fb)}else fb.hidden=true;
    $(p+'ChunkLink').innerHTML=end?cfg.endLinks:
      (beat.chunk?'This moment in full: <a href="/simulators/'+beat.chunk[0]+'/">play the full scene · '+beat.chunk[1]+' →</a>':'');
    $(p+'Close').hidden=!end;
    $(p+'Nav').hidden=end;
    if(end)cfg.onEnding(picked);
    $(p+'Back').disabled=step===0;
    var need=!end&&pick===undefined;
    $(p+'Next').disabled=!!need;
    $(p+'Next').textContent=step===beats.length-1?cfg.lastNext:'Next →';
    $(p+'Hint').textContent=end?cfg.endHint:need?cfg.hintNeed:cfg.hintPicked;
  }
  function scrollCard(){document.querySelector(cfg.card+' .po-card').scrollIntoView({behavior:'auto',block:'start'})}
  $(p+'Back').addEventListener('click',function(){if(step>0){step--;render();}});
  $(p+'Next').addEventListener('click',function(){if(step<beats.length){step++;render();scrollCard();}});
  $(p+'Restart').addEventListener('click',function(){step=0;picked={};render();scrollCard();});
  $(p+'Share').addEventListener('click',function(){share(this,$(p+'ShareLine').textContent,cfg.shareLabel);});
  render();
}

makeCollection({
  prefix:'vt',card:'#sim-visiting-temple',beats:VT,scene:vtSceneHTML,
  endScene:'home',endSky:'#33414e',endStars:1,
  endKicker:'the visit complete',endTitle:'Home, with His name upon you.',
  endCopy:'The courts are behind you and the road home is under your feet. Here is the visit your choices made — what you brought, what you received, and the One who would one day walk these courts and tear the veil.',
  endRef:'Psalm 84 · Hebrews 10:19–22',
  endLinks:'Walk the temple pieces in full: <a href="/simulators/morning-tamid/">Morning tamid</a> · <a href="/simulators/thanksgiving-offering/">Thanksgiving offering</a> · <a href="/simulators/purification-visit/">Purification visit</a> · <a href="/simulators/vow-completed/">A vow completed</a> · <a href="/simulators/freewill-offering/">Freewill offering</a> · <a href="/simulators/build-the-tabernacle/">Build the tabernacle</a>',
  lastNext:'Go home →',shareLabel:'Share this visit',
  hintNeed:'Choose, and watch the readout. What you bring and what you receive carry through the whole visit.',
  hintPicked:'You can change your mind — Next locks it in. The readout follows your final choice, never double-counted.',
  endHint:'The visit is complete — brought, received, blessed.',
  readout:function(picked){
    var brought=[],received=[];
    VT.forEach(function(b,i){var c=picked[i];if(c===undefined)return;
      brought.push(b.choices[c].brought);received.push(b.choices[c].received);});
    $('vtBroughtFill').style.width=(brought.length/VT.length*100)+'%';
    $('vtReceivedFill').style.width=(received.length/VT.length*100)+'%';
    $('vtBroughtText').textContent=brought.length?brought.join(' · '):'Nothing yet. The road is still ahead.';
    $('vtReceivedText').textContent=received.length?received.join(' · '):'Nothing yet — watch what the day gives back.';
  },
  onEnding:function(picked){
    var tags=VT.map(function(b,i){return b.choices[picked[i]].tag});
    $('vtVisitCard').innerHTML='<p class="vt-lede">You went up to the house of the LORD, and came home carrying His name.</p>'
      +window.mustardExplain('Across the day you '+tags.slice(0,5).join(', ')+'. Then, as the light turned, you '+tags.slice(5).join(', ')+'.')
      +window.mustardExplain('That is not a score. It is the shape of a visit: offerings carried in, blessing carried out — and a household that will tell the story at the well.');
    $('vtShareLine').textContent='I visited the temple — '+tags[2]+', '+tags[4]+', '+tags[8]+' — and came home with His name upon us. “How lovely is your dwelling place, O LORD of hosts!” (Ps 84:1) — mustard.';
  }
});

})();
