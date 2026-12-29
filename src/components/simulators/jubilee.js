
(function(){
"use strict";
function $(id){return document.getElementById(id)}
function share(btn,text,label){
  function done(){btn.textContent='Copied — pass it on 🌱';setTimeout(function(){btn.textContent=label},2600)}
  function copy(){if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done).catch(done)}
    else{var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();try{document.execCommand('copy')}catch(_){}ta.remove();done()}}
  if(navigator.share){navigator.share({text:text}).catch(function(e){if(!e||e.name!=='AbortError')copy()})}else copy();
}

function tyTrumpet(x,y){return '<g transform="translate('+x+' '+y+') rotate(-18)"><path d="M0 0 L86 -13 L86 13 Z" fill="#d9a441"/><ellipse cx="88" cy="0" rx="7" ry="17" fill="#b57f12"/><path d="M-16 0 h18" stroke="#8a6420" stroke-width="7" stroke-linecap="round"/></g><g fill="none" stroke="#b57f12" stroke-width="4" stroke-linecap="round" opacity=".65"><path d="M'+(x+104)+' '+(y-34)+' q14 16 0 34"/><path d="M'+(x+122)+' '+(y-46)+' q20 24 0 48"/></g>'}
function tyTree(x,y){return '<path d="M'+x+' '+y+' C '+(x+4)+' '+(y-46)+' '+(x+2)+' '+(y-78)+' '+(x-6)+' '+(y-112)+'" stroke="#6b4f31" stroke-width="12" fill="none" stroke-linecap="round"/><g fill="#5d8260"><circle cx="'+(x-4)+'" cy="'+(y-128)+'" r="42"/><circle cx="'+(x-38)+'" cy="'+(y-106)+'" r="28"/><circle cx="'+(x+32)+'" cy="'+(y-106)+'" r="29"/></g><g fill="#7a9b76"><circle cx="'+(x-20)+'" cy="'+(y-142)+'" r="22"/><circle cx="'+(x+16)+'" cy="'+(y-136)+'" r="20"/></g>'}

function tyCoins(x,y){return '<g fill="#e8b94e" stroke="#b57f12" stroke-width="2"><circle cx="'+x+'" cy="'+y+'" r="11"/><circle cx="'+(x+24)+'" cy="'+(y+8)+'" r="11"/><circle cx="'+(x+11)+'" cy="'+(y-13)+'" r="11"/></g>'}
function tyGlow(x,y,r){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="#f2c14e" opacity=".28"/>'}
function tyHouse(x,y,w,c){var h=w*0.72;return '<path d="M'+x+' '+(y+h)+' L'+x+' '+(y+h*0.34)+' L'+(x+w/2)+' '+y+' L'+(x+w)+' '+(y+h*0.34)+' L'+(x+w)+' '+(y+h)+' Z" fill="'+c+'"/><rect x="'+(x+w/2-13)+'" y="'+(y+h-42)+'" width="26" height="42" rx="3" fill="#5d4429"/><rect class="window-glow" x="'+(x+14)+'" y="'+(y+h*0.44)+'" width="16" height="20" rx="3" fill="#f2c14e"/>'}
function tyPerson(x,y,c,s){return '<g transform="translate('+x+' '+y+') scale('+(s||1)+')"><circle cx="0" cy="-52" r="13" fill="#c98d58"/><path d="M0 -40 C -16 -30, -20 0, -17 34 L17 34 C 20 0, 16 -30, 0 -40 Z" fill="'+c+'"/></g>'}
function tySheaf(x,y,big){var s=big?1.25:0.8,out='<g transform="translate('+x+' '+y+') scale('+s+')">';
  [-22,-11,0,11,22].forEach(function(dx){out+='<path d="M0 0 q'+(dx*0.4)+' -34 '+dx+' -58" stroke="#d9a441" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="'+dx+'" cy="-66" rx="6" ry="14" fill="#e8b94e" transform="rotate('+(dx*0.7)+' '+dx+' -66)"/>'});
  return out+'<path d="M-13 -22 h26" stroke="#a85440" stroke-width="7" stroke-linecap="round"/></g>'}
function tyWheat(x,y,h){return '<path d="M'+x+' '+y+' q3 '+(-h*0.55)+' 0 '+(-h)+'" stroke="#d9a441" stroke-width="5" fill="none" stroke-linecap="round"/><ellipse cx="'+x+'" cy="'+(y-h-8)+'" rx="6" ry="14" fill="#e8b94e"/>'}

/* ===== Fifty years to Jubilee: third collection, household carryover + reset ===== */
/* d = [land fields, grain, debt owed, free members, bound members]; a function d
   may read earlier picks, so redemption answers what drought actually cost. */
var JB=[
 {year:1,scene:'inherit',sky:'#f7e9c4',title:'Year 1 — the field is not yours.',
  copy:'Your father dies, and four fields come to you by lot and by boundary stone — the same fields your grandfather ploughed. But the deed has a sentence written over it that no buyer can erase: “The land shall not be sold in perpetuity, for the land is mine. For you are strangers and sojourners with me” (Lev 25:23). You are a tenant of God, holding an inheritance. How will your household hold it?',
  ref:'Leviticus 25:23 · Numbers 36:7',chunk:['leave-the-corners','Leave the corners'],
  choices:[
   {t:'Walk the boundaries with your children',s:'Teach them whose land it is, and whose it will be',d:[0,-2,0,0,0],tag:'received the field as an inheritance, not a possession',
    fb:'Stone by stone you name the fields and the story: gift, not conquest; stewardship, not ownership. A child who knows the land is God’s will find it harder to treat a neighbour as disposable.'},
   {t:'Fence it tight — yours, after all',s:'What you inherited, you will defend and enlarge',d:[0,3,0,0,0],tag:'fenced the inheritance tight and called it yours',
    fb:'The fence is strong and the store a little fuller. But “mine” is a word Leviticus 25 will spend fifty years gently taking out of your mouth.'}]},
 {year:4,scene:'harvest',sky:'#f6dfae',title:'Year 4 — a harvest to spare.',
  copy:'Rain in its season, barley heavy, wheat heavier. For once the threshing floor holds more than the year needs. Surplus is its own test: grain kept is security; grain sold is silver; grain shared is a neighbour who survives until next harvest. The lean years are not hypothetical in this land — they are scheduled by weather, if not by calendar.',
  ref:'Deuteronomy 28:11–12 · Genesis 41:47–49',chunk:['firstfruits','Firstfruits'],
  choices:[
   {t:'Store the surplus against lean years',s:'Full bins, quiet heart',d:[0,18,0,0,0],tag:'stored the surplus against lean years',
    fb:'Bin after bin fills. Joseph stored in plenty for famine; prudence is not unbelief. The question the next decades will ask is whether the store is a fortress or a well.'},
   {t:'Sell some, share some, feast',s:'Silver in hand, neighbours at the table',d:[0,4,0,0,0],tag:'sold and shared the surplus while it was plenty',
    fb:'The table is crowded and the bins are merely adequate. You have traded a margin of safety for a village that owes you goodwill — which, in a drought, is also a kind of storehouse.'}]},
 {year:7,scene:'sabbath',sky:'#e9ecd2',title:'Year 7 — let the land rest.',
  copy:'Six years you have sown; the seventh is “a Sabbath of solemn rest for the land.” No sowing, no pruning, no reaping what grows of itself for profit — you, your servants, your livestock and the wild animals eat what the field volunteers. It is the first great trust-fall of the fifty years: a whole year with no harvest you control.',
  ref:'Leviticus 25:1–7 · Exodus 23:10–11',chunk:['sabbath','Sabbath'],
  choices:[
   {t:'Rest the land and eat what volunteers',s:'Trust, with empty hands',d:[0,-6,0,0,0],tag:'let the land rest in the seventh year',
    fb:'The field looks untidy and alive. Gleaners, servants, donkeys and deer all eat from what you did not plant. “The land is mine” stops being a doctrine and becomes dinner.'},
   {t:'Sow anyway — who can afford a year off?',s:'One quiet crop, nobody need know',d:[0,8,0,0,0],tag:'sowed through the Sabbath year',
    fb:'The crop comes up and the bins fill. Leviticus 26 warns that a land denied its Sabbaths will take them later, in exile, “while it lies desolate.” Rest refused is not rest abolished — only postponed at interest.'}]},
 {year:11,scene:'drought',sky:'#e8c39a',title:'Year 11 — the rains fail.',
  copy:'Two thin harvests, then a sky like bronze. The store is sinking and the children are watching you do arithmetic at the table. Your neighbour — the one whose field touches yours — has grain. The Law forbids interest on a loan to a poor brother (Exod 22:25), and it also allows you to sell your field’s harvests for the years remaining until Jubilee: land is priced by time, never sold forever (Lev 25:15–16).',
  ref:'Exodus 22:25 · Leviticus 25:14–17',chunk:['interest-free-loan','Interest-free loan'],
  choices:[
   {t:'Borrow grain, interest-free',s:'Debt on the ledger, field still yours',d:[0,12,30,0,0],tag:'borrowed grain interest-free in the drought',
    fb:'Your neighbour lends without interest, as the Law commands — “that your brother may live beside you.” The debt stones by your door are real, but so is the mercy that put them there. Thirty measures owed, a field still in your hands — and a year of release already on the calendar.'},
   {t:'Sell the field’s coming harvests',s:'One field, leased away until Jubilee — priced by the years left',d:[-1,16,0,0,0],tag:'sold a field’s harvests to survive the drought',
    fb:'You sell not the land — you cannot — but its harvests for the years remaining: the further from Jubilee, the higher the price. One plot changes colour on your horizon. It is a wound, but the Law has already scheduled its healing.'}]},
 {year:14,scene:'release',sky:'#f2d49a',title:'Year 14 — the year of release.',
  copy:'The seventh year comes round again, and with it shemitah: “Every creditor shall release what he has lent to his neighbour” (Deut 15:2). A poorer neighbour owes you grain from the drought years — grain you could genuinely use. And the release cuts both ways: if you borrowed in the drought, your neighbour has just released you too — watch the debt stones by your door vanish. Shemitah cancels debts; it does not return sold fields. That waits for redemption, or for Jubilee. And the Law, knowing your heart, names the temptation in advance: “Take care lest there be an unworthy thought in your heart… ‘The seventh year, the year of release, is near,’ and your eye look grudgingly on your poor brother” (Deut 15:9).',
  ref:'Deuteronomy 15:1–11',chunk:['interest-free-loan','Interest-free loan'],
  choices:[
   {t:'Cancel his debt, open your hand',s:'Release, as you hope to be released',d:[0,-6,0,0,0],tag:'cancelled your neighbour’s debt in the year of release',
    fb:'The ledger line is struck through. “You shall open your hand to him… sufficient for his need.” Debt in Israel was never meant to be a life sentence — the calendar itself interrupts it every seven years.'},
   {t:'Collect what you are owed',s:'A debt is a debt; the year is nearly out',d:[0,6,0,0,0],tag:'collected in full as the release year closed',
    fb:'The grain comes in and the neighbour’s shoulders drop. Deuteronomy saw this exact calculation coming and called it what it is: a grudging eye. The store is fuller; the village is colder.'}]},
 {year:18,scene:'redeem',sky:'#f7e9c4',title:'Year 18 — a kinsman comes.',
  copy:'Your nearest relative arrives with silver in his sash. This is the go’el, the kinsman-redeemer: “If your brother becomes poor and sells part of his property, then his nearest redeemer shall come and redeem what his brother has sold” (Lev 25:25). What the drought took from your family — your own field, if you sold its harvests; your younger brother’s field, if you borrowed and he could not — family can buy back. It will cost him, and accepting will cost your pride.',
  ref:'Leviticus 25:25–28 · Ruth 4',chunk:['leave-the-corners','Leave the corners'],
  choices:[
   {t:'Accept redemption',s:'Let family buy back what was lost',d:function(p){return p[3]===1?[1,-3,0,0,0]:[0,-8,0,0,0]},tag:'let your kinsman redeem what the drought had taken',
    fb:'The silver changes hands and a boundary stone belongs to your family again — yours, or your brother’s, restored before poverty could finish its work. Ruth’s story turns on a redeemer who would not rest until the matter was settled. Redemption in Israel was not an abstraction; it had a relative’s face.'},
   {t:'Refuse — you will manage alone',s:'Pride keeps its own ledger',d:[0,0,0,0,0],tag:'refused your kinsman’s redemption and carried on alone',
    fb:'He leaves with his silver unspent. What was lost stays lost a while longer — your field, or your brother’s, until at the latest the trumpet. The Law built more than one door back; you have closed this one yourself.'}]},
 {year:25,scene:'brother',sky:'#eec493',title:'Year 25 — your brother sells himself.',
  copy:'Halfway to Jubilee, the poverty reaches your own blood. Your younger brother, ruined by debt, comes to your door and offers himself: “If your brother… becomes poor and sells himself to you, you shall not make him serve as a slave. He shall be with you as a hired worker” (Lev 25:39–40) — and at Jubilee he goes free. How a man treats a brother who has nothing left is the whole Law in one household decision.',
  ref:'Leviticus 25:39–43 · Deuteronomy 15:12–18',chunk:['wages-by-sundown','Wages by sundown'],
  choices:[
   {t:'Hire him as a worker, pay him wages',s:'A brother at your table, not a slave in your field',d:[0,-7,0,1,0],tag:'hired your brother as a worker and paid him wages',
    fb:'He eats at the table, earns wages, and keeps his name. “You shall not rule over him ruthlessly, but shall fear your God” (Lev 25:43). Israel had been slaves in Egypt; the memory was meant to govern the household.'},
   {t:'Take him as a slave and work him hard',s:'He sold himself, after all — get your money’s worth',d:[0,5,0,0,1],tag:'ruled your brother ruthlessly when he sold himself to you',
    fb:'The field gets more hands and the house gets quieter. Leviticus answers this choice in advance: “They are my servants, whom I brought out of the land of Egypt; they shall not be sold as slaves” (Lev 25:42). A bound brother now stands in your readout — until the trumpet.'}]},
 {year:28,scene:'buy',sky:'#f6dfae',title:'Year 28 — a neighbour’s field, cheap.',
  copy:'Now the wheel turns: your neighbour must sell, and his field — the one touching yours — is offered to you. Twenty-two harvests remain until Jubilee, so an honest price is twenty-two years of crops, no more (Lev 25:15–16). He is desperate enough to take far less, and everyone at the gate knows it. “You shall not wrong one another, but you shall fear your God” (Lev 25:17).',
  ref:'Leviticus 25:14–17',chunk:['honest-scales','Honest scales'],
  choices:[
   {t:'Pay the honest price for 22 harvests',s:'Priced by the years to Jubilee, as the Law says',d:[1,-9,0,0,0],tag:'paid your neighbour the honest price, harvest by harvest',
    fb:'Silver counted fairly at the gate, witnesses watching. The field is yours to work until Jubilee — and only until Jubilee. Even your gain has an expiry date written into it.'},
   {t:'Beat him down — he has no choice',s:'A bargain is a bargain',d:[1,-3,0,0,0],tag:'bought your neighbour’s field cheap because he was desperate',
    fb:'You save six measures of silver and gain a field. Leviticus calls the other thing by its name: wronging your neighbour. The field will still go back at Jubilee; what you squeezed out of his desperation stays on your ledger of another kind.'},
   {t:'Refuse the field; lend him grain instead',s:'Keep him on his own land',d:[0,-6,0,0,0],tag:'refused your neighbour’s field and lent him grain instead',
    fb:'He stays on his inheritance, owing you grain but not his future. Sometimes the most Jubilee-shaped act is refusing to profit from the years before it.'}]},
 {year:35,scene:'corners',sky:'#e9ecd2',title:'Year 35 — rest, again, and corners.',
  copy:'Another seventh year. The land rests whether you feel ready or not, and what grows of itself belongs to everyone: you, your servants, the hired worker, the stranger, the livestock, the wild animals (Lev 25:6–7). And in the ordinary years around it, the corners of your field stand unreaped for the poor and the sojourner (Lev 19:9–10). Thirty-five years in, the rhythm is either in your bones or still against your grain.',
  ref:'Leviticus 25:6–7 · Leviticus 19:9–10',chunk:['sabbath','Sabbath'],
  choices:[
   {t:'Rest the land, leave the corners',s:'The rhythm, kept gladly',d:[0,-6,0,0,0],tag:'rested the land again and left the corners standing',
    fb:'Gleaners move through the volunteer growth like it was planted for them — because, in the Law’s economy, it was. Rest and generosity have become the same gesture.'},
   {t:'Reap to the edge, rest be hanged',s:'Fifty years is a long time to keep giving',d:[0,6,0,0,0],tag:'reaped to the very edge in the later years',
    fb:'The bins fill and the edges are bare. Weariness is understandable; the widow at the corner is also understandable. The Law kept scheduling mercy precisely because hearts get tired of it.'}]},
 {year:49,scene:'count',sky:'#f2cf9a',title:'Year 49 — count seven sevens.',
  copy:'“You shall count seven weeks of years, seven times seven years… Then you shall sound the loud trumpet on the tenth day of the seventh month. On the Day of Atonement you shall sound the trumpet throughout all your land” (Lev 25:8–9). One year left. Every ledger in the village is about to be closed by a sound. How do you spend the last year of the old arrangement?',
  ref:'Leviticus 25:8–9',chunk:['trumpets','Trumpets'],
  choices:[
   {t:'Settle accounts, prepare the trumpet',s:'Forgive early; make ready to let go',d:[0,-4,0,0,0],tag:'settled your accounts as the forty-ninth year closed',
    fb:'You forgive what can be forgiven before you must, and teach the children the count: seven sevens, then liberty. The trumpet will not catch your household unprepared — or unwilling.'},
   {t:'Squeeze the last rents while you can',s:'One more year of income from field and brother',d:[0,4,0,0,0],tag:'squeezed the last rents before the trumpet',
    fb:'One more year of grain extracted from land and people who are about to be released anyway. The trumpet is already being polished. Some households will hear it as music; yours may hear it as loss.'}]},
 {year:50,scene:'jubilee',sky:'#f7e0ae',title:'Year 50 — Jubilee. The trumpet sounds.',
  copy:'The Day of Atonement, and the shofar blasts through the land: “Proclaim liberty throughout the land to all its inhabitants. It shall be a jubilee for you, when each of you shall return to his property and each of you shall return to his clan” (Lev 25:10). Watch your readout: the ancestral fields come home, the neighbour’s field goes back to him, debts end, and anyone bound goes free. The reset is not your achievement. It is the calendar, keeping God’s promise whether the powerful like it or not.',
  ref:'Leviticus 25:8–13',chunk:['day-of-atonement','Day of Atonement'],
  choices:[
   {t:'Proclaim liberty and feast',s:'Open the gate, set the table, let go gladly',d:[0,-6,0,0,0],tag:'proclaimed liberty gladly when the trumpet sounded',
    fb:'The bound walk free, the fields change hands back, and your table fills with people who owe you nothing. Fifty years of ledgers close with a feast. This is what the count was always for.'},
   {t:'Let go grudgingly — it is the law',s:'The trumpet decides, not you',d:[0,0,0,0,0],tag:'let go grudgingly when the trumpet sounded',
    fb:'Everything returns anyway — that is the genius of Jubilee. Release does not wait for the powerful to feel generous; it is scheduled. The liberty is proclaimed over your household too, grudging heart and all.'}]}
];
var JB_BASE={land:4,grain:50,debt:0,free:4,bound:0};
var jbStep=0,jbPicked={},jbCompare='with';
function jbApply(st,d){st.land+=d[0];st.grain+=d[1];st.debt+=d[2];st.free+=d[3];st.bound+=d[4];return st}
function jbDeltaOf(i,st){var ch=JB[i].choices[jbPicked[i]];if(!ch)return null;
  return (typeof ch.d==='function')?ch.d(jbPicked,st):ch.d}
function jbState(upto){
  var st={land:JB_BASE.land,grain:JB_BASE.grain,debt:JB_BASE.debt,free:JB_BASE.free,bound:JB_BASE.bound};
  var last=(upto===undefined)?Math.min(jbStep,10):upto;
  for(var i=0;i<=Math.min(last,9);i++){
    if(i===4)st.debt=0; /* shemitah: the year of release cancels the household’s own drought debt too */
    var d=jbDeltaOf(i,st);if(d)jbApply(st,d)}
  if(last>=10){
    /* the trumpet: ancestral land returns, extra land goes back, debt ends, bound go free */
    st.land=4;st.debt=0;st.free=st.free+st.bound;st.bound=0;
    var d10=jbDeltaOf(10,st);if(d10)jbApply(st,d10);
  }
  st.grain=Math.max(0,Math.min(100,st.grain));
  st.debt=Math.max(0,st.debt);
  return st;
}
function jbDesc(st){
  return {
   land: st.land>=5?'four ancestral fields — and your neighbour’s, until Jubilee':st.land===4?'the four ancestral fields, whole':st.land===3?'three fields — one ancestral plot is in another’s hands':'the inheritance is diminished',
   grain: st.grain>=65?'a full storehouse':st.grain>=45?'enough, and some to share':st.grain>=28?'enough, carefully kept':st.grain>=14?'lean — the year will ask for trust':'nearly empty; mercy will be needed',
   debt: st.debt===0?'no debt stones by the door':st.debt<=15?'a small pile of debt stones':'thirty measures owed — the pile by the door is high',
   freedom: st.bound===0?'everyone under your roof is free':'one brother bound under your roof, awaiting the trumpet'
  };
}
function jbMeters(st){
  var d=jbDesc(st);
  $('jbLandVal').textContent=st.land+(st.land===1?' field':' fields');
  $('jbLandFill').style.width=(st.land/5*100)+'%';$('jbLandText').textContent=d.land;
  $('jbGrainVal').textContent=st.grain;
  $('jbGrainFill').style.width=st.grain+'%';$('jbGrainText').textContent=d.grain;
  $('jbDebtVal').textContent=st.debt===0?'none':st.debt;
  $('jbDebtFill').style.width=Math.min(100,st.debt*2.2)+'%';$('jbDebtText').textContent=d.debt;
  $('jbFreedomVal').textContent=st.free+' free · '+st.bound+' bound';
  $('jbFreedomFill').style.width=(st.free/(st.free+st.bound)*100)+'%';$('jbFreedomText').textContent=d.freedom;
}
function partsText(d){
  var names=['Land','Grain','Debt owed','Free members','Bound members'],parts=[];
  d.forEach(function(v,j){if(v)parts.push(names[j]+' '+(v>0?'+':'−')+Math.abs(v))});
  return parts.length?('Your household: '+parts.join(' · ')+'.'):'Your household readout is unchanged by this choice.';
}
function jbDeltaText(i){
  var pre=jbState(i-1),d=jbDeltaOf(i,pre);
  if(i===4)return (jbPicked[3]===0?'The year of release has cancelled your own drought debt — Debt owed 30 → 0, whatever you choose here. ':'Shemitah cancels debts, not field sales — a sold field waits for redemption or Jubilee. ')+(partsText(d))+' Change your mind and the readout follows — Next locks it in.';
  if(i===10)return 'The trumpet resets the readout — land returns, debt ends, the bound go free — whatever you choose. '+(d[1]?'Your feast costs Grain −'+Math.abs(d[1])+'.':'Your store is untouched.')+' Change your mind and the readout follows; Next locks it in.';
  if(!d)return '';
  return partsText(d)+' Change your mind and the readout follows — Next locks it in.';
}
function jbSceneHTML(st,beat,ending){
  var s='';
  /* field plots: four ancestral + the neighbour’s */
  var plots=[[8,206],[76,196],[144,206],[212,196],[292,200]];
  plots.forEach(function(p,i){
    var fill,op=1;
    if(i<4){fill=(i<st.land)?(i%2?'#d9a441':'#7fa878'):'#9a8a7a';if(i>=st.land)op=.75}
    else{fill=(st.land>=5)?'#5d8260':'#cfe0c2';op=(st.land>=5)?1:.8}
    s+='<path class="jb-plot" opacity="'+op+'" d="M'+p[0]+' 262 L'+(p[0]+10)+' '+p[1]+' L'+(p[0]+62)+' '+(p[1]-8)+' L'+(p[0]+66)+' 262 Z" fill="'+fill+'"/>';
    if(i<4&&i<st.land)s+=tyWheat(p[0]+24,252,40)+tyWheat(p[0]+44,254,34);
    if(i===4)s+='<path d="M'+(p[0]+4)+' 252 L'+(p[0]+16)+' '+(p[1]+6)+' M'+(p[0]+34)+' 254 L'+(p[0]+42)+' '+(p[1])+' M'+(p[0]+62)+' 252 L'+(p[0]+64)+' '+(p[1]+4)+'" stroke="#6b4f31" stroke-width="4" stroke-linecap="round"/>';
  });
  s+=tyHouse(150,104,104,'#b98d4f')+tyTree(58,196);
  /* debt stones */
  var stones=Math.round(st.debt/5);
  for(var i=0;i<stones;i++){
    var sx=268+(i%3)*17,sy=238-Math.floor(i/3)*15;
    s+='<ellipse class="jb-stone" cx="'+sx+'" cy="'+sy+'" rx="11" ry="8" fill="#8a7a68"/>';
  }
  if(st.debt>0)s+='<text x="284" y="196" text-anchor="middle" font-size="11" font-weight="700" fill="#7a4a3a">debt</text>';
  /* people: free near the house, bound apart */
  var cols=['#7a9b76','#c96a55','#d9a441','#3a5a8a','#7a4a7a'];
  for(var f=0;f<Math.min(st.free,5);f++)s+=tyPerson(96+f*34,224,cols[f%5],0.82);
  if(st.bound>0)s+=tyPerson(352,224,'#8a6b48',0.85)+'<path d="M338 196 q14 10 28 0" stroke="#a85440" stroke-width="4" fill="none" stroke-linecap="round"/><text x="352" y="252" text-anchor="middle" font-size="11" font-weight="700" fill="#7a4a3a">bound</text>';
  /* beat motif */
  var key=ending?'jubilee':beat.scene;
  if(key==='harvest')s+=tySheaf(322,232,true)+tyGlow(322,168,42);
  else if(key==='sabbath'||key==='corners')s+=tyWheat(330,246,56)+tyWheat(358,248,48)+tyGlow(344,182,40);
  else if(key==='drought')s+='<path d="M292 250 l18 -12 l-8 14 l20 -10 M300 236 l12 10" stroke="#8a6420" stroke-width="4" fill="none" stroke-linecap="round"/><circle cx="344" cy="120" r="30" fill="#e8a878" opacity=".8"/>';
  else if(key==='release')s+=tyCoins(316,150)+'<path d="M300 196 q22 -18 44 0" stroke="#5d8260" stroke-width="5" fill="none" stroke-linecap="round"/>';
  else if(key==='redeem')s+=tyCoins(70,150)+tyPerson(316,220,'#5d5a8a',0.9);
  else if(key==='buy')s+=tyCoins(322,146);
  else if(key==='count'||key==='jubilee')s+=tyTrumpet(238,128);
  else if(key==='inherit')s+='<rect x="316" y="196" width="16" height="42" rx="5" fill="#a98a5a"/><path d="M316 208 h16" stroke="#7a5c42" stroke-width="4"/>';
  return '<g class="jb-in">'+s+'</g>';
}
function jbPick(i){return JB[i].choices[jbPicked[i]]}
function jbCompareRender(){
  var pre=jbState(9),post=jbState(10),withJ=jbCompare==='with';
  $('jbCmpWith').setAttribute('aria-pressed',withJ?'true':'false');
  $('jbCmpWithout').setAttribute('aria-pressed',withJ?'false':'true');
  var spiral=$('jbSpiral'),heights=withJ?[72,60,48,36,24,12,5]:[10,20,34,50,68,88,100];
  spiral.innerHTML=heights.map(function(h){return '<i class="'+(withJ?'good':'')+'" style="height:'+h+'%"></i>'}).join('');
  var land,landT,debt,debtT,freeT,freePct;
  if(withJ){
    land=post.land;landT='the four ancestral fields are home; anything extra has gone back to its family';
    debt=0;debtT='debts end at the trumpet — the spiral has a scheduled stop';
    freeT=post.free+' free · 0 bound — everyone goes home to their clan';freePct=100;
  }else{
    land=Math.max(1,pre.land-(pre.debt>0?1:0));
    landT=pre.debt>0?'the debt takes another field, and then another — nothing ever comes back':'the extra field stays yours, and your neighbour’s grandchildren stay landless';
    debt=pre.debt>0?Math.min(95,pre.debt*2+25):40;
    debtT=pre.debt>0?'rolled over with interest, the old debt more than doubles (illustration)':'the next drought’s loan, rolled over with interest (illustration)';
    var bound=pre.bound+(pre.debt>0?1:0);
    freeT=(pre.free)+' free · '+bound+' bound — bondage becomes hereditary';
    freePct=pre.free/(pre.free+bound)*100;
  }
  function bar(label,pct,colour,text){
    return '<div class="jb-cbar"><h4>'+label+'</h4><div class="bar"><div class="fill" style="width:'+pct+'%;background:'+colour+'"></div></div><p>'+text+'</p></div>';
  }
  $('jbCompareBars').innerHTML=
    bar('Land · '+land+(land===1?' field':' fields'),land/5*100,'linear-gradient(90deg,#5d8260,#93b487)',landT)+
    bar('Debt owed · '+(debt===0?'none':debt),Math.min(100,debt*1.4),'linear-gradient(90deg,#a85440,#c96a55)',debtT)+
    bar('Freedom',freePct,'linear-gradient(90deg,#3a5a8a,#e8b94e)',freeT);
}
function jbEnding(st){
  var tags=[];for(var i=0;i<=10;i++)tags.push(jbPick(i).tag);
  var store=st.grain>=45?'the storehouse still has grain to share':st.grain>=28?'the storehouse has enough, carefully kept':st.grain>=14?'the storehouse is lean, and the next fifty years will ask for trust':'the storehouse is nearly empty, and you will need your neighbours as they needed you';
  var lede='Fifty years, one trumpet: the fields are home, the debts are ended, and everyone under your roof is free.';
  var body='Across the decades you '+tags.slice(0,5).join(', ')+'. Then, as the count deepened, you '+tags.slice(5).join(', ')+'.';
  var house='And '+store+'. That is not a score. It is the shape of one household under a calendar that refused to let poverty become permanent: land that could not be sold forever, debts that expired, a brother who could not be owned, and a trumpet that sounded whether the powerful were ready or not.';
  $('jbYearCard').innerHTML='<p class="jb-lede">'+lede+'</p>'+window.mustardExplain(body)+window.mustardExplain(house);
  $('jbShareLine').textContent='I lived fifty years to Jubilee — '+jbPick(3).tag+', '+jbPick(4).tag+', '+jbPick(6).tag+', '+jbPick(10).tag+' — and when the trumpet sounded, the land came home and everyone went free. “Proclaim liberty throughout the land” (Lev 25:10) — mustard.';
  jbCompareRender();
}
function jbRender(){
  var ending=jbStep>=11,beat=JB[Math.min(jbStep,10)],st=jbState();
  $('jbSky').setAttribute('fill',ending?'#33414e':beat.sky);
  var sun=$('jbSun');sun.style.opacity=ending?0:1;
  $('jbScene').innerHTML=jbSceneHTML(st,beat,ending);
  var year=ending?50:beat.year;
  $('jbTlFill').style.width=(year/50*100)+'%';
  $('jbTlNow').textContent=ending?'year 50 · Jubilee':'year '+year+' of 50';
  $('jbKicker').textContent=ending?'Year 50 · the count is complete':'Year '+beat.year+' · beat '+(jbStep+1)+' of 12';
  $('jbTitle').textContent=ending?'Liberty, proclaimed.':beat.title;
  $('jbCopy').innerHTML=window.mustardExplain(ending?'Seven sevens counted, the trumpet sounded on the Day of Atonement, and the readout tells the story: land returned, debt ended, bound people free. Whatever your choices made of the fifty years, Jubilee has the last word. Here is the household your choices made — and what the same fifty years look like with no trumpet at the end of them.':beat.copy);
  $('jbRef').textContent=ending?'Leviticus 25:10 · Isaiah 61:1–2 · Luke 4:18–19':beat.ref;
  var rn=$('jbResetNote');
  if(jbStep===10){rn.hidden=false;rn.innerHTML='<b>Watch the readout:</b> it has already reset — land home, debt ended, the bound set free. Go Back to year 49 and the old ledger returns; come forward and the trumpet sounds again.'}
  else if(jbStep===4){rn.hidden=false;rn.innerHTML=jbPicked[3]===0?'<b>Watch the readout:</b> the year of release has already cancelled your own drought debt — the debt stones are gone. Go Back to year 11 and they return; come forward and shemitah clears them again.':'<b>Watch the readout:</b> shemitah cancels debts, but a sold field is not returned by the release year — that waits for a redeemer, or for Jubilee.'}
  else rn.hidden=true;
  jbMeters(st);
  var act=$('jbActions');act.innerHTML='';
  if(!ending)beat.choices.forEach(function(ch,i){
    var btn=document.createElement('button');btn.type='button';
    btn.className='po-choice is-one'+(jbPicked[jbStep]===i?' picked':'');
    btn.innerHTML=ch.t+'<small>'+ch.s+'</small>';
    btn.setAttribute('aria-pressed',jbPicked[jbStep]===i?'true':'false');
    btn.addEventListener('click',function(){jbPicked[jbStep]=i;jbRender();});
    act.appendChild(btn);
  });
  var picked=ending?undefined:jbPicked[jbStep];
  var fb=$('jbFeedback'),dl=$('jbDelta');
  if(picked!==undefined){fb.hidden=false;fb.textContent=beat.choices[picked].fb;
    dl.hidden=false;dl.textContent=jbDeltaText(jbStep);}
  else{fb.hidden=true;dl.hidden=true;}
  $('jbChunkLink').innerHTML=ending?'Walk the pieces in full: <a href="/simulators/sabbath/">Sabbath</a> · <a href="/simulators/interest-free-loan/">Interest-free loan</a> · <a href="/simulators/leave-the-corners/">Leave the corners</a> · <a href="/simulators/trumpets/">Trumpets</a> · <a href="/simulators/day-of-atonement/">Day of Atonement</a>':
    (beat.chunk?'This moment in full: <a href="/simulators/'+beat.chunk[0]+'/">play the full scene · '+beat.chunk[1]+' →</a>':'');
  $('jbClose').hidden=!ending;
  $('jbNav').hidden=ending;
  if(ending)jbEnding(st);
  $('jbBack').disabled=jbStep===0;
  var needChoice=!ending&&picked===undefined;
  $('jbNext').disabled=!!needChoice;
  $('jbNext').textContent=jbStep===10?'Hear the ending →':(jbStep===9?'Sound the trumpet →':'Next →');
  $('jbHint').textContent=ending?'The trumpet has sounded — land, debt and freedom, reset.':
    needChoice?'Choose, and watch your household. Land, grain, debt and freedom carry across all fifty years.':
    'You can change your mind — Next locks it in. The household readout follows your final choice, never double-counted.';
}
$('jbCmpWith').addEventListener('click',function(){jbCompare='with';jbCompareRender();});
$('jbCmpWithout').addEventListener('click',function(){jbCompare='without';jbCompareRender();});
$('jbBack').addEventListener('click',function(){if(jbStep>0){jbStep--;jbRender();}});
$('jbNext').addEventListener('click',function(){if(jbStep<11){jbStep++;jbRender();window.scrollTo({top:0,behavior:'smooth'});}});
$('jbRestart').addEventListener('click',function(){jbStep=0;jbPicked={};jbCompare='with';jbRender();window.scrollTo({top:0,behavior:'smooth'});});
$('jbShare').addEventListener('click',function(){share(this,$('jbShareLine').textContent,'Share these fifty years');});
jbRender();
})();
