  function initSim(p, cfg){
    var BEATS=cfg.beats, beat=0, picked={};
    var done=BEATS.map(function(b){return b.mode==='none'});
    var svg=document.getElementById(p+'Svg'), sky=svg.querySelector('.sky'), sun=svg.querySelector('.sun');
    var tapsEl=document.getElementById(p+'Taps'), actionsEl=document.getElementById(p+'Actions');
    var fbEl=document.getElementById(p+'Feedback'), nextBtn=document.getElementById(p+'Next'),
        backBtn=document.getElementById(p+'Back'), hintEl=document.getElementById(p+'Hint'),
        badgeEl=document.getElementById(p+'Badge');
    var dots=document.getElementById(p+'Dots').children;
    function el(id){return document.getElementById(p+'-'+id)}
    function setFb(t){ if(t){fbEl.innerHTML=window.mustardExplain(t);fbEl.hidden=false}else{fbEl.hidden=true;fbEl.textContent=''} }
    function applyFx(list,on){ (list||[]).forEach(function(id){var e=el(id); if(e)e.classList.toggle('on',on!==false)}) }
    function refreshNav(){
      backBtn.disabled=beat===0;
      nextBtn.disabled=!done[beat];
      nextBtn.textContent=beat===BEATS.length-2?'Finish →':'Next →';
      document.getElementById(p+'Nav').hidden=beat===BEATS.length-1;
      document.getElementById(p+'Close').hidden=beat!==BEATS.length-1;
      hintEl.textContent=(done[beat]&&BEATS[beat].mode==='one')?'You can change your mind \u2014 Next locks it in.':(done[beat]?'':(BEATS[beat].hint||''));
      for(var i=0;i<dots.length;i++) dots[i].className=i<=beat?'on':'';
    }
    function render(){
      var b=BEATS[beat];
      svg.setAttribute('data-beat',String(beat+1));
      sky.setAttribute('fill',b.sky);
      sun.setAttribute('cx',b.sun[0]); sun.setAttribute('cy',b.sun[1]); sun.setAttribute('opacity',b.sun[2]);
      document.getElementById(p+'Hour').textContent=b.hour;
      document.getElementById(p+'Kicker').textContent=b.kicker;
      document.getElementById(p+'Title').textContent=b.title;
      document.getElementById(p+'Copy').innerHTML=window.mustardExplain(b.copy);
      document.getElementById(p+'Ref').textContent=b.ref;
      if(b.badge){badgeEl.textContent=b.badge;badgeEl.hidden=false}else{badgeEl.hidden=true}
      tapsEl.innerHTML=''; actionsEl.innerHTML='';
      var chosen=picked[beat];
      if(done[beat]){
        if(b.mode==='one'&&chosen!==undefined&&b.choices[chosen])setFb(b.choices[chosen].fb);
        else setFb(b.tapFb||b.fb||'');
      }else setFb('');
      if(b.taps&&b.taps.length){
        var tapped=picked[beat]||{};
        b.taps.forEach(function(t,i){
          var btn=document.createElement('button');
          btn.type='button';btn.className='tap-dot'+(tapped[i]?' done':'');
          btn.style.left=t.x+'%';btn.style.top=t.y+'%';
          btn.textContent=tapped[i]?'\u2713':String(i+1);
          btn.setAttribute('aria-label',t.label);
          btn.addEventListener('click',function(){
            picked[beat]=picked[beat]||{};picked[beat][i]=true;
            btn.classList.add('done');btn.textContent='\u2713';
            applyFx(t.fx);
            if(Object.keys(picked[beat]).length>=b.taps.length){done[beat]=true;setFb(b.tapFb)}
            refreshNav();
          });
          tapsEl.appendChild(btn);
        });
      }
      if(b.choices&&b.choices.length){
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
              if(prev!==undefined&&prev!==i){applyFx(b.choices[prev].fx,false);applyFx(b.choices[prev].off,true);}
              picked[beat]=i;
              actionsEl.querySelectorAll('.po-choice').forEach(function(x,j){
                x.classList.toggle('picked',j===i);
                x.setAttribute('aria-pressed',j===i?'true':'false');
              });
              applyFx(ch.fx); applyFx(ch.off,false);
              done[beat]=true;setFb(ch.fb);
            }else{
              picked[beat]=picked[beat]||{};picked[beat][i]=true;
              btn.classList.add('picked');btn.setAttribute('aria-pressed','true');
              if(ch.item)applyFx([ch.item]);
              applyFx(ch.fx);
              if(Object.keys(picked[beat]).length>=b.choices.length){done[beat]=true;setFb(b.tapFb)}
            }
            refreshNav();
          });
          actionsEl.appendChild(btn);
        });
      }
      refreshNav();
    }
    function scrollCard(){document.querySelector('#sim-'+cfg.slug+' .po-card').scrollIntoView({behavior:'auto',block:'start'})}
    nextBtn.addEventListener('click',function(){if(beat<BEATS.length-1){beat++;render();scrollCard()}});
    backBtn.addEventListener('click',function(){if(beat>0){beat--;render();scrollCard()}});
    document.getElementById(p+'Restart').addEventListener('click',function(){
      beat=0;picked={};done=BEATS.map(function(b){return b.mode==='none'});
      svg.querySelectorAll('.g-item.on,.g-swap.on,.g-ring.on').forEach(function(e){e.classList.remove('on')});
      render();scrollCard();
    });
    document.getElementById(p+'Share').addEventListener('click',function(){
      var btn=this,text=document.getElementById(p+'ShareLine').textContent;
      function doneMsg(){btn.textContent='Copied \u2014 pass it on \uD83C\uDF31';setTimeout(function(){btn.textContent='Share this scene'},2600)}
      function copy(){
        if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(doneMsg).catch(doneMsg)}
        else{var ta=document.createElement('textarea');ta.value=text;document.body.appendChild(ta);ta.select();
          try{document.execCommand('copy')}catch(_){}ta.remove();doneMsg()}
      }
      if(navigator.share){navigator.share({text:text}).catch(function(err){if(!err||err.name!=='AbortError')copy()})}
      else copy();
    });
    render();
  }