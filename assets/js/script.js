/* ---------- data ---------- */
var PROJECTS=[
 {id:"labcraft",img:"assets/img/project-labcraft.jpg",alt:"LabCraft homepage and sign-in page side by side — the automatic practicum report generator for LabTIF UAD",title:"LabCraft",cls:"t-lab",tagline:"A practicum report generator my classmates actually use.",
  gallery:[
   ["assets/img/labcraft-hero.png","Homepage — hero"],
   ["assets/img/labcraft-login.png","Sign in"],
   ["assets/img/labcraft-wizard-1.png","Wizard — Step 1: Module & Profile"],
   ["assets/img/labcraft-wizard-2.png","Wizard — Step 2: Pre-Test"],
   ["assets/img/labcraft-wizard-3.png","Wizard — Step 3: Practicum Steps"],
   ["assets/img/labcraft-wizard-4.png","Wizard — Step 4: Post-Test"],
   ["assets/img/labcraft-wizard-5.png","Wizard — Step 5: Review & Download"],
   ["assets/img/labcraft-katalog.png","Module catalog"],
   ["assets/img/labcraft-standar-format.png","Standard format"],
   ["assets/img/labcraft-riwayat.png","History"],
   ["assets/img/labcraft-faq.png","FAQ"],
   ["assets/img/labcraft-pengembang.png","Developers"],
   ["assets/img/labcraft-signup.png","Sign up"],
   ["assets/img/labcraft-hero-m.png","Homepage — hero (mobile)"],
   ["assets/img/labcraft-login-m.png","Sign in (mobile)"],
   ["assets/img/labcraft-wizard-1-m.png","Wizard — Step 1: Module & Profile (mobile)"],
   ["assets/img/labcraft-wizard-2-m.png","Wizard — Step 2: Pre-Test (mobile)"],
   ["assets/img/labcraft-wizard-3-m.png","Wizard — Step 3: Practicum Steps (mobile)"],
   ["assets/img/labcraft-wizard-4-m.png","Wizard — Step 4: Post-Test (mobile)"],
   ["assets/img/labcraft-wizard-5-m.png","Wizard — Step 5: Review & Download (mobile)"],
   ["assets/img/labcraft-katalog-m.png","Module catalog (mobile)"],
   ["assets/img/labcraft-standar-format-m.png","Standard format (mobile)"],
   ["assets/img/labcraft-riwayat-m.png","History (mobile)"],
   ["assets/img/labcraft-faq-m.png","FAQ (mobile)"],
   ["assets/img/labcraft-pengembang-m.png","Developers (mobile)"],
   ["assets/img/labcraft-signup-m.png","Sign up (mobile)"]
  ],
  tags:["Python","SQLite","Live"],
  meta:[["Role","Solo builder"],["Status","Live & in use"],["Year","2026"]],
  problem:"Every week, Informatics students have to write practicum reports in the same format, over and over. Doing it manually is slow and the formatting is easy to get wrong.",
  built:"LabCraft is a web wizard: pick the practicum and its schedule slot, fill in your data, and a clean, ready-to-submit report is generated for you. It has an admin panel, saved drafts, and schedule slots for each practicum (Data Structures, Databases, Data Communication & Computer Networks, Statistics).",
  points:["A step-by-step wizard so no section gets skipped","Saved drafts you can pick up anytime","SQLite in WAL mode so it stays fast under shared use","An admin panel for managing access"],
  link:"https://labcraft.mardiansa.my.id",linkLabel:"Open LabCraft ↗"},
 {id:"pos",img:"assets/img/pos-kasir.png",alt:"POS-Offline cashier screen for the Warmindo Anca demo store — warmindo product grid with a cart totaling Rp 16.000",title:"POS-Offline",cls:"t-pos",tagline:"An offline point-of-sale app for small businesses — it works without internet.",
  gallery:[
   ["assets/img/pos-kasir.png","Cashier — product grid & cart"],
   ["assets/img/pos-dashboard.png","Dashboard — today's sales at a glance"],
   ["assets/img/pos-pembayaran.png","Payment — cash"],
   ["assets/img/pos-pembayaran-qris.png","Payment — static QRIS"],
   ["assets/img/pos-produk.png","Products — the warmindo menu"],
   ["assets/img/pos-produk-2.png","Products — more of the menu"],
   ["assets/img/pos-riwayat.png","Transaction history"],
   ["assets/img/pos-riwayat-detail.png","Transaction detail — order #3, Rp 40.000"],
   ["assets/img/pos-laporan.png","Sales reports"],
   ["assets/img/pos-laporan-2.png","Reports — busy hours"],
   ["assets/img/pos-pengaturan.png","Settings"],
   ["assets/img/pos-printer.png","Bluetooth receipt printer"],
   ["assets/img/pos-data.png","Data — backup & export"],
   ["assets/img/pos-toko.png","Store profile — Warmindo Anca"]
  ],
  tags:["React Native","TypeScript","Expo"],
  meta:[["Role","Solo builder"],["Status","Open source"],["Year","2026"]],
  problem:"Many small businesses have unstable internet connections but still need a digital cash register. Most point-of-sale apps require being online.",
  built:"POS-Offline is a point-of-sale app built with Expo / React Native + TypeScript that works fully offline: data is stored locally in SQLite, with static QRIS payments, 58mm Bluetooth receipt printing, sales reports, and CSV export.",
  points:["100% offline — local data via expo-sqlite","Static QRIS for cashless payments","58mm Bluetooth receipt printing","Reports and CSV export for bookkeeping"],
  link:"https://github.com/AndiMardiansa/POS-Offline",linkLabel:"View on GitHub ↗"},
 {id:"sikeu",img:"assets/img/project-sikeu.jpg",alt:"SiKeu Mahasiswa dashboard — balance card, monthly income and expenses, savings target progress, and recent transactions",title:"SiKeu Mahasiswa",cls:"t-sikeu",tagline:"A student finance tracker — income, expenses, savings targets, and monthly reports.",
  tags:["PHP native","MySQL","Open source"],
  meta:[["Role","Solo builder"],["Status","Open source"],["Year","2026"]],
  problem:"Student money disappears fast — allowance, freelance income, rent, food, data packages — and most students have no idea where it went until the balance is empty. Notes apps and spreadsheets rarely survive past the first week.",
  built:"SiKeu Mahasiswa is a full-stack finance app in native PHP (PDO) + MySQL with a vanilla HTML/CSS/JS frontend, no framework anywhere. Students register and log in with their NIM, then track income and expenses from a dashboard that pulls everything live from a JSON API: balance, this month's totals, a 6-month income-vs-expense chart, a savings target with a progress ring and an estimate of how many months are left, and monthly reports that print straight to PDF.",
  points:["NIM login & registration with hashed passwords and sessions","A live dashboard: balance, monthly totals, recent transactions","A 6-month SVG chart built from real transaction data","Savings targets with progress tracking and a finish-date estimate","Monthly reports with a month picker, printable to PDF","Prepared statements throughout — no SQL injection holes"],
  link:"https://github.com/AndiMardiansa/sikeu-mahasiswa",linkLabel:"View on GitHub ↗"},
 {id:"ppdb",img:"assets/img/project-ppdb.jpg",alt:"PPDB App homepage for SMK Negeri 3 Palu — new student admissions",title:"PPDB App",cls:"t-ppdb",tagline:"A new student admissions system for SMK Negeri 3 Palu.",
  tags:["Laravel 12","MySQL","Live"],
  meta:[["Role","Solo builder"],["Status","Live"],["Year","2026"]],
  problem:"Manual new student admissions (PPDB) mean long queues and applicant data that is hard to manage. The school needed an online system so prospective students can register from anywhere.",
  built:"The PPDB App is built on Laravel 12 + MySQL: prospective students register and fill in the admission form online, while the school admin manages applicant data from a dashboard. It is deployed with SSL and publicly accessible.",
  points:["Online registration and admission forms","An admin dashboard for applicant data","Laravel 12 + MySQL, with a clean modern-framework structure","Live with SSL on a public subdomain"],
  link:"https://ppdb-smkn3palu.wuaze.com",linkLabel:"Open the PPDB App ↗"},
 {id:"checker",img:"assets/img/project-laprak-checker.jpg",alt:"laprak-checker dashboard after login — practicum report review statistics",title:"laprak-checker",cls:"t-check",tagline:"A tool for practicum assistants to review and grade student reports.",
  tags:["PHP","MySQL","Live"],
  meta:[["Role","Solo builder"],["Status","Live & in use"],["Year","2026"]],
  problem:"Practicum assistants have to review dozens of reports every week. With manual records, grades and revision notes easily get lost — and students have no idea whether their report has been checked yet.",
  built:"laprak-checker is a web app for assistants: log in with an assistant account, review incoming reports, and give grades and revision notes — all recorded neatly in one place. The layout is responsive, so it works well on a phone in the lab.",
  points:["Assistant accounts with individual profiles","Grades and revision notes recorded per report","A responsive UI, comfortable on phone and laptop","Deployed and used for practicums"],
  link:"https://laprakchecker.mardiansa.my.id",linkLabel:"Open laprak-checker ↗"},
 {id:"trekkit",img:"assets/img/project-trekkit.jpg",alt:"TrekKit homepage after login — camping gear rental with the full catalog",title:"TrekKit",cls:"t-trek",tagline:"A camping gear rental system — catalog, cart, and reservations.",
  tags:["PHP native","MySQL","Live"],
  meta:[["Role","Solo builder"],["Status","Live"],["Year","2026"]],
  problem:"Camping gear rental shops usually track stock and reservations by hand. TrekKit digitizes that: customers browse the catalog, add gear to a cart, and reserve it — while the admin manages gear and stock from a dashboard.",
  built:"Built with native PHP (PDO) + MySQL, no framework, to really understand the foundations. The catalog now holds 18 items across 6 categories, complete with photos, daily prices, and availability status.",
  points:["An 18-item catalog with category filters","Cart and reservations with user accounts","An admin dashboard for gear and stock","Deployed and publicly accessible"],
  link:"https://trekkit-rental.wuaze.com",linkLabel:"Open TrekKit ↗"},
 {id:"twibbon",img:"assets/img/project-twibbon.jpg",alt:"Twibbon Generator MENARIK Season 5 — photo upload with live preview",title:"Twibbon Generator",cls:"t-twibbon",tagline:"Make your own twibbon: upload a photo, fit the frame, download. Done.",
  tags:["JavaScript","Canvas","Open source"],
  meta:[["Role","Solo builder"],["Status","Open source"],["Year","2026"]],
  problem:"At every campus event or campaign, everyone is asked to post a twibbon — but fitting a photo into a frame manually is a hassle, especially for people who do not use design apps.",
  built:"Twibbon Generator turns the process into three clicks: upload your photo, adjust its position and size inside the frame, then download the result ready to post on social media. Everything runs in the browser with Canvas — nothing is uploaded to a server.",
  points:["Upload and position your photo right in the browser","A real-time preview before downloading","A final image ready for Instagram / WhatsApp","No server — your photo goes nowhere"],
  link:"https://github.com/AndiMardiansa/twibbon-menarik",linkLabel:"View on GitHub ↗"}
];

/* ---------- render work ---------- */
function mockHTML(c1,c2){return '<div class="mock"><div class="bar"><i style="background:#ff6b6b"></i><i style="background:#ffd84d"></i><i style="background:#2fbf8f"></i></div>'+
 '<div class="skel mid"></div><div class="skel"></div><div class="skel short"></div>'+
 '<div class="row"><div class="chipbox" style="background:'+c1+'"></div><div class="chipbox" style="background:'+c2+'"></div><div class="chipbox" style="background:#eef3fb"></div></div></div>';}
var MOCKS=[["#bcd9fb","#ffe3d3"],["#ffd9c4","#dbeafe"],["#c4e0fb","#ecd9fb"],["#c9d4fb","#d3f0fb"],["#e3d9fb","#ffd9e8"],["#bdeed6","#fff0c9"],["#ffe9c4","#ffd9e8"]];
document.getElementById("workGrid").innerHTML=PROJECTS.map(function(p,i){
 /* address bar shows the project's real address: its live site, or the
    repo when there is no live deployment */
 var addr=p.link.replace(/^https?:\/\//,"");
 return '<button class="proj reveal" data-id="'+p.id+'" aria-haspopup="dialog" aria-label="'+p.title+' — read the case study">'+
  '<span class="proj-index" aria-hidden="true">0'+(i+1)+'</span>'+
  '<span class="browser">'+
   '<span class="browser-bar" aria-hidden="true"><span class="browser-dots"><i></i><i></i><i></i></span>'+
   '<span class="browser-url">'+addr+'</span></span>'+
   (p.img?'<span class="thumb shot"><img src="'+p.img+'" alt="'+p.alt+'" loading="lazy"></span>'
         :'<span class="thumb '+p.cls+'">'+mockHTML(MOCKS[i][0],MOCKS[i][1])+'</span>')+
  '</span>'+
  '<span class="proj-body"><h3>'+p.title+'</h3><p>'+p.tagline+'</p>'+
  '<span class="tags">'+p.tags.map(function(t){return '<span class="tag">'+t+'</span>';}).join("")+'</span>'+
  '<span class="open-hint">Read the case study <span class="arr">→</span></span></span></button>';
}).join("");

/* ---------- modal ---------- */
var overlay=document.getElementById("overlay"),currentProject=null;
function openProject(id){
 var p=PROJECTS.filter(function(x){return x.id===id;})[0]; if(!p)return;
 currentProject=p;
 document.getElementById("sheetTitle").textContent=p.title;
 document.getElementById("sheetHead").className="sheet-head "+p.cls;
 document.getElementById("sheetBody").innerHTML=
  '<p style="font-size:18px;color:var(--ink);font-weight:600;margin-top:0">'+p.tagline+'</p>'+
  '<div class="meta">'+p.meta.map(function(m){return '<div><small>'+m[0]+'</small><b>'+m[1]+'</b></div>';}).join("")+'</div>'+
  '<h4>The problem</h4><p>'+p.problem+'</p>'+
  '<h4>What I built</h4><p>'+p.built+'</p>'+
  '<h4>Highlights</h4><ul>'+p.points.map(function(x){return '<li>'+x+'</li>';}).join("")+'</ul>'+
  (p.gallery?'<h4>Screenshots</h4>'+
   '<div class="shot-carousel" role="region" aria-roledescription="carousel" aria-label="'+p.title+' screenshots">'+
    '<div class="shot-stage" id="shotStage">'+
     '<button class="shot-main" id="shotMain" aria-label="View larger: '+p.gallery[0][1]+'">'+
      '<img id="shotImg" src="'+p.gallery[0][0]+'" alt="'+p.title+' — '+p.gallery[0][1]+'"></button>'+
     '<span class="car-count shot-count" id="shotCount">1 / '+p.gallery.length+'</span>'+
     '<button class="car-btn car-prev" id="shotPrev" aria-label="Previous screenshot">‹</button>'+
     '<button class="car-btn car-next" id="shotNext" aria-label="Next screenshot">›</button>'+
    '</div>'+
    '<p class="shot-cap" id="shotCap" aria-live="polite">'+p.gallery[0][1]+'</p>'+
    '<div class="shot-thumbs" id="shotThumbs">'+p.gallery.map(function(g,i){
      return '<button class="shot-thumb'+(i===0?" active":"")+'" data-shot="'+i+'" aria-label="View screenshot '+(i+1)+' of '+p.gallery.length+': '+g[1]+'">'+
       '<img src="'+g[0]+'" alt="" loading="lazy"></button>';
     }).join("")+'</div>'+
   '</div>':"")+
  '<div class="tags" style="margin:22px 0">'+p.tags.map(function(t){return '<span class="tag">'+t+'</span>';}).join("")+'</div>'+
  '<a class="btn primary" href="'+p.link+'" target="_blank" rel="noopener">'+p.linkLabel+'</a>';
 initShotCarousel(p);
 overlay.classList.add("open"); document.body.style.overflow="hidden";
 document.getElementById("closeBtn").focus();
}
function closeModal(){overlay.classList.remove("open");document.body.style.overflow="";}
document.getElementById("workGrid").addEventListener("click",function(e){
 var b=e.target.closest(".proj"); if(b)openProject(b.dataset.id);
});
document.getElementById("closeBtn").addEventListener("click",closeModal);
overlay.addEventListener("click",function(e){if(e.target===overlay)closeModal();});

/* ---------- screenshot lightbox ---------- */
var lightbox=document.getElementById("lightbox"),lbImg=document.getElementById("lbImg"),
    lbCap=document.getElementById("lbCap"),lbShots=[],lbIdx=0;
function showShot(i){
 lbIdx=(i+lbShots.length)%lbShots.length;
 lbImg.src=lbShots[lbIdx][0];
 lbImg.alt=(currentProject?currentProject.title:"Screenshot")+" — "+lbShots[lbIdx][1];
 lbCap.textContent=lbShots[lbIdx][1]+"  ·  "+(lbIdx+1)+" / "+lbShots.length;
}
function openLightbox(shots,i){lbShots=shots;showShot(i);lightbox.classList.add("open");
 document.getElementById("lbClose").focus();}
function closeLightbox(){lightbox.classList.remove("open");lbImg.removeAttribute("src");}
/* ---------- screenshot carousel (project modal) ----------
   Manual only, no autoplay: arrows on desktop, swipe on touch,
   thumbnail strip to jump. Tapping the stage opens the lightbox. */
var gal=null;
function goShot(n){
 if(!gal)return;
 var shots=gal.shots;
 gal.idx=(n+shots.length)%shots.length;
 var g=shots[gal.idx];
 gal.img.classList.remove("swap"); void gal.img.offsetWidth;
 gal.img.src=g[0];
 gal.img.alt=(currentProject?currentProject.title:"Screenshot")+" — "+g[1];
 gal.img.classList.add("swap");
 gal.main.setAttribute("aria-label","View larger: "+g[1]);
 gal.count.textContent=(gal.idx+1)+" / "+shots.length;
 gal.cap.textContent=g[1];
 gal.thumbs.forEach(function(b,i){b.classList.toggle("active",i===gal.idx);});
 var btn=gal.thumbs[gal.idx];
 var delta=btn.getBoundingClientRect().left-gal.strip.getBoundingClientRect().left
  -(gal.strip.clientWidth-btn.clientWidth)/2;
 gal.strip.scrollBy({left:delta,behavior:reducedMotion?"auto":"smooth"});
 /* preload the neighbours so prev/next feels instant */
 [gal.idx-1,gal.idx+1].forEach(function(i){
  var pre=new Image(); pre.src=shots[(i+shots.length)%shots.length][0];
 });
}
function initShotCarousel(p){
 gal=null;
 if(!p.gallery)return;
 var strip=document.getElementById("shotThumbs");
 gal={shots:p.gallery,idx:0,
  img:document.getElementById("shotImg"),
  main:document.getElementById("shotMain"),
  cap:document.getElementById("shotCap"),
  count:document.getElementById("shotCount"),
  strip:strip,
  thumbs:Array.prototype.slice.call(strip.children),
  suppressClickUntil:0};
 document.getElementById("shotPrev").addEventListener("click",function(){goShot(gal.idx-1);});
 document.getElementById("shotNext").addEventListener("click",function(){goShot(gal.idx+1);});
 gal.main.addEventListener("click",function(){
  if(Date.now()<gal.suppressClickUntil)return; /* that was a swipe, not a tap */
  openLightbox(gal.shots,gal.idx);
 });
 strip.addEventListener("click",function(e){
  var b=e.target.closest(".shot-thumb"); if(b)goShot(parseInt(b.dataset.shot,10));
 });
 var touchX=null;
 var stage=document.getElementById("shotStage");
 stage.addEventListener("touchstart",function(e){touchX=e.touches[0].clientX;},{passive:true});
 stage.addEventListener("touchend",function(e){
  if(touchX===null)return;
  var dx=e.changedTouches[0].clientX-touchX; touchX=null;
  if(Math.abs(dx)>42){
   gal.suppressClickUntil=Date.now()+400;
   goShot(gal.idx+(dx<0?1:-1));
  }
 },{passive:true});
 goShot(0);
}
document.getElementById("lbClose").addEventListener("click",closeLightbox);
document.getElementById("lbPrev").addEventListener("click",function(){showShot(lbIdx-1);});
document.getElementById("lbNext").addEventListener("click",function(){showShot(lbIdx+1);});
lightbox.addEventListener("click",function(e){if(e.target===lightbox)closeLightbox();});
document.addEventListener("keydown",function(e){
 if(lightbox.classList.contains("open")){
  if(e.key==="Escape")closeLightbox();
  else if(e.key==="ArrowLeft")showShot(lbIdx-1);
  else if(e.key==="ArrowRight")showShot(lbIdx+1);
 }else if(overlay.classList.contains("open")){
  if(e.key==="Escape")closeModal();
  else if(gal&&e.key==="ArrowLeft"){e.preventDefault();goShot(gal.idx-1);}
  else if(gal&&e.key==="ArrowRight"){e.preventDefault();goShot(gal.idx+1);}
 }
});

/* ---------- hero title: split into letters for the per-letter hover ---------- */
function letterWord(word){
 var w=document.createElement("span"); w.className="word";
 word.split("").forEach(function(ch){
  var c=document.createElement("span"); c.className="char"; c.textContent=ch; w.appendChild(c);
 });
 return w;
}
function splitLetters(el){
 Array.prototype.slice.call(el.childNodes).forEach(function(node){
  if(node.nodeType===3){
   var frag=document.createDocumentFragment();
   node.textContent.split(/(\s+)/).forEach(function(part){
    if(!part)return;
    frag.appendChild(/^\s+$/.test(part)?document.createTextNode(" "):letterWord(part));
   });
   el.replaceChild(frag,node);
  }else if(node.nodeType===1&&node.id!=="rotator"){
   splitLetters(node);
  }
 });
}
var heroTitle=document.querySelector(".hero h1");
if(heroTitle)splitLetters(heroTitle);

/* ---------- rotator ---------- */
var words=["builds","ships","solves","experiments"],wi=0,rot=document.getElementById("rotator");
function setRotator(word){
 rot.textContent=""; rot.appendChild(letterWord(word));
 if(heroTitle)heroTitle.setAttribute("aria-label","Developer who "+word+" things.");
}
setRotator(words[0]);
setInterval(function(){wi=(wi+1)%words.length;rot.style.opacity=0;
 setTimeout(function(){setRotator(words[wi]);rot.style.opacity=1;},220);},2400);
rot.style.transition="opacity .22s";

/* ---------- marquee ---------- */
var items=["Web Development","PHP · Laravel","React Native","Python","MySQL","Robotics","UI Design","Deploy & Hosting","Problem Solving"];
var seq=items.map(function(t){return "<span>"+t+" ✦</span>";}).join("");
document.getElementById("mq").innerHTML=seq+seq;

/* ---------- stars ---------- */
var stars=document.getElementById("stars"),sh="";
for(var i=0;i<240;i++){
 var sz=(Math.random()<0.82?1.6:2.8)+(Math.random()*1.1);
 sh+='<span class="star" style="left:'+(Math.random()*99)+'%;top:'+(Math.random()*98)+'%;width:'+sz.toFixed(1)+'px;height:'+sz.toFixed(1)+'px;animation-delay:'+(Math.random()*3).toFixed(2)+'s;animation-duration:'+(1.8+Math.random()*2.6).toFixed(2)+'s"></span>';
}
stars.innerHTML=sh;

/* ---------- theme ----------
   Default follows the visitor's local time (light 06:00–17:59, dark
   otherwise), set early in <head>. The toggle overrides it manually;
   once overridden, the clock no longer changes the theme. */
var themeBtn=document.getElementById("themeBtn");
var themeManual=false;
function darkForNow(){var h=new Date().getHours();return h<6||h>=18;}
function setTheme(dark){
 document.documentElement.setAttribute("data-theme",dark?"dark":"light");
 themeBtn.textContent=dark?"☾":"☀";
 themeBtn.setAttribute("aria-pressed",dark?"true":"false");
 themeBtn.setAttribute("aria-label",dark?"Switch to day mode":"Switch to night mode");
}
setTheme(document.documentElement.getAttribute("data-theme")==="dark");
themeBtn.addEventListener("click",function(){
 themeManual=true;
 setTheme(document.documentElement.getAttribute("data-theme")!=="dark");
});
/* If the visitor hasn't toggled manually, follow the clock across the
   06:00 / 18:00 boundary while the page stays open. */
setInterval(function(){
 if(!themeManual)setTheme(darkForNow());
},60000);

/* ---------- hamburger menu ---------- */
var menuBtn=document.getElementById("menuBtn"),menuBackdrop=document.getElementById("menuBackdrop");
function setMenu(open){
 menuBackdrop.classList.toggle("open",open);
 menuBackdrop.setAttribute("aria-hidden",open?"false":"true");
 menuBtn.setAttribute("aria-expanded",open?"true":"false");
 menuBtn.setAttribute("aria-label",open?"Close menu":"Open menu");
 document.body.style.overflow=open?"hidden":"";
 if(open)document.getElementById("menuClose").focus();
}
menuBtn.addEventListener("click",function(){setMenu(!menuBackdrop.classList.contains("open"));});
document.getElementById("menuClose").addEventListener("click",function(){setMenu(false);menuBtn.focus();});
menuBackdrop.addEventListener("click",function(e){if(e.target===menuBackdrop)setMenu(false);});
menuBackdrop.querySelectorAll(".menu-list a").forEach(function(a){
 a.addEventListener("click",function(){setMenu(false);});
});
document.addEventListener("keydown",function(e){
 if(e.key==="Escape"&&menuBackdrop.classList.contains("open")){setMenu(false);menuBtn.focus();}
});

/* ---------- music player ---------- */
var actx=null,musicTimer=null,playing=false,chordIdx=0;
var CHORDS=[[261.63,329.63,392.0],[220.0,261.63,329.63],[174.61,220.0,261.63],[196.0,246.94,293.66]];
function playChord(){
 if(!actx)return;
 var notes=CHORDS[chordIdx%CHORDS.length];chordIdx++;
 notes.forEach(function(f,i){
  var o=actx.createOscillator(),g=actx.createGain();
  o.type="triangle";o.frequency.value=f;
  var t=actx.currentTime+i*0.18;
  g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(0.07,t+0.25);
  g.gain.exponentialRampToValueAtTime(0.0001,t+2.6);
  o.connect(g);g.connect(actx.destination);o.start(t);o.stop(t+2.7);
 });
 var bass=actx.createOscillator(),bg=actx.createGain();
 bass.type="sine";bass.frequency.value=notes[0]/2;
 bg.gain.setValueAtTime(0.09,actx.currentTime);
 bg.gain.exponentialRampToValueAtTime(0.0001,actx.currentTime+2.4);
 bass.connect(bg);bg.connect(actx.destination);bass.start();bass.stop(actx.currentTime+2.5);
}
/* "Sekian, Terima Kasih" — Lealona & The Jeblogs (4:57), played for real
   through the official lyric video on The Jeblogs' YouTube channel
   (BCo8FntOOMk) via the IFrame API, with the embed hidden offscreen and
   this capsule as the only UI. If YouTube cannot load, the WebAudio lofi
   loop above takes over so the button always works. The timer and
   progress follow the actual playback position. */
var VIDEO_ID="BCo8FntOOMk";
var duration=297,trackPos=0,hasPlayed=false,pendingSeek=null;
var mode="pending"; /* pending -> yt | fallback */
var ytPlayer=null,ytReady=false,ytStarted=false;
var pollTimer=null,lastTick=0;
var playerEl=document.getElementById("player"),musicBtn=document.getElementById("musicBtn"),
    menuMusicBtn=document.getElementById("menuMusicBtn"),
    progressEl=document.getElementById("progress"),
    progressFill=document.getElementById("progressFill"),
    progressKnob=document.getElementById("progressKnob"),
    timeNow=document.getElementById("timeNow"),
    timeTotal=document.getElementById("timeTotal");
var ICON_PLAY='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5v15l13-7.5z"/></svg>';
var ICON_PAUSE='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6.5 4.5h4v15h-4zM13.5 4.5h4v15h-4z"/></svg>';
function fmtTime(sec){sec=Math.max(0,Math.floor(sec));return Math.floor(sec/60)+":"+String(sec%60).padStart(2,"0");}
function renderProgress(){
 var pct=duration>0?Math.min(100,(trackPos/duration)*100):0;
 progressFill.style.width=pct+"%";
 progressKnob.style.left=pct+"%";
 timeNow.textContent=fmtTime(trackPos);
 progressEl.setAttribute("aria-valuenow",Math.floor(trackPos));
 progressEl.setAttribute("aria-valuetext",fmtTime(trackPos)+" of "+fmtTime(duration));
}
function updateMusicUI(){
 playerEl.classList.toggle("playing",playing);
 musicBtn.innerHTML=playing?ICON_PAUSE:ICON_PLAY;
 musicBtn.setAttribute("aria-label",playing?"Pause Sekian, Terima Kasih":"Play Sekian, Terima Kasih by Lealona and The Jeblogs");
 musicBtn.title=playing?"Pause music":"Play music";
 menuMusicBtn.textContent=playing?"❚❚ Music":"▶ Music";
 menuMusicBtn.classList.toggle("playing",playing);
 menuMusicBtn.setAttribute("aria-label",playing?"Pause Sekian, Terima Kasih":"Play Sekian, Terima Kasih by Lealona and The Jeblogs");
}
function ensureActx(){
 try{
  if(!actx)actx=new (window.AudioContext||window.webkitAudioContext)();
  if(actx.state==="suspended")actx.resume();
 }catch(e){actx=null;}
}
function startFallbackAudio(){
 ensureActx();
 if(musicTimer)return;
 playChord();musicTimer=setInterval(playChord,2800);
}
function stopFallbackAudio(){
 if(musicTimer){clearInterval(musicTimer);musicTimer=null;}
}
function switchToFallback(){
 if(mode==="fallback")return;
 mode="fallback";ytReady=false;
 if(playing)startFallbackAudio();
}
function onTrackEnded(){
 playing=false;trackPos=0;pendingSeek=0;
 stopPoll();stopFallbackAudio();updateMusicUI();renderProgress();
}
function pollTick(){
 var now=Date.now(),dt=(now-lastTick)/1000;lastTick=now;
 if(mode==="yt"&&ytReady&&ytPlayer&&ytPlayer.getCurrentTime){
  trackPos=ytPlayer.getCurrentTime()||0;
  var d=ytPlayer.getDuration();
  if(d>0&&Math.abs(d-duration)>0.5){
   duration=d;timeTotal.textContent=fmtTime(duration);
   progressEl.setAttribute("aria-valuemax",Math.floor(duration));
  }
 }else{
  trackPos+=dt;
  if(trackPos>=duration){onTrackEnded();return;}
 }
 renderProgress();
}
function startPoll(){
 stopPoll();lastTick=Date.now();pollTimer=setInterval(pollTick,250);
}
function stopPoll(){
 if(pollTimer){clearInterval(pollTimer);pollTimer=null;}
}
function ytPlay(){
 if(pendingSeek!==null){ytPlayer.seekTo(pendingSeek,true);pendingSeek=null;}
 ytStarted=true;ytPlayer.playVideo();
}
function startPlayback(){
 /* first press reveals the total time and leaves the coral ring on */
 hasPlayed=true;playerEl.classList.add("has-played");
 timeTotal.textContent=fmtTime(duration);
 playing=true;updateMusicUI();startPoll();
 if(mode==="yt"&&ytReady){ytPlay();}
 else if(mode==="fallback"){startFallbackAudio();}
 else{
  /* YouTube still loading: prepare the fallback inside this tap so it
     can start later if needed, and give YouTube 5s from the press */
  ensureActx();
  setTimeout(function(){if(mode==="pending")switchToFallback();},5000);
 }
}
function pausePlayback(){
 if(mode==="yt"&&ytReady&&ytPlayer&&ytPlayer.getCurrentTime){
  trackPos=ytPlayer.getCurrentTime()||trackPos;
 }
 playing=false;updateMusicUI();stopPoll();stopFallbackAudio();
 if(mode==="yt"&&ytReady)ytPlayer.pauseVideo();
 renderProgress();
}
function toggleMusic(){
 if(playing)pausePlayback();else startPlayback();
}
function seekTo(sec){
 trackPos=Math.min(duration,Math.max(0,sec));
 if(mode==="yt"&&ytReady&&ytStarted)ytPlayer.seekTo(trackPos,true);
 else pendingSeek=trackPos;
 renderProgress();
}
musicBtn.addEventListener("click",toggleMusic);
menuMusicBtn.addEventListener("click",toggleMusic);
progressEl.addEventListener("click",function(e){
 var r=progressEl.getBoundingClientRect();
 seekTo(Math.min(1,Math.max(0,(e.clientX-r.left)/r.width))*duration);
});
progressEl.addEventListener("keydown",function(e){
 if(e.key==="ArrowRight"){seekTo(trackPos+5);e.preventDefault();}
 if(e.key==="ArrowLeft"){seekTo(trackPos-5);e.preventDefault();}
});
updateMusicUI();renderProgress();

/* load the YouTube IFrame API up front so the song is ready on first tap */
window.onYouTubeIframeAPIReady=function(){
 ytPlayer=new YT.Player("ytPlayer",{
  width:"200",height:"113",videoId:VIDEO_ID,
  playerVars:{playsinline:1,controls:0,disablekb:1,fs:0,modestbranding:1,rel:0},
  events:{
   onReady:function(){
    if(mode==="fallback")return;
    mode="yt";ytReady=true;
    var d=ytPlayer.getDuration();
    if(d>0){duration=d;progressEl.setAttribute("aria-valuemax",Math.floor(duration));}
    if(hasPlayed)timeTotal.textContent=fmtTime(duration);
    if(playing)ytPlay();
   },
   onStateChange:function(e){
    if(e.data===YT.PlayerState.ENDED)onTrackEnded();
   },
   onError:function(){switchToFallback();}
  }
 });
};
(function loadYouTube(){
 var tag=document.createElement("script");
 tag.src="https://www.youtube.com/iframe_api";
 tag.onerror=function(){switchToFallback();};
 document.head.appendChild(tag);
})();

/* ---------- playground: counter ---------- */
var count=0,msgs=["still 0. good, keep holding back.","oh. you pressed it anyway.","okay, one more is fine.","getting hooked, are we?","that's enough. seriously.","you're not going to stop, are you?","fine. carry on.","level: chronically curious.","this is no longer just playing around.","okay, you win. here's your confetti 🎉"];
document.getElementById("dontBtn").addEventListener("click",function(e){
 count++;document.getElementById("counter").textContent=count;
 document.getElementById("counterMsg").textContent=msgs[Math.min(count,msgs.length-1)];
 if(count===10||count%25===0)confetti(e.clientX,e.clientY);
});
function confetti(x,y){
 var colors=["#ff7a45","#ffc94d","#2fbf8f","#2f7de1","#ff8fb2"];
 for(var i=0;i<60;i++){
  var s=document.createElement("span");s.className="confetti";
  s.style.background=colors[i%colors.length];s.style.left=x+"px";s.style.top=y+"px";
  document.body.appendChild(s);
  var dx=(Math.random()-0.5)*420,dy=-(Math.random()*320+80),r=Math.random()*720-360;
  s.animate([{transform:"translate(0,0) rotate(0)",opacity:1},
             {transform:"translate("+dx+"px,"+(dy+420)+"px) rotate("+r+"deg)",opacity:0}],
            {duration:1300+Math.random()*600,easing:"cubic-bezier(.2,.8,.4,1)"}).onfinish=(function(el){return function(){el.remove();};})(s);
 }
}

/* ---------- playground: palette ---------- */
function randColor(){var h=Math.floor(Math.random()*360);return "hsl("+h+",75%,"+(55+Math.random()*18)+"%)";}
function hslToHex(hsl){
 var m=hsl.match(/\d+(\.\d+)?/g),h=+m[0]/360,s=+m[1]/100,l=+m[2]/100;
 function f(p,q,t){if(t<0)t+=1;if(t>1)t-=1;if(t<1/6)return p+(q-p)*6*t;if(t<1/2)return q;if(t<2/3)return p+(q-p)*(2/3-t)*6;return p;}
 var q=l<0.5?l*(1+s):l+s-l*s,p=2*l-q;
 function hex(v){return Math.round(v*255).toString(16).padStart(2,"0");}
 return "#"+hex(f(p,q,h+1/3))+hex(f(p,q,h))+hex(f(p,q,h-1/3));
}
function drawPalette(){
 var pal=document.getElementById("palette");pal.innerHTML="";
 for(var i=0;i<5;i++){
  var c=randColor(),el=document.createElement("i");
  el.style.background=c;el.title=hslToHex(c);el.dataset.hex=hslToHex(c);
  el.addEventListener("click",function(){
   var hex=this.dataset.hex;
   document.getElementById("hexout").textContent=hex+" — copied!";
   if(navigator.clipboard)navigator.clipboard.writeText(hex);
  });
  pal.appendChild(el);
 }
}
drawPalette();
document.getElementById("paletteBtn").addEventListener("click",drawPalette);

/* ---------- playground: piano ---------- */
var NOTES=[261.63,293.66,329.63,392.0,440.0],LABELS=["do","re","mi","sol","la"];
var keysEl=document.getElementById("keys");
NOTES.forEach(function(f,i){
 var b=document.createElement("button");b.className="key";b.textContent="♪";
 b.setAttribute("aria-label","Note "+LABELS[i]);
 b.addEventListener("click",function(){
  if(!actx)actx=new (window.AudioContext||window.webkitAudioContext)();
  if(actx.state==="suspended")actx.resume();
  var o=actx.createOscillator(),g=actx.createGain();
  o.type="sine";o.frequency.value=f;
  g.gain.setValueAtTime(0.22,actx.currentTime);
  g.gain.exponentialRampToValueAtTime(0.0001,actx.currentTime+1.1);
  o.connect(g);g.connect(actx.destination);o.start();o.stop(actx.currentTime+1.15);
 });
 keysEl.appendChild(b);
});

/* ---------- copy email ---------- */
document.getElementById("copyEmail").addEventListener("click",function(){
 var btn=this;
 if(navigator.clipboard)navigator.clipboard.writeText("andimardiansa29@gmail.com");
 btn.textContent="✓ Copied!";
 setTimeout(function(){btn.textContent="Copy email";},2000);
});

/* ---------- achievements carousel ---------- */
(function(){
 var carousel=document.getElementById("carousel"); if(!carousel)return;
 var slides=Array.prototype.slice.call(carousel.querySelectorAll(".slide"));
 var thumbsEl=document.getElementById("carThumbs");
 var countEl=document.getElementById("carCount");
 var bar=document.getElementById("carProgress");
 var pauseBtn=document.getElementById("carPause");
 var DURATION=4500, idx=0, timer=null, startedAt=0, remaining=DURATION, barAnim=null;
 var reduced=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
 var pauseReasons={}, userPaused=reduced;

 var thumbBtns=slides.map(function(s,i){
  var img=s.querySelector("img"), b=document.createElement("button");
  b.className="thumb-btn"+(i===0?" active":""); b.type="button";
  b.setAttribute("aria-label","View photo "+(i+1)+" of "+slides.length);
  var t=document.createElement("img"); t.src=img.getAttribute("src"); t.alt=""; t.loading="lazy";
  t.style.objectPosition=img.style.objectPosition||"50% 50%";
  b.appendChild(t);
  b.addEventListener("click",function(){goTo(i);});
  thumbsEl.appendChild(b);
  return b;
 });

 function isPaused(){return userPaused||Object.keys(pauseReasons).length>0;}
 function stopClock(){
  if(timer){clearTimeout(timer);timer=null;
   remaining=Math.max(0,remaining-(Date.now()-startedAt));}
  if(barAnim)barAnim.pause();
 }
 function startClock(){
  if(isPaused()||timer)return;
  startedAt=Date.now();
  timer=setTimeout(function(){timer=null;goTo(idx+1);},remaining);
  if(barAnim)barAnim.play();
 }
 function resetClock(){
  if(timer){clearTimeout(timer);timer=null;}
  remaining=DURATION;
  if(barAnim)barAnim.cancel();
  barAnim=bar.animate([{width:"0%"},{width:"100%"}],{duration:DURATION,easing:"linear",fill:"forwards"});
  if(isPaused())barAnim.pause();
  startClock();
 }
 function goTo(n){
  idx=(n+slides.length)%slides.length;
  slides.forEach(function(s,i){
   s.classList.toggle("active",i===idx);
   s.setAttribute("aria-hidden",i===idx?"false":"true");
  });
  thumbBtns.forEach(function(b,i){b.classList.toggle("active",i===idx);});
  countEl.textContent=(idx+1)+" / "+slides.length;
  resetClock();
 }
 function setReason(name,on){
  if(on){pauseReasons[name]=true;stopClock();}
  else{delete pauseReasons[name];startClock();}
 }

 document.getElementById("carPrev").addEventListener("click",function(){goTo(idx-1);});
 document.getElementById("carNext").addEventListener("click",function(){goTo(idx+1);});
 function syncPauseBtn(){
  pauseBtn.classList.toggle("is-paused",userPaused);
  pauseBtn.setAttribute("aria-label",userPaused?"Play autoplay":"Pause autoplay");
  pauseBtn.setAttribute("aria-pressed",userPaused?"true":"false");
 }
 syncPauseBtn();
 pauseBtn.addEventListener("click",function(){
  userPaused=!userPaused;
  syncPauseBtn();
  if(userPaused)stopClock(); else startClock();
 });
 carousel.addEventListener("mouseenter",function(){setReason("hover",true);});
 carousel.addEventListener("mouseleave",function(){setReason("hover",false);});
 carousel.addEventListener("focusin",function(){setReason("focus",true);});
 carousel.addEventListener("focusout",function(){setReason("focus",false);});
 carousel.addEventListener("keydown",function(e){
  if(e.key==="ArrowLeft"){e.preventDefault();goTo(idx-1);}
  if(e.key==="ArrowRight"){e.preventDefault();goTo(idx+1);}
 });
 var touchX=null;
 carousel.addEventListener("touchstart",function(e){touchX=e.touches[0].clientX;setReason("touch",true);},{passive:true});
 carousel.addEventListener("touchend",function(e){
  setReason("touch",false);
  if(touchX===null)return;
  var dx=e.changedTouches[0].clientX-touchX; touchX=null;
  if(Math.abs(dx)>42)goTo(idx+(dx<0?1:-1));
 },{passive:true});
 document.addEventListener("visibilitychange",function(){setReason("hidden",document.hidden);});
 if("IntersectionObserver" in window){
  new IntersectionObserver(function(es){
   es.forEach(function(e){setReason("offscreen",!e.isIntersecting);});
  },{threshold:0.25}).observe(carousel);
 }
 goTo(0);
})();

/* ---------- reveal on scroll (gentle rise, staggered within a row) ---------- */
var reducedMotion=window.matchMedia&&window.matchMedia("(prefers-reduced-motion: reduce)").matches;
if("IntersectionObserver" in window){
 var io=new IntersectionObserver(function(es){
  es.forEach(function(e){
   if(!e.isIntersecting)return;
   var el=e.target; io.unobserve(el);
   var sibs=Array.prototype.filter.call(el.parentNode.children,function(c){
    return c.classList&&c.classList.contains("reveal");});
   var delay=reducedMotion?0:(sibs.indexOf(el)%3)*90;
   if(delay){
    el.style.transitionDelay=delay+"ms";
    setTimeout(function(){el.style.transitionDelay="";},delay+850);
   }
   el.classList.add("in");
  });
 },{threshold:0.12,rootMargin:"0px 0px -6% 0px"});
 document.querySelectorAll(".reveal").forEach(function(el){io.observe(el);});
}else{
 document.querySelectorAll(".reveal").forEach(function(el){el.classList.add("in");});
}

/* ---------- hero pin + parallax: the page sheet slides over the hero ---------- */
(function(){
 var hero=document.querySelector(".hero"),sheet=document.getElementById("pageSheet");
 if(!hero||!sheet)return;
 var inner=hero.querySelector(".hero-inner");
 hero.classList.add("pinned");
 function pin(){hero.style.top=Math.min(0,window.innerHeight-hero.offsetHeight)+"px";}
 pin();
 if("ResizeObserver" in window)new ResizeObserver(pin).observe(hero);
 window.addEventListener("resize",pin);
 if(reducedMotion||!inner)return;
 var ticking=false;
 function update(){
  ticking=false;
  var top=sheet.getBoundingClientRect().top;
  var p=Math.min(1,Math.max(0,1-top/window.innerHeight));
  hero.style.setProperty("--hp",p.toFixed(3));
  inner.style.transform="translateY("+(-46*p).toFixed(1)+"px) scale("+(1-0.045*p).toFixed(3)+")";
  inner.style.opacity=(1-0.3*p).toFixed(3);
  hero.classList.toggle("covered",p>=1);
 }
 function onScroll(){if(!ticking){ticking=true;requestAnimationFrame(update);}}
 window.addEventListener("scroll",onScroll,{passive:true});
 window.addEventListener("resize",onScroll);
 update();
})();

/* ---------- custom cursor: dot + trailing ring (mouse/trackpad only) ---------- */
(function(){
 if(reducedMotion)return;
 if(!window.matchMedia||!window.matchMedia("(hover:hover) and (pointer:fine)").matches)return;
 var dot=document.getElementById("cursorDot"),ring=document.getElementById("cursorRing");
 if(!dot||!ring)return;
 var mx=window.innerWidth/2,my=window.innerHeight/2,rx=mx,ry=my;
 var scale=1,targetScale=1,down=false,shown=false;
 var root=document.documentElement;
 root.classList.add("has-cursor","cursor-hidden");
 document.addEventListener("mousemove",function(e){
  mx=e.clientX;my=e.clientY;
  if(!shown){shown=true;rx=mx;ry=my;root.classList.remove("cursor-hidden");}
  var t=e.target.closest?e.target.closest("a,button,.palette i,.progress,.hero h1 .char"):null;
  targetScale=t?1.55:1;
 },{passive:true});
 document.addEventListener("mousedown",function(){down=true;});
 document.addEventListener("mouseup",function(){down=false;});
 document.addEventListener("mouseleave",function(){shown=false;root.classList.add("cursor-hidden");});
 (function loop(){
  rx+=(mx-rx)*0.16; ry+=(my-ry)*0.16;
  scale+=((down?targetScale*0.82:targetScale)-scale)*0.18;
  dot.style.transform="translate("+mx+"px,"+my+"px) translate(-50%,-50%) scale("+(down?0.7:1)+")";
  ring.style.transform="translate("+rx.toFixed(1)+"px,"+ry.toFixed(1)+"px) translate(-50%,-50%) scale("+scale.toFixed(3)+")";
  requestAnimationFrame(loop);
 })();
})();
