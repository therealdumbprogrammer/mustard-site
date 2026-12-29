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

/* ===== Jesus' final week: witness only, nothing to win ===== */
var FW=[
 {kicker:'Sunday · the entry',title:'Branches on the road.',sky:'#f7e9c4',sun:[300,54],scene:'palms',
  copy:'A colt, cloaks on the road, branches cut from the fields, and a crowd shouting a psalm at a king on a donkey: “Hosanna! Blessed is he who comes in the name of the LORD!” Zechariah had pictured this king — righteous, humble, mounted on a colt. Jerusalem is stirred, asking, “Who is this?”',
  ref:'Matthew 21:1–11 · Zechariah 9:9',badge:'Harmony note · days approximate; accounts differ in order',
  choices:[
   {t:'Stand among the crowd, branch in hand',s:'Shouting the psalm with everyone else',tag:'stood among the crowd, branch in hand',witness:'Hosanna shouted at a king on a colt',
    fb:'Your voice is one of hundreds. Whatever this king is coming to do, you are on record welcoming Him. The week will ask what you meant by it.'},
   {t:'Stand by the road, watching the children',s:'They have learned the shout already',tag:'stood by the road, watching the children shout',witness:'children who learned “Hosanna” first',
    fb:'The children shout it loudest and mean it simplest. Later, in the temple, their voices will annoy the powerful — and Jesus will defend them.'},
   {t:'Walk near the disciples',s:'Close enough to see His face',tag:'walked near the disciples',witness:'the King’s face, set toward the city',
    fb:'From here you can see He is not performing triumph. He weeps over the city even as it cheers Him (Luke 19:41). The week begins with tears inside the shouting.'}]},
 {kicker:'Monday–Tuesday · the temple',title:'A house of prayer.',sky:'#f7e9c4',sun:[260,48],scene:'cleanse',
  copy:'In the courts He overturns the money-changers’ tables and drives out the sellers: “My house shall be called a house of prayer, but you make it a den of robbers.” Then — in the cleared space — the blind and the lame come to Him and are healed, children cry “Hosanna to the Son of David”, and the leaders demand to know by what authority He does these things.',
  ref:'Matthew 21:12–17, 23 · Isaiah 56:7',badge:'Harmony note · John places a cleansing early; the Synoptics, this week',
  choices:[
   {t:'Notice the overturned tables',s:'Coins scattered, doves fluttering loose',tag:'noticed the overturned tables',witness:'a house of prayer, cleared by force of love',
    fb:'It is not a tantrum; it is a prophet’s acted parable. The Court of the Gentiles — the one place the nations could pray — had been filled with commerce. He clears room for prayer.'},
   {t:'Notice who comes into the cleared space',s:'The blind, the lame, the children',tag:'noticed who came into the cleared space',witness:'the blind and lame healed where tables had stood',
    fb:'The first thing that fills the cleared court is not quiet — it is healing and children’s praise. That is what the house was for.'},
   {t:'Notice the leaders’ question',s:'“By what authority?” — asked, not answered',tag:'noticed the leaders’ question',witness:'authority questioned, and a parable for an answer',
    fb:'He answers with a question about John’s baptism, and then with parables they understand perfectly — and resent. The week’s end is being decided in conversations like this.'}]},
 {kicker:'Tuesday · the treasury and the Mount',title:'Two small coins, and “watch”.',sky:'#f2ddae',sun:[300,96],scene:'mite',
  copy:'Opposite the treasury, He sits and watches the crowd put in money. The rich put in large sums. A poor widow puts in two small copper coins — everything she has to live on — and He calls the disciples over: she has put in more than all. Later, on the Mount of Olives, He speaks of the temple’s fall and the end of the age, and the word that carries the whole discourse is “watch”.',
  ref:'Mark 12:41–44 · Matthew 24–25',badge:'',
  choices:[
   {t:'Sit opposite the treasury, beside Him',s:'Watch the givers come and go',tag:'sat opposite the treasury',witness:'a widow’s two coins, weighed as more than all',
    fb:'Heaven’s arithmetic is not the treasury’s. She gave out of poverty, all she had — and He made sure the disciples, and now you, would never unsee it.'},
   {t:'Follow to the Mount of Olives',s:'Sit where the temple fills the view, and listen',tag:'followed to the Mount of Olives to listen',witness:'“Watch” — spoken over the city at evening',
    fb:'Stones that look eternal will fall; a fig tree, ten virgins, talents, sheep and goats. The teaching is long, and its heartbeat is simple: stay awake, be ready, do the mercy in front of you.'}]},
 {kicker:'Thursday evening · the supper',title:'Bread, a cup, washed feet.',sky:'#e8cf9e',sun:[120,170],scene:'supper',chunk:['passover-night','Passover night'],
  copy:'Passover, in an upper room. He takes bread, gives thanks, breaks it: “This is my body, which is given for you. Do this in remembrance of me.” And the cup: “This cup is the new covenant in my blood.” John remembers another moment at the same table — a towel, a basin, and the Lord of all washing His disciples’ feet, even the feet of the one who would betray Him.',
  ref:'Luke 22:14–20 · John 13:1–17',badge:'Harmony note · John’s footwashing and the Synoptics’ supper, one evening',
  choices:[
   {t:'Notice the bread, broken',s:'Given, not taken; broken, not kept',tag:'noticed the bread, broken and given',witness:'“This is my body, given for you”',
    fb:'Every Passover remembered a lamb and a rescue. This bread re-reads the feast around a person. The church has broken it ever since, in remembrance.'},
   {t:'Notice the cup',s:'“The new covenant in my blood”',tag:'noticed the cup of the new covenant',witness:'a covenant sealed not with a lamb’s blood, but His',
    fb:'Jeremiah promised a new covenant with forgiveness at its centre. At this table, Jesus says it is arriving — through His own blood, poured out for many.'},
   {t:'Notice the towel and the basin',s:'The Lord, kneeling at dirty feet',tag:'noticed the towel and the basin',witness:'the Lord of all, washing feet',
    fb:'“If I then, your Lord and Teacher, have washed your feet, you also ought to wash one another’s feet.” Greatness, redefined at floor level, the night before the cross.'}]},
 {kicker:'Thursday night · Gethsemane',title:'“Watch and pray.”',sky:'#33414e',sun:[0,0],scene:'garden',
  copy:'Across the Kidron, an olive garden. “My soul is very sorrowful, even to death; remain here, and watch with me.” He goes a little further, falls on His face, and prays the prayer no one should rush past: “My Father, if it be possible, let this cup pass from me; nevertheless, not as I will, but as you will.” Three times He returns to friends who cannot stay awake.',
  ref:'Matthew 26:36–46 · Luke 22:39–46',badge:'',
  choices:[
   {t:'Stay near, and try to watch',s:'Eyes heavy; the spirit willing',tag:'stayed near in the garden, trying to watch',witness:'“Not as I will, but as you will”',
    fb:'You hear the prayer in fragments between sleeps, like the three did. He does not scold you awake so much as grieve that you could not watch one hour. Grace, even here, is gentle.'},
   {t:'Watch from a distance, among the trees',s:'Close enough to hear, too far to help',tag:'watched from among the olive trees',witness:'sorrow, prayed through to surrender',
    fb:'From the trees you see what the sleepers missed: anguish, an angel strengthening Him in Luke’s telling, and a Man rising from prayer ready. The battle of the week was won on its knees.'}]},
 {kicker:'Thursday night–Friday morning · arrest and trials',title:'Led away in the dark.',sky:'#2e3a4a',sun:[0,0],scene:'courtyard',
  copy:'Torches in the garden, a kiss, swords put away at His word, and He is led to the high priest’s house. Inside: false witnesses, silence, and at last the confession that seals it — “You have said so.” Outside, in the courtyard, Peter warms himself at a fire and denies Him three times before the rooster crows. Morning brings Pilate, a crowd choosing Barabbas, and a governor washing his hands.',
  ref:'Matthew 26:47–27:26 · John 18–19',badge:'Told soberly · the Gospels differ in trial details; the outcome is one',
  choices:[
   {t:'Follow at a distance, like Peter',s:'Into the courtyard, near the fire',tag:'followed at a distance, into the courtyard',witness:'a rooster crowing, and a look that broke Peter’s heart',
    fb:'You hear the denials and see Him turn and look. Peter weeps bitterly — and it is not the end of Peter. The week holds failure and restoration in the same pair of hands.'},
   {t:'Wait with the women, outside',s:'No fire, no questions; just staying',tag:'waited outside with the women',witness:'faithfulness that simply stayed',
    fb:'The women who followed from Galilee do not run. In a night of flight and denial, staying nearby is its own witness — and they will be the first at the tomb.'},
   {t:'Stand in the crowd before Pilate',s:'Hear the choice offered, and made',tag:'stood in the crowd before Pilate',witness:'Barabbas released; the Innocent condemned',
    fb:'A murderer walks free and the Author of life is condemned. The exchange is the gospel in miniature, and it is still hard to hear shouted.'}]},
 {kicker:'Friday · the cross',title:'Darkness at noon.',sky:'#3a3a42',sun:[0,0],scene:'cross',
  copy:'Golgotha. We will not linger over the mechanics of crucifixion; the Gospels themselves are restrained. What they record is this: darkness over the land from noon until three, a prayer for His executioners, a promise to a dying thief, care for His mother, a cry of forsakenness, and at last, “It is finished.” In the temple, the veil tears from top to bottom. A centurion, watching, says what the week has been asking: “Truly this was the Son of God.”',
  ref:'Matthew 27:32–54 · John 19:16–30',badge:'Restrained by design · no spectacle',
  choices:[
   {t:'Stand with the women and John, near',s:'Close enough to hear Him speak',tag:'stood near the cross, with the women and John',witness:'“It is finished” — and a mother entrusted to a friend',
    fb:'Even dying, He is arranging care for His mother. Love does not stop being practical at the cross. Neither does it stop being finished: the work is complete, not interrupted.'},
   {t:'Watch from a distance, with the crowds',s:'Too far for words; near enough for darkness',tag:'watched from a distance, under the darkness',witness:'darkness at noon, and the veil torn in the temple',
    fb:'Three hours of darkness at midday. Somewhere across the city, a curtain no hands could tear splits from top to bottom — God’s side first. Access, opened from above.'},
   {t:'Stand where the centurion stands',s:'A soldier, watching how He dies',tag:'stood where the centurion stood',witness:'“Truly this was the Son of God”',
    fb:'He had seen men die before. It was the manner of this death — the prayers, the forgiveness, the loud cry, the yielded spirit — that undid him. Witness begins in unlikely uniforms.'}]},
 {kicker:'Saturday · the silence',title:'The sealed stone, the kept Sabbath.',sky:'#8a94a0',sun:[200,80],scene:'tomb',
  copy:'Joseph of Arimathea lays the body in his own new tomb and rolls a great stone to the entrance. The women see where He is laid, go home, prepare spices — and rest on the Sabbath according to the commandment. The chief priests, remembering His words about rising, ask Pilate for a guard and a seal. Heaven, for one whole day, says nothing at all.',
  ref:'Matthew 27:57–66 · Luke 23:50–56',badge:'',
  choices:[
   {t:'Rest at home, as the women rested',s:'Spices prepared; hands folded; grief kept',tag:'rested on the Sabbath, spices prepared',witness:'a silent Saturday, kept as commanded',
    fb:'Obedience in the dark: they rested, not because they understood, but because the commandment said rest. Some Saturdays, faithfulness is simply not running.'},
   {t:'Sit near the garden, outside the seal',s:'Watching a stone that does not move',tag:'sat near the garden, watching the sealed stone',witness:'a guard, a seal — and a promise no one dared repeat',
    fb:'Soldiers guard a dead man against resurrection, which tells you His enemies remembered His words better than His friends dared to. The stone does not move. Yet.'}]},
 {kicker:'Sunday dawn · the empty tomb',title:'“He is not here.”',sky:'#f7e0ae',sun:[90,120],scene:'dawn',
  copy:'Before the sun is properly up, the women come with spices and find the stone rolled away, the tomb empty, and a message: “He is not here, for he has risen, as he said. Come, see the place where he lay. Then go quickly and tell his disciples.” Mary Magdalene, weeping in the garden, hears her name spoken by the One she mistook for the gardener — and runs.',
  ref:'Matthew 28:1–10 · John 20:1–18',badge:'Harmony note · the women, the angels and the appearances, told four ways',
  choices:[
   {t:'Go with the women at dawn',s:'Spices in hand, expecting a body',tag:'went with the women at dawn',witness:'an empty tomb, and “He has risen, as he said”',
    fb:'You came to anoint a corpse and were sent as a messenger. The first preachers of the resurrection were women carrying spices — heaven has always chosen its witnesses without consulting the powerful.'},
   {t:'Run with Peter and John',s:'Out of breath, stooping at the entrance',tag:'ran to the tomb with Peter and John',witness:'linen cloths lying there, and belief dawning',
    fb:'John stoops, sees the linen cloths, and believes — before he understands. Peter goes in and marvels. Faith and bewilderment share the same doorway this morning.'},
   {t:'Stay in the garden with Mary',s:'Weeping, until your name is spoken',tag:'stayed in the garden with Mary',witness:'“Mary.” — and “I have seen the Lord”',
    fb:'She supposed Him to be the gardener, until one word undid her grief: her name. The risen Christ is not recognised by argument first, but by being known.'}]}
];
function jwSceneHTML(key){
  var s='<g class="jw-in">';
  if(key==='palms')s+=road()+city()
    +'<g transform="translate(196 196)"><ellipse cx="0" cy="0" rx="34" ry="20" fill="#a98a5a"/><circle cx="36" cy="-14" r="12" fill="#a98a5a"/><path d="M28 -24 l-4 -18 M40 -25 l5 -18" stroke="#8a6b48" stroke-width="6" stroke-linecap="round"/><path d="M-20 16 v22 M18 16 v22" stroke="#8a6b48" stroke-width="7" stroke-linecap="round"/></g>'
    +person(196,168,'#fbf6e9',.92)
    +'<g stroke="#5d8260" stroke-width="6" stroke-linecap="round"><path d="M70 238 q-6 -34 -26 -48 M96 240 q2 -36 -12 -56 M300 240 q6 -34 26 -48 M326 238 q-2 -36 12 -56"/></g>'
    +person(96,224,'#c96a55',.85)+person(310,224,'#3a5a8a',.85);
  else if(key==='cleanse')s+=temple(104,44,192)
    +'<g transform="rotate(-14 140 214)"><rect x="104" y="204" width="72" height="12" rx="5" fill="#8a6b48"/><path d="M116 216 v26 M164 216 v26" stroke="#6b4f31" stroke-width="8" stroke-linecap="round"/></g>'
    +coins(196,232)+dove(258,178)+person(322,216,'#fbf6e9',.95);
  else if(key==='mite')s+=temple(118,40,170)
    +'<path d="M168 236 v-44 h64 v44 Z" fill="#c9a86a"/><path d="M188 192 h24" stroke="#5d4429" stroke-width="7" stroke-linecap="round"/>'
    +person(128,220,'#7a4a7a',.9)+coins(196,176);
  else if(key==='supper')s+='<rect x="52" y="66" width="296" height="168" rx="10" fill="#e8dcc0"/><rect class="window-glow" x="76" y="90" width="34" height="44" rx="4" fill="#f2c14e"/>'
    +table(122,178)+person(96,214,'#7a9b76',.9)+person(308,214,'#3a5a8a',.9)
    +'<path d="M238 150 h22 l-4 26 h-14 Z" fill="#7a4a7a"/><ellipse cx="249" cy="150" rx="11" ry="4" fill="#9a6a9a"/>';
  else if(key==='garden')s+=tree(96,244)+tree(316,244)
    +'<circle cx="330" cy="46" r="20" fill="#f4ecd7"/><circle cx="322" cy="40" r="17" fill="#33414e"/>'
    +person(200,222,'#fbf6e9',.95)+person(140,236,'#7a9b76',.8)+person(262,236,'#c96a55',.8);
  else if(key==='courtyard')s+='<rect x="96" y="74" width="208" height="140" rx="8" fill="#4a4238"/><rect class="window-glow" x="178" y="104" width="44" height="58" rx="4" fill="#f2c14e"/>'
    +'<g><path d="M168 244 q32 -18 64 0 l-8 12 h-48 Z" fill="#5d4429"/><path class="g-flame" d="M200 196 q16 24 0 44 q-16 -20 0 -44" fill="#f2c14e"/><path class="g-flame" d="M200 214 q9 14 0 26 q-9 -12 0 -26" fill="#c96a55"/></g>'
    +person(128,228,'#7a9b76',.88)+person(276,228,'#8a6b48',.88);
  else if(key==='cross')s+='<rect class="jw-dark" x="0" y="0" width="400" height="262" fill="#23232c" opacity=".55"/>'
    +'<path d="M0 262 L120 176 L280 176 L400 262 Z" fill="#4a4238"/>'
    +'<g stroke="#2e2a20" stroke-width="7" stroke-linecap="round"><path d="M200 196 v-78 M176 142 h48"/><path d="M128 206 v-52 M112 168 h32" opacity=".75"/><path d="M272 206 v-52 M256 168 h32" opacity=".75"/></g>'
    +person(164,238,'#7a4a7a',.72)+person(238,238,'#3a5a8a',.72);
  else if(key==='tomb')s+='<path d="M96 244 C 96 140, 150 92, 210 92 C 282 92, 322 150, 322 244 Z" fill="#a98a5a"/>'
    +'<path d="M168 244 v-72 a42 42 0 0 1 84 0 v72 Z" fill="#3a3428"/>'
    +'<circle cx="210" cy="196" r="47" fill="#c9b896"/><circle cx="210" cy="196" r="47" fill="none" stroke="#a98a5a" stroke-width="5"/>'
    +person(330,228,'#8a6b48',.85);
  else s+='<circle cx="200" cy="150" r="86" fill="#f2c14e" opacity=".3"/>'
    +'<path d="M96 244 C 96 140, 150 92, 210 92 C 282 92, 322 150, 322 244 Z" fill="#c9a86a"/>'
    +'<path d="M168 244 v-72 a42 42 0 0 1 84 0 v72 Z" fill="#fff6da"/>'
    +'<circle cx="112" cy="216" r="34" fill="#e8dcc0"/><circle cx="112" cy="216" r="34" fill="none" stroke="#c9a86a" stroke-width="5"/>'
    +person(300,224,'#7a4a7a',.9)+person(342,230,'#c96a55',.82);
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
  prefix:'jw',card:'#sim-final-week',beats:FW,scene:jwSceneHTML,
  endScene:'dawn',endSky:'#f7e0ae',endStars:0,
  endKicker:'the week complete',endTitle:'He is risen.',
  endCopy:'Branches, tables, coins, bread, a garden, a courtyard, a cross, a sealed stone — and an empty tomb at dawn. Here is the week as you witnessed it, from the places you chose to stand.',
  endRef:'Matthew 28:6 · John 20:16',
  endLinks:'Walk the pieces in full: <a href="/simulators/passover-night/">Passover night</a> · <a href="/simulators/visiting-the-temple/">Visiting the temple</a> · <a href="/simulators/morning-tamid/">Morning tamid</a>',
  lastNext:'Sunday dawn →',shareLabel:'Share this week',
  hintNeed:'Choose where to stand. It changes nothing that happened — only what you notice.',
  hintPicked:'You can change where you stand — Next moves the week on. What happened does not change.',
  endHint:'The week is complete. He is risen.',
  readout:function(picked,step,end){
    var items=[];
    FW.forEach(function(b,i){var c=picked[i];if(c===undefined)return;items.push(b.choices[c].witness);});
    $('jwWitness').innerHTML=items.length?
      '<ul>'+items.map(function(w){return '<li>'+w+'</li>'}).join('')+'</ul>':
      '<p class="witness-empty">Nothing yet. The week is about to begin.</p>';
    var days=$('jwDays').children;
    for(var i=0;i<days.length;i++)days[i].className=end||i<step?'done':(i===step?'now':'');
  },
  onEnding:function(picked){
    var tags=FW.map(function(b,i){return b.choices[picked[i]].tag});
    $('jwWeekCard').innerHTML='<p class="jw-lede">You stayed for the whole week — and the week ended at an empty tomb.</p>'
      +window.mustardExplain('You '+tags.slice(0,4).join(', ')+'. Then you '+tags.slice(4,7).join(', ')+', '+tags[7]+' — and at dawn you '+tags[8]+'.')
      +window.mustardExplain('Nothing you chose changed what happened. That was never the invitation. The invitation was to witness — and witnesses, in this story, become messengers.');
    $('jwShareLine').textContent='I walked Jesus’ final week day by day — branches, a widow’s coins, bread broken, a garden, darkness at noon, a silent Sabbath — and ended at an empty tomb. “He is not here, for he has risen, as he said.” (Matt 28:6) — mustard.';
  }
});

})();
