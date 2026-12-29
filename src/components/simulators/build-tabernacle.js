(function(){
  "use strict";
  /* ===== Build the tabernacle (chunk 22): cumulative plan + materials carryover ===== */
  function $(id){return document.getElementById(id)}
  var BT=[
   {hour:'the willing offering',kicker:'beat 1 of 10 · give',title:'More than enough.',
    copy:'Moses does not tax Israel for God’s house. He asks: “Let every one whose heart moves him bring the LORD’s contribution” — gold, silver and bronze, acacia wood, fine linen, goat hair, skins, oil and spices. Bezalel and Oholiab, filled with the Spirit of God “with ability and intelligence, with knowledge and all craftsmanship”, will oversee the work. Your household has gold earrings, a silver cup, linen you spun yourself. What will your hand do?',
    ref:'Exodus 35:4–29 · 31:1–11',badge:'',mode:'one',
    hint:'Choose — and watch the materials store. You can change your mind until Next.',
    choices:[
     {label:'Bring it willingly, and then some',sub:'Gold, silver, linen — from a stirred heart',fb:'Morning by morning the people keep coming, until the craftsmen themselves report: “The people bring much more than enough.” Moses has to restrain them from giving more (Exod 36:5–7). The house of God begins as an overflow, not a levy.'},
     {label:'Hold a little back',sub:'Who knows what the wilderness still holds?',fb:'You keep your cup. Yet morning by morning others bring more than enough, until Moses restrains the giving (Exod 36:5–7) — the work was never going to starve. The only question left is what your closed hand missed being part of.'}]},
   {hour:'the courtyard',kicker:'beat 2 of 10 · raise the boundary',title:'A linen wall, one door.',
    copy:'First the boundary: a courtyard 100 cubits long and 50 wide — about 45 by 23 metres — hung with fine twisted linen five cubits high on acacia posts with silver hooks and bronze bases. Not a fortress wall; a curtain. And in the east side, one gate, twenty cubits wide, woven blue and purple and scarlet. Holiness, with a door in it.',
    ref:'Exodus 27:9–19 · 38:9–20',badge:'',mode:'all',
    hint:'Tap each task to raise the courtyard.',
    choices:[
     {label:'Set the posts',sub:'Acacia posts, silver hooks, bronze bases',layer:'bt-posts'},
     {label:'Hang the linen curtains',sub:'Fine twisted linen, five cubits high',layer:'bt-curtains'},
     {label:'Hang the east gate',sub:'Blue, purple, scarlet — the one way in',layer:'bt-gate'}],
    tapFb:'The camp now has a centre, and the centre has an entrance — on the east, toward the sunrise. Everyone may come to the gate; no one wanders in from any side they please.'},
   {hour:'altar and laver',kicker:'beat 3 of 10 · sacrifice and washing',title:'First, the bronze altar.',
    copy:'Inside the gate, the first thing you meet is not gold but bronze: an altar of acacia overlaid with bronze, five cubits square and three high, horns at its corners, fire always burning. Between altar and tent stands the bronze laver — made, Exodus remembers, from the mirrors of the women who served at the entrance — where priests wash hands and feet before they serve, “lest they die”.',
    ref:'Exodus 27:1–8 · 30:17–21 · 38:8',badge:'',mode:'all',
    hint:'Tap each task to set the courtyard furniture.',
    choices:[
     {label:'Set the bronze altar',sub:'5 × 5 × 3 cubits, horns at the corners',layer:'bt-altar'},
     {label:'Set the laver',sub:'Bronze, from the women’s mirrors',layer:'bt-laver'},
     {label:'Wash, before serving',sub:'Hands and feet, every time',layer:'bt-wash'}],
    tapFb:'The way in runs past sacrifice and washing. Before any gold is seen, bronze speaks: approach costs a life, and it begins clean.'},
   {hour:'the tent itself',kicker:'beat 4 of 10 · frames and coverings',title:'Gold inside, skins outside.',
    copy:'Now the tent: acacia frames overlaid with gold, standing in silver sockets — thirty cubits long, ten wide, ten high. Over them, curtains of fine linen in blue, purple and scarlet with cherubim worked in; then goat hair; then rams’ skins dyed red and a weatherproof outer covering. From outside, a weathered tent. From inside, heaven’s colours.',
    ref:'Exodus 26:1–30 · 36:8–38',badge:'',mode:'all',
    hint:'Tap each task to raise the tent.',
    choices:[
     {label:'Raise the gold frames',sub:'Acacia overlaid with gold, silver sockets',layer:'bt-frames'},
     {label:'Spread the cherubim curtains',sub:'Blue, purple, scarlet — heaven inside',layer:'bt-inner'},
     {label:'Cover with goat hair and skins',sub:'Rams’ skins dyed red, weather outside',layer:'bt-outer'}],
    tapFb:'Bezalel’s craftsmen do exactly “according to all that the LORD had commanded Moses” — again and again Exodus repeats it. Beauty here is obedience, measured in cubits.'},
   {hour:'veil and screen',kicker:'beat 5 of 10 · two curtains',title:'Near, and nearer still.',
    copy:'Two curtains divide the tent. At its entrance, a screen of blue, purple and scarlet on gold pillars. Inside, the veil — same colours, cherubim worked in, hung on four pillars — separating the Holy Place from the Most Holy. God will dwell in the midst of His people, and yet a curtain will say: not yet, not casually, not everyone.',
    ref:'Exodus 26:31–37',badge:'',mode:'all',
    hint:'Tap each task to hang the curtains.',
    choices:[
     {label:'Hang the veil',sub:'It separates the Holy from the Most Holy',layer:'bt-veil'},
     {label:'Hang the screen',sub:'The tent’s door, woven in colour',layer:'bt-screen'},
     {label:'Set the gold pillars',sub:'Silver sockets below, gold above',layer:'bt-pillars'}],
    tapFb:'The plan now has depth: camp, courtyard, Holy Place, Most Holy. Each step nearer is narrower — grace and reverence in the same floor plan.'},
   {hour:'the Holy Place',kicker:'beat 6 of 10 · light, bread, prayer',title:'Furnish the Holy Place.',
    copy:'Inside the screen, three pieces of gold. South, the lampstand of pure beaten gold, seven lamps burning through the night. North, the table with twelve loaves — one for each tribe — set fresh every Sabbath. And before the veil, the small gold altar of incense, morning and evening, as the lamps are tended. Light, bread, and rising prayer: the daily furniture of nearness.',
    ref:'Exodus 25:23–40 · 30:1–10 · Leviticus 24:5–9',badge:'',mode:'all',
    hint:'Tap each piece to place it.',
    choices:[
     {label:'Light the seven lamps',sub:'Beaten gold, burning through the night',layer:'bt-lampstand'},
     {label:'Set the twelve loaves',sub:'Bread of the Presence, tribe by tribe',layer:'bt-table'},
     {label:'Kindle the incense',sub:'Morning and evening, before the veil',layer:'bt-incense'}],
    tapFb:'Priests will tend this room every day — lamps, bread, incense — close to God, yet still outside the veil. Nearness, with a boundary still standing.'},
   {hour:'the Most Holy',kicker:'beat 7 of 10 · the ark',title:'Behind the veil.',
    copy:'Behind the veil, one piece only: the ark — acacia overlaid with gold inside and out, two and a half cubits long — and on it the mercy seat of pure gold, cherubim at either end, wings overshadowing, faces turned toward it. Inside, the tablets of the covenant; kept with it, a jar of manna and Aaron’s rod that budded. “There I will meet with you,” God says, “from above the mercy seat, from between the two cherubim.”',
    ref:'Exodus 25:10–22 · 16:33–34 · Numbers 17:10 · Hebrews 9:4',badge:'',mode:'all',
    hint:'Tap each task to place what the veil guards.',
    choices:[
     {label:'Place the ark',sub:'Gold inside and out, poles in their rings',layer:'bt-ark'},
     {label:'Set the mercy seat',sub:'Cherubim overshadowing, faces bowed',layer:'bt-mercy'},
     {label:'Keep the witnesses',sub:'Tablets, manna, Aaron’s rod',layer:'bt-contents'}],
    tapFb:'Law, provision, and a dead stick that flowered — kept under mercy. The holiest place in Israel is not a throne room of power but a box of witnesses, covered by atonement.'},
   {hour:'who may stand where',kicker:'beat 8 of 10 · access',title:'Try each doorway.',
    copy:'The building is up; now feel its boundaries. Tap each person and watch where they may stand. An Israelite brings an offering into the courtyard. A priest serves daily in the Holy Place. The high priest alone passes the veil — once a year, with blood and incense, on the Day of Atonement. Try all three before you go on.',
    ref:'Numbers 18:1–7 · Leviticus 16:2, 34 · Hebrews 9:6–7',badge:'',mode:'one',
    hint:'Tap each person — the zones answer. Next locks in the last one you tried.',
    choices:[
     {label:'An Israelite with an offering',sub:'Through the east gate, to the altar',fb:'The courtyard is yours: bring the offering, lay your hand on its head, watch the priest offer it. But the tent itself is not yours to enter — Levites guard it, “that there may be no wrath on the congregation” (Num 18:5).'},
     {label:'A priest on duty',sub:'Lamps, bread and incense, every day',fb:'Courtyard and Holy Place are yours: trim the seven lamps, set the twelve loaves, burn incense morning and evening. But the veil is your boundary — daily nearness stops at the curtain.'},
     {label:'The high priest, once a year',sub:'Behind the veil, with blood',fb:'Once a year, on the Day of Atonement, Aaron alone enters the Most Holy — with incense clouding the mercy seat and blood sprinkled on it (Lev 16). “Not at any time” (Lev 16:2): even he may not come casually.'}]},
   {hour:'consecration',kicker:'beat 9 of 10 · set apart',title:'Anoint, wash, clothe.',
    copy:'Built is not yet holy. Moses anoints the tabernacle and everything in it, the altar and the laver. Aaron and his sons are washed at the entrance and clothed — tunic, robe, ephod, breastpiece with twelve stones over the heart, turban with its gold plate: “Holy to the LORD.” Then ordination offerings, and seven days of it. The builders step back; the priests step in.',
    ref:'Exodus 40:9–15 · 28:1–43 · Leviticus 8',badge:'',mode:'all',
    hint:'Tap each task to consecrate.',
    choices:[
     {label:'Anoint the tabernacle',sub:'Tent, furniture, altar, laver — all of it',layer:'bt-anoint'},
     {label:'Wash and clothe the priests',sub:'Twelve stones over Aaron’s heart',layer:'bt-priests'},
     {label:'Offer the ordination offerings',sub:'Seven days to make priests',layer:'bt-ordain'}],
    tapFb:'Everything is in place, everyone in their garments, every vessel anointed. The work is finished — and now the builders discover the house was never really theirs to fill.'},
   {hour:'the glory',kicker:'beat 10 of 10 · stand back',title:'The cloud fills the house.',
    copy:'“So Moses finished the work.” And then the tent does what no craftsman could make it do: the cloud covers the tent of meeting, and the glory of the LORD fills the tabernacle. Moses — who spoke with God on the mountain — cannot enter. The willing offerings, the gold, the linen, the boundaries: all of it was for this. God has moved into the camp.',
    ref:'Exodus 40:33–38',badge:'',mode:'one',
    hint:'Your move — tap it, then Finish.',
    choices:[
     {label:'Finish the work, and stand back',sub:'“So Moses finished the work”',fb:'“And Moses was not able to enter the tent of meeting because the cloud settled on it, and the glory of the LORD filled the tabernacle” (Exod 40:35). From now on the cloud is Israel’s compass: when it lifts, they journey; when it settles, they camp — by day cloud, by night fire, “in the sight of all the house of Israel” (40:36–38).'}]}
  ];
  var MATS=[
   {key:'gold',name:'Gold',use:'ark, mercy seat, lampstand, overlays'},
   {key:'silver',name:'Silver',use:'sockets under the frames, hooks'},
   {key:'bronze',name:'Bronze',use:'altar, laver, courtyard bases'},
   {key:'acacia',name:'Acacia',use:'frames, altar, ark, poles'},
   {key:'linen',name:'Linen',use:'curtains, veil, screen, garments'}];
  var BASE={generous:[100,96,94,95,98],held:[66,62,68,64,60],none:[82,80,82,80,82]};
  var DRAW=[1,.94,.86,.78,.70,.60,.50,.46,.42,.40];
  var STAGE=['gathered by willing hearts','posts, hooks and hangings at work','bronze placed in the courtyard',
    'frames raised, coverings spread','veil and screen woven in','gold furniture placed and lit',
    'the ark set behind the veil','store quiet — boundaries now matter','oil and garments consecrate it all',
    'work finished; the surplus restrained'];
  var ACCESS=[
   'Courtyard ✓ — bring your offering to the altar. Holy Place ✕ · Most Holy ✕ — the tent is guarded for you, not against you.',
   'Courtyard ✓ · Holy Place ✓ — lamps, bread, incense daily. Most Holy ✕ — the veil is your boundary, every ordinary day.',
   'Courtyard ✓ · Holy Place ✓ · Most Holy ✓ — but only once a year, on the Day of Atonement, with blood and a cloud of incense. “Not at any time.”'];
  var FIGPOS=[[322,150],[162,150],[94,150]];
  var step=0, ending=false, picked={};
  var svg=$('btSvg'), dots=$('btDots').children;
  function giveKey(){return picked[0]===0?'generous':picked[0]===1?'held':'none'}
  function doneBeat(i){
    var b=BT[i];
    if(b.mode==='one')return picked[i]!==undefined;
    return picked[i]&&Object.keys(picked[i]).length>=b.choices.length;
  }
  function layerOn(beatIdx,taskIdx){
    if(ending||step>beatIdx)return true;
    if(step<beatIdx)return false;
    if(BT[beatIdx].mode==='one')return picked[beatIdx]!==undefined;
    return !!(picked[beatIdx]&&picked[beatIdx][taskIdx]);
  }
  function renderLayers(){
    BT.forEach(function(b,bi){
      b.choices.forEach(function(ch,ci){
        if(ch.layer){var el=$(ch.layer);if(el)el.classList.toggle('on',layerOn(bi,ci));}
      });
    });
    $('bt-cloud').classList.toggle('on',ending||(step===9&&picked[9]!==undefined));
    /* access zones, beat 8 only */
    var showAccess=!ending&&step===7, role=picked[7];
    var zones=[$('btZoneCourt'),$('btZoneHoly'),$('btZoneMost')];
    var marks=[$('btAccCourt'),$('btAccHoly'),$('btAccMost')];
    zones.forEach(function(z,zi){
      z.className.baseVal='bt-zone'+(showAccess&&role!==undefined?(zi<=role?' allowed':' barred'):'');
      marks[zi].classList.toggle('on',showAccess&&role!==undefined&&zi<=role);
    });
    $('btBarHoly').classList.toggle('on',showAccess&&role===0);
    $('btBarMost').classList.toggle('on',showAccess&&role!==undefined&&role<2);
    var fig=$('btFigure');
    fig.classList.toggle('on',showAccess&&role!==undefined);
    if(role!==undefined)fig.setAttribute('transform','translate('+FIGPOS[role][0]+' '+FIGPOS[role][1]+')');
    $('btAccess').hidden=!showAccess;
    if(showAccess)$('btAccessText').innerHTML=window.mustardExplain(role===undefined?
      'Tap a person below. Green is where they may stand; the dashed red is where they may not.':
      ACCESS[role]);
  }
  function renderMats(){
    var base=BASE[giveKey()], draw=ending?.38:DRAW[step];
    $('btMats').innerHTML=MATS.map(function(m,i){
      var pct=Math.round(base[i]*draw);
      return '<div class="bt-mat '+m.key+'"><h3>'+m.name+'<span>'+pct+'% in store</span></h3>'
        +'<div class="bar"><div class="fill" style="width:'+pct+'%"></div></div><p>'+m.use+'</p></div>';
    }).join('');
    var g=giveKey();
    $('btMatNote').innerHTML=window.mustardExplain((ending?'The store still holds a surplus — the people had to be restrained from giving more (Exod 36:6–7). ':
      STAGE[step].charAt(0).toUpperCase()+STAGE[step].slice(1)+'. ')
      +(g==='generous'?'Your household gave willingly, and the store overflows.':
        g==='held'?'Your household held back; the people’s morning offerings still overflowed the store.':
        'Waiting on willing hearts — your beat-1 choice sets this store.'));
  }
  function scrollCard(){document.querySelector('#sim-build-tabernacle .po-card').scrollIntoView({behavior:'auto',block:'start'})}
  function render(){
    var b=BT[step];
    svg.setAttribute('data-beat',String(ending?10:step+1));
    svg.setAttribute('data-give',giveKey()==='none'?'':giveKey());
    for(var i=0;i<dots.length;i++)dots[i].className=(ending||i<=step)?'on':'';
    if(ending){
      $('btHour').textContent='the glory fills the house';
      $('btKicker').textContent='built · Exodus 40';
      $('btTitle').textContent='God has moved into the camp.';
      $('btCopy').innerHTML=window.mustardExplain((giveKey()==='generous'
        ?'You gave willingly, and then had to be restrained from giving more. '
        :'You held a little back, and watched a house rise anyway on other people’s willing hearts. ')
        +'Courtyard, altar, veil, ark — every cubit placed, every boundary felt — and the last word belongs neither to Bezalel’s skill nor to your offering, but to the cloud: the glory of the LORD, dwelling in the midst of His people.');
      $('btRef').textContent='Exodus 40:34–38';
      $('btBadge').hidden=true;
      $('btActions').innerHTML='';
      $('btFeedback').hidden=true;
      $('btShareLine').textContent='I built the tabernacle — willing offerings, courtyard to Most Holy, who may stand where — until the cloud filled it and Moses stood outside. “The Word became flesh and tabernacled among us.” (Exod 40:34; John 1:14) — mustard.';
    }else{
      $('btHour').textContent=b.hour;
      $('btKicker').textContent=b.kicker;
      $('btTitle').textContent=b.title;
      $('btCopy').innerHTML=window.mustardExplain(b.copy);
      $('btRef').textContent=b.ref;
      if(b.badge){$('btBadge').textContent=b.badge;$('btBadge').hidden=false}else{$('btBadge').hidden=true}
      var actions=$('btActions');actions.innerHTML='';
      b.choices.forEach(function(ch,ci){
        var btn=document.createElement('button');btn.type='button';
        var isPicked=b.mode==='one'?picked[step]===ci:!!(picked[step]&&picked[step][ci]);
        btn.className='po-choice '+(b.mode==='one'?'is-one':'is-all')+(isPicked?' picked':'');
        btn.innerHTML=ch.label+(ch.sub?'<small>'+ch.sub+'</small>':'');
        btn.setAttribute('aria-pressed',isPicked?'true':'false');
        btn.addEventListener('click',function(){
          if(b.mode==='one'){picked[step]=ci}
          else{picked[step]=picked[step]||{};picked[step][ci]=true}
          render();
        });
        actions.appendChild(btn);
      });
      var fb=$('btFeedback');
      if(doneBeat(step)){
        fb.innerHTML=window.mustardExplain(b.mode==='one'?b.choices[picked[step]].fb:b.tapFb);
        fb.hidden=false;
      }else fb.hidden=true;
    }
    renderLayers();renderMats();
    $('btClose').hidden=!ending;
    $('btNav').hidden=ending;
    $('btBack').disabled=step===0;
    $('btNext').disabled=!ending&&!doneBeat(step);
    $('btNext').textContent=step===9?'Finish →':'Next →';
    $('btHint').textContent=ending?'The cloud settles. When it lifts, Israel journeys.':
      !doneBeat(step)?b.hint:
      b.mode==='one'?'You can change your mind — Next locks it in. The readout follows your final choice.':
      'Built. Next when you are ready — Back returns here with your work standing.';
  }
  $('btNext').addEventListener('click',function(){
    if(step<9){step++;render();scrollCard()}
    else{ending=true;render();scrollCard()}
  });
  $('btBack').addEventListener('click',function(){if(step>0){step--;render();scrollCard()}});
  $('btRestart').addEventListener('click',function(){step=0;ending=false;picked={};render();scrollCard()});
  $('btShare').addEventListener('click',function(){
    var btn=this,text=$('btShareLine').textContent;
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
})();
