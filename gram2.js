/* Grammatika o'yini: alohida dars, kichik qadamlar, har qadamda savol va «nega» tushuntirishi.
   Mavzuning o'yin qadamlari GGAME[idx] da; bo'lmasa gramatika.js dagi qoida+savollardan avtomatik yig'iladi. */
(function(){
var EN=/ingliz/.test(location.pathname),TL=EN?"Ingliz":"Rus";
var css=document.createElement("style");css.textContent=
'.gg-say{display:flex;gap:12px;align-items:flex-start;margin-top:6px}.gg-m{font-size:46px;line-height:1;flex:none;animation:ggb 1.6s ease-in-out infinite}'+
'@keyframes ggb{50%{transform:translateY(-5px)}}.gg-b{flex:1;min-width:0;background:var(--sel);border-radius:18px;border-top-left-radius:4px;padding:14px 16px;font-size:18px;line-height:1.6}'+
'.gg-b h2{margin:0 0 8px;font-size:21px}.gg-b p{margin:0 0 8px}.gg-b p:last-child{margin:0}.gg-b b{color:var(--bd2)}'+
'.gg-ex{display:flex;align-items:center;gap:10px;border:2px solid var(--bd);border-radius:14px;padding:10px 12px;margin-top:10px;cursor:pointer;background:var(--bg)}.gg-ex b{font-size:20px}.gg-ex small{color:var(--mut);display:block}'+
'.gg-why{margin-top:10px;font-weight:700;font-size:16px;line-height:1.5;color:var(--tx)}'+
'.gg-word{text-align:center;font-size:40px;font-weight:900;margin:22px 0 4px;animation:ggp .25s}.gg-tr{text-align:center;color:var(--mut);margin-bottom:22px}@keyframes ggp{from{transform:scale(.6);opacity:0}}'+
'.gg-bins{display:grid;gap:10px}.gg-bin{font:inherit;font-size:19px;font-weight:900;padding:16px;border-radius:16px;border:2px solid var(--bd);border-bottom-width:5px;background:var(--bg);color:var(--tx);cursor:pointer}'+
'.gg-bin:active{transform:translateY(3px);border-bottom-width:2px}.gg-combo{text-align:center;font-weight:900;color:#ff9600;min-height:24px}'+
'.gg-card{display:flex;align-items:center;gap:12px;border:2px solid var(--bd);border-bottom-width:5px;border-radius:20px;padding:14px;margin:6px 0 4px;cursor:pointer;background:linear-gradient(135deg,#1cb0f6,#7b5cff);color:#fff;text-align:left}'+
'.gg-card .ic{font-size:38px}.gg-card small{display:block;font-weight:900;opacity:.85;letter-spacing:.06em;font-size:11px}.gg-card b{display:block;font-size:19px}.gg-card span{font-size:13px;opacity:.9}.gg-card .go{margin-left:auto;background:#fff;color:#1899d6;font-weight:900;border-radius:12px;padding:8px 10px;font-size:13px;flex:none}'+
'.gg-card.done{background:var(--gl);color:var(--tx)}.gg-card.done .go{color:var(--gd)}.gg-sec{font-size:11px;font-weight:900;letter-spacing:.08em;color:var(--mut);margin:18px 0 6px;text-align:center}';
document.head.appendChild(css);

function gB(x){return esc(String(x)).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>")}
function clean(t){return String(t).replace(/[🔵🔴🟡*]/g,"").trim()}
/* mavzuning o'yin qadamlari */
function steps(i,t){var g=window.GGAME&&GGAME[i];if(g)return g.map(function(s){return JSON.parse(JSON.stringify(s))});
  var out=[],qs=t.q.slice(),per=Math.max(1,Math.ceil(qs.length/Math.max(1,t.s.length)));
  t.s.forEach(function(sd){out.push({t:"say",h:sd.h,x:sd.p,ex:sd.e});
    qs.splice(0,per).forEach(function(q){out.push(q[0]==="mc"?{t:"mc",q:q[1],o:[q[2],q[3],q[4]],w:t.tip}:{t:"build",q:q[1],a:q[2],x:q[3],w:t.tip})})});
  qs.forEach(function(q){out.push(q[0]==="mc"?{t:"mc",q:q[1],o:[q[2],q[3],q[4]],w:t.tip}:{t:"build",q:q[1],a:q[2],x:q[3],w:t.tip})});
  return out}
var S=null;
window.gStart=function(){var i=gramIdx(DAY),t=window.GRAM&&GRAM[i];if(!t)return;
  var st=[];steps(i,t).forEach(function(s){if(s.t==="boss"){st.push({t:"say",e:"🏆",h:"Boss jangi!",x:["Hammasini o'rgandingiz. Endi tezkor sinov: har savolga **8 soniya**.","Xato qilsangiz ham qo'rqmang: to'g'ri javobni ko'rsataman."]});
      sh(t.q).forEach(function(q){st.push(q[0]==="mc"?{t:"mc",q:q[1],o:[q[2],q[3],q[4]],w:t.tip,tm:8,boss:1}:{t:"build",q:q[1],a:q[2],x:q[3],w:t.tip,tm:14,boss:1})})}else st.push(s)});
  S={i:i,t:t,st:st,k:0,ok:0,n:0,bok:0,bn:0,combo:0,re:{}};window.GR={i:i,t:t};draw()};
function top(){var p=Math.round(S.k/S.st.length*100);
  return '<div class="top"><button class="x" onclick="gQuit()" aria-label="Yopish">✕</button><div class="pg"><i style="width:'+p+'%"></i></div></div>'}
window.gQuit=function(){S=null;if(window.GT)clearInterval(GT);home()};
function nxt(){S.k++;draw()}
window.gNext=nxt;
function foot(h){return '<div class="ft" id="ft">'+h+'</div>'}
function draw(){if(window.GT){clearInterval(GT);GT=null}try{scrollTo(0,0)}catch(e){}
  if(S.k>=S.st.length)return fin();var s=S.st[S.k],T=S.t,head=top()+'<div class="bd"><small style="color:#1cb0f6;font-weight:900">'+T.lv+' · '+esc(T.t)+'</small>';
  if(s.t==="say"){$("#app").innerHTML=head+'<div class="gg-say"><div class="gg-m">'+(s.e||"🦊")+'</div><div class="gg-b"><h2>'+gB(s.h)+'</h2>'+(s.x||[]).map(function(l){return '<p>'+gB(l)+'</p>'}).join("")+'</div></div>'+
      (s.ex||[]).map(function(e){return '<div class="gg-ex" onclick="sayT(this.dataset.t)" data-t="'+esc(clean(e[0]))+'"><span style="font-size:22px">🔊</span><div><b>'+gB(e[0])+'</b><small>'+esc(e[1])+'</small></div></div>'}).join("")+'</div>'+
      foot('<button class="btn" onclick="gNext()">'+(S.st[S.k+1]&&S.st[S.k+1].t!=="say"?"🎮 Sinab ko'raman":"Tushunarli ➜")+'</button>');return}
  if(s.t==="mc"){var ops=sh(s.o.filter(function(v,k,a){return v&&a.indexOf(v)===k}));S.ops=ops;S.done=0;
    $("#app").innerHTML=head+(s.tm?'<div class="rb" style="height:12px;margin:10px 0"><i id="gtb" style="width:100%"></i></div>':'')+'<h3 style="margin:14px 0">'+(s.boss?"⚡ Tez javob bering":"🤔 Qaysi biri to'g'ri?")+'</h3><div class="q" style="font-size:22px;margin-bottom:16px">'+gB(s.q)+'</div>'+
      ops.map(function(o,k){return '<button class="op" id="o'+k+'" onclick="gAns('+k+')">'+gB(o)+'</button>'}).join("")+'</div>'+foot('<button class="op" onclick="gAns(-1)">🤷 Bilmayman</button>');timer(s);return}
  if(s.t==="build"){S.bank=sh(s.a.split(" ").concat((s.x||"").split(" ").filter(Boolean)));S.ans=[];S.done=0;
    $("#app").innerHTML=head+(s.tm?'<div class="rb" style="height:12px;margin:10px 0"><i id="gtb" style="width:100%"></i></div>':'')+'<h3 style="margin:14px 0">🧩 '+TL+' tilida tuzing</h3><div class="q" style="font-size:22px">'+gB(s.q)+'</div><div class="ans" id="ga"></div><div class="bank" id="gk"></div></div>'+foot('<button class="op" onclick="gAns(-1)">🤷 Bilmayman</button>');tiles();timer(s);return}
  if(s.t==="sort"||s.t==="flash"){if(!s.q){s.q=sh(s.items.map(function(x,k){return k}));s.c=0}
    if(!s.q.length){return nxt()}var it=s.items[s.q[0]],bins=s.t==="sort"?s.bins.map(function(b,k){return [b[0]+(b[1]?" "+b[1]:""),k]}):sh(it.slice(1,4).map(function(o,k){return [o,k]}));S.bins=bins;S.done=0;
    $("#app").innerHTML=head+'<h3 style="margin:14px 0 0">🎯 '+gB(s.h)+'</h3><div class="gg-combo" id="gc">'+(S.combo>1?"🔥 x"+S.combo:"")+'</div><div class="gg-word" '+(s.t==="sort"?'onclick="sayT(this.dataset.t)" data-t="'+esc(clean(it[0]))+'" style="cursor:pointer"':'')+'>'+gB(it[0])+(s.t==="sort"?' <span style="font-size:22px">🔊</span>':'')+'</div><div class="gg-tr">'+esc(s.t==="sort"?(it[2]||""):"")+' · '+(s.items.length-s.q.length+1)+'/'+s.items.length+'</div>'+
      '<div class="gg-bins">'+bins.map(function(b,k){return '<button class="gg-bin" id="o'+k+'" onclick="gAns('+k+')">'+gB(b[0])+'</button>'}).join("")+'</div></div>'+foot('');return}}
function tiles(){var a=$("#ga"),k=$("#gk");if(!a)return;
  a.innerHTML=S.ans.map(function(i){return '<button class="tl" onclick="gTile('+i+')">'+esc(S.bank[i])+'</button>'}).join("");
  k.innerHTML=S.bank.map(function(w,i){return S.ans.indexOf(i)<0?'<button class="tl" onclick="gTile('+i+')">'+esc(w)+'</button>':'<button class="tl" disabled style="opacity:.25">'+esc(w)+'</button>'}).join("")}
window.gTile=function(i){if(S.done)return;var k=S.ans.indexOf(i);if(k<0)S.ans.push(i);else S.ans.splice(k,1);tiles();if(S.ans.length===S.st[S.k].a.split(" ").length)gAns(0)};
var GT=null;
function timer(s){if(!s.tm)return;var t0=Date.now(),k=S.k;GT=setInterval(function(){var b=document.getElementById("gtb");if(!S||S.k!==k||S.done||!b){clearInterval(GT);GT=null;return}
  var l=s.tm-(Date.now()-t0)/1000;b.style.width=Math.max(0,l)/s.tm*100+"%";b.style.background=l<3?"var(--r)":"";if(l<=0){clearInterval(GT);GT=null;gAns(-1)}},120)}
function mark(k,right,sel){[].forEach.call(document.querySelectorAll("#app .op,#app .gg-bin"),function(b){b.disabled=true});
  var r=document.getElementById("o"+right);if(r){r.style.borderColor="#58cc02";r.style.background="var(--gl)"}
  if(sel>=0&&sel!==right){var w=document.getElementById("o"+sel);if(w){w.style.borderColor="#ff4b4b";w.style.background="var(--rl)"}}}
window.gAns=function(k){if(!S||S.done)return;S.done=1;if(GT){clearInterval(GT);GT=null}var s=S.st[S.k],ok,right="",why=s.w||"";
  if(s.t==="mc"){right=s.o[0];var ri=S.ops.indexOf(right);ok=k>=0&&S.ops[k]===right;mark(k,ri,k)}
  else if(s.t==="build"){right=s.a;ok=k>=0&&S.ans.map(function(i){return S.bank[i]}).join(" ")===s.a}
  else{var it=s.items[s.q[0]],rk;if(s.t==="sort"){rk=it[1];why=it[3]||(s.why&&s.why[rk])||"";right=s.bins[rk][0]+" "+(s.bins[rk][1]||"")}else{rk=0;right=it[1];why=it[4]||""}
    ok=k>=0&&S.bins[k][1]===rk;mark(k,S.bins.map(function(b){return b[1]}).indexOf(rk),k)}
  var first=!S.re[S.k+"|"+(s.q?s.q[0]:"")];if(first){S.n++;if(ok)S.ok++;if(s.boss){S.bn++;if(ok)S.bok++}}
  S.combo=ok?S.combo+1:0;hap(ok);snd(ok?(560+Math.min(S.combo,6)*60):200,.18);
  var f=document.getElementById("ft"),praise=["✅ To'g'ri!","🎉 Barakalla!","👏 Zo'r!","🔥 Ajoyib!","💪 Qoyil!"][S.n%5];
  f.className="ft"+(ok?"":" no");
  f.innerHTML='<div style="font-weight:900;font-size:19px;color:'+(ok?"var(--g)":"var(--r)")+'">'+(ok?praise+(S.combo>2?" 🔥x"+S.combo:""):"❌ To'g'risi: "+gB(right))+'</div>'+(why?'<div class="gg-why">💡 '+gB(why)+'</div>':'')+
    '<button class="btn" style="margin-top:12px" onclick="gGo('+(ok?1:0)+')">Davom ➜</button>';
  var c=document.getElementById("gc");if(c)c.textContent=S.combo>1?"🔥 x"+S.combo:"";
  if(ok&&(s.t==="sort"||s.t==="flash")&&!why){setTimeout(function(){if(S&&S.done&&S.st[S.k]===s)gGo(1)},650)}};
window.gGo=function(ok){var s=S.st[S.k];
  if(s.t==="sort"||s.t==="flash"){var x=s.q.shift();if(!ok){s.q.push(x);S.re[S.k+"|"+x]=1}return draw()}
  if(!ok&&!s.boss&&!s.rep){var c=JSON.parse(JSON.stringify(s));c.rep=1;S.st.splice(Math.min(S.st.length,S.k+3),0,c)}   /* xato savol 2 qadamdan keyin yana chiqadi */
  nxt()};
function fin(){var i=S.i,sc=S.n?S.ok/S.n:1,bs=S.bn?S.bok/S.bn:sc,pass=bs>=.7,xp=0,stars=sc>=.9?3:sc>=.7?2:1;
  if(!G.gr[i]){G.gr[i]=1;xp+=20}if(pass&&!G.gt[i]){G.gt[i]=1;xp+=20}G.xp+=xp;try{bumpStreak()}catch(e){}saveG();snd(523);setTimeout(function(){snd(784,.3)},160);
  var T=S.t;S=null;
  $("#app").innerHTML=confetti()+'<div class="end"><div class="e">'+["","⭐","⭐⭐","⭐⭐⭐"][stars]+'</div><h1>Grammatika o\'zlashtirildi!</h1><div class="stat"><div style="color:#ce82ff">⭐ +'+xp+' XP</div><div style="color:var(--g)">🎯 '+Math.round(sc*100)+'%</div></div>'+
    '<div class="note">'+esc(T.t)+': '+esc(T.tip||"")+'</div><div class="bd"><button class="btn" onclick="home()">'+(window.EMB0?"Endi darsga ➜":"Davom etish ➜")+'</button><br><br><button class="op" style="text-align:center" onclick="gStart()">🔁 Yana bir marta o\'ynash</button></div></div>'}
/* grammatika kuni: dars yo'lining boshida alohida «1-qism» bo'lib turadi, tugamaguncha gaplar qulf */
var oH=window.home;window.home=function(){oH.apply(this,arguments);try{
  var i=gramIdx(DAY),t=gramFor(DAY),pt=document.querySelector("#app .path");if(!t||!pt||document.querySelector("#app .gg-card"))return;
  [].forEach.call(pt.querySelectorAll("button.nd"),function(b){var oc=b.getAttribute("onclick")||"";if(/gStart|gtRum/.test(oc)&&b.parentNode)b.parentNode.remove()});
  [].forEach.call(document.querySelectorAll("#app .note"),function(n){if(/grammatika/i.test(n.textContent))n.remove()});
  var dn=!!G.gr[i];
  if(!dn)[].forEach.call(pt.querySelectorAll("button.nd"),function(b){b.classList.remove("cur","done");b.classList.add("lock");b.removeAttribute("onclick");var s=b.querySelector(".s");if(s)s.remove()});
  pt.insertAdjacentHTML("afterbegin",'<div class="gg-sec">1-QISM</div><div class="gg-card'+(dn?" done":"")+'" onclick="gStart()"><div class="ic">'+(dn?"✅":"🎮")+'</div><div><small>GRAMMATIKA O\'YINI</small><b>'+esc(t.t)+'</b><span>'+(dn?"O'tildi · yana o'ynash mumkin":"5 daqiqa · har qadamda savol")+'</span></div><div class="go">'+(dn?"🔁":"BOSHLASH")+'</div></div><div class="gg-sec" style="margin-bottom:30px">2-QISM · GAPLAR'+(dn?"":" (grammatikadan keyin ochiladi)")+'</div>');
}catch(e){}};
try{window.EMB0=new URLSearchParams(location.search).get("emb")==="1"}catch(e){}
try{if(document.querySelector("#app .path"))home()}catch(e){}
})();
