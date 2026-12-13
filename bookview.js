/* Book viewer: tap a book cover to see every book, one by one, in a swipeable 3D shelf. */
(function(){
var BASE=(document.currentScript&&document.currentScript.src||'').replace(/bookview\.js.*$/,'');
var IMG=BASE+'img/mat/books/';
var SUBJ={phy:{n:'Physics',c:'#4F8BFF',e:'⚛️'},chem:{n:'Chemistry',c:'#FF8A3D',e:'🧪'},bot:{n:'Botany',c:'#34C46E',e:'🌿'},zoo:{n:'Zoology',c:'#FF4D6D',e:'🫀'},pyq:{n:'All subjects',c:'#F5C518',e:'📕'},prog:{n:'Full program',c:'#F5C518',e:'⭐'}};
function B(s,f,t,d,card){return {s:s,src:IMG+f+'.webp',t:t,d:d,card:card};}
var SETS={
 phy:[B('phy','phy-photo','Photo Notes','188 pages · 209+ NCERT figures, explained'),B('phy','phy-story','Story Notes','205 pages · all 28 chapters as stories'),B('phy','phy-mm','Mind Maps','105 pages · formula tables'),B('phy','phy-qb','Question Bank','2,800 MCQs · 231 PYQ-tagged · answer keys'),B('phy','phy-years','Years & Data Sheet','Every year to remember, on one page')],
 chem:[B('chem','chem-photo','Photo Notes','141 pages · 128+ NCERT figures, explained'),B('chem','chem-story','Story Notes','120 pages · all 19 chapters as stories'),B('chem','chem-mm','Mind Maps','119 pages · reactions and formulas'),B('chem','chem-qb','Question Bank','1,900 MCQs · 164 PYQ-tagged · answer keys'),B('chem','chem-years','Years & Data Sheet','Every year to remember, on 2 pages')],
 bot:[B('bot','bot-photo','Photo Notes','162 pages · 125+ NCERT figures, explained'),B('bot','bot-story','Story Notes','Every chapter as a story'),B('bot','bot-mm','Mind Maps','117 pages · 22 chapters'),B('bot','bot-qb','Question Bank','1,700 MCQs · 258 PYQ-tagged · answer keys'),B('bot','bot-lbl','Line-by-line NCERT','224 pages · 4,004 NCERT lines to fill in')],
 zoo:[B('zoo','zoo-photo','Photo Notes','155 pages · 118+ NCERT figures, explained'),B('zoo','zoo-story','Story Notes','Every chapter as a story'),B('zoo','zoo-mm','Mind Maps','69 pages · 15 chapters'),B('zoo','zoo-qb','Question Bank','1,500 MCQs · 159 PYQ-tagged · answer keys'),B('zoo','zoo-lbl','Line-by-line NCERT','172 pages · 3,025 NCERT lines to fill in')],
 pack:[B('pyq','pack-pyq','NEET PYQ Book 2018–2025','Real NEET questions, year by year, in one book'),B('phy','pack-phy','Physics Question Bank','2,800 MCQs · 231 PYQ-tagged'),B('chem','pack-chem','Chemistry Question Bank','1,900 MCQs · 164 PYQ-tagged'),B('bot','pack-bot','Botany Question Bank','1,700 MCQs · 258 PYQ-tagged'),B('zoo','pack-zoo','Zoology Question Bank','1,500 MCQs · 159 PYQ-tagged')]
};
SETS.all=[].concat(SETS.phy,SETS.chem,SETS.bot,SETS.zoo);
SETS.program=[B('prog','prog-video','Video Lectures','New: chapter-by-chapter chalkboard lectures, being added one by one'),B('prog','prog-calls','1:1 Calls with Ma\'am','Study guidance and moral support till NEET day',1),B('prog','prog-plan','Full Syllabus Plan + Targets','Daily or weekly targets and test analysis',1),B('prog','prog-parents','Weekly Parent Updates','Parents hear every week how the studies are going',1),B('prog','prog-photo','Photo Notes · all 4 subjects','646 pages · 580+ NCERT figures, explained'),B('prog','prog-story','Story Notes · all 4 subjects','Every chapter as a story you remember'),B('prog','prog-mm','Mind Maps · all 4 subjects','410 pages · one chapter on one page'),B('prog','prog-qb','Question Bank · all 4 subjects','7,900 MCQs · 812 PYQ-tagged · answer keys'),B('prog','prog-lbl','Line-by-line NCERT','Botany + Zoology · 7,029 NCERT lines to fill in'),B('prog','prog-years','Years & Data Sheets','Every year and number to remember, for all 4 subjects')];

var css=`
.bv-hint{position:relative;cursor:zoom-in}
.bv-chip{position:absolute;right:10px;bottom:10px;z-index:3;display:inline-flex;align-items:center;gap:6px;background:#111;color:#fff;font:700 12px/1 Poppins,system-ui,sans-serif;padding:8px 12px;border-radius:999px;box-shadow:0 6px 16px rgba(0,0,0,.25);pointer-events:none;animation:bvChip 2.6s ease-in-out infinite}
.bv-chip i{width:7px;height:7px;border-radius:50%;background:#F5C518;box-shadow:0 0 0 0 rgba(245,197,24,.7);animation:bvDot 1.6s infinite}
@keyframes bvChip{0%,100%{transform:translateY(0)}50%{transform:translateY(-3px)}}
@keyframes bvDot{0%{box-shadow:0 0 0 0 rgba(245,197,24,.7)}100%{box-shadow:0 0 0 9px rgba(245,197,24,0)}}
.bv{position:fixed;inset:0;z-index:9999;display:flex;flex-direction:column;align-items:center;color:#fff;font-family:Poppins,system-ui,sans-serif;opacity:0;transition:opacity .35s ease;-webkit-tap-highlight-color:transparent}
.bv.on{opacity:1}
.bv-bg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 42%,color-mix(in srgb,var(--bc) 34%,#16161c) 0%,#0b0b0f 62%);transition:background .6s ease}
.bv-bg::after{content:"";position:absolute;inset:0;background:radial-gradient(circle at 20% 15%,rgba(255,255,255,.06),transparent 40%),radial-gradient(circle at 85% 80%,rgba(255,255,255,.05),transparent 45%)}
.bv-top{position:relative;z-index:5;width:100%;max-width:1100px;display:flex;align-items:center;gap:10px;padding:14px 16px 0}
.bv-ttl{flex:1;min-width:0;font-weight:800;font-size:15px;letter-spacing:.01em;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bv-ttl span{opacity:.6;font-weight:600}
.bv-x{flex:none;width:42px;height:42px;border-radius:50%;border:1.5px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;font-size:22px;line-height:1;cursor:pointer;display:grid;place-items:center;transition:transform .2s,background .2s}
.bv-x:hover{background:rgba(255,255,255,.18);transform:rotate(90deg)}
.bv-snd{flex:none;width:42px;height:42px;border-radius:50%;border:1.5px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;cursor:pointer;display:grid;place-items:center;transition:background .2s,opacity .2s}
.bv-snd:hover{background:rgba(255,255,255,.18)}
.bv-snd svg{width:21px;height:21px}
@media(max-width:420px){.bv-snd,.bv-x{width:38px;height:38px}.bv-ttl{font-size:14px}.bv-top{gap:8px}}
.bv-snd .w{transition:opacity .2s}.bv-snd .m{opacity:0;transition:opacity .2s}
.bv-snd.off{opacity:.6}.bv-snd.off .w{opacity:0}.bv-snd.off .m{opacity:1}
.bv-tabs{position:relative;z-index:5;display:flex;gap:6px;padding:10px 12px 0;flex-wrap:wrap;justify-content:center}
.bv-tab{border:1.5px solid rgba(255,255,255,.22);background:rgba(255,255,255,.06);color:#fff;border-radius:999px;padding:6px 12px;font:700 12px Poppins,system-ui,sans-serif;cursor:pointer;transition:all .25s}
.bv-tab.on{background:var(--tc);border-color:var(--tc);color:#111}
.bv-stage{position:relative;z-index:2;flex:1;width:100%;min-height:0;perspective:1400px;touch-action:pan-y;user-select:none;-webkit-user-select:none;cursor:grab}
.bv-stage.drag{cursor:grabbing}
.bv-glow{position:absolute;left:50%;top:48%;width:min(70vw,560px);height:min(70vw,560px);transform:translate(-50%,-50%);border-radius:50%;background:radial-gradient(circle,color-mix(in srgb,var(--bc) 55%,transparent) 0%,transparent 65%);filter:blur(30px);opacity:.75;transition:background .6s}
.bv-floor{position:absolute;left:50%;top:calc(50% + var(--w)*0.66);width:calc(var(--w)*1.3);height:34px;transform:translateX(-50%);background:radial-gradient(ellipse at center,rgba(0,0,0,.65),transparent 70%);filter:blur(5px)}
.bv-s{position:absolute;left:50%;top:50%;width:var(--w);margin-left:calc(var(--w)/-2);transform-style:preserve-3d;transition:transform .65s cubic-bezier(.2,.8,.2,1),opacity .5s ease,filter .5s ease;will-change:transform}
.bv-stage.drag .bv-s{transition:none}
.bv-in{transform:translateY(-50%)}
.bv-s.act .bv-in{animation:bvFloat 4.5s ease-in-out infinite}
@keyframes bvFloat{0%,100%{transform:translateY(-50%)}50%{transform:translateY(calc(-50% - 8px))}}
.bv-bk{position:relative;border-radius:8px 12px 12px 8px;overflow:hidden;box-shadow:0 30px 60px -18px rgba(0,0,0,.8),0 12px 24px rgba(0,0,0,.4);background:#222}
.bv-bk.bv-card{border-radius:5.4%/3.9%;background:#FFFDF5}
.bv-bk img{display:block;width:100%;height:100%;object-fit:cover;pointer-events:none}
.bv-bk::after{content:"";position:absolute;inset:-20%;background:linear-gradient(105deg,transparent 40%,rgba(255,255,255,.35) 50%,transparent 60%);transform:translateX(-120%);pointer-events:none}
.bv-s.act.shine .bv-bk::after{animation:bvShine 1.1s ease .15s}
@keyframes bvShine{to{transform:translateX(120%)}}
.bv-s.enter{opacity:0!important}
.bv-cap{position:relative;z-index:5;text-align:center;padding:0 18px 6px;max-width:560px;min-height:92px}
.bv-sub{display:inline-flex;align-items:center;gap:6px;font-weight:800;font-size:11px;letter-spacing:.14em;text-transform:uppercase;color:var(--bc)}
.bv-t{font-weight:800;font-size:clamp(20px,4.6vw,28px);line-height:1.15;margin-top:4px}
.bv-d{font-size:14px;opacity:.78;margin-top:4px;line-height:1.4}
.bv-cap.sw .bv-t,.bv-cap.sw .bv-d,.bv-cap.sw .bv-sub{animation:bvUp .45s cubic-bezier(.2,.8,.2,1) both}
.bv-cap.sw .bv-d{animation-delay:.06s}
@keyframes bvUp{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.bv-bot{position:relative;z-index:5;display:flex;flex-direction:column;align-items:center;gap:12px;padding:4px 16px calc(16px + env(safe-area-inset-bottom))}
.bv-nav{display:flex;align-items:center;gap:14px}
.bv-ar{width:44px;height:44px;border-radius:50%;border:1.5px solid rgba(255,255,255,.25);background:rgba(255,255,255,.08);color:#fff;font-size:20px;cursor:pointer;display:grid;place-items:center;transition:background .2s,transform .2s}
.bv-ar:hover{background:rgba(255,255,255,.2)}.bv-ar:active{transform:scale(.92)}
.bv-ar[disabled]{opacity:.3;cursor:default}
.bv-dots{display:flex;gap:6px;align-items:center;max-width:60vw;flex-wrap:wrap;justify-content:center}
.bv-dot{width:7px;height:7px;border-radius:99px;background:rgba(255,255,255,.3);border:0;padding:0;cursor:pointer;transition:all .35s cubic-bezier(.2,.8,.2,1)}
.bv-dot.on{width:22px;background:var(--bc)}
.bv-cta{display:inline-flex;align-items:center;gap:8px;background:#25D366;color:#06210f;font-weight:800;font-size:15px;text-decoration:none;padding:13px 22px;border-radius:14px;border:2px solid #111;box-shadow:4px 4px 0 #111;transition:transform .15s,box-shadow .15s}
.bv-cta:active{transform:translate(3px,3px);box-shadow:1px 1px 0 #111}
.bv-cta.y{background:#F5C518;color:#111}
@media (max-width:640px){.bv-ar{display:none}.bv-top{padding:12px 12px 0}.bv-cta{font-size:14px;padding:12px 18px}}
@media (prefers-reduced-motion:reduce){.bv-s,.bv,.bv-bg{transition-duration:.01s!important}.bv-s.act .bv-in,.bv-chip,.bv-chip i{animation:none!important}.bv-s.act.shine .bv-bk::after{animation:none}}
`;
var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);

var el,stage,slides=[],items=[],cur=0,frac=0,opts={},lastFocus=null,keyH;
function W(){return parseFloat(getComputedStyle(el).getPropertyValue('--w'))||260;}
function size(){var vw=innerWidth,sh=stage.clientHeight||innerHeight*0.5;var h=Math.min(sh*0.8,540);var w=Math.max(120,Math.min(h*0.714,vw*0.64));el.style.setProperty('--w',w+'px');}
function place(){
 var w=W();
 slides.forEach(function(s,i){
  var d=i-(cur+frac),a=Math.abs(d),sg=d<0?-1:1;
  var tx=sg*(Math.min(a,1)*0.66+Math.max(a-1,0)*0.42)*w;
  var rot=-Math.max(-1,Math.min(1,d))*40;
  var sc=1-Math.min(a,3)*0.13;
  var tz=-Math.min(a,3)*60;
  s.style.transform='translateX('+tx+'px) translateZ('+tz+'px) rotateY('+rot+'deg) scale('+sc+')';
  s.style.zIndex=100-Math.round(a*10);
  s.style.opacity=a>2.6?0:1;
  s.style.visibility=a>3.2?'hidden':'visible';
  s.style.filter='brightness('+(1-Math.min(a,2)*0.28)+')';
  if(a<3.5){var im=s.querySelector('img');if(!im.getAttribute('src'))im.src=im.dataset.src;}
 });
}
// card flick sound, made in the browser (no audio file)
var AC=null,NB=null,tickAt=0,VOL=0.4;
function sndOn(){try{return localStorage.getItem('bvSound')!=='0';}catch(_){return true;}}
function ac(){if(!AC){var C=window.AudioContext||window.webkitAudioContext;if(!C)return null;try{AC=new C();}catch(_){return null;}}if(AC.state==='suspended')AC.resume();return AC;}
function flick(when,vol){
 if(!sndOn())return;var a=ac();if(!a)return;
 if(!NB){var L=Math.floor(a.sampleRate*0.12);NB=a.createBuffer(1,L,a.sampleRate);var d=NB.getChannelData(0);for(var i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.pow(1-i/L,2);}
 var t=a.currentTime+0.005+(when||0);
 var n=a.createBufferSource();n.buffer=NB;n.playbackRate.value=0.9+Math.random()*0.25;
 var bp=a.createBiquadFilter();bp.type='bandpass';bp.Q.value=0.9;bp.frequency.setValueAtTime(3400,t);bp.frequency.exponentialRampToValueAtTime(1300,t+0.08);
 var g=a.createGain();g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(0.32*VOL*vol,t+0.006);g.gain.exponentialRampToValueAtTime(0.0001,t+0.1);
 n.connect(bp);bp.connect(g);g.connect(a.destination);n.start(t);n.stop(t+0.12);
 var o=a.createOscillator();o.type='triangle';o.frequency.setValueAtTime(560,t);o.frequency.exponentialRampToValueAtTime(170,t+0.05);
 var g2=a.createGain();g2.gain.setValueAtTime(0.0001,t);g2.gain.exponentialRampToValueAtTime(0.1*VOL*vol,t+0.004);g2.gain.exponentialRampToValueAtTime(0.0001,t+0.06);
 o.connect(g2);g2.connect(a.destination);o.start(t);o.stop(t+0.07);
}
function riffle(k){k=Math.min(k,8);for(var j=0;j<k;j++)flick(j*0.045,j===k-1?1:0.65);}
function tickTo(p){p=Math.max(0,Math.min(items.length-1,p));if(p!==tickAt){riffle(Math.abs(p-tickAt));tickAt=p;}}
function setCur(i,fromUser){
 i=Math.max(0,Math.min(items.length-1,i));var changed=i!==cur;if(fromUser)tickTo(i);tickAt=i;cur=i;frac=0;
 slides.forEach(function(s,j){s.classList.toggle('act',j===cur);});
 var it=items[cur],sj=SUBJ[it.s];
 el.style.setProperty('--bc',sj.c);
 var cap=el.querySelector('.bv-cap');
 cap.innerHTML='<div class="bv-sub">'+sj.e+' '+sj.n+'</div><div class="bv-t">'+it.t+'</div><div class="bv-d">'+it.d+'</div>';
 cap.classList.remove('sw');void cap.offsetWidth;cap.classList.add('sw');
 var a=slides[cur];a.classList.remove('shine');void a.offsetWidth;a.classList.add('shine');
 el.querySelectorAll('.bv-dot').forEach(function(d,j){d.classList.toggle('on',j===cur);});
 el.querySelector('.bv-p').disabled=cur===0;el.querySelector('.bv-n').disabled=cur===items.length-1;
 el.querySelector('.bv-ttl').innerHTML=(opts.title||'Study material')+' <span>· '+(cur+1)+' / '+items.length+'</span>';
 el.querySelectorAll('.bv-tab').forEach(function(t){t.classList.toggle('on',t.dataset.k===it.s);});
 var c=el.querySelector('.bv-cta'),ct=opts.cta&&opts.cta(it);
 if(ct){c.style.display='';c.href=ct.href;c.textContent=ct.text;c.className='bv-cta'+(ct.y?' y':'');c.target=ct.blank?'_blank':'';c.rel=ct.blank?'noopener':'';c.dataset.bvSubj=it.s;}else c.style.display='none';
 place();
 if(changed&&fromUser&&window.ngTrack)window.ngTrack('book_view_swipe',{book:it.src.split('/').pop()});
}
var pushed=false;
function onPop(){if(pushed){pushed=false;close();}}
function close(){
 if(!el)return;removeEventListener('popstate',onPop);if(pushed){pushed=false;try{history.back();}catch(_){}}
 el.classList.remove('on');document.documentElement.style.overflow='';removeEventListener('keydown',keyH);removeEventListener('resize',onRs);
 var e=el;el=null;setTimeout(function(){e.remove();},350);if(lastFocus)lastFocus.focus();
}
function onRs(){if(el){size();place();}}
function open(key,start,o){
 items=SETS[key];if(!items)return;opts=o||{};cur=0;frac=0;lastFocus=document.activeElement;
 if(typeof start==='string'){var f=items.findIndex(function(x){return x.s===start;});start=f<0?0:f;}
 el=document.createElement('div');el.className='bv';el.setAttribute('role','dialog');el.setAttribute('aria-modal','true');el.setAttribute('aria-label',opts.title||'Book covers');
 var tabs='';if(opts.tabs){tabs='<div class="bv-tabs">'+['phy','chem','bot','zoo'].map(function(k){return '<button class="bv-tab" data-k="'+k+'" style="--tc:'+SUBJ[k].c+'">'+SUBJ[k].e+' '+SUBJ[k].n+'</button>';}).join('')+'</div>';}
 el.innerHTML='<div class="bv-bg"></div><div class="bv-top"><div class="bv-ttl"></div><button class="bv-snd" aria-label="Card sound" aria-pressed="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" fill="currentColor"/><path class="w" d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/><path class="m" d="m15.5 9.5 5 5m0-5-5 5" stroke-width="2.4"/></svg></button><button class="bv-x" aria-label="Close">×</button></div>'+tabs+
  '<div class="bv-stage"><div class="bv-glow"></div><div class="bv-floor"></div></div><div class="bv-cap" aria-live="polite"></div>'+
  '<div class="bv-bot"><div class="bv-nav"><button class="bv-ar bv-p" aria-label="Previous book">‹</button><div class="bv-dots"'+(items.length>8?' style="display:none"':'')+'>'+items.map(function(x,i){return '<button class="bv-dot" aria-label="Book '+(i+1)+'"></button>';}).join('')+'</div><button class="bv-ar bv-n" aria-label="Next book">›</button></div><a class="bv-cta" style="display:none"></a></div>';
 stage=el.querySelector('.bv-stage');
 slides=items.map(function(it,i){var s=document.createElement('div');s.className='bv-s enter';s.innerHTML='<div class="bv-in"><div class="bv-bk'+(it.card?' bv-card':'')+'" style="aspect-ratio:'+(/pyq/.test(it.src)?'744/1000':'5/7')+'"><img alt="'+SUBJ[it.s].n+' '+it.t+' cover" data-src="'+it.src+'" draggable="false"></div></div>';stage.appendChild(s);return s;});
 document.body.appendChild(el);document.documentElement.style.overflow='hidden';
 size();setCur(start||0);
 requestAnimationFrame(function(){el.classList.add('on');slides.forEach(function(s,i){var a=Math.abs(i-cur);setTimeout(function(){s.classList.remove('enter');},80+a*90);});});
 slides.forEach(function(s){var t=s.style.transform;s.style.transform=t+' translateY(70px)';});
 setTimeout(place,30);
 el.querySelector('.bv-x').focus();
 el.querySelector('.bv-x').onclick=close;
 var sb=el.querySelector('.bv-snd');
 function sbSet(){var on=sndOn();sb.classList.toggle('off',!on);sb.setAttribute('aria-pressed',on?'true':'false');sb.title=on?'Card sound on':'Card sound off';}
 sbSet();if(sndOn())ac();
 sb.onclick=function(){var on=!sndOn();try{localStorage.setItem('bvSound',on?'1':'0');}catch(_){}sbSet();if(on)flick(0,1);if(window.ngTrack)window.ngTrack('book_view_sound',{on:on?1:0});};
 el.querySelector('.bv-bg').onclick=close;
 el.querySelector('.bv-p').onclick=function(){setCur(cur-1,1);};
 el.querySelector('.bv-n').onclick=function(){setCur(cur+1,1);};
 el.querySelectorAll('.bv-dot').forEach(function(d,j){d.onclick=function(){setCur(j,1);};});
 el.querySelectorAll('.bv-tab').forEach(function(t){t.onclick=function(){var f=items.findIndex(function(x){return x.s===t.dataset.k;});setCur(f,1);};});
 el.querySelector('.bv-cta').addEventListener('click',function(){if(window.ngTrack)window.ngTrack('book_view_cta',{subject:this.dataset.bvSubj||''});});
 // drag / swipe
 var sx=0,sy=0,down=false,moved=false,t0=0;
 stage.addEventListener('pointerdown',function(e){down=true;moved=false;sx=e.clientX;sy=e.clientY;t0=Date.now();});
 stage.addEventListener('pointermove',function(e){if(!down)return;var dx=e.clientX-sx;if(!moved&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(e.clientY-sy)){moved=true;stage.classList.add('drag');try{stage.setPointerCapture(e.pointerId);}catch(_){}}
  if(moved){var f=-dx/(W()*0.66);if((cur===0&&f<0)||(cur===items.length-1&&f>0))f*=0.3;frac=f;place();tickTo(Math.round(cur+frac));}});
 function up(e){if(!down)return;down=false;stage.classList.remove('drag');
  if(moved){var v=(e.clientX-sx)/Math.max(1,Date.now()-t0);var tgt=Math.round(cur+frac);if(Math.abs(v)>0.4&&Math.round(frac)===0)tgt=cur+(v<0?1:-1);setCur(tgt,1);}
  else{var sl=e.target.closest&&e.target.closest('.bv-s');if(sl){var i=slides.indexOf(sl);if(i!==cur)setCur(i,1);}else if(e.target===stage||e.target.classList.contains('bv-glow')||e.target.classList.contains('bv-floor')){close();}}}
 stage.addEventListener('pointerup',up);stage.addEventListener('pointercancel',function(){down=false;stage.classList.remove('drag');frac=0;tickAt=cur;place();});
 stage.addEventListener('wheel',function(e){if(Math.abs(e.deltaX)>Math.abs(e.deltaY)&&Math.abs(e.deltaX)>20){e.preventDefault();var n=Date.now();if(n-(stage._w||0)>450){stage._w=n;setCur(cur+(e.deltaX>0?1:-1),1);}}},{passive:false});
 keyH=function(e){if(e.key==='Escape')close();else if(e.key==='ArrowRight')setCur(cur+1,1);else if(e.key==='ArrowLeft')setCur(cur-1,1);else if(e.key==='Tab'){var f=[].slice.call(el.querySelectorAll('button:not([disabled]),a[href]')).filter(function(x){return x.offsetParent;});if(!f.length)return;var i=f.indexOf(document.activeElement);if(e.shiftKey&&i<=0){e.preventDefault();f[f.length-1].focus();}else if(!e.shiftKey&&i===f.length-1){e.preventDefault();f[0].focus();}}};
 addEventListener('keydown',keyH);addEventListener('resize',onRs);
 try{history.pushState({bv:1},'',location.href);pushed=true;addEventListener('popstate',onPop);}catch(_){}
 if(window.ngTrack)window.ngTrack('book_view_open',{set:key});
}
function hint(node,text){if(!node||node.querySelector('.bv-chip'))return;node.classList.add('bv-hint');var c=document.createElement('span');c.className='bv-chip';c.innerHTML='<i></i>'+(text||'Tap to see the books');node.appendChild(c);}
window.BookView={open:open,hint:hint,sets:SETS};
})();
