  /* ===== simulators: index filter + Passover night ===== */
  var chips=document.querySelectorAll('#view-simulators .f-chip');
  var cards=document.querySelectorAll('#chunkGrid .chunk');
  var countEl=document.getElementById('simCount');
  function applyFilter(f){
    chips.forEach(function(c){c.setAttribute('aria-pressed',c.getAttribute('data-filter')===f?'true':'false')});
    var shown=0,live=0;
    cards.forEach(function(card){
      var match=f==='all'||card.getAttribute('data-cat')===f;
      card.hidden=!match;
      if(match){shown++;if(card.classList.contains('live'))live++}
    });
    countEl.textContent=shown+(shown===1?' chunk':' chunks')+' · '+live+' live'+(shown-live>0?', '+(shown-live)+' coming':'');
  }
  chips.forEach(function(c){c.addEventListener('click',function(){applyFilter(c.getAttribute('data-filter'))})});
  applyFilter('all');