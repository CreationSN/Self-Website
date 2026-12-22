(()=>{
var lang = "en";
var projects = {
  figma: {
    title: {en:"Figma-to-WordPress Agentic AI", fi:"Figma–WordPress-agenttitekoäly"},
    cat: {en:"Agentic AI · RAG · Thesis research", fi:"Agenttipohjainen tekoäly · RAG · Opinnäytetyötutkimus"},
    brief: {en:"An agentic AI system that reads a Figma design and produces a WordPress theme you can deploy.", fi:"Agenttipohjainen tekoälyjärjestelmä, joka lukee Figma-suunnitelman ja tuottaa käyttöön otettavan WordPress-teeman."},
    role: {en:"Bachelor's Thesis Researcher at Ahooy Creative Oy, commissioned by Savonia UAS (Jan–Apr 2026). I designed and built the pipeline end to end.", fi:"Opinnäytetyön tutkija Ahooy Creative Oy:ssä, toimeksiantajana Savonia (tammi–huhti 2026). Suunnittelin ja rakensin putken alusta loppuun."},
    problem: {en:"Turning a Figma design into a WordPress theme by hand is slow and repetitive. The same layout decisions get rebuilt manually, page after page, even though the design already contains the information.", fi:"Figma-suunnitelman muuttaminen WordPress-teemaksi käsin on hidasta ja toistuvaa. Samat asettelupäätökset rakennetaan manuaalisesti uudelleen sivu sivulta, vaikka suunnitelma jo sisältää tarvittavan tiedon."},
    steps: {en:["I read the design through the Figma API instead of copying it by eye.","I turned the design into structured data the system could reason about.","I used LangChain agents with ChromaDB RAG to generate the WordPress theme.","I checked the result against the original design and refined the pipeline."],
            fi:["Luin suunnitelman Figma API:n kautta sen sijaan, että olisin kopioinut sen silmämääräisesti.","Muutin suunnitelman rakenteiseksi dataksi, jota järjestelmä pystyi käsittelemään.","Käytin LangChain-agentteja ja ChromaDB-RAG:ia WordPress-teeman tuottamiseen.","Tarkistin lopputuloksen alkuperäistä suunnitelmaa vasten ja hioin putkea."]},
    tools: {en:["Python","LangChain","ChromaDB","Figma REST API","WordPress"], fi:["Python","LangChain","ChromaDB","Figma REST API","WordPress"]},
    skills: {en:["Designing agentic workflows","Building a RAG pipeline","API integration","How WordPress themes are structured","Research writing"],
             fi:["Agenttipohjaisten työnkulkujen suunnittelu","RAG-putken rakentaminen","API-integraatiot","WordPress-teemojen rakenne","Tutkimuskirjoittaminen"]},
    outcome: {en:"My Savonia bachelor's thesis, and a paper accepted at ICICA 2026, University of Cambridge, UK.", fi:"Savonian opinnäytetyöni sekä artikkeli, joka hyväksyttiin ICICA 2026 -konferenssiin Cambridgen yliopistoon, Iso-Britanniaan."},
    link: "https://www.theseus.fi/handle/10024/916300",
    linkLabel: {en:"Read the thesis ↗", fi:"Lue opinnäytetyö ↗"}
  },
  infotron: {
    title: {en:"INFOTRON", fi:"INFOTRON"},
    cat: {en:"Voice-driven personal AI assistant", fi:"Ääniohjattu henkilökohtainen tekoälyavustaja"},
    brief: {en:"A personal AI assistant you talk to, built to test how voice-first interaction changes everyday tasks.", fi:"Henkilökohtainen tekoälyavustaja, jolle puhutaan — rakennettu testaamaan, miten äänipohjainen vuorovaikutus muuttaa arjen tehtäviä."},
    role: {en:"Designer and developer of the assistant, from concept to working prototype.", fi:"Avustajan suunnittelija ja kehittäjä konseptista toimivaan prototyyppiin."},
    problem: {en:"Most assistants are text-only and struggle with everyday, multilingual use. Typing is a barrier when your hands are busy or when you would rather speak your own language.", fi:"Useimmat avustajat toimivat vain tekstillä ja kamppailevat arjen monikielisessä käytössä. Kirjoittaminen on este, kun kädet ovat varattuina tai kun haluaisit puhua omaa kieltäsi."},
    steps: {en:["I prototyped the voice interaction in Google AI Studio.","I added visual recognition so the assistant could respond to what it sees, not only what it hears.","I connected everyday task automation to the conversation.","I tested and refined the conversation flow until it felt natural."],
            fi:["Prototyypin äänivuorovaikutuksen Google AI Studiossa.","Lisäsin visuaalisen tunnistuksen, jotta avustaja pystyi vastaamaan myös näkemäänsä, ei vain kuulemaansa.","Yhdistin arjen tehtävien automaation keskusteluun.","Testasin ja hioin keskustelun kulkua, kunnes se tuntui luonnolliselta."]},
    tools: {en:["Google AI Studio","Voice interaction","Multilingual AI"], fi:["Google AI Studio","Äänivuorovaikutus","Monikielinen tekoäly"]},
    skills: {en:["Voice UX design","Rapid AI prototyping","Multimodal interaction design"],
             fi:["Äänikäyttöliittymien suunnittelu","Nopea tekoälyprototypointi","Multimodaalisen vuorovaikutuksen suunnittelu"]},
    outcome: {en:"A paper accepted at ICT4SD 2026 in Goa, India.", fi:"Artikkeli, joka hyväksyttiin ICT4SD 2026 -konferenssiin Goaan, Intiaan."}
  },
  webfitlab: {
    title: {en:"WebFitLab", fi:"WebFitLab"},
    cat: {en:"Website checks as a PDF report", fi:"Verkkosivutarkistukset PDF-raporttina"},
    brief: {en:"Sandesh built a full-stack tool that checks a website’s SEO and usability, compares pages and produces PDF reports for business and technical readers.", fi:"Sandesh rakensi full stack -sovelluksen, joka tarkistaa hakukoneoptimoinnin ja käytettävyyden, vertailee sivuja ja tuottaa PDF-raportteja yrityksille ja kehittäjille."},
    role: {en:"Full-stack developer. I built the interface, page checks and PDF reports.", fi:"Full stack -kehittäjä. Rakensin käyttöliittymän, sivutarkistukset ja PDF-raportit."},
    problem: {en:"Website checks are scattered across tools and hard to share with a client or team. Raw scores do not tell an owner what to fix first.", fi:"Verkkosivutarkistukset ovat hajallaan eri työkaluissa ja vaikeita jakaa asiakkaalle tai tiimille. Raakapisteet eivät kerro omistajalle, mitä korjata ensin."},
    steps: {en:["I defined the checks that actually matter to a site owner.","I built the checking flow around those checks.","I turned the results into a clear PDF report.","I kept the whole flow simple enough to use in minutes."],
            fi:["Määrittelin tarkistukset, joilla on oikeasti merkitystä sivuston omistajalle.","Rakensin tarkistusprosessin niiden ympärille.","Muutin tulokset selkeäksi PDF-raportiksi.","Pidän koko prosessin niin yksinkertaisena, että sitä voi käyttää minuuteissa."]},
    tools: {en:["Frontend · HTML, CSS, JavaScript","Backend · Cloudflare Workers","Database · Cloudflare D1","Hosting · Cloudflare Pages","Local preview · Python, FastAPI, ReportLab"], fi:["Käyttöliittymä · HTML, CSS, JavaScript","Palvelin · Cloudflare Workers","Tietokanta · Cloudflare D1","Julkaisu · Cloudflare Pages","Paikallinen versio · Python, FastAPI, ReportLab"]},
    skills: {en:["Product thinking","Report and information design","Shipping a tool end to end"],
             fi:["Tuoteajattelu","Raporttien ja tiedon suunnittelu","Työkalun julkaiseminen alusta loppuun"]},
    outcome: {en:"Live on the web and ready to try.", fi:"Julkaistu verkossa ja kokeiltavissa."},
    link: "https://webfitlab.pages.dev/",
    linkLabel: {en:"Visit WebFitLab ↗", fi:"Siirry WebFitLabiin ↗"}
  },
  tron: {
    title: {en:"TRON Object Detection", fi:"TRON-kohteentunnistus"},
    cat: {en:"Computer vision · Object detection", fi:"Konenäkö · Kohteentunnistus"},
    brief: {en:"Teaching a camera to find and label objects in real time.", fi:"Kameran opettaminen löytämään ja nimeämään kohteita reaaliajassa."},
    role: {en:"Developer — model setup, detection pipeline and testing.", fi:"Kehittäjä — mallin käyttöönotto, tunnistusputki ja testaus."},
    problem: {en:"Detecting and locating objects reliably in real time is hard when light and angles keep changing. A model that works in one frame can fail in the next.", fi:"Kohteiden luotettava tunnistaminen ja paikantaminen reaaliajassa on vaikeaa, kun valo ja kuvakulmat muuttuvat jatkuvasti. Malli, joka toimii yhdessä ruudussa, voi epäonnistua seuraavassa."},
    steps: {en:["I built the detection pipeline.","I ran it on images and video to see how it behaved.","I drew bounding boxes to verify the results visually.","I tuned the setup until the detections were stable."],
            fi:["Rakensin tunnistusputken.","Ajoin sitä kuvilla ja videolla nähdäkseni, miten se käyttäytyy.","Piirsin rajauslaatikot tulosten visuaalista tarkistamista varten.","Säädin asetuksia, kunnes tunnistukset olivat vakaita."]},
    tools: {en:["Python","YOLO11n","ByteTrack","OpenCV","ROS Noetic","RealSense","InfluxDB","Grafana"], fi:["Python","YOLO11n","ByteTrack","OpenCV","ROS Noetic","RealSense","InfluxDB","Grafana"]},
    skills: {en:["Computer vision fundamentals","Model inference","Real-time processing","Debugging vision systems"],
             fi:["Konenäön perusteet","Mallien päättely (inference)","Reaaliaikainen käsittely","Konenäköjärjestelmien vianetsintä"]},
outcome:{en:"I tested depth estimates on TRON, displayed live readings in Grafana and verified email alerts for fire and smoke.",fi:"Testasin etäisyysarvioita TRON-robotilla, näytin mittaukset Grafanassa ja varmistin palo- ja savuhälytykset sähköpostitse."}, gallery:true
  },
  telegram: {
    title: {en:"Telegram WordPress Demo", fi:"Telegram WordPress -demo"},
    cat: {en:"Automation demo", fi:"Automaatiodemo"},
    brief: {en:"Website owners preview and approve changes in Telegram before anything goes live.", fi:"Verkkosivujen omistajat esikatselevat ja hyväksyvät muutokset Telegramissa ennen julkaisua."},
    role: {en:"Builder of the demo workflow.", fi:"Demon työnkulun rakentaja."},
    problem: {en:"Site owners are afraid to publish changes they have not seen. Updates get delayed because nobody wants a surprise on the live site.", fi:"Sivustojen omistajat pelkäävät julkaista muutoksia, joita he eivät ole nähneet. Päivitykset viivästyvät, koska kukaan ei halua yllätyksiä julkaistulle sivustolle."},
    steps: {en:["I built a preview flow inside Telegram, where the owner already is.","The owner sees the change before it is published.","The owner approves, and only then does anything go live."],
            fi:["Rakensin esikatseluprosessin Telegramiin, missä omistaja jo on.","Omistaja näkee muutoksen ennen sen julkaisua.","Omistaja hyväksyy, ja vasta sitten muutos julkaistaan."]},
    tools: {en:["Telegram","WordPress"], fi:["Telegram","WordPress"]},
    skills: {en:["Human-in-the-loop design","Approval workflows"],
             fi:["Ihminen mukana prosessissa -suunnittelu","Hyväksyntätyönkulut"]},
    outcome: {en:"A working demo of approval-before-publish automation.", fi:"Toimiva demo hyväksyntä ennen julkaisua -automaatiosta."}
  },
  pielispakari: {
    title: {en:"Pielispakari Website Redesign", fi:"Pielispakarin verkkosivujen uudistus"},
    cat: {en:"Design concept — not client work", fi:"Suunnittelukonsepti — ei asiakastyö"},
    brief: {en:"A bilingual Finnish/English redesign concept for Pielispakari, a Finnish bakery. This is a concept I made myself, not commissioned client work.", fi:"Kaksikielinen suomi/englanti-uudistuskonsepti Pielispakarille, suomalaiselle leipomolle. Tämä on itse tekemäni konsepti, ei tilattu asiakastyö."},
    role: {en:"Designer and developer of the concept.", fi:"Konseptin suunnittelija ja kehittäjä."},
    problem: {en:"Many linked product and news pages returned 404, and the products were hard to browse. Visitors following the site's own links hit dead ends.", fi:"Monet linkitetyt tuote- ja uutissivut palauttivat 404-virheen, ja tuotteita oli vaikea selata. Sivuston omia linkkejä seuraavat kävijät päätyivät umpikujiin."},
    steps: {en:["I audited 87 pages of the existing site.","I mapped where the broken links and browsing problems were.","I redesigned a bilingual FI/EN catalog with filters."],
            fi:["Auditoin 87 sivua olemassa olevasta sivustosta.","Kartoitin, missä rikkinäiset linkit ja selausongelmat olivat.","Suunnittelin uudelleen kaksikielisen FI/EN-tuotekatalogin suodattimilla."]},
    tools: {en:["Web design","Site audit"], fi:["Verkkosuunnittelu","Sivustoauditointi"]},
    skills: {en:["UX auditing","Bilingual FI/EN design"],
             fi:["Käyttökokemuksen auditointi","Kaksikielinen FI/EN-suunnittelu"]},
    outcome: {en:"A complete bilingual redesign concept, built from the audit findings.", fi:"Valmis kaksikielinen uudistuskonsepti, rakennettu auditoinnin löydösten pohjalta."}
  },
  copilot: {
    title: {en:"Copilot Studio Agent for Savonia", fi:"Copilot Studio -agentti Savonialle"},
    cat: {en:"AI agent", fi:"Tekoälyagentti"},
    brief: {en:"A Microsoft Copilot Studio agent I built and refined for Savonia University of Applied Sciences over about a year.", fi:"Microsoft Copilot Studio -agentti, jonka rakensin ja jota hioin Savonia-ammattikorkeakoululle noin vuoden ajan."},
    role: {en:"AI Agent Developer at Savonia UAS (Jun 2025–May 2026).", fi:"Tekoälyagenttien kehittäjä Savoniassa (kesä 2025–touko 2026)."},
    problem: {en:"Students and staff spend time searching for information that already exists. The answers are there — finding them is the slow part.", fi:"Opiskelijat ja henkilöstö käyttävät aikaa jo olemassa olevan tiedon etsimiseen. Vastaukset ovat olemassa — niiden löytäminen on hidasta."},
    steps: {en:["I mapped the questions people ask most often.","I built the agent in Microsoft Copilot Studio.","I tested the answers with real questions.","I refined the agent based on what the testing showed."],
            fi:["Kartoitin kysymykset, joita ihmiset kysyvät useimmin.","Rakensin agentin Microsoft Copilot Studiossa.","Testasin vastauksia oikeilla kysymyksillä.","Hioin agenttia testauksen tulosten perusteella."]},
    tools: {en:["Microsoft Copilot Studio"], fi:["Microsoft Copilot Studio"]},
    skills: {en:["Conversational design","Enterprise AI tools","Testing with stakeholders"],
             fi:["Keskustelusuunnittelu","Yritystason tekoälytyökalut","Testaus sidosryhmien kanssa"]},
    outcome: {en:"An agent developed and refined over a year-long role at the university.", fi:"Agentti, jota kehitettiin ja hiottiin vuoden mittaisessa tehtävässä ammattikorkeakoulussa."}
  }
};
portfolioProjects=projects;
var currentProject = null;
var dialog = document.getElementById("projectDialog");

function fillDialog(key, sourceBtn){
  var p = projects[key]; if(!p) return;
  currentProject = key;
  var visual = document.getElementById("dialogVisual");
  if(sourceBtn){
    var svg = sourceBtn.querySelector(".schematic svg");
    visual.innerHTML = svg ? svg.outerHTML : "";
  }
  document.getElementById("dialogCat").textContent = p.cat[lang];
  document.getElementById("dialogTitle").textContent = p.title[lang];
  document.getElementById("dialogBrief").textContent = p.brief[lang];
  document.getElementById("dialogRole").textContent = p.role[lang];
  document.getElementById("dialogProblem").textContent = p.problem[lang];
  var steps = document.getElementById("dialogSteps");
  steps.innerHTML = "";
  p.steps[lang].forEach(function(step, i){
    var li = document.createElement("li");
    var num = document.createElement("span"); num.className = "step-num";
    num.textContent = ("0" + (i + 1)).slice(-2);
    var text = document.createElement("span"); text.textContent = step;
    li.appendChild(num); li.appendChild(text); steps.appendChild(li);
  });
  var tools = document.getElementById("dialogTools");
  tools.innerHTML = "";
  p.tools[lang].forEach(function(tool){
    var li = document.createElement("li"); li.textContent = tool; tools.appendChild(li);
  });
  var skills = document.getElementById("dialogSkills");
  skills.innerHTML = "";
  p.skills[lang].forEach(function(skill){
    var li = document.createElement("li"); li.textContent = skill; skills.appendChild(li);
  });
  document.getElementById("dialogOutcome").textContent = p.outcome[lang];
  var linkWrap = document.getElementById("dialogLink");
  linkWrap.innerHTML = "";
if(p.gallery){["TRON · Intel RealSense","Grafana · InfluxDB","ROS · Grafana"].forEach((caption,i)=>{const img=new Image();img.src="tron"+i+".webp";img.alt=caption;linkWrap.append(img)})}
  if(p.link){
    var a = document.createElement("a");
    a.className = "btn"; a.href = p.link; a.target = "_blank"; a.rel = "noopener";
    a.textContent = p.linkLabel[lang];
    linkWrap.appendChild(a);
  }
  var actions = document.getElementById("dialogActions");
  actions.innerHTML = "";
  var close = document.createElement("button");
  close.type = "button"; close.className = "link-quiet";
  close.style.background = "none"; close.style.borderTop = "0"; close.style.borderLeft = "0"; close.style.borderRight = "0";
  close.style.cursor = "pointer"; close.style.font = "inherit"; close.style.minHeight = "44px";
  close.textContent = (lang === "fi" ? "Sulje" : "Close");
  close.addEventListener("click", function(){ dialog.close(); });
  actions.appendChild(close);
}

document.querySelectorAll("[data-project]").forEach(function(btn){
  btn.addEventListener("click", function(){
    fillDialog(btn.getAttribute("data-project"), btn);
    document.getElementById("dialogBody").scrollTop = 0;
    if(typeof dialog.showModal === "function"){ dialog.showModal(); }
    else { dialog.setAttribute("open",""); }
  });
});
document.getElementById("dialogClose").addEventListener("click", function(){ dialog.close(); });
dialog.addEventListener("click", function(e){
  var r = dialog.getBoundingClientRect();
  if(e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom){ dialog.close(); }
});

function setLang(next){
  lang = next;
  document.documentElement.lang = next;
  document.title = next === "fi"
    ? "Sandesh Neupane — Tekoäly- ja ohjelmistokehittäjä"
    : "Sandesh Neupane — AI & Software Developer";
  document.querySelectorAll("[data-en]").forEach(function(el){
    var v = el.getAttribute("data-" + next);
    if(v !== null) el.innerHTML = v;
  });
  document.querySelectorAll("[data-aria-en]").forEach(function(el){
    var v = el.getAttribute("data-aria-" + next);
    if(v !== null) el.setAttribute("aria-label", v);
  });
  document.querySelectorAll("[data-alt-en]").forEach(function(el){
    var v = el.getAttribute("data-alt-" + next);
    if(v !== null) el.setAttribute("alt", v);
  });
  document.getElementById("btnFi").setAttribute("aria-pressed", next === "fi" ? "true" : "false");
  document.getElementById("btnEn").setAttribute("aria-pressed", next === "en" ? "true" : "false");
  if(dialog.open && currentProject) fillDialog(currentProject, null);
}
for(const code of ["en","fi"])document.getElementById(code==="fi"?"btnFi":"btnEn").onclick=()=>{if(code===lang)return;try{sessionStorage.setItem("switchLang","1")}catch{}location.href=location.pathname+(code==="fi"?"?lang=fi":"")+location.hash}

var menuBtn = document.getElementById("menuBtn");
var mobileLinks = document.getElementById("mobileLinks");
menuBtn.addEventListener("click", function(){
  var open = mobileLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
});
mobileLinks.querySelectorAll("a").forEach(function(a){
  a.addEventListener("click", function(){
    mobileLinks.classList.remove("open");
    menuBtn.setAttribute("aria-expanded","false");
  });
});


/* ===== cofounder-inspired motion (adapted, editorial palette) ===== */
(function(){
document.documentElement.classList.add("js");
var reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
function onScreen(el, cb, margin){
  if(!("IntersectionObserver" in window)){ cb(true); return; }
  new IntersectionObserver(function(es){ es.forEach(function(e){ cb(e.isIntersecting); }); },{threshold:0.05,rootMargin:margin||"0px"}).observe(el);
}
/* header shadow after hero */
var header=document.querySelector("header");
window.addEventListener("scroll",function(){ header.classList.toggle("scrolled", window.scrollY>40); },{passive:true});
/* gentle reveals, once */
if(reduced || !("IntersectionObserver" in window)){
  document.querySelectorAll(".reveal").forEach(function(el){ el.classList.add("in"); });
} else {
  var rio=new IntersectionObserver(function(es){ es.forEach(function(e){ if(e.isIntersecting||e.boundingClientRect.bottom<0){ e.target.classList.add("in"); rio.unobserve(e.target); } }); },{threshold:0.05,rootMargin:"0px 0px 140px 0px"});
  document.querySelectorAll(".reveal").forEach(function(el){ rio.observe(el); });
}
/* ---- pixel dissolve ---- */
function seeded(x,y){ var n=Math.sin(x*127.1+y*311.7)*43758.5453; return n-Math.floor(n); }
function drawDissolve(canvas, reverse, progress){
  var w=canvas.clientWidth, h=canvas.clientHeight; if(!w||!h) return;
  var dpr=Math.min(window.devicePixelRatio||1,2);
  canvas.width=w*dpr; canvas.height=h*dpr;
  var ctx=canvas.getContext("2d"); ctx.scale(dpr,dpr);
  var cell=w<560?12:16, cols=Math.ceil(w/cell), rows=Math.ceil(h/cell);
  for(var y=0;y<rows;y++) for(var x=0;x<cols;x++){
    var t=rows<=1?0:y/(rows-1);
    var density=reverse?Math.pow(t,1.5):Math.pow(1-t,1.5);
    var r=seeded(x,y+(reverse?91:0));
    if(r>density) continue;
    var appear=(reverse?1-t:t)*0.55+r*0.45;
    if(appear>progress) continue;
    ctx.fillStyle = r<0.10 ? "#b14a24" : (r<0.20 ? "#6f6455" : "#171310");
    ctx.fillRect(x*cell, y*cell, cell-1, cell-1);
  }
}
function setupDissolve(id, reverse){
  var canvas=document.getElementById(id); if(!canvas) return;
  drawDissolve(canvas,reverse,1);
  if(!reduced){
    var started=false;
    onScreen(canvas,function(vis){
      if(!vis||started) return; started=true;
      var t0=null;
      function frame(ts){ if(!t0)t0=ts; var pr=0.45+0.55*Math.min(1,(ts-t0)/900); drawDissolve(canvas,reverse,pr); if(pr<1) requestAnimationFrame(frame); }
      requestAnimationFrame(frame);
    },"0px 0px 320px 0px");
  }
  var rt; window.addEventListener("resize",function(){ clearTimeout(rt); rt=setTimeout(function(){ drawDissolve(canvas,reverse,1); },180); });
}
setupDissolve("dissolveHero",false);
setupDissolve("dissolveFooter",true);

/* ---- rotating activity cards (real signals only) ---- */
var activitySets=[
 [{c:"",t:{en:"Paper accepted — ICICA 2026",fi:"Artikkeli hyväksytty — ICICA 2026"},d:{en:"University of Cambridge, UK",fi:"Cambridgen yliopisto, Iso-Britannia"}},
  {c:"ink",t:{en:"Thesis published",fi:"Opinnäytetyö julkaistu"},d:{en:"Theseus — Savonia UAS",fi:"Theseus — Savonia"}},
  {c:"grey",t:{en:"AI perception intern — 2026",fi:"Tekoälyhavaintojen harjoittelija — 2026"},d:{en:"University of Turku",fi:"Turun yliopisto"}}],
 [{c:"",t:{en:"INFOTRON — ICT4SD 2026",fi:"INFOTRON — ICT4SD 2026"},d:{en:"Voice-driven AI assistant, Goa, India",fi:"Ääniohjattu tekoälyavustaja, Goa, Intia"}},
  {c:"ink",t:{en:"Copilot Studio agent",fi:"Copilot Studio -agentti"},d:{en:"Built for Savonia UAS",fi:"Rakennettu Savonialle"}},
  {c:"grey",t:{en:"Based in Kuopio",fi:"Asuinpaikka Kuopio"},d:{en:"Right to work in Finland",fi:"Työoikeus Suomessa"}}]
];
var actEl=document.getElementById("activity"), actSet=0, actVisible=true, actHover=false;
function renderActivity(){
  actEl.setAttribute("aria-label", lang==="fi"?"Viimeaikainen työ":"Recent work");
  actEl.innerHTML=activitySets[actSet].map(function(a){
    return '<div class="act-card"><span class="act-dot '+a.c+'"></span><span><span class="act-title">'+a.t[lang]+'</span><br><span class="act-detail">'+a.d[lang]+'</span></span></div>';
  }).join("");
}
if(actEl){
  renderActivity();
  onScreen(actEl,function(v){ actVisible=v; });
  actEl.addEventListener("mouseenter",function(){ actHover=true; });
  actEl.addEventListener("mouseleave",function(){ actHover=false; });
  actEl.addEventListener("focusin",function(){ actHover=true; });
  actEl.addEventListener("focusout",function(){ actHover=false; });
  if(!reduced){
    (function rotate(){
      setTimeout(function(){
        if(document.hidden||!actVisible||actHover){ rotate(); return; }
        actEl.classList.add("fading");
        setTimeout(function(){ actSet=1-actSet; renderActivity(); actEl.classList.remove("fading"); rotate(); },620);
      },11000);
    })();
  }
}

/* ---- clickable auto-demo ---- */
var demoTools={
 figma:{prompt:{en:"Convert this Figma design into a WordPress theme",fi:"Muunna tämä Figma-suunnitelma WordPress-teemaksi"},
  steps:{en:["Reading the design","Extracting layout and styles","Generating theme files","Ready to preview"],fi:["Luetaan suunnitelmaa","Poimitaan asettelu ja tyylit","Luodaan teematiedostot","Valmis esikatseluun"]},
  status:{en:"Steps complete",fi:"Vaiheet valmiina"},target:4,suffix:" / 4",
  visual:'<svg viewBox="0 0 320 240" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="26" y="42" width="104" height="156"/><path d="M26 68h104"/><path d="M42 150a36 36 0 0 1 72 0" stroke="#b14a24"/><circle cx="78" cy="112" r="11" stroke="#b14a24"/><path d="M146 120h34M172 110l10 10-10 10" stroke="#b14a24"/><rect x="196" y="42" width="98" height="156"/><path d="M196 68h98M212 88h66M212 104h66M212 132h30v30h-30zM252 132h26v30h-26z"/></svg>'},
 infotron:{prompt:{en:"Tell me what is on my schedule today",fi:"Kerro, mitä kalenterissani on tänään"},
  steps:{en:["Listening","Understanding the request","Preparing an answer","Speaking the reply"],fi:["Kuunnellaan","Ymmärretään pyyntö","Valmistellaan vastausta","Puhutaan vastaus"]},
  status:{en:"Steps complete",fi:"Vaiheet valmiina"},target:4,suffix:" / 4",
  visual:'<svg viewBox="0 0 320 240" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M24 120h272" stroke-dasharray="2 6"/><path d="M52 104v32M76 92v56M100 76v88M124 96v48"/><path d="M148 60v120M172 84v72M196 100v40" stroke="#b14a24" stroke-width="2.2"/><path d="M220 88v64M244 104v32M268 112v16"/><circle cx="160" cy="120" r="72" stroke-dasharray="2 7"/></svg>'},
 webfitlab:{prompt:{en:"Check this website and make me a report",fi:"Tarkista tämä verkkosivusto ja tee raportti"},
  steps:{en:["Checking the pages","Reviewing the basics","Building the PDF report","Report ready to share"],fi:["Tarkistetaan sivuja","Käydään perusasiat läpi","Rakennetaan PDF-raporttia","Raportti valmis jaettavaksi"]},
  status:{en:"Steps complete",fi:"Vaiheet valmiina"},target:4,suffix:" / 4",
  visual:'<svg viewBox="0 0 320 240" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="70" y="30" width="150" height="180"/><path d="M92 62h106M92 82h106M92 102h70"/><rect x="92" y="126" width="14" height="14"/><path d="M95 133l4 4 7-8" stroke="#b14a24"/><path d="M118 133h64"/><rect x="92" y="154" width="14" height="14"/><path d="M95 161l4 4 7-8" stroke="#b14a24"/><path d="M118 161h48"/><circle cx="222" cy="158" r="40" stroke="#b14a24" stroke-width="2"/><path d="M250 188l34 34" stroke="#b14a24" stroke-width="2.4"/></svg>'},
 tron:{prompt:{en:"Detect the objects in this camera frame",fi:"Tunnista kohteet tästä kamerakuvasta"},
  steps:{en:["Loading the frame","Scanning the scene","Drawing bounding boxes","Objects labelled"],fi:["Ladataan kuvaa","Skannataan näkymää","Piirretään rajauslaatikot","Kohteet nimetty"]},
  status:{en:"Objects detected",fi:"Kohteita tunnistettu"},target:3,suffix:"",
  visual:'<svg viewBox="0 0 320 240" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M20 60h280M20 120h280M20 180h280M80 20v200M160 20v200M240 20v200" stroke="#cbbfa6"/><g class="tb"><rect x="44" y="44" width="92" height="92" stroke="#b14a24" stroke-width="2"/><circle cx="90" cy="90" r="26"/><path d="M44 44h44v16H44z" fill="#b14a24" stroke="none"/></g><g class="tb"><rect x="186" y="96" width="96" height="76"/><path d="M210 172l24-44 24 44"/><path d="M186 96h40v14h-40z" fill="currentColor" stroke="none"/></g><g class="tb"><rect x="96" y="168" width="52" height="40"/><circle cx="122" cy="188" r="11"/></g></svg>'}
};
var demoOrder=["figma","infotron","webfitlab","tron"], demoIdx=0, demoTimers=[], demoToken=0, demoVisible=false, demoManualHold=0, demoStarted=false;
var promptEl=document.getElementById("demoPrompt"), dotsEl=document.getElementById("demoDots"),
    stepsEl=document.getElementById("demoSteps"), counterEl=document.getElementById("demoCounter"),
    statusEl=document.getElementById("demoStatusLabel"), visualEl=document.getElementById("demoVisual"),
    hintEl=document.getElementById("demoHint"), panelEl=document.getElementById("demoPanel");
function demoLater(fn,ms){ demoTimers.push(setTimeout(fn,ms)); }
function demoClear(){ demoTimers.forEach(clearTimeout); demoTimers=[]; demoToken++; }
function setCounter(tool,n){ counterEl.textContent=n+(demoTools[tool].suffix||""); }
function showFinal(tool){
  var d=demoTools[tool];
  promptEl.textContent=d.prompt[lang]; dotsEl.classList.remove("show");
  stepsEl.innerHTML=d.steps[lang].map(function(st){ return '<li class="show"><span class="check">✓</span><span>'+st+'</span></li>'; }).join("");
  statusEl.textContent=d.status[lang]; setCounter(tool,d.target);
  visualEl.innerHTML=d.visual;
  visualEl.querySelectorAll(".tb").forEach(function(b){ b.classList.add("show"); });
}
function selectTab(tool,focus){
  document.querySelectorAll(".demo-tab").forEach(function(tab){
    var on=tab.getAttribute("data-tool")===tool;
    tab.setAttribute("aria-selected",on?"true":"false"); tab.tabIndex=on?0:-1;
    if(on&&focus) tab.focus();
  });
  panelEl.setAttribute("aria-labelledby","tab-"+tool);
}
function playDemo(tool){
  demoClear(); var token=demoToken, d=demoTools[tool];
  selectTab(tool,false);
  if(reduced){ showFinal(tool); return; }
  promptEl.textContent=""; dotsEl.classList.remove("show"); stepsEl.innerHTML="";
  statusEl.textContent=d.status[lang]; setCounter(tool,0); visualEl.innerHTML=d.visual;
  var text=d.prompt[lang], i=0;
  (function type(){
    if(token!==demoToken) return;
    if(document.hidden||!demoVisible){ demoLater(type,600); return; }
    promptEl.textContent=text.slice(0,++i);
    if(i<text.length){ demoLater(type,30); return; }
    dotsEl.classList.add("show");
    demoLater(function(){
      if(token!==demoToken) return;
      dotsEl.classList.remove("show");
      d.steps[lang].forEach(function(st,k){
        demoLater(function(){
          if(token!==demoToken) return;
          var li=document.createElement("li");
          li.innerHTML='<span class="check">✓</span><span></span>';
          li.querySelector("span:last-child").textContent=st;
          stepsEl.appendChild(li);
          requestAnimationFrame(function(){ li.classList.add("show"); });
          var boxes=visualEl.querySelectorAll(".tb");
          if(boxes.length) boxes[Math.min(k,boxes.length-1)].classList.add("show");
          setCounter(tool, Math.round(d.target*(k+1)/d.steps[lang].length));
          if(k===d.steps[lang].length-1) scheduleNext(token);
        }, 620*(k+1));
      });
    },800);
  })();
}
function scheduleNext(token){
  if(reduced) return;
  var hold=Math.max(2400, demoManualHold-Date.now());
  demoLater(function advance(){
    if(token!==demoToken) return;
    if(document.hidden||!demoVisible){ demoLater(advance,800); return; }
    demoIdx=(demoIdx+1)%demoOrder.length;
    playDemo(demoOrder[demoIdx]);
  },hold);
}
document.querySelectorAll(".demo-tab").forEach(function(tab){
  tab.addEventListener("click",function(){
    demoIdx=demoOrder.indexOf(tab.getAttribute("data-tool"));
    demoManualHold=Date.now()+12000;
    if(hintEl) hintEl.classList.add("gone");
    playDemo(demoOrder[demoIdx]);
  });
  tab.addEventListener("keydown",function(e){
    var dir=e.key==="ArrowRight"||e.key==="ArrowDown"?1:(e.key==="ArrowLeft"||e.key==="ArrowUp"?-1:0);
    if(!dir) return; e.preventDefault();
    demoIdx=(demoIdx+dir+demoOrder.length)%demoOrder.length;
    demoManualHold=Date.now()+12000;
    if(hintEl) hintEl.classList.add("gone");
    playDemo(demoOrder[demoIdx]); selectTab(demoOrder[demoIdx],true);
  });
});
onScreen(document.getElementById("demoWindow"),function(v){
  demoVisible=v;
  if(v&&!demoStarted){ demoStarted=true; playDemo(demoOrder[demoIdx]); }
});
if(reduced){ showFinal("figma"); demoStarted=true; }

/* ---- process expanding cards ---- */
var procLines=[
 {en:"› What problem are we solving, and for whom?",fi:"› Minkä ongelman ratkaisemme, ja kenelle?"},
 {en:"› Prototype first, then the real thing.",fi:"› Ensin prototyyppi, sitten varsinainen tuote."},
 {en:"› Try it with real people. Fix what breaks.",fi:"› Kokeile oikeilla ihmisillä. Korjaa mikä hajoaa."},
 {en:"› Ship it, watch it, refine it.",fi:"› Julkaise, seuraa, hio."}
];
var procCards=[].slice.call(document.querySelectorAll(".proc-card")), procIdx=0,
    procVisible=false, procHover=false, procElapsed=0, procLast=null, procTypeTimer=null;
function typeProc(idx,instant){
  clearInterval(procTypeTimer);
  var el=procCards[idx].querySelector("[data-proc-type]"), text=procLines[idx][lang];
  if(instant||reduced){ el.textContent=text; return; }
  el.textContent=""; var i=0;
  procTypeTimer=setInterval(function(){
    el.textContent=text.slice(0,++i);
    if(i>=text.length) clearInterval(procTypeTimer);
  },32);
}
function activateProc(idx,instant){
  procIdx=idx; procElapsed=0;
  procCards.forEach(function(card,k){
    card.classList.toggle("active",k===idx);
    card.querySelector(".proc-head").setAttribute("aria-expanded",k===idx?"true":"false");
    if(k!==idx) card.querySelector(".proc-progress").style.width="0";
  });
  typeProc(idx,instant);
}
procCards.forEach(function(card,k){
  card.querySelector(".proc-head").addEventListener("click",function(){ activateProc(k,false); });
});
var procList=document.getElementById("processList");
onScreen(procList,function(v){ procVisible=v; });
procList.addEventListener("mouseenter",function(){ procHover=true; });
procList.addEventListener("mouseleave",function(){ procHover=false; });
procList.addEventListener("focusin",function(){ procHover=true; });
procList.addEventListener("focusout",function(){ procHover=false; });
activateProc(0,reduced);
if(!reduced){
  (function procFrame(ts){
    if(procLast===null) procLast=ts;
    var dt=ts-procLast; procLast=ts;
    if(procVisible&&!procHover&&!document.hidden){
      procElapsed+=dt;
      var bar=procCards[procIdx].querySelector(".proc-progress");
      bar.style.width=Math.min(100,procElapsed/6000*100)+"%";
      if(procElapsed>=6000) activateProc((procIdx+1)%procCards.length,false);
    }
    requestAnimationFrame(procFrame);
  })(performance.now());
}

/* ---- language switch: re-render animated state ---- */
var origSetLang=setLang;
setLang=function(next){
  origSetLang(next);
  if(actEl) renderActivity();
  if(demoStarted) playDemo(demoOrder[demoIdx]); else showFinal(demoOrder[demoIdx]);
  typeProc(procIdx,true);
};
})();


setLang(new URLSearchParams(location.search).get("lang")==="fi"?"fi":"en");})();