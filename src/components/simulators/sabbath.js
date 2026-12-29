  /* ===== simulators: Sabbath (sunset to sunset) ===== */
  var BEATS=[
    {hour:'sixth day · afternoon',kicker:'beat 1 of 8 · prepare',title:'Prepare before the sun sets.',
     copy:'It is the sixth day, and the light is already leaning. Tomorrow there will be no gathering, no baking, no fire kindled for cooking — so today you gather twice as much. In the wilderness, God taught Israel this rhythm with manna: on the sixth day, a double portion, and on the seventh, none to find — because it was already provided.',
     ref:'Exodus 16:22–26 · 16:23',hint:'Tap each task to finish it before dark.',mode:'all',
     choices:[
       {label:'Gather a double portion',sub:'“On the sixth day they gathered twice as much”',item:'sbPrep0'},
       {label:'Bake and cook today',sub:'“Bake what you will bake and boil what you will boil”',item:'sbPrep1'},
       {label:'Set tomorrow’s food aside',sub:'Covered, kept, and trusted — it will not spoil',item:'sbPrep2'}],
     tapFb:'Ready. The house smells of bread, the jars are covered, and nothing is left to anxiety. Preparation is how rest begins — not with panic, but with trust that enough is enough.'},
    {hour:'sunset · the day turns',kicker:'beat 2 of 8 · lamps lit',title:'The sun sets. Work stops.',
     copy:'Evening comes, and with it the seventh day — for in Scripture the day begins at sunset. Exodus says “Remember the Sabbath day”; Deuteronomy says “Observe the Sabbath day”. Two wordings, one gift: hold it in memory, and guard it in practice. Light the lamps, and set the tools down.',
     ref:'Exodus 20:8 · Deuteronomy 5:12',badge:'Traditional · lamp blessing',hint:'Tap both lamps to light them.',mode:'taps',
     taps:[{x:25,y:43,label:'Light the left lamp'},{x:75,y:43,label:'Light the right lamp'}],
     tapFb:'Lit. (The blessing spoken over Sabbath lamps is later Jewish tradition — beautiful, and labelled as such.) The hoe rests against the wall. Nothing in this house will be made, mended, bought or carried tonight. The stopping itself is the first act of worship.'},
    {hour:'evening · the table',kicker:'beat 3 of 8 · rest for everyone',title:'Everyone rests. Everyone.',
     copy:'The meal is blessed and eaten slowly. But notice who the command names: “you, or your son, or your daughter, your male servant, or your female servant, or your livestock, or the sojourner who is within your gates”. Rest is not a perk for the head of the house. It is a shelter over everyone under the roof — including the animals. A small errand comes to mind. Your servant could run it…',
     ref:'Exodus 20:10',hint:'Choose how the evening goes.',mode:'one',
     choices:[
       {label:'Let your servant rest too',sub:'The errand can wait until the week begins',fx:['sbRest'],off:['sbServantStand'],
        fb:'Yes. Your servant sits at the table as a guest, and the donkey lies down in the straw. A people who were slaves in Egypt now keep a day where nobody is a slave. That is the whole sermon, eaten at one table.'},
       {label:'Send your servant on the errand',sub:'It is only a small thing, after all',fx:['sbErrand'],off:['sbServantStand'],
        fb:'A gentle correction: the command guards precisely this moment. “Your male servant, or your female servant” shall rest “as well as you” (Deut 5:14). Rest that depends on someone else’s labour is not yet Sabbath. Call them back to the table.'}]},
    {hour:'morning · holy convocation',kicker:'beat 4 of 8 · hear the word',title:'Gather, and listen.',
     copy:'The Sabbath is not only stopping; it is assembling — “a holy convocation”, a day set apart together. In later centuries this gathering would centre on hearing Scripture read aloud, as in Nehemiah’s day, and as Jesus himself did in the synagogue at Nazareth. Unroll the scroll and listen with your neighbours.',
     ref:'Leviticus 23:3 · Nehemiah 8 · Luke 4:16',badge:'Later layer · synagogue reading',hint:'Tap the scroll to unroll it.',mode:'taps',
     taps:[{x:50,y:43,label:'Unroll the scroll'}],
     tapFb:'The words are read slowly, and explained so everyone understands. Rest was never meant to be empty — it is filled with the voice that made the world and freed the slaves. You do not produce today. You receive.'},
    {hour:'midday · the market calls',kicker:'beat 5 of 8 · the temptation',title:'The market is open. Will you trade?',
     copy:'By midday the pressure arrives, as it always does: merchants at the gate, winepresses trodden, donkeys loaded with grain and figs. In Nehemiah’s Jerusalem this exact scene played out, until he shut the city gates before the Sabbath and posted guards — “that no load might be brought in”. The unfinished deal can wait. Or can it?',
     ref:'Nehemiah 13:15–22',hint:'Choose what happens at the gate.',mode:'one',
     choices:[
       {label:'Shut the gates until the day ends',sub:'Trade waits; the day does not',fx:['sbGateL:closed-l','sbGateR:closed-r'],
        fb:'The gates close with a slow, wooden finality, and the merchants camp outside until morning. Something in you unclenches. The world, it turns out, keeps turning without your buying and selling — which was rather the point.'},
       {label:'Keep trading — just this once',sub:'The profit is real, and the day is long',fx:['sbCoins'],
        fb:'A gentle correction: Nehemiah confronted exactly this, because a market that never closes quietly becomes a master. The coins are real — but so is the freedom you are spending. Shut the gates; the deal will keep until tomorrow.'}]},
    {hour:'afternoon · delight',kicker:'beat 6 of 8 · call it a delight',title:'Not a burden. A delight.',
     copy:'Isaiah pushes back against a Sabbath of mere rule-keeping: “call the Sabbath a delight… then you shall take delight in the LORD”. So the afternoon is for slow things — a walk with no destination, food shared without hurry, a field left unfinished in plain sight, trusting the manna logic of the sixth day.',
     ref:'Isaiah 58:13–14',hint:'Tap each slow thing to savour it.',mode:'all',
     choices:[
       {label:'Walk slowly, going nowhere',sub:'The road is for noticing today',item:'sbDelight0'},
       {label:'Eat together under the tree',sub:'Food prepared yesterday, enjoyed today',item:'sbDelight1'},
       {label:'Leave the field unfinished',sub:'And let the unfinishedness preach',item:'sbDelight2'}],
     tapFb:'Delight, it turns out, is a discipline too. Nothing was achieved this afternoon, and it may be the most faithful hours of your week.'},
    {hour:'late afternoon · mercy',kicker:'beat 7 of 8 · mercy interrupts',title:'A neighbour’s donkey is in a pit.',
     copy:'Resting in the shade, you hear it: a neighbour’s donkey has fallen into a pit, and the light is going. Torah itself commands helping an animal fallen under its load — even your enemy’s. Centuries later Jesus would ask, on a Sabbath, “Which of you, having a son or an ox that has fallen into a well, will not immediately pull him out?”',
     ref:'Deuteronomy 22:4 · Luke 14:5 · Matthew 12',hint:'Choose: help now, or wait for sunset?',mode:'one',
     choices:[
       {label:'Help now, rope in hand',sub:'Mercy is not work that breaks the day',fx:['sbHelp'],off:['sbPitDonkey'],
        fb:'Together you haul, the donkey scrambles out, and your neighbour weeps with relief. “The Sabbath was made for man, not man for the Sabbath” (Mark 2:27). Mercy does not interrupt the Sabbath — mercy is what the Sabbath is for.'},
       {label:'Wait until the day ends',sub:'Surely helping can wait a few hours',fx:['sbWait'],
        fb:'A gentle correction: Jesus healed on the Sabbath and defended it fiercely — “It is lawful to do good on the Sabbath” (Matt 12:12). A rest that cannot stoop to lift a neighbour has forgotten Egypt, where nobody lifted you. Take the rope.'}]},
    {hour:'sunset · stars appear',kicker:'beat 8 of 8 · the week begins',title:'Stars. The day is complete.',
     copy:'The sun sets again, and three stars prick the sky. In Jewish tradition this threshold is marked with havdalah — a braided candle, sweet spices, a blessing that separates the holy day from the ordinary week, carrying its fragrance into the days ahead. You return to work tomorrow — but you return as someone who was given rest, not someone who earned it.',
     ref:'Genesis 2:2–3 · Deuteronomy 5:15',badge:'Traditional · havdalah',hint:'',mode:'none',
     fb:'“So God blessed the seventh day and made it holy, because on it God rested from all his work” (Gen 2:3). Creation’s rest and Egypt’s liberation, held in one sunset-to-sunset day. Shavua tov — a good week to you.'}
  ];

  var beat=0, done=[false,false,false,false,false,false,false,true], picked={};
  var svg=document.getElementById('sbSvg');
  var tapsEl=document.getElementById('sbTaps'), actionsEl=document.getElementById('sbActions');
  var fbEl=document.getElementById('sbFeedback'), nextBtn=document.getElementById('sbNext'),
      backBtn=document.getElementById('sbBack'), hintEl=document.getElementById('sbHint');
  var badgeEl=document.getElementById('sbBadge');
  var arcDone=document.getElementById('sbArcDone'), arcSun=document.getElementById('sbArcSun'),
      arcTicks=document.getElementById('sbArcTicks'), arcTrack=document.getElementById('sbArcTrack');
  var ARC_LEN=0, arcPts=[];
  function arcPoint(t){ /* quadratic bezier M14 42 Q150 -34 286 42 */
    var u=1-t;
    return {x:u*u*14+2*u*t*150+t*t*286, y:u*u*42+2*u*t*(-34)+t*t*42};
  }
  (function initArc(){
    for(var i=0;i<BEATS.length;i++){
      var p=arcPoint(i/(BEATS.length-1)); arcPts.push(p);
      var c=document.createElementNS('http://www.w3.org/2000/svg','circle');
      c.setAttribute('cx',p.x);c.setAttribute('cy',p.y);c.setAttribute('r',3.4);
      c.setAttribute('class','arc-tick');arcTicks.appendChild(c);
    }
    try{ARC_LEN=arcTrack.getTotalLength()}catch(_){ARC_LEN=340}
    arcDone.style.strokeDasharray=ARC_LEN;
    arcDone.style.strokeDashoffset=ARC_LEN;
  })();
  function refreshArc(){
    var t=beat/(BEATS.length-1), p=arcPts[beat];
    arcSun.setAttribute('cx',p.x);arcSun.setAttribute('cy',p.y);
    arcDone.style.strokeDashoffset=ARC_LEN*(1-t);
    for(var i=0;i<arcTicks.children.length;i++)
      arcTicks.children[i].setAttribute('class','arc-tick'+(i<=beat?' on':''));
  }
  function setFb(text){ if(text){fbEl.innerHTML=window.mustardExplain(text);fbEl.hidden=false}else{fbEl.hidden=true;fbEl.textContent=''} }
  function applyFx(ch){
    (ch.fx||[]).forEach(function(spec){
      var parts=spec.split(':'), el=document.getElementById(parts[0]);
      if(el)el.classList.add(parts[1]||'on');
    });
    (ch.off||[]).forEach(function(id){
      var el=document.getElementById(id); if(el)el.classList.remove('on');
    });
  }
  function clearFx(ch){
    if(!ch)return;
    (ch.fx||[]).forEach(function(spec){
      var parts=spec.split(':'), el=document.getElementById(parts[0]);
      if(el)el.classList.remove(parts[1]||'on');
    });
    (ch.off||[]).forEach(function(id){
      var el=document.getElementById(id); if(!el)return;
      if(id==='sbPitDonkey')el.style.opacity=''; else el.classList.add('on');
    });
  }
  function refreshNav(){
    backBtn.disabled=beat===0;
    nextBtn.disabled=!done[beat];
    nextBtn.textContent=beat===BEATS.length-2?'Sunset →':'Next →';
    document.getElementById('sbNav').hidden=beat===BEATS.length-1;
    document.getElementById('sbClose').hidden=beat!==BEATS.length-1;
    hintEl.textContent=(done[beat]&&BEATS[beat].mode==='one')?'You can change your mind \u2014 Next locks it in.':(done[beat]?'':(BEATS[beat].hint||''));
    refreshArc();
  }
  function render(){
    var b=BEATS[beat];
    svg.setAttribute('data-beat',String(beat+1));
    document.getElementById('sbHour').textContent=b.hour;
    document.getElementById('sbKicker').textContent=b.kicker;
    document.getElementById('sbTitle').textContent=b.title;
    document.getElementById('sbCopy').innerHTML=window.mustardExplain(b.copy);
    document.getElementById('sbRef').textContent=b.ref;
    if(b.badge){badgeEl.textContent=b.badge;badgeEl.hidden=false}else{badgeEl.hidden=true}
    tapsEl.innerHTML=''; actionsEl.innerHTML='';
    var chosen=picked[beat];
    if(done[beat]){
      if(b.mode==='one'&&chosen!==undefined&&b.choices[chosen])setFb(b.choices[chosen].fb);
      else setFb(b.tapFb||b.fb||'');
    }else setFb('');

    if(b.taps){
      var tapped=picked[beat]||{};
      b.taps.forEach(function(t,i){
        var btn=document.createElement('button');
        btn.type='button';btn.className='tap-dot'+(tapped[i]?' done':'');
        btn.style.left=t.x+'%';btn.style.top=t.y+'%';
        btn.textContent=tapped[i]?'✓':String(i+1);
        btn.setAttribute('aria-label',t.label);
        btn.addEventListener('click',function(){
          picked[beat]=picked[beat]||{};picked[beat][i]=true;
          btn.classList.add('done');btn.textContent='✓';
          if(beat===1){
            var f=document.getElementById('sbFlame'+i);if(f)f.classList.add('on');
            var g=document.getElementById('sbGlow'+i);if(g)g.classList.add('on');
            if(Object.keys(picked[beat]).length>=b.taps.length)
              document.getElementById('sbTools').classList.add('down');
          }
          if(beat===3)document.getElementById('sbScroll').classList.add('on');
          if(Object.keys(picked[beat]).length>=b.taps.length){done[beat]=true;setFb(b.tapFb)}
          refreshNav();
        });
        tapsEl.appendChild(btn);
      });
    }
    if(b.choices){
      b.choices.forEach(function(ch,i){
        var btn=document.createElement('button');
        btn.type='button';
        var isPicked=b.mode==='one'?chosen===i:!!(chosen&&chosen[i]);
        btn.className='po-choice '+(b.mode==='one'?'is-one':'is-all')+(isPicked?' picked':'');
        btn.innerHTML=ch.label+(ch.sub?'<small>'+ch.sub+'</small>':'');
        btn.setAttribute('aria-pressed',isPicked?'true':'false');
        btn.addEventListener('click',function(){
          if(b.mode==='one'){
            /* stays open until Next: undo the previous scene state, apply the new one */
            var prev=picked[beat];
            if(prev!==undefined&&prev!==i)clearFx(b.choices[prev]);
            picked[beat]=i;applyFx(ch);
            actionsEl.querySelectorAll('.po-choice').forEach(function(x,j){
              x.classList.toggle('picked',j===i);
              x.setAttribute('aria-pressed',j===i?'true':'false');
            });
            done[beat]=true;setFb(ch.fb);
          }else{
            picked[beat]=picked[beat]||{};picked[beat][i]=true;
            btn.classList.add('picked');btn.setAttribute('aria-pressed','true');
            if(ch.item){var el=document.getElementById(ch.item);if(el)el.classList.add('on')}
            if(Object.keys(picked[beat]).length>=b.choices.length){done[beat]=true;setFb(b.tapFb)}
          }
          refreshNav();
        });
        actionsEl.appendChild(btn);
      });
    }
    refreshNav();
  }
  function scrollCard(){document.querySelector('#sim-sabbath .po-card').scrollIntoView({behavior:'auto',block:'start'})}
  nextBtn.addEventListener('click',function(){if(beat<BEATS.length-1){beat++;render();scrollCard()}});
  backBtn.addEventListener('click',function(){if(beat>0){beat--;render();scrollCard()}});
  function restart(){
    beat=0;done=[false,false,false,false,false,false,false,true];picked={};
    ['sbPrep0','sbPrep1','sbPrep2','sbFlame0','sbFlame1','sbGlow0','sbGlow1','sbRest','sbErrand',
     'sbScroll','sbCoins','sbDelight0','sbDelight1','sbDelight2','sbHelp','sbWait']
      .forEach(function(id){document.getElementById(id).classList.remove('on')});
    document.getElementById('sbTools').classList.remove('down');
    document.getElementById('sbGateL').classList.remove('closed-l');
    document.getElementById('sbGateR').classList.remove('closed-r');
    document.getElementById('sbServantStand').classList.add('on');
    document.getElementById('sbPitDonkey').style.opacity='';
    render();scrollCard();
  }
  /* pit donkey hides only visually when helped; restore via class-free opacity in applyFx wrapper */
  var origApply=applyFx;
  applyFx=function(ch){
    origApply(ch);
    if((ch.off||[]).indexOf('sbPitDonkey')>-1)
      document.getElementById('sbPitDonkey').style.opacity='0';
  };
  document.getElementById('sbRestart').addEventListener('click',restart);
  document.getElementById('sbShare').addEventListener('click',function(){
    var btn=this,text=document.getElementById('sbShareLine').textContent;
    function doneMsg(){btn.textContent='Copied — pass it on 🌱';setTimeout(function(){btn.textContent='Share this scene'},2600)}
    function copy(){
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(doneMsg).catch(doneMsg)}
      else{var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();
        try{document.execCommand('copy')}catch(_){}ta.remove();doneMsg()}
    }
    if(navigator.share){navigator.share({text:text}).catch(function(err){if(!err||err.name!=='AbortError')copy()})}
    else copy();
  });
  render();
