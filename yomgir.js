/* ===== yomgir.js — ⚡ «Yomg'ir» o'yinlari: karta tepadan tushadi, pastga yetguncha to'g'ri javob bosiladi =====
   Maqsad 10 ta to'g'ri javob, 3 jon, tobora tezlashadi, 🔥 combo, 🏆 rekord.
   Oddiy darsda: 👀 yangi gaplar → 🧩 4 ta faol mashq → ⚡ kunning yomg'iri (har kuni boshqa tur).
   Grammatika darsida: 📦 Quti (doimiy tugmalar). */
(function(){
var GOAL=10,LIVES=1,R=null,RAF=0;
var KINDS=[["tr","⚡","Tarjima yomg'iri","Ruscha gap tushadi — o'zbekchasini toping!"],
  ["ear","🎧","Quloq yomg'iri","Gap tushadi va eshittiriladi — eshiting va o'zbekchasini toping!"],
  ["pic","🖼","Rasm yomg'iri","Rasm tushadi — unga mos gapni toping!"],
  ["tf","✅","Ha yoki Yo'q","Gap va tarjima tushadi — to'g'rimi yoki yo'q?"],
  ["fill","✏️","So'z ovi","Bitta so'zi yo'q gap tushadi — yo'qolgan so'zni toping!"],
  ["rev","🔁","Teskari yomg'ir","O'zbekcha gap tushadi — ruschasini toping!"]];
var EN=/ingli/.test(location.pathname);
if(EN){KINDS[0][3]="Inglizcha gap tushadi — o'zbekchasini toping!";KINDS[5][3]="O'zbekcha gap tushadi — inglizchasini toping!"}
function kindOf(d){return KINDS[(Math.max(1,d||1)-1)%KINDS.length]}
function kindBy(id){for(var i=0;i<KINDS.length;i++)if(KINDS[i][0]===id)return KINDS[i];return ["box","📦","Quti o'yini","So'z tushadi — to'g'ri qutini bosing!"]}
window.rainKindOf=kindOf;
window.gramFor=function(){return null};   /* eski grammatika qatlami o'chiq: grammatika endi alohida dars (gdars.js) */

var css=document.createElement("style");css.textContent=
'.rn-hud{display:flex;justify-content:space-between;align-items:center;font-weight:900;font-size:18px;padding:4px 2px}'+
'.rn-area{position:relative;overflow:hidden;border-radius:20px;background:linear-gradient(180deg,var(--sel),transparent);min-height:200px}'+
'.rn-card{position:absolute;left:50%;top:0;transform:translateX(-50%);width:max-content;max-width:88%;background:var(--bg);border:3px solid var(--bd);border-bottom-width:6px;border-radius:18px;padding:8px 16px;text-align:center;font-weight:900;will-change:top;cursor:pointer}'+
'.rn-card small{display:block;font-size:15px;color:var(--mut);margin-top:2px}.rn-card.ok{border-color:#58cc02;background:var(--gl);transition:transform .25s,opacity .25s;opacity:0}.rn-card.no{border-color:#ff4b4b;background:var(--rl);animation:rns .35s}'+
'@keyframes rns{25%{margin-left:-10px}75%{margin-left:10px}}'+
'.rn-tip{position:absolute;left:8px;right:8px;bottom:8px;text-align:center;font-weight:900;font-size:16px;background:rgba(255,200,0,.94);color:#4b3b00;border-radius:14px;padding:8px;opacity:0;transition:opacity .2s;z-index:2}.rn-tip.on{opacity:1}'+
'.rn-btns{display:grid;gap:10px;margin-top:12px}.rn-btns.c1{grid-template-columns:1fr}.rn-btns.c2{grid-template-columns:1fr 1fr}.rn-btns.c3{grid-template-columns:repeat(3,1fr)}.rn-btns.c4{grid-template-columns:repeat(2,1fr)}'+
'.rn-b{font:inherit;font-size:18px;font-weight:900;padding:14px 8px;border-radius:16px;border:3px solid var(--bd);border-bottom-width:6px;background:var(--bg);color:var(--tx);cursor:pointer;touch-action:manipulation;line-height:1.25}'+
'.rn-btns.c3 .rn-b{font-size:22px;padding:16px 4px}.rn-b span{display:block;font-size:24px}.rn-b:active{transform:translateY(4px);border-bottom-width:3px}'+
'.rn-b.b{border-color:#1cb0f6}.rn-b.r{border-color:#ff4b4b}.rn-b.y{border-color:#ffc800}.rn-b.g{border-color:#58cc02}.rn-b.hit{background:var(--gl);border-color:#58cc02}'+
'.rn-cd{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:90px;font-weight:900;color:var(--b);animation:rnin .4s both}@keyframes rnin{from{opacity:0;transform:scale(.6)}}'+
'.rn-rec{display:inline-block;margin-top:8px;padding:6px 12px;border-radius:99px;background:rgba(255,200,0,.2);font-weight:900}'+
'.rn-nr{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%);z-index:60;font-size:30px;font-weight:900;color:#fff;background:linear-gradient(135deg,#ffc800,#ff9600);padding:16px 24px;border-radius:22px;box-shadow:0 10px 30px rgba(0,0,0,.25);animation:rnnr 1.6s both;pointer-events:none;white-space:nowrap}'+
'@keyframes rnnr{0%{opacity:0;transform:translate(-50%,-50%) scale(.4)}15%{opacity:1;transform:translate(-50%,-50%) scale(1.15)}30%{transform:translate(-50%,-50%) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-80%)}}';
document.head.appendChild(css);

/* 🏆 rekord = 10 ta to'g'ri javobni bajarish VAQTI (soniya, kam = yaxshi). Seriya rekordi emas: o'yin 10 da tugagani uchun u 10 dan oshmasdi */
function recGet(){try{return (window.XRECT&&XRECT())||0}catch(e){return 0}}
function recSet(v){try{window.XRECTSET&&XRECTSET(v)}catch(e){}}
var SLOW=7;/* hamma tushish o'yinlariga qo'shimcha 7 soniya (sekinroq, asabni buzmasin) */
function sec(ms){return (ms/1000).toFixed(1).replace('.',',')+' s'}
function sayIt(it){var sv=L;try{L={q:[{item:it}],i:0};sayCur()}catch(e){try{sayT(it[1])}catch(x){}}L=sv}

/* ---- bitta karta: {w, sub, o:[...], a, why, say(item), big, fixed} ---- */
function card(kind,it,cfg,bi){
  if(kind==="box"){var b=cfg.box[bi];
    if(b[4]&&b[4].length){var oo=sh(b[4].map(function(x,i){return [x,i]}));return {w:esc(b[0]),sub:b[2],o:oo.map(function(x){return x[0]}),a:oo.map(function(x){return x[1]}).indexOf(b[1]),why:b[0]+": "+b[3],key:b[0]}}   /* 🎯 Tanlov: har so'zga o'z javoblari */
    return {w:esc(b[0]),sub:b[2],o:cfg.bins.map(function(x){return (x[1]?x[1]+" ":"")+x[2]}),cls:cfg.bins.map(function(x){return x[0]}),a:b[1],why:b[0]+": "+b[3],fixed:1,key:b[0]}}
  if(kind==="pic"&&!it[3])kind="tr";
  if(kind==="fill"&&words(it[1]).length<3)kind="tr";
  var c={key:it[0],it:it};
  if(kind==="tr"){var o=sh([it[2]].concat(distract(it,2,2)));c.w=esc(it[1]);c.o=o;c.a=o.indexOf(it[2]);c.why=it[1]+" = "+it[2]}
  else if(kind==="rev"){var o2=sh([it[1]].concat(distract(it,1,2)));c.w=esc(it[2]);c.o=o2;c.a=o2.indexOf(it[1]);c.why=it[2]+" = "+it[1]}
  else if(kind==="ear"){var o3=sh([it[2]].concat(distract(it,2,2)));c.w="🔊 "+esc(it[1]);c.sub="bosib qayta eshiting";c.o=o3;c.a=o3.indexOf(it[2]);c.say=1;c.why=it[1]+" = "+it[2]}
  else if(kind==="pic"){var o4=sh([it[1]].concat(distract(it,1,2)));c.w='<span style="font-size:56px">'+esc(it[3])+'</span>';c.o=o4;c.a=o4.indexOf(it[1]);c.why=it[3]+" = "+it[1]+" ("+it[2]+")"}
  else if(kind==="tf"){var good=Math.random()<.5,shown=good?it[2]:(distract(it,2,1)[0]||it[2]);if(shown===it[2])good=true;
    c.w=esc(it[1]);c.sub="= "+shown;c.o=["✅ To‘g‘ri","❌ Noto‘g‘ri"];c.a=good?0:1;c.cls=["g","r"];c.why="To‘g‘ri tarjima: "+it[2]}
  else if(kind==="fill"){var e=mkEx("fill",it,-1),d=document.createElement("div");d.innerHTML=e.head||"";var r=d.querySelector(".ru");
    c.w=esc(r?r.textContent:it[1]);c.sub=it[2];c.o=e.o;c.a=e.o.indexOf(e.a);c.why=it[1]}
  return c}

/* ---- ekranlar ---- */
function intro(it){var K=kindBy(it.kind),rb=recGet();if(it.kind==="box"&&!((it.cfg||{}).bins||[]).length)K=["box","🎯","Tanlov o'yini","So'z tushadi — to'g'ri shaklini toping!"];
  $("#app").innerHTML='<div class="top"><button class="x" onclick="home()" aria-label="Yopish">✕</button><div class="pg"><i style="width:'+(L&&L.tot?L.d/L.tot*100:0)+'%"></i></div><span style="font-size:18px">'+K[1]+'</span></div>'+
   '<div class="bd"><div class="q">'+K[1]+' '+esc(K[2])+'</div><div class="owl"><div class="o">🦊</div><div class="bub">'+esc(K[3])+'<br>Pastga yetguncha to‘g‘ri javobni bosing. <b>'+GOAL+' ta to‘g‘ri</b> — o‘yin tugaydi. Tobora tezlashadi. Bitta xato — boshidan boshlanadi! 🔥'+
   (rb?'<br><span class="rn-rec">🏆 Rekordingiz: '+sec(rb)+' — tezroq bajara olasizmi?</span>':'')+'</div></div></div><div class="ft"><button class="btn" onclick="rainGo()">Boshlash '+K[1]+'</button></div>'}
window.rainGo=function(){var it=L.q[L.i];if(!it||it.t!=="rain")return;cancelAnimationFrame(RAF);var K=kindBy(it.kind);if(it.kind==="box"&&!((it.cfg||{}).bins||[]).length)K=["box","🎯","Tanlov o'yini",""];
  var deck=(it.ks&&it.ks.length?it.ks:its.map(function(_,k){return k}));
  if(!it.old)it.old=(!window.GDLON&&it.kind!=="box"&&window.OLD&&OLD.length)?OLD.splice(0,5):[];   /* 🔁 Anki: vaqti kelgan eski gaplar yomg'irga aralashadi */
  R={it:it,K:K,deck:deck,pool:[],sc:0,lives:LIVES,combo:0,best:0,lock:1,nr:0,rb:recGet(),n:0,oldq:it.old.filter(function(w){return !w.graded}),
     dur:SLOW+(it.kind==="box"?4.6:it.kind==="tf"?5.2:it.kind==="ear"?7:6.2),min:SLOW+(it.kind==="box"?1.6:it.kind==="tf"?2.4:3)};
  $("#app").innerHTML='<div class="top"><button class="x" onclick="rainQuit()" aria-label="Yopish">✕</button><div class="pg"><i id="rnp" style="width:0%"></i></div><span style="font-size:18px">'+K[1]+'</span></div><div class="bd">'+
   '<div class="rn-hud"><span id="rnl"></span><span id="rnc" style="color:#ff9600"></span><span id="rns" style="color:#ce82ff"></span><span id="rnt0" style="color:var(--b)">⏱ 0,0 s</span></div>'+
   '<div class="rn-area" id="rna"><div class="rn-cd" id="rncd">3</div><div class="rn-tip" id="rnt"></div></div><div class="rn-btns" id="rnb"></div></div>';
  hud();var n=3;snd(520,.1);var cd=setInterval(function(){n--;var c=document.getElementById("rncd");if(!c||!R){clearInterval(cd);return}snd(n?520:880,.1);
    if(n>0)c.textContent=n;else{clearInterval(cd);c.remove();R.t0=performance.now();next();RAF=requestAnimationFrame(loop)}},650)};
window.rainQuit=function(){cancelAnimationFrame(RAF);R=null;home()};
function hud(){var l=document.getElementById("rnl");if(!l||!R)return;l.textContent="❤️".repeat(R.lives)+"🖤".repeat(LIVES-R.lives);
  document.getElementById("rnc").textContent=R.combo>=2?"🔥 x"+R.combo:"";document.getElementById("rns").textContent="🎯 "+R.sc+" / "+GOAL;
  var p=document.getElementById("rnp");if(p)p.style.width=Math.min(100,R.sc/GOAL*100)+"%"}
function next(){var a=document.getElementById("rna"),bx=document.getElementById("rnb");if(!a||!R)return;var c,tries=0;
  var box=R.it.kind==="box";R.n++;
  if(R.oldq.length&&R.n%2===0){var w=R.oldq.shift();c=card(R.it.kind,w.it,R.it.cfg);c.old=w;c.sub="🔁 takrorlash"+(c.sub?" · "+c.sub:"")}
  else do{if(!R.pool.length)R.pool=sh(box?R.it.cfg.box.map(function(_,i){return i}):R.deck);var k=R.pool.pop();c=box?card("box",null,R.it.cfg,k):card(R.it.kind,its[k],R.it.cfg)}while(R.cur&&c.key===R.cur.key&&++tries<4);
  var n=c.o.length;
  if(!c.fixed||!bx.children.length){bx.className="rn-btns c"+(c.fixed?n:n===2?2:1)+(c.fixed?"":" pick");
    bx.innerHTML=c.o.map(function(o,i){return '<button class="rn-b '+((c.cls||[])[i]||"")+'" id="rnb'+i+'" onpointerdown="rainHit('+i+');event.preventDefault()">'+esc(o)+'</button>'}).join("")}
  var h=window.innerHeight-a.getBoundingClientRect().top-bx.offsetHeight-30;a.style.height=Math.max(200,h)+"px";
  var el=document.createElement("div");el.className="rn-card";var len=(c.w||"").replace(/<[^>]+>/g,"").length;
  el.style.fontSize=(c.big?44:len>28?20:len>16?24:32)+"px";el.innerHTML=c.w+(c.sub?"<small>"+esc(c.sub)+"</small>":"");a.appendChild(el);
  if(c.say){el.onclick=function(){sayIt(c.it)};setTimeout(function(){if(R&&R.cur===c)sayIt(c.it)},150)}
  c.el=el;c.t=performance.now();R.cur=c;R.lock=0}
function loop(now){if(!R)return;var a=document.getElementById("rna");if(!a)return;var c=R.cur,tt=document.getElementById("rnt0");if(tt&&R.t0)tt.textContent="⏱ "+sec(now-R.t0);
  if(c&&!R.lock){var h=a.clientHeight-c.el.offsetHeight-6,r=(now-c.t)/1000/R.dur;c.el.style.top=Math.min(1,r)*h+"px";if(r>=1)miss(-1)}
  RAF=requestAnimationFrame(loop)}
function grade1(c,ok){if(!c.old||c.old.graded)return;c.old.graded=1;var g0=grade;
  /* yomg'irda javob TANLANADI (tanib olish) — o'zi eslashdan osonroq: to'g'ri bo'lsa muddat kamroq uzayadi (~60%), qiyinlik o'zgarmaydi */
  if(ok)grade=function(o,k,t){var n=g0(o,k,t);if(k&&n!==o&&n.iv>1){var iv=Math.max(Math.min(n.iv,(o.iv||1)+1),Math.round(n.iv*.6));n.iv=iv;n.due=t+iv;n.ez=o.ez}return n};
  try{markOld(c.old,ok)}catch(e){}grade=g0}
window.rainHit=function(i){if(!R||R.lock||!R.cur)return;var c=R.cur;if(i!==c.a)return miss(i);grade1(c,true);
  R.lock=1;R.sc++;R.combo++;if(R.combo>R.best)R.best=R.combo;R.dur=Math.max(R.min,R.dur*.93);
  snd(560+Math.min(R.combo,10)*45,.12);try{hap(true)}catch(e){}
  var b=document.getElementById("rnb"+i);if(b){b.classList.add("hit");setTimeout(function(){b.classList.remove("hit")},200)
    var br=b.getBoundingClientRect(),er=c.el.getBoundingClientRect();c.el.style.transform="translate(calc(-50% + "+Math.round(br.left+br.width/2-er.left-er.width/2)+"px),"+Math.round(br.top-er.top)+"px) scale(.4)"}
  c.el.classList.add("ok");
  hud();setTimeout(function(){c.el.remove();if(!R)return;if(R.sc>=GOAL)return end();next()},230)};
function miss(i){var c=R.cur;grade1(c,false);R.lock=1;R.lives--;R.combo=0;try{L.err++}catch(e){}snd(180,.25);try{hap(false)}catch(e){}c.el.classList.add("no");
  if(c.key!=null&&c.it)try{(window.WK=window.WK||{})[its.indexOf(c.it)]=1}catch(e){}
  var t=document.getElementById("rnt");if(t){t.innerHTML="💡 "+esc(c.why||"");t.classList.add("on")}
  var rb=document.getElementById("rnb"+c.a);if(rb)rb.classList.add("hit");var wb=i>=0&&document.getElementById("rnb"+i);if(wb)wb.style.borderColor="#ff4b4b";hud();
  setTimeout(function(){if(!R)return;if(t)t.classList.remove("on");if(rb)rb.classList.remove("hit");if(wb)wb.style.borderColor="";c.el.remove();if(R.lives<=0)return end();next()},1700)}
function end(){if(!R||R.done)return;R.done=1;cancelAnimationFrame(RAF);var g=R,win=g.sc>=GOAL,rb=recGet(),line,xp=0,tm=g.t0?performance.now()-g.t0:0;
  if(win&&(!rb||tm<rb)){recSet(Math.round(tm));xp+=10;line='🏆 <b>Yangi rekord: '+sec(tm)+'</b>'+(rb?' (oldingi: '+sec(rb)+')':'')+' · +10 XP';
    var d=document.createElement("div");d.className="rn-nr";d.textContent="🏆 YANGI REKORD!";document.body.appendChild(d);setTimeout(function(){d.remove()},1700)}
  else line=win?'⏱ Siz: '+sec(tm)+' · 🏆 Rekord: '+sec(rb):(rb?'🏆 Rekordingiz: '+sec(rb):'🏆 Rekord yo‘q hali');
  if(win){xp+=g.sc*2+g.best*2;L.xp+=xp}try{saveG()}catch(e){}snd(win?523:200,.2);if(win)setTimeout(function(){snd(784,.3)},150);
  $("#app").innerHTML=(win?confetti():'')+'<div class="top"><button class="x" onclick="rainQuit()">✕</button><div class="pg"><i style="width:'+Math.min(100,g.sc/GOAL*100)+'%"></i></div><span></span></div><div class="bd"><div class="end" style="min-height:0"><div class="e">'+(win?"🏆":"💔")+'</div><h1>'+(win?"Barakalla!":"Xato! Boshidan")+'</h1><p>🎯 '+g.sc+' / '+GOAL+(win?' · ⏱ '+sec(tm):'')+' · 🔥 seriya: '+g.best+(win?' · +'+xp+' XP':'')+'</p><div class="rn-rec">'+line+'</div>'+
   (win?'':'<p class="note">💡 '+esc((g.cur&&g.cur.why)||'')+'<br>Bitta xato — boshidan. Yana bir urinib ko‘ring, bu safar albatta chiqadi! 💪</p>')+'</div></div>'+
   '<div class="ft '+(win?"ok":"")+'">'+(win?'<button class="btn" onclick="rainDone()">Davom etish</button><br><br><button class="op" style="text-align:center" onclick="rainGo()">🔁 Yana o‘ynash (rekord uchun)</button>':'<button class="btn" onclick="rainGo()">🔁 Qayta urinish</button><br><br><button class="op" style="text-align:center" onclick="rainQuit()">Bosh sahifa</button>')+'</div>'}
window.rainDone=function(){var it=L.q[L.i];R=null;if(it)it.done=1;L.d++;L.i++;L.st="ask";L.sel=null;L.pick=[];draw()};
window.RAINdbg=function(){return R};

/* ---- darsga ulash ---- */
var _draw=draw;draw=function(){var it=L&&L.q&&L.q[L.i];if(it&&it.t==="rain"&&!it.done)return intro(it);return _draw.apply(this,arguments)};
var _mk=mk;mk=function(u){var U=UN[u];if(window.GDLON||!U||u>=UN.length||U.m==="see")return _mk.apply(this,arguments);
  if(U.m==="rain")return [{t:"rain",kind:kindOf(DAY)[0],ks:U.k.slice()}];
  var ks=U.k.slice(),q=[],g=sh(ks),arr=[];
  if(U.m!=="mash")ks.forEach(function(k){q.push({t:"teach",k:k,item:its[k]})});
  /* 3 ta topshiriq, har biri boshqa gapda */
  var used=[],take=function(f){var k=g.filter(function(x){return used.indexOf(x)<0&&(!f||f(x))})[0];if(k==null)k=g.filter(function(x){return !f||f(x)})[used.length%Math.max(1,g.length)];if(k==null)k=g[used.length%g.length];used.push(k);return k};
  var long=function(k){return words(its[k][1]).length>=3};
  /* har darsda 3 ta mashq, turlari ketma-ket kunlarda BIR XIL BO'LMAYDI: 7 turdan har kuni 3 tadan aylanib boradi, dars ichida har tur bir marta */
  var PT=["build","uzru","listen","fill","mc","pic","dict"],o0=((DAY||1)*3+u*2)%7,P3=[0,1,2].map(function(i){return PT[(o0+i)%7]});
  P3.map(function(t){return [t,(t==="build"||t==="dict"||t==="fill")?long:null]}).forEach(function(t){var k=take(t[1]);if(k!=null)arr.push(mkEx(t[0],its[k],k))});
  arr=fixAdj(arr);
  return q.concat(arr)};   /* juftlik olib tashlandi: tanib olishni yomg'ir o'yini qiladi */
var _start=start;start=function(u){var U=UN[u];if(!window.GDLON&&U&&U.m==="rain"){var o=OLD;OLD=[];try{return _start.apply(this,arguments)}finally{OLD=o}}
  if(!window.GDLON&&U&&U.m==="mash"){OLDPER=Math.min(OLDPER,2);var r=_start.apply(this,arguments);try{L.hp=1;draw()}catch(e){}return r}   /* mashq: 1 ta jon — bitta xato bo'lsa boshidan */
  return _start.apply(this,arguments)};   /* takrorlash: mashqqa ko'pi bilan 2 ta, yomg'irga yo'q */
function reshape(){if(window.GDLON||UN.rs||!UN.length)return;UN.rs=1;var K=kindOf(DAY),n0=UN.length,all=[];UN.forEach(function(u){all=all.concat(u.k)});
  UN.forEach(function(u){if(u.m==="play"){u.m="mash";u.e="🧩";u.n="Mashq"}});
  UN.push({k:all,e:K[1],n:K[2],m:"rain"});
  if(dayRec&&dayRec.p>=n0)dayRec.p+=1}   /* eski tuzilishda tugatilgan dars tugagan bo'lib qoladi */
var _home=home;home=function(){try{reshape()}catch(e){}return _home.apply(this,arguments)};
var _dead=dead;dead=function(){var U=L&&UN[L.u];if(!U||U.m!=="mash")return _dead.apply(this,arguments);try{saveG()}catch(e){}
  $("#app").innerHTML='<div class="end"><div class="e">💔</div><h1 style="color:var(--r)">Xato! Boshidan</h1><p>Mashqda bitta xato — boshidan boshlanadi. Gaplarni yana bir ko\'rib oling, bu safar albatta chiqadi! 💪</p><div class="bd"><button class="btn" onclick="start('+L.u+')">🔁 Boshidan boshlash</button><br><br><button class="op" style="text-align:center" onclick="home()">Bosh sahifa</button></div></div>'};
try{if(document.querySelector("#app .path"))home()}catch(e){}
/* ===== 🎯 MASHQ (Rumiyo sayti ichida): eski mashq (jon/vaqt/«boshidan») va yomg'ir o'rniga saytdagi yangi «Bugungi mashq» ochiladi ===== */
(function(){
  var EMBX=/[?&]emb=1/.test(location.search)&&window.parent!==window;
  if(!EMBX)return;
  try{var st=document.createElement('style');st.textContent='.hd .h{display:none}';document.head.appendChild(st)}catch(e){}
  var _rs=reshape;
  reshape=function(){if(window.GDLON||UN.mq)return;UN.mq=1;if(!UN.length)return;
    var n0=UN.length,old=UN.slice(),keep=[],all=[],hadRs=UN.rs;
    old.forEach(function(u){if(u.m==="rain")return;all=all.concat(u.k.filter(function(k){return all.indexOf(k)<0}))});   /* «Yangi gap» rasmli ekranlari yo'q: gaplar Mashq ichida kartochkada */
    for(var i=0;i<all.length;i+=8)keep.push({k:all.slice(i,i+8),e:"⭐",n:"Dars",m:"mq",teach:false});   /* eski trening o'rniga: yangi o'yinlar */
    UN.length=0;keep.forEach(function(u){UN.push(u)});UN.rs=1;
    if(dayRec&&dayRec.p>UN.length+1)dayRec.p=UN.length+1}
  var _mk2=mk;mk=function(u){var U=UN[u];if(window.GDLON||!U||u>=UN.length||U.m!=="mq")return _mk2.apply(this,arguments);
    var q=[];if(U.teach)U.k.forEach(function(k){q.push({t:"teach",k:k,item:its[k]})});
    q.push({t:"mq",ks:U.k.slice()});return q};
  var _draw2=draw;draw=function(){var it=L&&L.q&&L.q[L.i];if(it&&it.t==="mq"&&!it.done)return launch(it);return _draw2.apply(this,arguments)};
  var _st2=start;start=function(u){var U=UN[u];if(U&&U.m==="mq"){OLD=[]}return _st2.apply(this,arguments)};
  var tAck=0;
  var SZ=null;function szGet(){if(!SZ)SZ=fetch("suz.json").then(function(r){return r.ok?r.json():{}}).catch(function(){return {}});return SZ}
  function launch(it){
    $("#app").innerHTML='<div class="end"><div class="e">🎯</div><h1>Mashq</h1><p>Hozir ochiladi…</p></div>';
    var cur=it;L.mqit=cur;clearTimeout(tAck);
    tAck=setTimeout(function(){if(L&&L.mqit===cur&&!cur.done&&!cur.ack){cur.done=1;cur.ack=1;L.d++;L.i++;L.st="ask";draw()}},4000);
    szGet().then(function(j){
      var items=it.ks.map(function(k){return its[k]}).filter(Boolean).map(function(x){return [x[1],x[2],x[3]||"",0,(j&&j[x[0]])||null]});   /* 5-element: so'zma-so'z tarjima */
      try{parent.postMessage({rumiyoMq:{items:items,u:L.u,seen:0}},"*")}catch(e){}})}
  window.addEventListener("message",function(e){var d=e.data;if(!d||typeof d!=="object")return;
    if(d.rumiyoMqAck){if(L&&L.mqit)L.mqit.ack=1;clearTimeout(tAck);return}
    if(d.rumiyoMqDone){var it=L&&L.mqit;if(!it||it.done)return;if(d.abort){L.mqit=null;clearTimeout(tAck);try{home()}catch(x){}return}   /* oxirigacha yetmay yopildi: dars tugamagan, xaritaga qaytamiz */it.done=1;clearTimeout(tAck);L.xp+=Math.max(0,+d.ok||0)*10;L.d++;L.i++;L.st="ask";L.sel=null;L.pick=[];draw()}});
})();
})();
