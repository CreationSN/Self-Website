/* ===== journey: cinematic side-scrolling cartoon, designer -> AI developer ===== */
(function(){
var reducedJ = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
var section = document.getElementById("journey");
var lang = document.documentElement.lang === "fi" ? "fi" : "en";
var cinema = document.getElementById("jCinema");
var world = document.getElementById("jWorld");
var charEl = document.getElementById("jChar");
var nodesWrap = document.getElementById("jNodes");
if(!section || !cinema || !charEl) return;

function D(en,fi){ return {en:en, fi:fi}; }
var chapters = [
 { tab:D("Design","Alku"), title:D("Designer first","Ensin suunnittelija"), label:D("The start","Alku"),
   exp:D("Freelance web development and design","Freelance-verkkokehitys ja -suunnittelu"),
   copy:D("I started by designing websites — layouts, colours, and how a page feels to use. That taught me to think about the person on the other side of the screen first.",
          "Aloitin suunnittelemalla verkkosivuja — asetteluja, värejä ja sitä, miltä sivu tuntuu käyttää. Se opetti minua ajattelemaan ensin ihmistä näytön toisella puolella."),
   skills:{en:["UI design","Figma","WordPress","User-centred thinking"],
           fi:["Käyttöliittymäsuunnittelu","Figma","WordPress","Käyttäjälähtöinen ajattelu"]} },
 { tab:D("Build","Opiskelu"), title:D("Learning to build","Opin rakentamaan"), label:D("2023–2026 · Savonia UAS, Kuopio","2023–2026 · Savonia, Kuopio"),
   exp:D("BEng in Information Technology, Savonia University of Applied Sciences","Insinööri (AMK), tietotekniikka — Savonia-ammattikorkeakoulu"),
   copy:D("I moved from designing pages to building the software behind them. Before Savonia, I studied computer science in Nepal from 2019 to 2021.",
          "Siirryin sivujen suunnittelusta rakentamaan niiden taustalla olevaa ohjelmistoa. Ennen Savoniaa opiskelin tietojenkäsittelyä Nepalissa vuosina 2019–2021."),
   skills:{en:["Python","Full-stack development","Software engineering","Problem solving"],
           fi:["Python","Full stack -kehitys","Ohjelmistotuotanto","Ongelmanratkaisu"]} },
 { tab:D("Agent","Agentti"), title:D("My first AI agent","Ensimmäinen tekoälyagenttini"), label:D("Jun 2025 – May 2026 · Savonia UAS","kesä 2025 – touko 2026 · Savonia"),
   exp:D("AI Agent Developer, Savonia UAS — Microsoft Copilot Studio agent","Tekoälyagenttien kehittäjä, Savonia — Microsoft Copilot Studio -agentti"),
   copy:D("I built an agent that helps people find information instead of searching for it. It was the first AI I made for real users.",
          "Rakensin agentin, joka auttaa ihmisiä löytämään tietoa sen sijaan, että he etsivät sitä itse. Se oli ensimmäinen tekoäly, jonka tein oikeille käyttäjille."),
   skills:{en:["Microsoft Copilot Studio","Conversational design","Enterprise AI","Testing with real questions"],
           fi:["Microsoft Copilot Studio","Keskustelusuunnittelu","Yritystason tekoäly","Testaus oikeilla kysymyksillä"]} },
 { tab:D("Thesis","Opinnäyte"), title:D("Design meets AI","Suunnittelu kohtaa tekoälyn"), label:D("Jan – Apr 2026 · Ahooy Creative Oy / Savonia UAS","tammi–huhti 2026 · Ahooy Creative Oy / Savonia"),
   exp:D("Bachelor's Thesis Researcher — Figma-to-WordPress agentic AI","Opinnäytetyön tutkija — Figma–WordPress-agenttitekoäly"),
   copy:D("This is where my two worlds joined: an AI system that turns Figma designs into WordPress themes. The designer in me finally taught a machine to do design work.",
          "Tässä kaksi maailmaani yhdistyivät: tekoälyjärjestelmä, joka muuttaa Figma-suunnitelmat WordPress-teemoiksi. Suunnittelija minussa vihdoin opetti koneen tekemään suunnittelutyötä."),
   skills:{en:["LangChain","RAG with ChromaDB","Agentic workflows","Figma API","Research writing"],
           fi:["LangChain","RAG ChromaDB:llä","Agenttipohjaiset työnkulut","Figma API","Tutkimuskirjoittaminen"]} },
 { tab:D("Vision","Näkö"), title:D("Teaching machines to see","Opetin koneita näkemään"), label:D("Apr – Jul 2026 · University of Turku","huhti–heinä 2026 · Turun yliopisto"),
   exp:D("AI Perception Intern, University of Turku","Tekoälyhavaintojen harjoittelija, Turun yliopisto"),
   copy:D("I connected a RealSense depth camera to a ROS robot and used YOLO to detect hazards. A Grafana dashboard showed how far away each detection was.", "Yhdistin RealSense-syvyyskameran ROS-robottiin ja tunnistin vaaroja YOLO-mallilla. Grafana näytti havaintojen etäisyydet."),
   skills:{en:["YOLO11n","OpenCV","RealSense","ROS","Jetson","Real-time perception"],
           fi:["YOLO11n","OpenCV","RealSense","ROS","Jetson","Reaaliaikainen havainnointi"]} },
 { tab:D("Papers","Artikkelit"), title:D("Two papers in one year","Kaksi artikkelia vuodessa"), label:D("2026 · Cambridge & Goa","2026 · Cambridge ja Goa"),
   exp:D("ICICA 2026 (University of Cambridge, UK) · ICT4SD 2026 (Goa, India)","ICICA 2026 (Cambridgen yliopisto, Iso-Britannia) · ICT4SD 2026 (Goa, Intia)"),
   copy:D("Two papers were accepted in 2026. One explored software design with AI agents and RAG. The other introduced INFOTRON, my voice-controlled assistant.", "Kaksi artikkeliani hyväksyttiin vuonna 2026. Toinen käsitteli ohjelmistosuunnittelua tekoälyagenttien ja RAG-menetelmän avulla, toinen kehittämääni puheohjattua INFOTRON-avustajaa."),
   skills:{en:["Voice-first AI","Shipping products","Research communication"],
           fi:["Äänipohjainen tekoäly","Tuotteiden julkaiseminen","Tutkimusviestintä"]} },
 { tab:D("Today","Tänään"), title:D("What comes next?","Mitä seuraavaksi?"), label:D("Today · Kuopio, Finland","Tänään · Kuopio, Suomi"),
   exp:D("Open to AI engineering / research roles","Avoin tekoälyinsinöörin / tutkijan tehtäville"),
   copy:D("I’m looking for an AI engineering or research role where I can build tools with the people who use them. Have a project in mind?", "Etsin työtä tekoälykehityksen tai tutkimuksen parissa. Haluan kehittää työkaluja yhdessä käyttäjien kanssa. Onko sinulla projekti mielessä?"),
   skills:{en:["Continuous learning","Building projects","Finnish language (learning)"],
           fi:["Jatkuva oppiminen","Projektien rakentaminen","Suomen kieli (opiskelen)"]} }
];
var UI = {
  expHead:D("Experience","Kokemus"), skillsHead:D("Skills I learned","Oppimani taidot"),
  collectedHead:D("Skills collected","Kerätyt taidot"),
  count:function(n){ return lang==="fi" ? n+" taitoa tähän mennessä" : n+" skills so far"; },
  nextSkill:D("Next skill…","Seuraava taito…"),
  chapter:function(n){ return lang==="fi" ? "Luku "+n+" / 7" : "Chapter "+n+" / 7"; },
  play:D("Play","Toista"), pause:D("Pause","Tauko"),
  playAria:D("Play the journey","Toista matka"), pauseAria:D("Pause the journey","Keskeytä matka"),
  prevAria:D("Previous chapter","Edellinen luku"), nextAria:D("Next chapter","Seuraava luku"),
  nodeAria:function(n,t){ return (lang==="fi"?"Luku ":"Chapter ")+n+": "+t; }
};
var DWELL = 5800, DWELL_LAST = 9000;
var ORB_GLYPHS = [["◐","Aa","▣","♥"],["</>","Py","{}","✓"],["…","AI","◐","?"],["F→W","RAG","◇","§"],["◎","YOLO","3D","ROS","▣","⚡"],["§","✦","◐"],["…","✦","Aa"]];
var PARTICLE_COLORS = ["#f7c489","#fff3cf","#e08a5f","#a8d4de"];

var nodeBtns = chapters.map(function(ch,i){
  var b = document.createElement("button");
  b.type = "button"; b.className = "j-node";
  b.innerHTML = '<span class="j-node-dot">'+(i+1)+'</span><span class="j-node-label"></span>';
  b.addEventListener("click", function(){ goTo(i, true); });
  b.addEventListener("keydown", function(e){
    var dir = e.key==="ArrowRight" ? 1 : (e.key==="ArrowLeft" ? -1 : 0);
    if(!dir) return; e.preventDefault();
    var n = Math.max(0, Math.min(chapters.length-1, i+dir));
    nodeBtns[n].focus(); goTo(n, true);
  });
  nodesWrap.appendChild(b);
  return b;
});

/* ambient particles, capped */
var particleWrap = document.getElementById("jParticles");
for(var pi=0; pi<22; pi++){
  var p = document.createElement("span");
  p.className = "j-particle";
  var size = 4 + (pi*7)%9;
  p.style.width = size+"px"; p.style.height = size+"px";
  p.style.left = ((pi*47)%100)+"%";
  p.style.background = PARTICLE_COLORS[pi%PARTICLE_COLORS.length];
  p.style.animationDuration = (7 + (pi*13)%8)+"s";
  p.style.animationDelay = (-(pi*1.7)%12)+"s";
  particleWrap.appendChild(p);
}

const film = document.getElementById("storyFilm");
var idx = 0, pos = 0, playing = true, visible = false;
var phase = "stand", dwellElapsed = 0, walk = null, manualHoldUntil = 0;
var prevCollected = [];
var landmarks = Array.prototype.slice.call(world.querySelectorAll(".j-landmark"));

/* --- 8-frame walk cycle (Character 2 sheet, sliced + aligned on one ground line) ---
   Frames advance from travelled ground distance, not a timer: exactly one
   full cycle per STRIDE_CANVAS px of ground at sprite scale, in every walk,
   so planted feet move backward with the path instead of sliding. Cruise
   speed is stride/cycle, so cadence is 90ms/frame manual, 100ms/frame
   autoplay, and slower while accelerating/braking — never faster.
   Distant multi-chapter walks keep that same cadence and stride match: the
   world travel distance is compressed sub-linearly instead (landmarks are
   spaced closer together for that walk, see goTo), so a 1->7 walk takes
   roughly 7-9s of continuous walking past every intermediate landmark. */
var poseImgs = [], walkImgs = [];
for(var pi2=0; pi2<chapters.length; pi2++) poseImgs.push(charEl.querySelector(".p"+pi2));
walkImgs = Array.prototype.slice.call(charEl.querySelectorAll(".walk-frame"));
var bobEl = charEl.querySelector(".j-bob");
var STRIDE_CANVAS = 376;        /* px travelled per 8-frame cycle, in 620px-tall sprite space */
var CYCLE_AUTO = 0.80;          /* cruise cycle seconds, autoplay  (100ms/frame) */
var CYCLE_MANUAL = 0.72;        /* cruise cycle seconds, manual    (90ms/frame) */
var FADE_MS = 300;              /* pose <-> walk crossfade */
var vel = 0;                    /* signed ground speed, px/s */
var walkPhase = 0;              /* cycles, fractional; frame = floor(phase*8)%8 */
var groundPx = 0;               /* cumulative signed ground travel, px (path scroll) */
var spacing = 1;                /* landmark spacing factor: 1 normally, <1 on distant walks */
var cloudOff = 0, midOff = 0, foreOff = 0;  /* parallax offsets, each wrapped by its tile */
var walkOpacity = 0, poseIdx = 0, animTime = 0, lastFrameShown = -1;
function stridePx(){ return STRIDE_CANVAS * (charEl.clientHeight/620); }
function paintChar(){
  var fi = ((Math.floor(walkPhase*8) % 8) + 8) % 8;
  for(var i=0;i<walkImgs.length;i++)
    walkImgs[i].style.opacity = (i===fi ? walkOpacity : 0);
  for(var j=0;j<poseImgs.length;j++)
    if(poseImgs[j]) poseImgs[j].style.opacity = (j===poseIdx ? 1-walkOpacity : 0);
  lastFrameShown = fi;
}

var el = {
  label: document.getElementById("jLabel"), title: document.getElementById("jTitle"),
  copy: document.getElementById("jCopy"), exp: document.getElementById("jExp"),
  expHead: document.getElementById("jExpHead"), skillsHead: document.getElementById("jSkillsHead"),
  chapterSkills: document.getElementById("jChapterSkills"), collected: document.getElementById("jCollected"),
  collectedHead: document.getElementById("jCollectedHead"), count: document.getElementById("jCount"),
  counter: document.getElementById("jCounter"), progress: document.getElementById("jProgressFill"),
  play: document.getElementById("jPlay"), prev: document.getElementById("jPrev"), next: document.getElementById("jNext"),
  inner: document.getElementById("jStageInner"), collectedWrap: document.getElementById("jCollectedWrap")
};
var ICON_PAUSE = '<svg viewBox="0 0 14 14" aria-hidden="true"><rect x="2" y="1" width="3.6" height="12" fill="currentColor"/><rect x="8.4" y="1" width="3.6" height="12" fill="currentColor"/></svg>';
var ICON_PLAY = '<svg viewBox="0 0 14 14" aria-hidden="true"><path d="M3 1l9 6-9 6z" fill="currentColor"/></svg>';

/* chapter spacing is a little under one screen width, so a chapter-to-chapter
   walk is a few full stride cycles at natural cadence (not a long trek) */
function seg(){ return cinema.clientWidth * 0.82; }
function layout(){
  if(walk){ /* keep cadence exact if the sprite size changed under us */
    walk.vp = stridePx()/walk.cycle;
    walk.accel = walk.vp/0.6; walk.decel = walk.vp/0.75;
  }
  renderWorld();
}
/* The path band lives in #jWorld, so the world transform IS the ground
   scroll: it advances exactly stridePx() per walk cycle. It is wrapped by
   the path pattern's 190px tile (landmark positions carry the same wrapped
   offset, so nothing on screen jumps) and the parallax layers keep their
   own wrapped offsets. Landmark i sits at baseX + (i-pos)*seg*spacing;
   with pos advancing stepPx/(seg*spacing) per frame, every landmark moves
   across the screen at exactly ground speed, compressed spacing or not. */
function renderWorld(){
  var w = seg(), cw = cinema.clientWidth;
  var gMod = ((groundPx % 190) + 190) % 190;
  world.style.transform = "translate3d(" + (-gMod) + "px,0,0)";
  document.getElementById("jClouds").style.transform =
    "translate3d(" + (-(((cloudOff % 560) + 560) % 560)) + "px,0,0)";
  document.getElementById("jMid").style.transform =
    "translate3d(" + (-(((midOff % 760) + 760) % 760)) + "px,0,0)";
  document.getElementById("jFore").style.transform =
    "translate3d(" + (-(((foreOff % 460) + 460) % 460)) + "px,0,0)";
  var distantWalk = phase === "walk" && walk && (walk.distant || spacing < 0.999);
  var fadeIn = 1, fadeOut = 1;
  if(distantWalk){
    var st = stridePx();
    /* spacing compresses instantly on departure / restores on arrival;
       neighbours fade in/out over ~one stride so neither jump is visible */
    fadeIn = walk.fromStand ? Math.min(1, walk.travelledPx/(0.9*st)) : 1;
    fadeOut = Math.min(1, Math.abs(walk.target-pos)*w*spacing/(0.9*st));
  }
  landmarks.forEach(function(lm,i){
    lm.style.left = (gMod + cw*0.58 + (i-pos)*w*spacing) + "px";
    var d = Math.abs(i-pos);
    if(distantWalk){
      var op = Math.max(0, Math.min(1, 1.05 - d*0.85));
      if(i !== walk.exempt) op *= fadeIn;
      if(i !== walk.target) op *= fadeOut;
      lm.style.opacity = String(op);
    } else {
      lm.style.opacity = d>1.4 ? "0" : String(Math.max(.25, 1-d*.45));
    }
  });
}
/* advance ground, parallax and the walk cycle by one signed step; the cycle
   phase is ground/stride by construction, so feet cannot slide */
function advanceGround(stepPx){
  groundPx += stepPx;
  cloudOff += stepPx*0.12; midOff += stepPx*0.38; foreOff += stepPx*1.25;
  if(walk) walk.travelledPx += Math.abs(stepPx);
  walkPhase += Math.abs(stepPx)/stridePx();
}
function collectedSkills(upto){
  var out = [];
  for(var i=0;i<=upto;i++) chapters[i].skills[lang].forEach(function(s){ if(out.indexOf(s)<0) out.push(s); });
  return out;
}
function renderChapter(animate, orbs){
  var ch = chapters[idx];
  cinema.setAttribute("data-chapter", idx);
  charEl.setAttribute("data-chapter", idx);
  el.label.textContent = UI.chapter(idx+1);
  el.title.innerHTML = "";
  ch.title[lang].split(" ").forEach(function(word,wi){
    var s = document.createElement("span");
    s.className = "w"; s.style.setProperty("--wi", wi);
    s.textContent = word;
    el.title.appendChild(s);
    el.title.appendChild(document.createTextNode(" "));
  });
  function paint(){
    document.getElementById("jContact").hidden = idx !== chapters.length-1;
    el.copy.textContent = ch.copy[lang];
    el.exp.textContent = ch.exp[lang];
    el.expHead.textContent = ch.label[lang];
    el.skillsHead.textContent = UI.skillsHead[lang];
    el.chapterSkills.innerHTML = "";
    ch.skills[lang].forEach(function(s){
      var li=document.createElement("li"); li.className="j-chip"; li.textContent=s;
      el.chapterSkills.appendChild(li);
    });
    el.collectedHead.textContent = UI.collectedHead[lang];
    var all = collectedSkills(idx);
    el.count.textContent = UI.count(all.length);
    el.collected.innerHTML = "";
    var newCount = 0;
    all.forEach(function(s){
      var li = document.createElement("li");
      var isNew = prevCollected.indexOf(s)<0 && animate;
      li.className = "j-chip" + (isNew ? " new" : "");
      if(isNew) li.style.animationDelay = (0.75 + (newCount++)*0.13) + "s";
      li.textContent = s; el.collected.appendChild(li);
    });
    prevCollected = all;
    el.counter.textContent = UI.chapter(idx+1);
    nodeBtns.forEach(function(b,i){
      b.classList.toggle("current", i===idx);
      b.classList.toggle("passed", i<idx);
      b.setAttribute("aria-label", UI.nodeAria(i+1, chapters[i].title[lang]));
      b.querySelector(".j-node-label").textContent = chapters[i].tab[lang];
      if(i===idx) b.setAttribute("aria-current","step"); else b.removeAttribute("aria-current");
    });
    el.prev.setAttribute("aria-label", UI.prevAria[lang]);
    el.next.setAttribute("aria-label", UI.nextAria[lang]);
    renderPlayBtn();
    el.inner.classList.remove("fading");
    if(orbs) flyOrbs();
  }
  if(animate && !reducedJ){
    el.inner.classList.add("fading");
    setTimeout(paint, 180);
  } else paint();
}
function flyOrbs(){
  if(reducedJ || !el.collectedWrap.open) return;
  var stageRect = cinema.getBoundingClientRect();
  var targetRect = el.collectedWrap.getBoundingClientRect();
  var glyphs = ORB_GLYPHS[idx] || ["✦"];
  glyphs.slice(0,4).forEach(function(g,i){
    var orb = document.createElement("span");
    orb.className = "j-orb"; orb.textContent = g;
    var sx = stageRect.width*0.58, sy = stageRect.height*0.42;
    orb.style.left = sx+"px"; orb.style.top = sy+"px";
    cinema.appendChild(orb);
    var tx = (targetRect.left - stageRect.left) + 60 + i*90 - sx;
    var ty = (targetRect.top - stageRect.top) + 30 - sy;
    var anim = orb.animate([
      { transform:"translate(0,0) scale(.4)", opacity:0 },
      { transform:"translate("+(i*26-40)+"px,-90px) scale(1.15)", opacity:1, offset:.28 },
      { transform:"translate("+(tx*.55)+"px,"+(ty*.35-70)+"px) scale(1)", opacity:1, offset:.62 },
      { transform:"translate("+tx+"px,"+ty+"px) scale(.55)", opacity:.9 }
    ], { duration:1150, delay:i*130, easing:"cubic-bezier(.22,.61,.36,1)", fill:"forwards" });
    anim.onfinish = function(){ orb.remove(); };
    setTimeout(function(){ if(orb.parentNode) orb.remove(); }, 2200+i*130);
  });
}
function renderPlayBtn(){
  el.play.innerHTML = (playing ? ICON_PAUSE : ICON_PLAY) + "<span>" + (playing ? UI.pause[lang] : UI.play[lang]) + "</span>";
  el.play.setAttribute("aria-label", playing ? UI.pauseAria[lang] : UI.playAria[lang]);
  el.play.setAttribute("aria-pressed", playing ? "true" : "false");
}
function arrive(i, orbs){
  idx = i; pos = i; phase = "stand"; dwellElapsed = 0; walk = null; vel = 0;
  spacing = 1; /* full landmark spacing restored; neighbours already faded out */
  poseIdx = i; /* walkOpacity finishes fading to the pose in the frame loop */
  renderWorld();
  cinema.classList.add("arrived");
  charEl.classList.remove("walking");
  charEl.classList.add("standing");
  charEl.setAttribute("data-chapter", i);
  renderChapter(true, orbs !== false);
}
function goTo(target, manual){
  if(manual){
    const top = document.querySelector("header").getBoundingClientRect().bottom + 12;
    const gap = cinema.getBoundingClientRect().top - top;
    if(gap < -1 && cinema.offsetHeight + top + 70 <= innerHeight){
      window.scrollBy({top:gap, behavior:reducedJ ? "instant" : "smooth"});
    }
  }

  if(reducedJ || !playing || Math.abs(target-pos) < 0.001){
    walkOpacity = 0;
    arrive(target,false);
    charEl.classList.remove("flip");
    el.progress.style.width = "0%";
    paintChar();
    return;
  }
  if(manual) manualHoldUntil = Date.now() + 14000;
  if(target === idx && phase === "stand"){ dwellElapsed = 0; return; }
  var fromStand = phase !== "walk";
  var distCh = Math.abs(target - pos);
  var stride = stridePx();
  var cycle = manual ? CYCLE_MANUAL : CYCLE_AUTO;
  var vp = stride / cycle;   /* cruise ground speed: cadence fixed, stride exact */

  // Compress the distance for long jumps while keeping footsteps aligned.
  var totalPx = Math.min(distCh * seg(), vp * (manual ? 1.15 : 2.2));
  var sWalk = distCh ? totalPx / (distCh * seg()) : 1;
  /* departing from a stand, spacing compresses at once (neighbours are
     off-screen and fade in, see renderWorld); retargeting mid-walk blends
     spacing over ~0.45s so landmarks drift closer/apart instead of jumping */
  var sFrom = fromStand ? sWalk : spacing;
  spacing = sFrom;
  walk = { from: pos, target: target, vp: vp, cycle: cycle,
           accel: vp/0.6, decel: vp/0.75,
           sWalk: sWalk, sFrom: sFrom, blend: fromStand ? 1 : 0,
           distant: sWalk < 0.999,
           fromStand: fromStand,
           exempt: Math.max(0, Math.min(chapters.length-1, Math.round(pos))),
           travelledPx: 0, totalPx: totalPx, fadingIn: false };
  if(fromStand) walkPhase = Math.round(walkPhase); /* depart on a contact frame */
  phase = "walk";
  cinema.classList.remove("arrived");
  /* distant walks step the sky/sun through each chapter as he passes it;
     single walks keep transitioning straight to the target chapter */
  cinema.setAttribute("data-chapter", walk.distant ? Math.round(pos) : target);
  charEl.classList.remove("standing");
  charEl.classList.add("walking");
  if(target !== pos) charEl.classList.toggle("flip", target < pos);
  charEl.style.setProperty("--step", (cycle/2).toFixed(3)+"s");
  renderWorld();
}

el.play.addEventListener("click", function(){
  playing = !playing;
  manualHoldUntil = 0;
  if(playing && idx===chapters.length-1 && !walk) goTo(0,false);
  renderPlayBtn();
});
el.prev.addEventListener("click", function(){
  var base = phase==="walk" && walk ? walk.target : idx;
  goTo((base - 1 + chapters.length) % chapters.length, true);
});
el.next.addEventListener("click", function(){
  var base = phase==="walk" && walk ? walk.target : idx;
  goTo((base + 1) % chapters.length, true);
});
window.addEventListener("resize", layout);

if("IntersectionObserver" in window){
  new IntersectionObserver(function(es){
    es.forEach(function(e){
      visible = e.isIntersecting;
      cinema.classList.toggle("offscreen", !visible);
      particleWrap.style.display = visible ? "" : "none";
    });
  }, {threshold: 0.08}).observe(section);
} else visible = true;

layout();
paintChar();

section.classList.add("j-anim");
if(reducedJ){
  playing = false;
  el.play.hidden = true;
  el.progress.hidden = true;
  renderChapter(false,false);
} else {
  prevCollected = [];
  renderChapter(false, false);
  paintChar();
  var last = null;
  (function frame(ts){
    if(last === null) last = ts;
    var dtMs = Math.min(100, ts - last); last = ts;
    /* paused / off-screen / hidden: freeze mid-stride, resume from same phase */
    if(playing && !film.open && visible && !document.hidden){
      var dt = dtMs/1000;
      animTime += dtMs;
      var fadeTarget = 0;
      if(phase === "walk" && walk){
        /* blend landmark spacing when retargeted mid-walk */
        if(walk.blend < 1){
          walk.blend = Math.min(1, walk.blend + dt/0.45);
          var bt = walk.blend, bs = bt*bt*(3 - 2*bt);
          spacing = walk.sFrom + (walk.sWalk - walk.sFrom)*bs;
        }
        /* remaining ground distance: chapters left at the current spacing */
        var remainPx = (walk.target - pos) * seg() * spacing;
        var dir = remainPx >= 0 ? 1 : -1;
        /* cruise at stride/cycle, but slow early enough to stop exactly on
           the chapter: desired speed follows the braking curve sqrt(2*a*d) */
        var desired = dir * Math.min(walk.vp, Math.sqrt(2*walk.decel*Math.abs(remainPx)));
        var rate = (Math.abs(desired) > Math.abs(vel) && (desired>=0) === (vel>=0))
                   ? walk.accel : walk.decel;
        if(vel < desired) vel = Math.min(desired, vel + rate*dt);
        else if(vel > desired) vel = Math.max(desired, vel - rate*dt);
        var stepPx = vel * dt;
        if((Math.abs(stepPx) >= Math.abs(remainPx) && (stepPx>=0) === (remainPx>=0)) ||
           (Math.abs(remainPx) < 2 && Math.abs(vel) < 34)){
          advanceGround(remainPx);
          pos = walk.target;
          arrive(walk.target, true);
        } else {
          advanceGround(stepPx);
          pos += stepPx / (seg() * spacing);
          if(walk.distant){
            var near = Math.max(0, Math.min(chapters.length-1, Math.round(pos)));
            if(cinema.getAttribute("data-chapter") !== String(near))
              cinema.setAttribute("data-chapter", near);
          }
          renderWorld();
          var done = 1 - Math.abs(walk.target - pos) /
                     Math.max(0.001, Math.abs(walk.target - walk.from));
          el.progress.style.width = Math.max(0, Math.min(100, done*100))+"%";
          /* begin crossfading into the chapter pose ~300ms before stopping */
          var remainAfter = Math.abs((walk.target - pos) * seg() * spacing);
          if(remainAfter < Math.max(36, Math.abs(vel)*0.34)){
            if(!walk.fadingIn){ walk.fadingIn = true; poseIdx = walk.target; }
            fadeTarget = 0;
          } else fadeTarget = 1;
        }
      } else if(phase === "stand"){
        var dwell = idx===chapters.length-1 ? DWELL_LAST : DWELL;
        if(!el.collectedWrap.open && Date.now()>manualHoldUntil){
          dwellElapsed += dtMs;
          el.progress.style.width = Math.min(100, dwellElapsed/dwell*100)+"%";
          if(dwellElapsed>=dwell){
            if(idx===chapters.length-1){
              playing = false;
              renderPlayBtn();
            } else goTo(idx+1,false);
          }
        }
      }
      /* pose <-> walk crossfade, ~300ms either way */
      if(walkOpacity < fadeTarget) walkOpacity = Math.min(fadeTarget, walkOpacity + dtMs/FADE_MS);
      else if(walkOpacity > fadeTarget) walkOpacity = Math.max(fadeTarget, walkOpacity - dtMs/FADE_MS);
      if(walkOpacity === 0 && phase === "stand") charEl.classList.remove("flip");
      paintChar();
      /* body bob synced to the cycle (low at contact, high at passing) + slight
         forward tilt while moving; gentle breathing while standing in a pose */
      var speedF = walk ? Math.min(1, Math.abs(vel) / walk.vp) : 0;
      var bobAmp = charEl.clientHeight * 0.011;
      var bobY = -bobAmp * (0.5 - 0.5*Math.cos(walkPhase*Math.PI*4)) * walkOpacity
                 + Math.sin(animTime/1150) * 1.6 * (1-walkOpacity);
      var tilt = 1.15 * speedF * walkOpacity * (charEl.classList.contains("flip") ? -1 : 1)
                 + Math.sin(animTime/1700) * 0.18 * (1-walkOpacity);
      bobEl.style.transform = "translateY(" + bobY.toFixed(2) + "px) rotate(" + tilt.toFixed(3) + "deg)";
    }
    requestAnimationFrame(frame);
  })(performance.now());
}


const video = film.querySelector("video");
section.querySelector(".j-watch").addEventListener("click", () => {
  film.showModal();
  video.src = "journey/" + lang + ".mp4";
  video.play().catch(() => {}); // Native controls remain available.
});
film.addEventListener("close", () => {
  video.pause();
  video.removeAttribute("src");
  video.load();
});
new MutationObserver(() => {
  lang = document.documentElement.lang === "fi" ? "fi" : "en";
  prevCollected = collectedSkills(idx);
  renderChapter(false,false);
}).observe(document.documentElement,{attributes:true,attributeFilter:["lang"]});
})();
