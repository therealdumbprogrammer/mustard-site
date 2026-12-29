  var BEATS=[
    {hour:'the 10th day',kicker:'beat 1 of 8 · choose',title:'Choose the lamb.',
     copy:'Four days before the night itself, each household takes a lamb — a year old, without blemish — and keeps it close, where everyone can see it. If a household is too small, neighbours share one; nobody is left out for being few.',
     ref:'Exodus 12:3–6',hint:'Choose one to continue.',
     choices:[
       {label:'The best lamb you have',sub:'Whole, unblemished — costly, and meant to be',fb:'Yes. “Your lamb shall be without blemish” (Exod 12:5). The best, not the leftover — because this night is about rescue, and rescue is not done cheaply.',ring:'ringBest'},
       {label:'A cheaper lamb, slightly flawed',sub:'Save the good one for market',fb:'A gentle correction: Exodus asks for a lamb “without blemish” (12:5). It is tempting to give God the spare — this feast begins by refusing that instinct. The best lamb it is.',ring:'ringBest'}]},
    {hour:'the search',kicker:'beat 2 of 8 · sweep',title:'Sweep out the leaven.',
     copy:'For seven days there will be no leaven in the house. So you search — corners, shelves, the jar by the door. Leaven puffs up quietly and spreads through everything; Israel is leaving the old life behind, crumbs and all.',
     ref:'Exodus 12:15, 19',hint:'Tap all four corners of the house.',
     taps:[{x:23,y:31,label:'Sweep the top-left corner'},{x:77,y:31,label:'Sweep the top-right corner'},
           {x:23,y:72,label:'Sweep the bottom-left corner'},{x:77,y:72,label:'Sweep the bottom-right corner'}],
     tapFb:'Clean. Nothing hidden, nothing kept back “just in case”. A house ready to leave Egypt does not pack Egypt with it.'},
    {hour:'twilight · the 14th',kicker:'beat 3 of 8 · twilight',title:'Twilight falls.',
     copy:'At twilight the lamb is slaughtered — quietly, at home, by the whole assembly of households at the same hour. We will not dwell on it. A life is given, and a household will be spared because of it. The sky does the talking.',
     ref:'Exodus 12:6',hint:'Sit with the dusk a moment, then continue.',
     fb:'“The whole assembly… shall kill their lambs at twilight.” Every home, the same hour, the same trust.'},
    {hour:'the marking',kicker:'beat 4 of 8 · mark',title:'Mark the door.',
     copy:'A bunch of hyssop, dipped in the lamb’s blood, touched to the two doorposts and the lintel above. Not a charm — a sign, given by God himself: “When I see the blood, I will pass over you.”',
     ref:'Exodus 12:7, 13, 22',hint:'Tap the two doorposts and the lintel.',
     taps:[{x:36.5,y:52,label:'Mark the left doorpost'},{x:63.5,y:52,label:'Mark the right doorpost'},
           {x:50,y:23,label:'Mark the lintel above the door'}],
     tapFb:'Marked. From the street it looks like almost nothing. From inside, it is everything: this house is under the sign.'},
    {hour:'the meal',kicker:'beat 5 of 8 · set the table',title:'Roast, bitter, unleavened.',
     copy:'The lamb is roasted whole — head, legs, everything; nothing boiled, nothing raw, nothing left until morning. With it: bitter herbs, to taste slavery honestly, and unleavened bread, because there was no time to wait for dough to rise.',
     ref:'Exodus 12:8–10',hint:'Tap each dish to set it on the table.',
     choices:[
       {label:'The lamb, roasted whole',sub:'Nothing held back, nothing left over',item:'item0'},
       {label:'Bitter herbs',sub:'So the memory stays honest',item:'item1'},
       {label:'Unleavened bread',sub:'Bread made in a hurry, for a people leaving',item:'item2'}],
     tapFb:'The table is set — and every taste tells the story. Bitter, hurried, and provided for.'},
    {hour:'ready to leave',kicker:'beat 6 of 8 · dress for the road',title:'Eat in haste.',
     copy:'This is no lingering banquet. Cloak tucked into the belt, sandals on your feet, staff in your hand — you eat like people who could be called out of the door at any moment. Freedom, eaten standing up.',
     ref:'Exodus 12:11',hint:'Tap each one to get ready.',
     choices:[
       {label:'Cloak tucked into your belt',sub:'“With your belt fastened”',item:'ready0'},
       {label:'Sandals on your feet',sub:'Ready for the road, tonight',item:'ready1'},
       {label:'Staff in your hand',sub:'A traveller’s grip, not a settler’s',item:'ready2'}],
     tapFb:'Ready. Generations of slavery, and tonight you eat dressed for departure.'},
    {hour:'midnight',kicker:'beat 7 of 8 · midnight',title:'The quiet street.',
     copy:'At midnight, judgement falls on Egypt — and there is grief in unmarked houses, a great cry in the land. We say that plainly, once, and do not make a spectacle of it. Behind marked doors, Israel waits in the quiet, spared — not because they were better, but because they were under the sign.',
     ref:'Exodus 12:29–30',hint:'Wait quietly, then continue.',
     fb:'“There was not a house where someone was not dead” — and not a marked house that was touched. Both are in the text. Both are remembered.'},
    {hour:'dawn',kicker:'beat 8 of 8 · dawn',title:'Out, into the morning.',
     copy:'Before the dough can rise, you are on the road — bowls of unleavened dough carried on shoulders, Egyptians urging you to go, even giving silver and gold for the journey. Four hundred and thirty years end in a single night. The road ahead is long, but it begins free.',
     ref:'Exodus 12:34–42',hint:'',fb:'“It was a night of watching by the LORD, to bring them out of the land of Egypt” (Exod 12:42).'}
  ];

  var beat=0, done=[false,false,true,false,false,false,true,true], picked={};
  var svg=document.getElementById('poSvg');
  var tapsEl=document.getElementById('poTaps'), actionsEl=document.getElementById('poActions');
  var fbEl=document.getElementById('poFeedback'), nextBtn=document.getElementById('poNext'),
      backBtn=document.getElementById('poBack'), hintEl=document.getElementById('poHint');
  var dots=document.getElementById('poDots').children;

  function setFb(text){ if(text){fbEl.innerHTML=window.mustardExplain(text);fbEl.hidden=false}else{fbEl.hidden=true;fbEl.textContent=''} }
  function refreshNav(){
    backBtn.disabled=beat===0;
    nextBtn.disabled=!done[beat];
    nextBtn.textContent=beat===BEATS.length-2?'Dawn →':'Next →';
    document.getElementById('poNav').hidden=beat===BEATS.length-1;
    document.getElementById('poClose').hidden=beat!==BEATS.length-1;
    hintEl.textContent=(done[beat]&&beat===0)?'You can change your mind \u2014 Next locks it in.':(done[beat]?'':(BEATS[beat].hint||''));
    for(var i=0;i<dots.length;i++) dots[i].className=i<=beat?'on':'';
  }
  function render(){
    var b=BEATS[beat];
    svg.setAttribute('data-beat',String(beat+1));
    document.getElementById('poHour').textContent=b.hour;
    document.getElementById('poKicker').textContent=b.kicker;
    document.getElementById('poTitle').textContent=b.title;
    document.getElementById('poCopy').innerHTML=window.mustardExplain(b.copy);
    document.getElementById('poRef').textContent=b.ref;
    tapsEl.innerHTML=''; actionsEl.innerHTML='';
    var poChosen=picked[beat]?Object.keys(picked[beat])[0]:undefined;
    if(beat===0&&done[beat]&&poChosen!==undefined)setFb(b.choices[poChosen].fb);
    else setFb(done[beat]&&b.fb?b.fb:(done[beat]&&b.tapFb?b.tapFb:''));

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
          if(beat===1){var c=document.getElementById('crumb'+i);if(c)c.classList.add('gone')}
          if(beat===3){var m=document.getElementById('mark'+i);if(m)m.classList.add('on')}
          if(Object.keys(picked[beat]).length>=b.taps.length){done[beat]=true;setFb(b.tapFb)}
          refreshNav();
        });
        tapsEl.appendChild(btn);
      });
    }
    if(b.choices){
      var chosen=picked[beat]||{};
      b.choices.forEach(function(ch,i){
        var btn=document.createElement('button');
        btn.type='button';btn.className='po-choice '+(beat===0?'is-one':'is-all')+(chosen[i]?' picked':'');
        btn.innerHTML=ch.label+(ch.sub?'<small>'+ch.sub+'</small>':'');
        btn.setAttribute('aria-pressed',chosen[i]?'true':'false');
        btn.addEventListener('click',function(){
          if(beat===0){
            /* a choice, not a tap-task: stays open and changeable until Next */
            picked[beat]={};picked[beat][i]=true;
            actionsEl.querySelectorAll('.po-choice').forEach(function(x,j){
              x.classList.toggle('picked',j===i);
              x.setAttribute('aria-pressed',j===i?'true':'false');
              var other=b.choices[j];
              if(other.ring&&other.ring!==ch.ring){
                var or=document.getElementById(other.ring);if(or)or.classList.remove('on');
              }
            });
            if(ch.ring){var r=document.getElementById(ch.ring);if(r)r.classList.add('on')}
            done[beat]=true;setFb(ch.fb);
          }else{
            picked[beat]=picked[beat]||{};picked[beat][i]=true;
            btn.classList.add('picked');btn.setAttribute('aria-pressed','true');
            if(ch.item){var el=document.getElementById(ch.item);if(el)el.classList.add('on')}
            if(Object.keys(picked[beat]).length>=b.choices.length){
              done[beat]=true;setFb(b.tapFb);
            }
          }
          refreshNav();
        });
        actionsEl.appendChild(btn);
      });
    }
    refreshNav();
  }
  nextBtn.addEventListener('click',function(){
    if(beat<BEATS.length-1){beat++;render();
      document.querySelector('#sim-passover .po-card').scrollIntoView({behavior:'auto',block:'start'})}
  });
  backBtn.addEventListener('click',function(){
    if(beat>0){beat--;render();
      document.querySelector('#sim-passover .po-card').scrollIntoView({behavior:'auto',block:'start'})}
  });
  function restart(){
    beat=0;done=[false,false,true,false,false,false,true,true];picked={};
    ['crumb0','crumb1','crumb2','crumb3'].forEach(function(id){document.getElementById(id).classList.remove('gone')});
    ['mark0','mark1','mark2','item0','item1','item2','ready0','ready1','ready2','ringBest','ringFlawed']
      .forEach(function(id){document.getElementById(id).classList.remove('on')});
    render();
    document.querySelector('#sim-passover .po-card').scrollIntoView({behavior:'auto',block:'start'});
  }
  document.getElementById('poRestart').addEventListener('click',restart);
  document.getElementById('poShare').addEventListener('click',function(){
    var btn=this,text=document.getElementById('poShareLine').textContent;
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
