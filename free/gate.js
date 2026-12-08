/* Free PDF gate — NEET Guidance by Meenakshi Ma'am
   Any link with data-gate asks for Name + Phone (+ optional Email) once.
   After that, every free PDF on the site downloads straight away.
   Each sign-up / download is sent to the Google Sheet behind ENDPOINT. */
(function(){
  // Paste the Google Apps Script "Web app" URL here (see free/APPS-SCRIPT.md).
  var ENDPOINT = '';
  var WA = '919606253579';

  var KEY = 'ng-lead';
  var SITE = 'https://neetpersonalguidance.github.io/meenakshimaam/';

  function getLead(){ try{ return JSON.parse(localStorage.getItem(KEY)||'null'); }catch(e){ return null; } }
  function setLead(l){ try{ localStorage.setItem(KEY, JSON.stringify(l)); }catch(e){} }

  function absUrl(href){ var a=document.createElement('a'); a.href=href; return a.href; }

  function send(type, lead, link){
    if(!ENDPOINT) return;
    var body = JSON.stringify({
      type: type, name: lead.name, phone: lead.phone, email: lead.email||'',
      pdf: link.getAttribute('data-title') || link.textContent.trim(),
      url: absUrl(link.getAttribute('href')), page: location.pathname,
      ua: navigator.userAgent.slice(0,120)
    });
    try{
      fetch(ENDPOINT, {method:'POST', mode:'no-cors', keepalive:true,
        headers:{'Content-Type':'text/plain;charset=utf-8'}, body: body});
    }catch(e){}
  }

  function download(link){
    var a=document.createElement('a');
    a.href=link.getAttribute('href'); a.setAttribute('download','');
    document.body.appendChild(a); a.click(); a.remove();
  }

  /* ---------- modal ---------- */
  var css = ''+
  '.gt-bg{position:fixed;inset:0;background:rgba(17,17,17,.55);display:none;align-items:center;justify-content:center;z-index:9999;padding:16px}'+
  '.gt-bg.on{display:flex}'+
  '.gt{width:100%;max-width:400px;background:#fff;color:#111;border:2px solid #111;border-radius:18px;box-shadow:6px 6px 0 #111;padding:22px 20px 18px;font-family:Inter,Lexend,system-ui,sans-serif;position:relative;animation:gtin .22s ease-out}'+
  '@keyframes gtin{from{transform:translateY(14px);opacity:0}to{transform:none;opacity:1}}'+
  '.gt h3{margin:0 0 4px;font-size:22px;line-height:1.15;font-weight:800}'+
  '.gt h3 span{background:#F5C518;padding:0 6px;border-radius:6px}'+
  '.gt .sub{margin:0 0 14px;font-size:14px;color:#444}'+
  '.gt label{display:block;font-size:13px;font-weight:700;margin:10px 0 4px}'+
  '.gt label i{font-style:normal;font-weight:500;color:#777}'+
  '.gt input{width:100%;font:inherit;font-size:16px;padding:11px 12px;border:2px solid #111;border-radius:10px;background:#FFFDF4;outline:none}'+
  '.gt input:focus{background:#FFF7D6;box-shadow:3px 3px 0 #F5C518}'+
  '.gt .ph{display:flex;gap:6px}.gt .ph b{display:grid;place-items:center;padding:0 10px;border:2px solid #111;border-radius:10px;background:#F5C518;font-size:15px}'+
  '.gt .err{color:#C62828;font-size:12.5px;min-height:16px;margin-top:4px}'+
  '.gt button[type=submit]{width:100%;margin-top:10px;font:inherit;font-weight:800;font-size:17px;padding:13px;border:2px solid #111;border-radius:12px;background:#F5C518;color:#111;box-shadow:4px 4px 0 #111;cursor:pointer}'+
  '.gt button[type=submit]:active{transform:translate(2px,2px);box-shadow:2px 2px 0 #111}'+
  '.gt .x{position:absolute;top:10px;right:12px;border:0;background:none;font-size:24px;line-height:1;cursor:pointer;color:#111}'+
  '.gt .fine{font-size:11.5px;color:#666;margin:10px 0 0;text-align:center}'+
  '.gt .wa{display:block;text-align:center;text-decoration:none;margin-top:14px;font-weight:800;font-size:17px;padding:14px;border:2px solid #111;border-radius:12px;background:#25D366;color:#fff;box-shadow:4px 4px 0 #111}'+
  '.gt .wa:active{transform:translate(2px,2px);box-shadow:2px 2px 0 #111}'+
  '.gt .wa small{display:block;font-weight:500;font-size:12px;opacity:.95}'+
  '.gt .skip{display:block;text-align:center;margin-top:12px;font-size:12.5px;color:#666;cursor:pointer;text-decoration:underline;background:none;border:0;width:100%;font-family:inherit}'+
  '.gt .done{display:none}.gt.s2 .s1{display:none}.gt.s2 .done{display:block}'+
  '.gt-who{font-size:12.5px;opacity:.85;margin-top:6px;text-align:center}'+
  '.gt-who a{cursor:pointer;text-decoration:underline}'+
  '.gt-toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);background:#111;color:#F5C518;font:700 14px Inter,Lexend,system-ui,sans-serif;padding:10px 16px;border-radius:30px;z-index:10000;box-shadow:3px 3px 0 #F5C518}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  var bg=document.createElement('div'); bg.className='gt-bg';
  bg.innerHTML=''+
  '<form class="gt" novalidate aria-labelledby="gtT">'+
    '<button type="button" class="x" aria-label="Close">×</button>'+
    '<div class="s1">'+
    '<h3 id="gtT">Unlock <span>all free PDFs</span></h3>'+
    '<p class="sub">Fill this once. Every free PDF on this site opens for you after that.</p>'+
    '<label for="gtN">Your name</label>'+
    '<input id="gtN" name="name" autocomplete="name" maxlength="60" required>'+
    '<label for="gtP">Phone / WhatsApp number</label>'+
    '<div class="ph"><b>+91</b><input id="gtP" name="phone" type="tel" inputmode="numeric" autocomplete="tel-national" maxlength="10" placeholder="10-digit number" required></div>'+
    '<label for="gtE">Email <i>(optional)</i></label>'+
    '<input id="gtE" name="email" type="email" inputmode="email" autocomplete="email" maxlength="80">'+
    '<div class="err" role="alert"></div>'+
    '<button type="submit">Unlock &amp; download ↓</button>'+
    '<p class="fine">Ma\'am\'s team may message you on WhatsApp about NEET guidance. No spam.</p>'+
    '</div>'+
    '<div class="done">'+
      '<h3>Last step, <span>tap send</span> ✓</h3>'+
      '<p class="sub">Send your details to Ma\'am on WhatsApp. Your PDF downloads at the same time, and all free PDFs stay unlocked.</p>'+
      '<a class="wa" target="_blank" rel="noopener">Send on WhatsApp ↓<small>PDF downloads too · 96062 53579</small></a>'+
      '<button type="button" class="skip">No WhatsApp? Just download</button>'+
    '</div>'+
  '</form>';
  document.body.appendChild(bg);

  var form=bg.querySelector('form'), nI=form.querySelector('#gtN'), pI=form.querySelector('#gtP'),
      eI=form.querySelector('#gtE'), err=form.querySelector('.err'), pending=null;

  function open(link){
    pending=link; err.textContent=''; form.classList.remove('s2');
    var l=getLead(); if(l){ nI.value=l.name; pI.value=l.phone; eI.value=l.email||''; }
    bg.classList.add('on'); setTimeout(function(){ nI.focus(); },60);
  }
  function close(){ bg.classList.remove('on'); pending=null; }
  bg.querySelector('.x').onclick=close;
  bg.addEventListener('click',function(e){ if(e.target===bg) close(); });
  document.addEventListener('keydown',function(e){ if(e.key==='Escape') close(); });
  pI.addEventListener('input',function(){ pI.value=pI.value.replace(/\D/g,'').slice(0,10); });

  function toast(t){
    var d=document.createElement('div'); d.className='gt-toast'; d.textContent=t;
    document.body.appendChild(d); setTimeout(function(){ d.remove(); },2600);
  }

  form.addEventListener('submit',function(e){
    e.preventDefault();
    var name=nI.value.trim().replace(/\s+/g,' '), phone=pI.value.replace(/\D/g,''), email=eI.value.trim();
    if(name.length<2){ err.textContent='Please enter your name.'; nI.focus(); return; }
    if(!/^[6-9]\d{9}$/.test(phone)){ err.textContent='Please enter a valid 10-digit mobile number.'; pI.focus(); return; }
    if(email && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)){ err.textContent='That email looks wrong. Fix it or leave it empty.'; eI.focus(); return; }
    var lead={name:name, phone:phone, email:email, at:Date.now()};
    setLead(lead); markWho();
    var link=pending;
    if(link) send('Sign-up', lead, link);
    var pdf=link ? (link.getAttribute('data-title')||link.textContent.trim()) : 'free PDFs';
    var msg='Hi Ma\'am 👋 I want the free PDF: '+pdf+'\n\nName: '+name+'\nPhone: +91 '+phone+(email?'\nEmail: '+email:'')+'\n\n(from your website)';
    waBtn.href='https://wa.me/'+WA+'?text='+encodeURIComponent(msg);
    form.classList.add('s2');
  });

  var waBtn=form.querySelector('.wa');
  function finish(){
    var link=pending; close();
    if(link) download(link);
    toast('Unlocked ✓ Downloading…');
  }
  waBtn.addEventListener('click', finish);           // link itself opens WhatsApp
  form.querySelector('.skip').addEventListener('click', finish);

  /* ---------- wire up every gated link ---------- */
  document.addEventListener('click',function(e){
    var link=e.target.closest && e.target.closest('a[data-gate]');
    if(!link) return;
    e.preventDefault();
    var l=getLead();
    if(l){ send('Download', l, link); download(link); toast('Downloading…'); }
    else open(link);
  });

  function markWho(){
    var l=getLead();
    document.querySelectorAll('[data-gate-who]').forEach(function(el){
      el.innerHTML = l ? 'Unlocked for <b></b> ✓ · <a>not you?</a>' : '🔓 Enter your name &amp; number once to unlock every free PDF';
      if(l){
        el.querySelector('b').textContent=l.name;
        el.querySelector('a').onclick=function(){ try{ localStorage.removeItem(KEY); }catch(e){} markWho(); };
      }
    });
  }
  markWho();
})();
