(function(){
"use strict";
function $(id){return document.getElementById(id)}
function share(btn,text,label){
  function done(){btn.textContent='Copied — pass it on 🌱';setTimeout(function(){btn.textContent=label},2600)}
  function copy(){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done).catch(done)}
    else{var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(_){}ta.remove();done()}}
  if(navigator.share){navigator.share({text:text}).catch(function(e){if(!e||e.name!=='AbortError')copy()})}else copy();
}

/* ===== Three times a year ===== */
var TY=[
 {name:'Passover',short:'Pass-\nover',season:'Spring · month 1 · pilgrim feast 1 of 3',title:'Passover — the year opens with rescue.',
  copy:'Spring. The lamb, the unleavened bread, the road to Jerusalem crowded with families singing the Psalms of Ascent — “I was glad when they said to me, let us go to the house of the LORD.” You do not come empty-handed: the offering in your arms is the story in your mouth.',
  ref:'Exodus 12 · Deuteronomy 16:1–8',chunk:['passover-night','Passover night'],
  ot:['The Torah year','A lamb for a household, bitter herbs, bread without leaven — eaten remembering the night God brought Israel out of Egypt. In the courts you stand with the people while the priests handle the blood; the meal itself is at home, family by family.'],
  nt:['In Jesus’ day','Jesus keeps this feast in an upper room and gives the bread and cup a new meaning: “This is my body… this cup is the new covenant in my blood.” Paul will call Him “Christ, our Passover lamb” (1 Cor 5:7).'],
  choices:[{t:'Travel up with the caravan',s:'Neighbours, songs, safety in numbers',fb:'Three days of road, psalms at every hill. Pilgrimage was never a solo sport — the feast began on the way up.'},
           {t:'Bring what you can afford',s:'A lamb — or, if poor, two doves (Lev 5:7)',fb:'The Law priced the poor into the feast, not out of it: “if he cannot afford a lamb, he shall bring two turtledoves.” Nobody was too poor to appear.'}]},
 {name:'Firstfruits',short:'First-\nfruits',season:'Spring · the day after the Sabbath',title:'Firstfruits — first, not leftover.',
  copy:'Within Passover week, one sheaf of the new barley is waved before the LORD — and only then may Israel eat of the harvest. The year’s eating begins with giving. The count to fifty starts today.',
  ref:'Leviticus 23:9–14',chunk:['firstfruits','Firstfruits'],
  ot:['The Torah year','The priest waves the sheaf; a lamb and grain offering accompany it. Until that moment, no bread, no parched grain from the new crop. First things first, by law.'],
  nt:['In Jesus’ day','Paul reaches for this feast to explain the resurrection: “Christ has been raised from the dead, the firstfruits of those who have fallen asleep” (1 Cor 15:20) — the first sheaf of a harvest still to come.'],
  choices:[{t:'Wave the first sheaf before tasting',s:'Gratitude before appetite',fb:'The field is full and your mouth waits. The Law trained the heart at the exact point of hunger: God first.'},
           {t:'Start the count to fifty',s:'Seven weeks, counted day by day',fb:'You count aloud — day one. The calendar makes you a participant, not a spectator; Weeks is coming and you are walking toward it.'}]},
 {name:'Weeks',short:'Weeks',season:'Early summer · 50 days on · pilgrim feast 2 of 3',title:'Weeks — wheat, loaves, and the corners.',
  copy:'Fifty days after Firstfruits: the wheat harvest is in. Two leavened loaves are waved, freewill offerings are brought “as the LORD your God blesses you” — and, tucked into the feast law itself, leave the corners for the poor.',
  ref:'Leviticus 23:15–22 · Deuteronomy 16:9–12',chunk:['weeks-pentecost','Weeks · Pentecost'],
  ot:['The Torah year','Rejoice before the LORD — you, your children, your servants, the Levite, the stranger, the orphan, the widow. The guest list is the theology. Remember you were slaves in Egypt.'],
  nt:['In Jesus’ day','At this feast, in this city, the Spirit falls: wind, fire, languages — Acts 2. The harvest feast becomes a harvest of people, and Peter preaches to pilgrims gathered from every nation under heaven.'],
  choices:[{t:'Bring a freewill offering',s:'In proportion to the blessing',fb:'Not empty-handed, and not grudging either — the measure is the blessing received. Gratitude with arithmetic.'},
           {t:'Invite the stranger to the feast',s:'The guest list is in the Law',fb:'The Levite, the sojourner, the fatherless and the widow at your table. Weeks was never a private harvest party.'}]},
 {name:'Trumpets',short:'Trum-\npets',season:'Autumn · month 7, day 1',title:'Trumpets — the year turns with a blast.',
  copy:'The seventh month opens not with a harvest but with a sound: a memorial proclaimed with blasts of the trumpet, solemn rest, an offering. Ten days of turning begin, toward atonement. The calendar itself calls Israel awake.',
  ref:'Leviticus 23:23–25 · Numbers 29:1–6',chunk:['trumpets','Trumpets'],
  ot:['The Torah year','No ordinary work; the shofar over the rooftops. Later tradition hears in it coronation, remembrance and alarm — the King is coming, remember, repent.'],
  nt:['In Jesus’ day','Jesus and Paul both reach for trumpet language for the last day: “the trumpet will sound, and the dead will be raised” (1 Cor 15:52). The autumn blast becomes an echo of a final one.'],
  choices:[{t:'Stop work and listen',s:'Solemn rest, by command',fb:'Tools down for a sound. Israel’s year had alarms built into it — repentance was scheduled, not left to mood.'},
           {t:'Use the ten days to turn',s:'Debts, grudges, prayers — set right',fb:'Between trumpet and atonement, a corridor of days to reconcile. The calendar gives repentance a runway.'}]},
 {name:'Atonement',short:'Atone-\nment',season:'Autumn · month 7, day 10',title:'Day of Atonement — the quietest day.',
  copy:'No pilgrim crowds feasting today: fasting, afflicting yourselves, solemn rest from evening to evening. Inside, alone, the high priest enters the Most Holy Place once a year; outside, a whole people waits. A goat carries confessed sins into the wilderness.',
  ref:'Leviticus 16 · 23:26–32',chunk:['day-of-atonement','Day of Atonement'],
  ot:['The Torah year','Blood on the mercy seat, sins confessed over the scapegoat, the sanctuary cleansed. You stand in the court and wait — atonement is done for you, not by you.'],
  nt:['In Jesus’ day','Hebrews reads this day and sees its fulfilment: Christ entered “once for all into the holy places… by means of his own blood, thus securing an eternal redemption” (Heb 9:12). The waiting outside is over.'],
  choices:[{t:'Fast and wait outside',s:'Solemn rest, evening to evening',fb:'Hunger as honesty: you cannot fix this yourself. The whole nation practices dependence for a day.'},
           {t:'Watch the scapegoat go',s:'Sins carried where they cannot return',fb:'The goat shrinks into the wilderness with a year of confessed sin on its head. Forgiveness, made visible enough to watch leaving.'}]},
 {name:'Tabernacles',short:'Taber-\nnacles',season:'Autumn · month 7, days 15–22 · pilgrim feast 3 of 3',title:'Tabernacles — joy in a booth.',
  copy:'Five days after atonement, the most joyful feast: live in booths for seven days, branches overhead, stars through the roof — remembering the wilderness, celebrating the ingathering. “You shall rejoice in your feast… and be altogether joyful.”',
  ref:'Leviticus 23:33–43 · Deuteronomy 16:13–15',chunk:['tabernacles','Tabernacles'],
  ot:['The Torah year','Booths in courtyards and on roofs, fruit and branches in hand, water and lamps in later temple tradition. A people who now have houses sleep outside, to remember when they had none — and lacked nothing.'],
  nt:['In Jesus’ day','At this feast Jesus stands and cries, “If anyone thirsts, let him come to me and drink” (John 7:37) — living water, at the water-drawing feast. And John opens his Gospel with the same word: the Word “tabernacled” among us (John 1:14).'],
  choices:[{t:'Build your booth and move in',s:'Branches, stars, seven days',fb:'The roof leaks light and the walls breathe. Comfort, deliberately surrendered, becomes memory and joy.'},
           {t:'Rejoice — with everyone',s:'Servant, Levite, stranger, orphan, widow',fb:'“Altogether joyful” is a command with a guest list. The year ends not with a fast but with a feast nobody eats alone.'}]}
];
var tyIdx=0,tyVisited={},tyLayer='ot',tyPicked={};
function tyWheel(){
  var w=$('tyWheel');w.innerHTML='';
  var svg='<svg viewBox="0 0 220 220" aria-hidden="true">';
  for(var i=0;i<6;i++){
    var a0=(i*60-90-28)*Math.PI/180,a1=(i*60-90+28)*Math.PI/180,cx=110,cy=110,r1=58,r2=104;
    var x0=cx+r2*Math.cos(a0),y0=cy+r2*Math.sin(a0),x1=cx+r2*Math.cos(a1),y1=cy+r2*Math.sin(a1);
    var x2=cx+r1*Math.cos(a1),y2=cy+r1*Math.sin(a1),x3=cx+r1*Math.cos(a0),y3=cy+r1*Math.sin(a0);
    var cls='seg'+(i===tyIdx?' now':(tyVisited[i]?' done':''));
    svg+='<path class="'+cls+'" d="M'+x0.toFixed(1)+' '+y0.toFixed(1)+' A'+r2+' '+r2+' 0 0 1 '+x1.toFixed(1)+' '+y1.toFixed(1)+' L'+x2.toFixed(1)+' '+y2.toFixed(1)+' A'+r1+' '+r1+' 0 0 0 '+x3.toFixed(1)+' '+y3.toFixed(1)+' Z"/>';
  }
  svg+='</svg>';w.innerHTML=svg;
  var done=Object.keys(tyVisited).length;
  var centre=document.createElement('div');centre.className='wheel-centre';
  centre.innerHTML='<b>'+done+' of 6 feasts</b><span>+ Sabbath, every week</span>';w.appendChild(centre);
  TY.forEach(function(f,i){
    var a=(i*60-90)*Math.PI/180;
    var btn=document.createElement('button');btn.type='button';
    btn.className='wheel-node'+(tyVisited[i]?' done':'');
    btn.style.left=(110+81*Math.cos(a))+'px';btn.style.top=(110+81*Math.sin(a))+'px';
    btn.textContent=f.short;btn.setAttribute('aria-pressed',i===tyIdx?'true':'false');
    btn.setAttribute('aria-label',f.name+(tyVisited[i]?' — visited':''));
    btn.addEventListener('click',function(){tyIdx=i;tyRender();});
    w.appendChild(btn);
  });
}
function tyRender(){
  tyVisited[tyIdx]=true;
  var f=TY[tyIdx];
  tyWheel();
  $('tySeason').textContent=f.season;$('tyTitle').textContent=f.title;
  $('tyCopy').textContent=f.copy;$('tyRef').textContent=f.ref;
  var card=$('tyLayerCard'),layer=f[tyLayer];
  card.className='layer-card '+tyLayer;
  card.innerHTML='<h3>'+layer[0]+'</h3><p>'+layer[1]+'</p>';
  $('tyLayerOT').setAttribute('aria-pressed',tyLayer==='ot'?'true':'false');
  $('tyLayerNT').setAttribute('aria-pressed',tyLayer==='nt'?'true':'false');
  var act=$('tyActions');act.innerHTML='';
  f.choices.forEach(function(ch,i){
    var btn=document.createElement('button');btn.type='button';
    btn.className='po-choice is-one'+(tyPicked[tyIdx]===i?' picked':'');
    btn.innerHTML=ch.t+'<small>'+ch.s+'</small>';
    btn.setAttribute('aria-pressed',tyPicked[tyIdx]===i?'true':'false');
    btn.addEventListener('click',function(){
      tyPicked[tyIdx]=i;
      act.querySelectorAll('.po-choice').forEach(function(b,j){
        b.classList.toggle('picked',j===i);
        b.setAttribute('aria-pressed',j===i?'true':'false');
      });
      var fb=$('tyFeedback');fb.hidden=false;fb.textContent=ch.fb;
    });
    act.appendChild(btn);
  });
  if(tyPicked[tyIdx]!==undefined){$('tyFeedback').hidden=false;$('tyFeedback').textContent=f.choices[tyPicked[tyIdx]].fb;}
  else $('tyFeedback').hidden=true;
  $('tyChunkLink').innerHTML='This feast in full: <a href="/simulators/'+f.chunk[0]+'/">play the full chunk · '+f.chunk[1]+' →</a> · <a href="/simulators/sabbath/">the Sabbath rhythm under the year →</a>';
  var done=Object.keys(tyVisited).length,complete=done===6;
  $('tyClose').hidden=!complete;
  $('tyBack').disabled=tyIdx===0;
  $('tyNext').disabled=tyIdx===5;
  $('tyNext').textContent=tyIdx===5?'The year is complete':'Next feast →';
  $('tyHint').textContent=complete?'The wheel is full — spring to autumn, and Sabbath under it all.':
    ('Tap any feast on the wheel, or walk in order. '+done+' of 6 visited — flip “In Jesus’ day” whenever you like.');
}
$('tyLayerOT').addEventListener('click',function(){tyLayer='ot';tyRender();});
$('tyLayerNT').addEventListener('click',function(){tyLayer='nt';tyRender();});
$('tyBack').addEventListener('click',function(){if(tyIdx>0){tyIdx--;tyRender();}});
$('tyNext').addEventListener('click',function(){if(tyIdx<5){tyIdx++;tyRender();window.scrollTo({top:0,behavior:'smooth'});}});
$('tyRestart').addEventListener('click',function(){tyIdx=0;tyVisited={};tyLayer='ot';tyPicked={};tyRender();window.scrollTo({top:0,behavior:'smooth'});});
$('tyShare').addEventListener('click',function(){share(this,$('tyShareLine').textContent,'Share this year');});
tyRender();
})();
