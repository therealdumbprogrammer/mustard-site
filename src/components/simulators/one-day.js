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
var odIdx=0,odPicked={},odArcLen=0;
function odMeters(){
  var costs=[],shelters=[],paid=0;
  OD.forEach(function(b,i){var c=odPicked[i];if(c===undefined)return;var ch=b.choices[c];
    if(ch.cost.indexOf('nothing')!==0){costs.push(ch.cost);paid++}
    if(ch.shelter.indexOf('no one')!==0)shelters.push(ch.shelter);});
  $('odCostFill').style.width=Math.min(100,paid/9*100)+'%';
  $('odShelterFill').style.width=Math.min(100,shelters.length/9*100)+'%';
  $('odCostText').textContent=costs.length?costs.join(' · '):'Nothing yet. The day is young.';
  $('odShelterText').textContent=shelters.length?shelters.join(' · '):'No one yet — watch who appears.';
  return {costs:costs,shelters:shelters,paid:paid};
}
function odRender(){
  var b=OD[odIdx],svg=$('odSvg');svg.setAttribute('data-beat',odIdx+1);
  $('odSky').setAttribute('fill',b.sky);
  var sun=$('odSun');sun.setAttribute('cx',b.sun[0]);sun.setAttribute('cy',b.sun[1]);sun.style.opacity=odIdx===9?0:1;
  $('odStars').setAttribute('opacity',odIdx===9?1:0);
  var arc=$('odArc');if(!odArcLen&&arc.getTotalLength)odArcLen=arc.getTotalLength();
  if(odArcLen){arc.style.strokeDasharray=odArcLen;arc.style.strokeDashoffset=odArcLen*(1-odIdx/9);
    var pt=arc.getPointAtLength(odArcLen*odIdx/9),as=$('odArcSun');as.setAttribute('cx',pt.x);as.setAttribute('cy',pt.y);}
  $('odHour').textContent=b.hour;$('odKicker').textContent=b.kick;$('odTitle').textContent=b.title;
  $('odCopy').textContent=b.copy;$('odRef').textContent=b.ref;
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
  if(picked!==undefined){fb.hidden=false;fb.textContent=b.choices[picked].fb;}else fb.hidden=true;
  $('odChunkLink').innerHTML=b.chunk?('This hour in full: <a href="/simulators/'+b.chunk[0]+'/">play the full chunk · '+b.chunk[1]+' →</a>'):'';
  var m=odMeters();
  var isClose=!!b.close;
  $('odClose').hidden=!isClose;$('odNav').hidden=isClose;
  if(isClose){
    $('odSummary').textContent=m.shelters.length?
      ('Today it cost you '+m.costs.join(', ')+'. And it sheltered '+m.shelters.join(', ')+'. That is the shape of the Law in a single day.'):
      'Today the meters stayed empty — every corner reaped, every pledge kept. Read the day again slowly; the Law was asking for people by name: the widow, the worker, the debtor. The fence is still there to build.';
    $('odShareLine').textContent='I lived one day under Torah, dawn to sundown — field, road, market, roof. It cost '+(m.costs.length?m.costs.length+' small things':'me a hard look')+'; it sheltered '+(m.shelters.length?m.shelters.length+' neighbours':'no one, and that stung')+'. “I have not come to abolish them but to fulfill them.” (Matt 5:17) — mustard.';
  }
  $('odBack').disabled=odIdx===0;
  var needChoice=b.choices.length&&picked===undefined;
  $('odNext').disabled=!!needChoice;
  $('odNext').textContent=odIdx===8?'Sundown →':'Next →';
  $('odHint').textContent=needChoice?'Choose, and watch the meters. There is no score \u2014 only cost, and shelter.':(picked!==undefined&&b.choices.length>1?'You can change your mind \u2014 Next locks it in. The meters follow your final choice.':'');
}
$('odBack').addEventListener('click',function(){if(odIdx>0){odIdx--;odRender();}});
$('odNext').addEventListener('click',function(){if(odIdx<9){odIdx++;odRender();window.scrollTo({top:0,behavior:'smooth'});}});
$('odRestart').addEventListener('click',function(){odIdx=0;odPicked={};odRender();window.scrollTo({top:0,behavior:'smooth'});});
$('odShare').addEventListener('click',function(){share(this,$('odShareLine').textContent,'Share this day');});
odRender();

})();
