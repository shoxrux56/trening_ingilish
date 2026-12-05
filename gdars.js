/* ===== gdars.js — grammatika darslari (oddiy dars kabi) + 🏆 Poyga rekordi =====
   ?gl=<id> : grammatika darsi. Tugunlar: 🎬 Tushuntirish (Rumiyo ovozi + animatsiya + savollar) → 🎮 Mashq → 🏃 Poyga.
   Ovoz Rumiyo serverida bir marta yaratiladi (/gram/voice), keyin hammaga keshdan beriladi. */
(function(){
var LANG=/ingli/.test(location.pathname)?"en":"ru";
var GLID=Q.get("gl"),GDL=null,GLOAD=0;
/* --- Rumiyo serveri manzili: saytdan ochilganda ret= dan olinadi va eslab qolinadi --- */
var SRV=(function(){var s="";try{var r=Q.get("ret")||"";if(/^https:\/\//.test(r)){s=r.split("?")[0].split("#")[0].replace(/\/+$/,"");localStorage.setItem("rm_srv",s)}}catch(e){}
  if(!s)try{s=(Q.get("srv")||localStorage.getItem("rm_srv")||"").replace(/\/+$/,"")}catch(e){}return /^https:\/\/|^http:\/\/(localhost|127\.0\.0\.1)[:/]/.test(s)?s:""})();

var css=document.createElement("style");css.textContent=
'.gx-stage{min-height:250px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:8px 0;position:relative}'+
'.gx-hero{font-size:96px;animation:gxb 1.8s ease-in-out infinite}.gx-ht{font-size:26px;font-weight:900;animation:gxin .5s both .2s}'+
'@keyframes gxb{50%{transform:translateY(-10px) rotate(-4deg)}}@keyframes gxin{from{opacity:0;transform:translateY(16px) scale(.9)}}'+
'.gx-cards{display:grid;gap:10px;width:100%}.gx-card{display:flex;align-items:center;justify-content:space-between;gap:10px;border:2px solid var(--bd);border-bottom-width:5px;border-radius:18px;padding:14px 16px;background:var(--bg);animation:gxin .45s both;cursor:pointer}'+
'.gx-card b{font-size:26px}.gx-card span{color:var(--mut);font-weight:800}'+
'.gx-h{border-radius:8px;padding:0 3px}.c-b{color:#1899d6;background:rgba(28,176,246,.15)}.c-r{color:#ea2b2b;background:rgba(255,75,75,.15)}.c-y{color:#c48f00;background:rgba(255,200,0,.22)}.c-g{color:#46a302;background:rgba(88,204,2,.15)}'+
'.gx-pair{display:grid;grid-template-columns:1fr 1fr;gap:12px;width:100%}.gx-pc{border:2px solid var(--bd);border-bottom-width:5px;border-radius:20px;padding:18px 8px;text-align:center;animation:gxin .45s both}'+
'.gx-pc b{display:block;font-size:30px;margin-bottom:6px}.gx-pc span{font-weight:800;color:var(--mut)}'+
'.gx-boxes{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;width:100%;margin-top:70px}.gx-box{border:3px dashed var(--bd);border-radius:20px;padding:14px 4px;text-align:center;transition:.3s;animation:gxin .4s both}'+
'.gx-box .e{font-size:30px}.gx-box b{display:block;font-size:24px;margin:4px 0}.gx-box small{font-weight:800;color:var(--mut)}'+
'.gx-box.hit{transform:scale(1.08);border-style:solid}.gx-box.b.hit{border-color:#1cb0f6;background:rgba(28,176,246,.12)}.gx-box.r.hit{border-color:#ff4b4b;background:rgba(255,75,75,.12)}.gx-box.y.hit{border-color:#ffc800;background:rgba(255,200,0,.16)}'+
'.gx-fly{position:absolute;top:0;left:50%;transform:translateX(-50%);font-size:34px;font-weight:900;background:var(--bg);border:2px solid var(--bd);border-bottom-width:5px;border-radius:16px;padding:6px 16px;z-index:3;transition:transform .9s cubic-bezier(.5,-.3,.4,1.3),opacity .3s;animation:gxin .4s both;white-space:nowrap}'+
'.gx-fly small{display:block;font-size:13px;color:var(--mut);text-align:center;font-weight:800}'+
'.gx-rule{width:100%;display:grid;gap:8px}.gx-rr{display:flex;align-items:center;gap:10px;border-radius:16px;padding:12px 14px;font-weight:800;animation:gxin .4s both}.gx-rr b{font-size:24px;margin-left:auto}'+
'.gx-rr.b{background:rgba(28,176,246,.13)}.gx-rr.r{background:rgba(255,75,75,.13)}.gx-rr.y{background:rgba(255,200,0,.18)}.gx-rn{font-weight:800;color:var(--mut);text-align:center;margin-top:4px}'+
'.gx-sub{display:flex;gap:12px;align-items:flex-start;margin-top:10px}.gx-av{flex:none;width:54px;height:54px;border-radius:50%;background:linear-gradient(135deg,#ff7eb3,#7b5cff);display:flex;align-items:center;justify-content:center;font-size:30px;position:relative}'+
'.gx-av.talk:after{content:"";position:absolute;inset:-5px;border-radius:50%;border:3px solid #ce82ff;animation:gxp 1s ease-out infinite}@keyframes gxp{from{opacity:1;transform:scale(.9)}to{opacity:0;transform:scale(1.25)}}'+
'.gx-av.wait:before{content:"…";position:absolute;right:-6px;top:-8px;background:var(--bg);border:2px solid var(--bd);border-radius:10px;font-size:14px;font-weight:900;padding:0 5px;animation:gxb 1s infinite}'+
'.gx-txt{flex:1;min-width:0;background:var(--sel);border-radius:18px;border-top-left-radius:4px;padding:12px 14px;font-size:16px;line-height:1.55;font-weight:700}.gx-txt small{display:block;color:var(--mut);font-weight:900;font-size:12px;margin-bottom:2px}'+
'.gx-q{font-size:20px;font-weight:900;margin:14px 0 10px;text-align:center}.gx-ctl{display:flex;gap:10px}.gx-ctl .op{text-align:center;margin:0;flex:none;width:64px}'+
'.gx-why{margin:0 0 12px;font-weight:800;font-size:15px;line-height:1.5;background:rgba(255,200,0,.16);border-radius:12px;padding:8px 12px;color:var(--tx)}'+
'.gx-rec{display:inline-block;margin-top:8px;padding:6px 12px;border-radius:99px;background:rgba(255,200,0,.2);font-weight:900}'+
'.gx-nr{position:fixed;left:50%;top:38%;transform:translate(-50%,-50%);z-index:60;font-size:30px;font-weight:900;color:#fff;background:linear-gradient(135deg,#ffc800,#ff9600);padding:16px 24px;border-radius:22px;box-shadow:0 10px 30px rgba(0,0,0,.25);animation:gxnr 1.6s both;pointer-events:none;white-space:nowrap}'+
'@keyframes gxnr{0%{opacity:0;transform:translate(-50%,-50%) scale(.4)}15%{opacity:1;transform:translate(-50%,-50%) scale(1.15)}30%{transform:translate(-50%,-50%) scale(1)}80%{opacity:1}100%{opacity:0;transform:translate(-50%,-80%)}}';
document.head.appendChild(css);

function hl(t,c){return esc(t).replace(/\[(.+?)\]/g,'<b class="gx-h c-'+(c||"g")+'">$1</b>')}
function bold(t){return esc(t).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>")}
function cyr(t){return bold(t).replace(/([А-Яа-яЁё][А-Яа-яЁё\-]*(?:\s+[А-Яа-яЁё][А-Яа-яЁё\-]*)*)/g,'<b class="gx-h c-b">$1</b>')}
function sents(t){return String(t).split(/(?<=[.!?])\s+/).filter(Boolean)}
var SUBT=null;
function subStart(text){clearInterval(SUBT);var ss=sents(text),tot=ss.join("").length,cum=[],c=0,cur=-1,t0=Date.now(),a=aud();ss.forEach(function(x){c+=x.length;cum.push(c/tot)});
  var put=function(i){if(i===cur)return;cur=i;var el=document.getElementById("gxs");if(!el)return;el.style.opacity=0;setTimeout(function(){el.innerHTML=cyr(ss[i]);el.style.opacity=1},120)};
  put(0);SUBT=setInterval(function(){if(!document.getElementById("gxs")){clearInterval(SUBT);return}
    var r=(!EX||EX.noaud||!a.duration||a.paused&&a.currentTime===0)?(Date.now()-t0)/(tot*60):a.currentTime/a.duration;
    var i=0;while(i<cum.length-1&&r>cum[i])i++;put(i)},150)}
function hs(s){var h=5381;for(var i=0;i<s.length;i++)h=((h<<5)+h+s.charCodeAt(i))|0;return (h>>>0).toString(36)}

/* =============== 🏆 POYGA REKORDI (oddiy va grammatika darslari) =============== */
function recGet(){try{return (window.XREC&&XREC())||0}catch(e){return 0}}
function recSet(v){try{window.XRECSET&&XRECSET(v)}catch(e){}}
var _draw=draw;draw=function(){_draw.apply(this,arguments);try{var it=L&&L.q[L.i];
  if(it&&it.t==="race"&&!it.run&&!it.done){var rb=recGet(),bub=document.querySelector("#app .bd .bub");
    if(bub&&rb>0&&!bub.querySelector(".gx-rec"))bub.insertAdjacentHTML("beforeend",'<br><span class="gx-rec">🏆 Rekordingiz: '+rb+' 🔥 — yangilay olasizmi?</span>')}
  if(it&&GDL&&L.st!=="ask"&&it.t!=="race"&&it.t!=="teach"){var why=it.why||(it.item&&it.item[4]),ft=document.querySelector("#app .ft"),fm=ft&&ft.querySelector(".fm");
    if(why&&fm&&!ft.querySelector(".gx-why"))fm.insertAdjacentHTML("afterend",'<div class="gx-why">💡 '+esc(why)+'</div>')}}catch(e){}};
var _rPick=rPick;rPick=function(j){var it=L&&L.q[L.i];_rPick.apply(this,arguments);
  try{var rb=recGet();if(it&&it.t==="race"&&rb>0&&it.combo>rb&&!it.nr){it.nr=1;var d=document.createElement("div");d.className="gx-nr";d.textContent="🏆 YANGI REKORD!";document.body.appendChild(d);
    snd(784,.15);setTimeout(function(){snd(1046,.3)},140);setTimeout(function(){d.remove()},1700)}}catch(e){}};
var _rEnd=rEnd;rEnd=function(){var it=L&&L.q[L.i],was=it&&it.done;_rEnd.apply(this,arguments);
  try{if(!it||was||it.t!=="race")return;var rb=recGet(),line;
    if(it.best>rb&&it.best>=3){recSet(it.best);L.xp+=10;window.RECNEW=it.best;line='🏆 <b>Yangi rekord: '+it.best+' 🔥</b>'+(rb?' (oldingi: '+rb+')':'')+' · +10 XP'}
    else line='🏆 Rekordingiz: '+Math.max(rb,it.best)+' 🔥'+(rb&&it.best<rb?' · yana '+(rb-it.best+1)+' ta kerak edi':'');
    saveG();var p=document.querySelector("#app .end p");if(p)p.insertAdjacentHTML("afterend",'<div class="gx-rec" style="margin:4px auto 0">'+line+'</div>')}catch(e){}};

if(!GLID)return;
/* =============== GRAMMATIKA DARSI =============== */
window.gramFor=function(){return null};   /* eski grammatika qatlami bu darsda ishlamaydi */
var _home=home;home=function(){
  if(!GDL){if(!GLOAD){GLOAD=1;$("#app").innerHTML='<div class="end"><div class="e">📘</div><p class="note">Grammatika darsi yuklanmoqda…</p></div>';
      fetch("gdars.json?v="+Math.floor(Date.now()/3e5)).then(function(r){return r.json()}).then(function(j){(j.L||[]).forEach(function(x){if(x.id===GLID)GDL=x});
        if(!SRV&&/^https:\/\//.test(j.srv||""))SRV=j.srv.replace(/\/+$/,"");
        if(!GDL)throw 0;setup();home()}).catch(function(){$("#app").innerHTML='<div class="end"><div class="e">🦊</div><h1>Dars topilmadi</h1><p class="note">Botdagi tugma orqali oching.</p></div>'})}
    return}
  var r=_home.apply(this,arguments);try{[].forEach.call(document.querySelectorAll("#app .path button.nd"),function(b){if(/start\(3\)/.test(b.getAttribute("onclick")||"")||/Yakuniy/.test((b.parentNode||{}).textContent||""))b.parentNode.remove()})}catch(e){}return r};
function setup(){var items=GDL.i.map(function(x){var a=x.slice(0,5);a.wrong=x[5]||[];return a});
  var day={lv:GDL.lv,t:GDL.t,e:"📘",s:GDL.s||"",k:1,p:1,i:items,gl:1};DAYS.push(day);DAY=DAYS.length;its=items;POOL=items.slice();OLD=[];
  var all=items.map(function(_,k){return k});
  UN=[{k:[],e:"🎬",n:"Tushuntirish",m:"gex"}].concat(GDL.box&&GDL.bins?[{k:[],e:"⚡",n:"Quti o'yini",m:"gbox"}]:[{k:all,e:"🎮",n:"Mashq",m:"gplay"},{k:[],e:"🏃",n:"Poyga",m:"grace"}]);
  var r=S["gl_"+GLID];dayRec={v:[],p:(r&&r.p)||0};
  window.saveDay=function(){Store.put("gl_"+GLID,{p:dayRec.p});S["gl_"+GLID]={p:dayRec.p}}}

/* --- savol turlari: gq (bo'sh joyga to'g'ri shakl), gu (o'zbekchadan to'g'ri ruscha shakl) --- */
function mkGq(item){var q=item.gq;return {t:"gq",item:item,k:-1,title:"To‘g‘ri shaklni tanlang",why:q[4],
  head:'<div style="text-align:center;margin:18px 0 22px"><div style="font-size:34px;font-weight:900">'+esc(q[0]).replace("___",'<span style="display:inline-block;min-width:70px;border-bottom:4px solid var(--b);margin-right:8px">&nbsp;</span>')+'</div><div class="uz" style="margin-top:8px">'+esc(q[6]||"")+'</div></div>',
  o:sh([q[1],q[2],q[3]].filter(Boolean)),a:q[1]}}
function gqItem(q){var a=[0,q[5]||q[0].replace("___",q[1]),q[6]||"",""];a.gq=q;return a}
function mkGu(item,k){return {t:"gu",item:item,k:k,title:(LANG==="en"?"Inglizcha":"Ruscha")+" qanday bo‘ladi?",why:item[4],
  head:'<div class="bub" style="margin-bottom:16px;font-size:21px"><span class="mini" style="display:inline;margin-right:6px">'+esc(item[3])+'</span>'+esc(item[2])+'</div>',
  o:sh([item[1]].concat(item.wrong||[])),a:item[1]}}
var _mkEx=mkEx;mkEx=function(t,it,k){if(t==="gq"&&it&&it.gq)return mkGq(it);if(t==="gu"&&it&&it.wrong)return mkGu(it,k);return _mkEx.apply(this,arguments)};
function raceQs(){var qs=[],pool=[];while(qs.length<15){if(!pool.length)pool=sh(GDL.q);var q=pool.pop();
    qs.push({k:-1,p:q[0].replace("___","＿＿")+"  ("+(q[6]||"")+")",o:sh([q[1],q[2],q[3]].filter(Boolean)),a:q[1]})}return qs}
var _mk=mk;mk=function(u){var U=UN[u];if(!GDL||!U)return _mk.apply(this,arguments);
  if(U.m==="grace")return [{t:"race",item:null,k:-1,qs:raceQs(),ri:0,sc:0,lives:3,combo:0,best:0,tl:8,tm:8,run:0,lock:0,done:0}];
  var arr=sh(GDL.q).slice(0,6).map(function(q){return mkGq(gqItem(q))}),ks=sh(U.k);
  ks.slice(0,3).forEach(function(k){arr.push(mkGu(its[k],k))});
  ks.slice(3,5).forEach(function(k){arr.push(_mkEx("listen",its[k],k))});
  ks.filter(function(k){return words(its[k][1]).length>=3}).slice(0,2).forEach(function(k){arr.push(_mkEx("build",its[k],k))});
  return fixAdj(sh(arr)).concat([mkMatch(sh(U.k).slice(0,5))])};
var _sayCur=sayCur;sayCur=function(){var it=L&&L.q[L.i],n=it&&it.item&&it.item[0];
  if(GDL&&n>=900000){var k=-1;GDL.i.forEach(function(x,j){if(x[0]===n)k=j});if(k>=0){var A=auxA(),c=[lurl("i",GDL.i[k][1])],ci=0;
    if(SRV)c.push(SRV+"/gram/voice?g="+LANG+"&id="+encodeURIComponent(GLID)+"&i="+k+"&v="+hs(GDL.i[k][1]));
    var go=function(){if(ci>=c.length){A.onerror=null;return _sayCur()}A.src=c[ci++];try{var p=A.play();if(p&&p.catch)p.catch(function(){})}catch(e){}};A.onerror=go;go();return}}return _sayCur.apply(this,arguments)};
var _start=start;start=function(u){if(GDL&&UN[u]&&UN[u].m==="gex")return exStart(u);if(GDL&&UN[u]&&UN[u].m==="gbox")return gbIntro(u);return _start.apply(this,arguments)};

/* =============== ⚡ QUTI O'YINI: so'z tushadi, to'g'ri qutiga yuboriladi (maqsad: 10 ta to'g'ri, tezlashadi, 3 jon, combo, rekord) =============== */
var GB=null,GBR=null,GBGOAL=10;
css.textContent+='.gb-hud{display:flex;justify-content:space-between;align-items:center;font-weight:900;font-size:18px;padding:4px 2px}'+
 '.gb-area{position:relative;height:calc(100vh - 330px);min-height:240px;overflow:hidden;border-radius:20px;background:linear-gradient(180deg,var(--sel),transparent)}'+
 '.gb-word{position:absolute;left:50%;top:0;transform:translateX(-50%);background:var(--bg);border:3px solid var(--bd);border-bottom-width:6px;border-radius:18px;padding:8px 20px;text-align:center;font-size:34px;font-weight:900;white-space:nowrap;will-change:top}'+
 '.gb-word small{display:block;font-size:14px;color:var(--mut)}.gb-word.ok{border-color:#58cc02;background:var(--gl);transition:transform .25s,opacity .25s;opacity:0}.gb-word.no{border-color:#ff4b4b;background:var(--rl);animation:gbs .35s}'+
 '@keyframes gbs{25%{margin-left:-10px}75%{margin-left:10px}}'+
 '.gb-tip{position:absolute;left:8px;right:8px;bottom:10px;text-align:center;font-weight:900;font-size:17px;background:rgba(255,200,0,.92);color:#4b3b00;border-radius:14px;padding:8px;opacity:0;transition:opacity .2s}.gb-tip.on{opacity:1}'+
 '.gb-bins{display:grid;grid-template-columns:repeat(3,1fr);gap:10px;margin-top:12px}.gb-bin{font:inherit;font-size:24px;font-weight:900;padding:18px 4px;border-radius:18px;border:3px solid var(--bd);border-bottom-width:7px;background:var(--bg);color:var(--tx);cursor:pointer;touch-action:manipulation}'+
 '.gb-bin span{display:block;font-size:26px}.gb-bin:active{transform:translateY(4px);border-bottom-width:3px}.gb-bin.b{border-color:#1cb0f6}.gb-bin.r{border-color:#ff4b4b}.gb-bin.y{border-color:#ffc800}.gb-bin.hit{background:var(--gl)}'+
 '.gb-cd{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:90px;font-weight:900;color:var(--b);animation:gxin .4s both}';
function gbIntro(u){try{rStop()}catch(e){}L={u:u,q:[],i:0,d:0,tot:1,hp:5,st:"ask",xp:0,err:0,wrongK:{},res:[]};var rb=recGet();
  $("#app").innerHTML='<div class="top"><button class="x" onclick="gbQuit()" aria-label="Yopish">✕</button><div class="pg"><i style="width:0"></i></div><span style="font-size:18px">⚡</span></div><div class="bd"><div class="q">⚡ Quti o\'yini</div>'+
   '<div class="owl"><div class="o">🦊</div><div class="bub">So\'zlar tepadan tushadi. Pastga yetguncha to\'g\'ri qutini bosing! <b>'+GBGOAL+' ta to\'g\'ri</b> javob bersangiz, dars tugaydi. Tobora tezlashadi, 3 ta jon bor 🔥'+(rb?'<br><span class="gx-rec">🏆 Rekordingiz: '+rb+' 🔥</span>':'')+'</div></div>'+
   '<div class="gb-bins" style="margin-top:24px">'+GDL.bins.map(function(b){return '<div class="gb-bin '+b[0]+'" style="cursor:default"><span>'+b[1]+'</span>'+esc(b[2])+'</div>'}).join("")+'</div></div>'+
   '<div class="ft"><button class="btn" onclick="gbStart()">Boshlash ⚡</button></div>'}
window.gbQuit=function(){GB=null;cancelAnimationFrame(GBR);home()};
window.gbStart=function(){GB={pool:[],sc:0,lives:3,combo:0,best:0,t0:0,end:60,cur:null,y:0,dur:4.6,lock:1,nr:0,rb:recGet()};
  $("#app").innerHTML='<div class="top"><button class="x" onclick="gbQuit()" aria-label="Yopish">✕</button><div class="pg"><i id="gbtm" style="width:0%"></i></div><span style="font-size:18px">⚡</span></div><div class="bd">'+
   '<div class="gb-hud"><span id="gbl"></span><span id="gbc" style="color:#ff9600"></span><span id="gbs" style="color:#ce82ff"></span></div>'+
   '<div class="gb-area" id="gba"><div class="gb-cd" id="gbcd">3</div><div class="gb-tip" id="gbt"></div></div>'+
   '<div class="gb-bins">'+GDL.bins.map(function(b,i){return '<button class="gb-bin '+b[0]+'" id="gbb'+i+'" onpointerdown="gbHit('+i+');event.preventDefault()"><span>'+b[1]+'</span>'+esc(b[2])+'</button>'}).join("")+'</div></div>';
  gbHud();var n=3,cd=setInterval(function(){n--;var c=document.getElementById("gbcd");if(!c||!GB){clearInterval(cd);return}snd(n?520:880,.1);if(n>0){c.textContent=n}else{clearInterval(cd);c.remove();GB.t0=performance.now();gbNext();GBR=requestAnimationFrame(gbLoop)}},650);snd(520,.1)};
function gbHud(){var l=document.getElementById("gbl");if(!l)return;l.textContent="❤️".repeat(GB.lives)+"🖤".repeat(3-GB.lives);document.getElementById("gbc").textContent=GB.combo>=2?"🔥 x"+GB.combo:"";document.getElementById("gbs").textContent="🎯 "+GB.sc+" / "+GBGOAL;var tm=document.getElementById("gbtm");if(tm)tm.style.width=Math.min(100,GB.sc/GBGOAL*100)+"%"}
function gbNext(){var a=document.getElementById("gba");if(!a||!GB)return;if(!GB.pool.length){GB.pool=sh(GDL.box);if(GB.cur&&GB.pool[GB.pool.length-1]===GB.cur.w)GB.pool.unshift(GB.pool.pop())}
  var w=GB.pool.pop(),el=document.createElement("div");el.className="gb-word";el.innerHTML=esc(w[0])+"<small>"+esc(w[2])+"</small>";a.appendChild(el);
  GB.cur={w:w,el:el,y:0,t:performance.now()};GB.lock=0}
function gbLoop(now){if(!GB)return;var a=document.getElementById("gba");if(!a)return;
  var c=GB.cur;if(c&&!GB.lock){var h=a.clientHeight-c.el.offsetHeight-8,r=(now-c.t)/1000/GB.dur;c.el.style.top=Math.min(1,r)*h+"px";if(r>=1)gbMiss(-1)}
  GBR=requestAnimationFrame(gbLoop)}
window.gbHit=function(i){if(!GB||GB.lock||!GB.cur)return;var c=GB.cur;if(i===c.w[1]){GB.lock=1;GB.sc++;GB.combo++;if(GB.combo>GB.best)GB.best=GB.combo;GB.dur=Math.max(1.6,GB.dur*.94);
    snd(560+Math.min(GB.combo,10)*45,.12);try{hap(true)}catch(e){}var b=document.getElementById("gbb"+i);if(b){b.classList.add("hit");setTimeout(function(){b.classList.remove("hit")},200)}
    var br=b.getBoundingClientRect(),er=c.el.getBoundingClientRect();c.el.classList.add("ok");c.el.style.transform="translate(calc(-50% + "+Math.round(br.left+br.width/2-er.left-er.width/2)+"px),"+Math.round(br.top-er.top)+"px) scale(.4)";
    if(GB.rb>0&&GB.combo>GB.rb&&!GB.nr){GB.nr=1;var d=document.createElement("div");d.className="gx-nr";d.textContent="🏆 YANGI REKORD!";document.body.appendChild(d);setTimeout(function(){d.remove()},1700)}
    gbHud();setTimeout(function(){c.el.remove();if(GB.sc>=GBGOAL)return gbEnd();gbNext()},230)}else gbMiss(i)};
function gbMiss(i){var c=GB.cur;GB.lock=1;GB.lives--;GB.combo=0;L.err++;snd(180,.25);try{hap(false)}catch(e){}c.el.classList.add("no");
  var t=document.getElementById("gbt");if(t){t.innerHTML="💡 "+esc(c.w[0])+": "+esc(c.w[3]);t.classList.add("on")}
  var rb=document.getElementById("gbb"+c.w[1]);if(rb)rb.classList.add("hit");gbHud();
  setTimeout(function(){if(!GB)return;if(t)t.classList.remove("on");if(rb)rb.classList.remove("hit");c.el.remove();if(GB.lives<=0)return gbEnd();c.t=performance.now();gbNext()},1500)}
function gbEnd(){if(!GB||GB.done)return;GB.done=1;cancelAnimationFrame(GBR);var g=GB,rb=recGet(),xp=g.sc*2+g.best*2,line;L.xp+=xp;
  if(g.best>rb&&g.best>=3){recSet(g.best);L.xp+=10;window.RECNEW=g.best;line='🏆 <b>Yangi rekord: '+g.best+' 🔥</b>'+(rb?' (oldingi: '+rb+')':'')+' · +10 XP'}
  else line='🏆 Rekordingiz: '+Math.max(rb,g.best)+' 🔥';try{saveG()}catch(e){}snd(523);setTimeout(function(){snd(784,.3)},150);
  var win=g.sc>=GBGOAL;if(!win)L.xp=0;
  $("#app").innerHTML='<div class="top"><button class="x" onclick="gbQuit()">✕</button><div class="pg"><i style="width:'+Math.min(100,g.sc/GBGOAL*100)+'%"></i></div><span></span></div><div class="bd"><div class="end" style="min-height:0"><div class="e">'+(win?"🏆":"💔")+'</div><h1>'+(win?"Dars tugadi!":"Jonlar tugadi")+'</h1><p>🎯 '+g.sc+' / '+GBGOAL+' · 🔥 eng uzun seriya: '+g.best+'</p><div class="gx-rec" style="margin:4px auto 0">'+line+'</div>'+(win?'':'<p class="note">Maqsad: '+GBGOAL+' ta to\'g\'ri javob. Yana bir urinib ko\'ring, bu safar albatta chiqadi! 💪</p>')+'</div></div>'+
   '<div class="ft '+(win?"ok":"")+'">'+(win?'<button class="btn" onclick="gbDone()">Davom etish</button><br><br><button class="op" style="text-align:center" onclick="gbStart()">🔁 Yana o\'ynash (rekord uchun)</button>':'<button class="btn" onclick="gbStart()">🔁 Qayta urinish</button><br><br><button class="op" style="text-align:center" onclick="gbQuit()">Bosh sahifa</button>')+'</div>'}
window.gbDone=function(){GB=null;fin()};
window.GBdbg=function(){return GB};

/* =============== 🎬 TUSHUNTIRISH: Rumiyo ovozi + animatsiya + savollar =============== */
var EX=null,AUD=null,PRE={};
function aud(){if(!AUD){AUD=new Audio();AUD.preload="auto"}return AUD}
function vurl(n,x,text){return SRV?SRV+"/gram/voice?g="+LANG+"&id="+encodeURIComponent(GLID)+"&n="+n+(x?"&x="+x:"")+"&v="+hs(text||""):""}
function lurl(x,text){return "gv/"+hs((x||"")+"|"+text)+".mp3"}   /* GitHub'da yozib olingan Rumiyo ovozi */
function prefetch(n){var sc=GDL.ex[n];if(!sc)return;[["",sc.say],["ok",sc.ask&&sc.ask.ok],["no",sc.ask&&sc.ask.no]].forEach(function(p){if(!p[1])return;
  [lurl(p[0],p[1])].concat(EX&&EX.lmiss&&SRV?[vurl(n,p[0],p[1])]:[]).forEach(function(u){if(!PRE[u]){var a=new Audio();a.preload="auto";a.src=u;PRE[u]=a}})})}
function exStart(u){try{rStop()}catch(e){}L={u:u,q:[],i:0,d:0,tot:1,hp:5,st:"ask",xp:0,err:0,wrongK:{},res:[]};EX={n:0,ok:0,asked:0,noaud:0};
  try{var a=aud();a.src="data:audio/wav;base64,UklGRiQAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQAAAAA=";var p=a.play();if(p&&p.catch)p.catch(function(){})}catch(e){}  /* tegish paytida ovozni «ochib» qo'yamiz */
  exDraw()}
function talk(on,wait){var av=document.querySelector(".gx-av");if(!av)return;av.classList.toggle("talk",!!on);av.classList.toggle("wait",!!wait)}
function play(text,x,done){var a=aud(),n=EX.n,fin=false,t0,cand=[lurl(x,text)],su=vurl(n,x,text),ci=0;if(su)cand.push(su);
  var end=function(){if(fin)return;fin=true;clearTimeout(t0);talk(0);if(EX&&EX.n===n)done&&done()};
  var fail=function(){if(fin)return;fin=true;clearTimeout(t0);EX.fails=(EX.fails||0)+1;if(EX.fails>=2)EX.noaud=1;try{a.pause()}catch(e){}talk(0);if(EX&&EX.n===n&&!x)textMode()};
  var go=function(){if(ci>=cand.length)return fail();if(ci===1)EX.lmiss=1;var u=cand[ci++];a.src=u;try{var p=a.play();if(p&&p.catch)p.catch(function(e){if(a.src.indexOf(u)>=0&&e&&e.name==="NotAllowedError")fail()})}catch(e){fail()}};
  if(EX.noaud)return;
  talk(0,1);a.onplaying=function(){talk(1)};a.onended=end;a.onerror=function(){if(!fin)go()};
  t0=setTimeout(function(){if(a.paused||a.readyState<2)fail()},25000);
  go()}
function stage(v){if(!v)return "";
  if(v.k==="hero")return '<div class="gx-hero">'+esc(v.e)+'</div><div class="gx-ht">'+esc(v.t)+'</div>';
  if(v.k==="cards")return '<div class="gx-cards">'+v.c.map(function(c,i){return '<div class="gx-card" style="animation-delay:'+(i*.35)+'s" onclick="sayT(this.dataset.t)" data-t="'+esc(c[0].replace(/[\[\]]/g,""))+'"><b>'+hl(c[0],c[2])+'</b><span>'+esc(c[1])+' 🔊</span></div>'}).join("")+'</div>';
  if(v.k==="pair")return '<div class="gx-pair">'+[v.a,v.b].map(function(c,i){return '<div class="gx-pc" style="animation-delay:'+(i*.5)+'s"><b>'+hl(c[0],c[2])+'</b><span>'+esc(c[1])+'</span></div>'}).join("")+'</div>';
  if(v.k==="boxes")return (v.fly?'<div class="gx-fly" id="gxf">'+hl(v.fly[0],v.fly[1])+'<small>'+esc(v.fly[2]||"")+'</small></div>':'')+
    '<div class="gx-boxes">'+v.b.map(function(b,i){return '<div class="gx-box '+b[0]+'" id="gxb'+b[0]+'" style="animation-delay:'+(i*.15)+'s"><div class="e">'+b[1]+'</div><b>'+esc(b[2])+'</b><small>'+esc(b[3])+'</small></div>'}).join("")+'</div>';
  if(v.k==="rule")return '<div class="gx-rule">'+(GDL.rule||[]).map(function(r,i){return '<div class="gx-rr '+r[0]+'" style="animation-delay:'+(i*.4)+'s"><span>'+esc(r[1])+'</span><b>'+esc(r[2])+'</b></div>'}).join("")+'</div>'+(GDL.rnote?'<div class="gx-rn">⚠️ '+esc(GDL.rnote)+'</div>':'');
  return ""}
function fly(){var v=GDL.ex[EX.n].v,f=document.getElementById("gxf");if(!v||!v.fly||!f)return;var b=document.getElementById("gxb"+v.fly[1]);if(!b)return;
  var fr=f.getBoundingClientRect(),br=b.getBoundingClientRect();f.style.transform="translate(calc(-50% + "+Math.round(br.left+br.width/2-(fr.left+fr.width/2))+"px),"+Math.round(br.top-fr.top+10)+"px) scale(.7)";
  setTimeout(function(){b.classList.add("hit");f.style.opacity="0";snd(700,.12);try{hap(true)}catch(e){}},900)}
function exDraw(){var sc=GDL.ex[EX.n],N=GDL.ex.length;EX.st="say";
  $("#app").innerHTML='<div class="top"><button class="x" onclick="exQuit()" aria-label="Yopish">✕</button><div class="pg"><i style="width:'+Math.round(EX.n/N*100)+'%"></i></div><span style="font-size:18px">🎬</span></div>'+
   '<div class="bd"><div class="gx-stage">'+stage(sc.v)+'</div><div class="gx-sub"><div class="gx-av">👩‍🏫</div><div class="gx-txt"><small>RUMIYO</small><span id="gxs" style="transition:opacity .12s;font-size:18px"></span></div></div><div id="gxa"></div></div>'+
   '<div class="ft" id="gxft"><div class="gx-ctl"><button class="op" onclick="exReplay()" aria-label="Qayta eshitish">🔁</button><button class="btn" style="flex:1" onclick="exSkip()">Davom ➜</button></div></div>';
  prefetch(EX.n);prefetch(EX.n+1);
  if(sc.v&&sc.v.fly){var a=aud(),flown=0,cnt=0,tick=setInterval(function(){if(!EX||GDL.ex[EX.n]!==sc){clearInterval(tick);return}cnt++;
      var r=a.duration&&!a.paused?a.currentTime/a.duration:0;if(!flown&&!EX.noaud&&(r>.4||a.paused&&cnt>40)){flown=1;fly();clearInterval(tick)}},150)}
  if(EX.noaud)return textMode();subStart(sc.say);play(sc.say,"",after)}
function textMode(){clearInterval(SUBT);var sc=GDL.ex[EX.n];EX.ss=sents(sc.say);EX.si=0;EX.st="say";textShow()}
var TXT=null;
function textShow(){clearTimeout(TXT);var el=document.getElementById("gxs"),f=document.getElementById("gxft");if(!el||!f)return;var n=EX.n,txt=EX.ss[EX.si];
  el.style.opacity=0;setTimeout(function(){el.innerHTML=cyr(txt);el.style.opacity=1},100);
  if(EX.si===Math.floor(EX.ss.length*.5))try{fly()}catch(e){}
  f.innerHTML='<div class="gx-ctl"><button class="op" onclick="exReplay()" aria-label="Boshidan">🔁</button><button class="btn" style="flex:1" onclick="exSkip()">Davom ➜</button></div>';
  TXT=setTimeout(function(){if(!EX||EX.n!==n||EX.st!=="say")return;if(EX.si<EX.ss.length-1){EX.si++;textShow()}else after()},1800+txt.length*75)}   /* ovozsiz: o'qish tezligida o'zi almashadi */
function after(){var sc=GDL.ex[EX.n];if(sc.ask&&EX.st==="say")return ask();showNext(1)}
function showNext(auto){var f=document.getElementById("gxft");if(!f)return;var last=EX.n>=GDL.ex.length-1;
  f.innerHTML='<div class="gx-ctl"><button class="op" onclick="exReplay()" aria-label="Qayta eshitish">🔁</button><button class="btn" style="flex:1" onclick="exNext()">'+(last?"🎮 O'yinlarga o'tish":"Davom ➜")+'</button></div>';
  if(auto&&!EX.noaud&&!last&&!GDL.ex[EX.n].ask){var n=EX.n;setTimeout(function(){if(EX&&EX.n===n&&EX.st==="say")exNext()},900)}}
function ask(){var sc=GDL.ex[EX.n],k=sc.ask;EX.st="ask";EX.ops=sh(k.o);
  document.getElementById("gxa").innerHTML='<div class="gx-q">❓ '+esc(k.q)+'</div>'+EX.ops.map(function(o,j){return '<button class="op" id="gxo'+j+'" onclick="exAns('+j+')">'+esc(o)+'</button>'}).join("");
  document.getElementById("gxft").innerHTML='<div class="note" style="text-align:center;margin:0">Javobni tanlang 👆</div>';
  try{document.getElementById("gxa").scrollIntoView({behavior:"smooth",block:"center"})}catch(e){}}
window.exAns=function(j){if(!EX||EX.st!=="ask")return;var k=GDL.ex[EX.n].ask,ok=EX.ops[j]===k.o[0];EX.st="ans";EX.asked++;if(ok)EX.ok++;else L.err++;
  EX.ops.forEach(function(o,i){var b=document.getElementById("gxo"+i);if(!b)return;b.disabled=true;if(o===k.o[0])b.classList.add("ok");else if(i===j)b.classList.add("no")});
  if(ok){snd(660);snd(880,.2);L.xp+=5}else snd(200,.3);try{hap(ok)}catch(e){}
  var t=ok?k.ok:k.no,tx=document.querySelector(".gx-txt");clearInterval(SUBT);if(tx)tx.innerHTML='<small>RUMIYO</small><span style="font-size:18px">'+(ok?"✅ ":"💡 ")+cyr(t)+'</span>';
  document.getElementById("gxft").innerHTML='<div class="gx-ctl"><button class="btn" style="flex:1" onclick="exNext()">Davom ➜</button></div>';
  play(t,ok?"ok":"no",function(){})};
window.exReplay=function(){if(!EX)return;var sc=GDL.ex[EX.n];if(EX.st==="ask")return;if(EX.noaud)return textMode();EX.st="say";subStart(sc.say);play(sc.say,"",after)};
window.exSkip=function(){if(!EX)return;clearTimeout(TXT);var sc=GDL.ex[EX.n];if(sc.ask&&EX.st==="say"){try{aud().pause()}catch(e){}talk(0);return ask()}exNext()};
window.exNext=function(){if(!EX)return;clearTimeout(TXT);try{aud().pause()}catch(e){}if(EX.n>=GDL.ex.length-1)return exDone();EX.n++;exDraw()};
window.exQuit=function(){clearTimeout(TXT);try{aud().pause()}catch(e){}EX=null;home()};
function exDone(){try{aud().pause()}catch(e){}EX=null;fin()}
try{if(document.querySelector("#app .path,#app .unit"))home()}catch(e){}   /* sahifa allaqachon chizilgan bo'lsa: grammatika darsini ochamiz */
})();
