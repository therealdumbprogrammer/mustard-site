
(function(){
  "use strict";
  var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- sky by time of day ---------- */
  var skies = [
    {id:"dawn",  label:"dawn",    icon:"◐"},
    {id:"day",   label:"daytime", icon:"☀"},
    {id:"dusk",  label:"dusk",    icon:"◑"},
    {id:"night", label:"night",   icon:"☾"}
  ];
  function skyForHour(h){
    if (h >= 5 && h < 8)  return 0;
    if (h >= 8 && h < 17) return 1;
    if (h >= 17 && h < 20) return 2;
    return 3;
  }
  var skyIdx = skyForHour(new Date().getHours());
  var skyLabel = document.getElementById("skyLabel");
  var skyIcon  = document.getElementById("skyIcon");
  function applySky(){
    document.body.setAttribute("data-sky", skies[skyIdx].id);
    skyLabel.textContent = skies[skyIdx].label;
    skyIcon.textContent  = skies[skyIdx].icon;
  }
  if(skyLabel) applySky();
  var skyToggle=document.getElementById("skyToggle"); if(skyToggle) skyToggle.addEventListener("click", function(){
    skyIdx = (skyIdx + 1) % skies.length;
    applySky();
  });

  /* ---------- stars + floating seeds + footer seeds ---------- */
  var stars = document.getElementById("stars");
  if(stars) for (var s = 0; s < 42; s++){
    var st = document.createElement("i");
    st.style.left = (Math.random()*100) + "%";
    st.style.top  = (Math.random()*55) + "%";
    st.style.animationDelay = (-Math.random()*3) + "s";
    if (Math.random() > .7){ st.style.width = "4px"; st.style.height = "4px"; }
    stars.appendChild(st);
  }
  var floatSeeds = document.getElementById("floatSeeds");
  if (floatSeeds && !reduced){
    for (var f = 0; f < 14; f++){
      var fs = document.createElement("i");
      fs.style.left = (4 + Math.random()*92) + "%";
      fs.style.animationDuration = (11 + Math.random()*12) + "s";
      fs.style.animationDelay = (-Math.random()*18) + "s";
      var sz = 4 + Math.random()*5;
      fs.style.width = sz + "px"; fs.style.height = sz + "px";
      floatSeeds.appendChild(fs);
    }
  }
  var footerSeeds = document.getElementById("footerSeeds");
  if(footerSeeds) for (var g = 0; g < 16; g++){
    var gs = document.createElement("i");
    gs.style.left = (Math.random()*98) + "%";
    gs.style.top  = (Math.random()*92) + "%";
    gs.style.opacity = (.18 + Math.random()*.4).toFixed(2);
    footerSeeds.appendChild(gs);
  }

  /* ---------- sprouting seed ---------- */
  var plant = document.getElementById("plant"); if(plant){
  var hint  = document.getElementById("sceneHint");
  var dots  = document.getElementById("growthDots").children;
  var rain  = document.getElementById("seedRain");
  var stage = 0;
  var messages = [
    "tap the seed.",
    "planted in His Word.",
    "a little taller…",
    "branches, already.",
    "big enough for birds.",
    "grown for His glory."
  ];
  function renderStage(){
    plant.setAttribute("data-stage", String(stage));
    hint.innerHTML = '<span class="serif">' + messages[stage] + "</span>";
    for (var i = 0; i < dots.length; i++){
      dots[i].className = i < Math.min(stage, 5) ? "on" : "";
    }
    document.getElementById("seedScene").setAttribute("aria-label",
      stage >= 5 ? "Tap to plant a new seed" : "Tap the seed to help it grow");
  }
  function seedRain(){
    rain.innerHTML = "";
    for (var i = 0; i < 26; i++){
      var d = document.createElement("i");
      d.style.left = (18 + Math.random()*64) + "%";
      d.style.setProperty("--dx", (Math.random()*140 - 70) + "px");
      d.style.animationDelay = (Math.random()*0.55) + "s";
      var sz = 5 + Math.random()*5;
      d.style.width = sz + "px"; d.style.height = sz + "px";
      rain.appendChild(d);
    }
    rain.classList.remove("go");
    void rain.offsetWidth;
    rain.classList.add("go");
  }
  document.getElementById("seedScene").addEventListener("click", function(){
    stage = stage >= 5 ? 0 : stage + 1;
    renderStage();
    if (stage === 5 && !reduced) seedRain();
  });
  renderStage(); }

  /* ---------- seed packet ---------- */
  var packet = document.getElementById("packet"); if(packet){
  var packetNote = document.getElementById("packetNote");
  var packetLines = [
    "still planting — good things take a season.",
    "shh. it&rsquo;s germinating.",
    "watered with prayer. now we wait.",
    "planted in His Word, grown for His glory."
  ];
  var packetTaps = 0;
  packet.addEventListener("click", function(){
    packet.classList.remove("wiggle");
    void packet.offsetWidth;
    packet.classList.add("wiggle");
    packetNote.innerHTML = '<span class="serif">' + packetLines[packetTaps % packetLines.length] + "</span>";
    packetTaps++;
  }); }

  /* ---------- topbar on scroll ---------- */
  var topbar = document.getElementById("topbar");
  function onScroll(){
    topbar.classList.toggle("scrolled", window.scrollY > window.innerHeight * 0.72);
  }
  window.addEventListener("scroll", onScroll, {passive:true});
  onScroll();

  /* ---------- gentle reveal ---------- */
  var revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window && !reduced){
    var io = new IntersectionObserver(function(entries){
      entries.forEach(function(e){
        if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); }
      });
    }, {threshold:.14});
    revealEls.forEach(function(el){ io.observe(el); });
  } else {
    revealEls.forEach(function(el){ el.classList.add("in"); });
  }

  document.getElementById("year").textContent = new Date().getFullYear();
})();
