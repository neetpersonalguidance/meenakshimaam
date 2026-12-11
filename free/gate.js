/* Free PDF gate — NEET Guidance by Meenakshi Ma'am
   First tap on any free PDF's Download opens WhatsApp with a ready message to Ma'am.
   The browser then remembers the student (localStorage), so every later Download
   on any free PDF page downloads straight away, with no WhatsApp step. */
(function(){
  var WA = '919606253579';
  var KEY = 'ng-lead';          // kept from the old form, so students who already unlocked stay unlocked
  var PEND = 'ng-pending';      // the PDF a student asked for, so we can offer it when they come back

  function unlocked(){ try{ return !!localStorage.getItem(KEY); }catch(e){ return false; } }
  function unlock(){ try{ localStorage.setItem(KEY, JSON.stringify({via:'whatsapp', at:Date.now()})); }catch(e){} }
  function setPend(p){ try{ p ? sessionStorage.setItem(PEND, JSON.stringify(p)) : sessionStorage.removeItem(PEND); }catch(e){} }
  function getPend(){ try{ return JSON.parse(sessionStorage.getItem(PEND)||'null'); }catch(e){ return null; } }

  function track(name, pdf, how){ try{ if(window.ngTrack) window.ngTrack(name, {pdf_name: pdf, how: how, page: location.pathname.replace(/^\/meenakshimaam/,'')}); }catch(e){} }
  function title(link){ return link.getAttribute('data-title') || link.textContent.replace(/\s+/g,' ').trim(); }
  function download(href){
    var a=document.createElement('a'); a.href=href; a.setAttribute('download','');
    document.body.appendChild(a); a.click(); a.remove();
  }
  function waURL(pdf){
    return 'https://wa.me/'+WA+'?text='+encodeURIComponent("Hi Ma'am, I want to download the free PDF: "+pdf+"\n\n(from your website)");
  }

  /* ---------- styles ---------- */
  var css=''+
  '.gt-bar{position:fixed;left:12px;right:12px;bottom:14px;max-width:460px;margin:0 auto;background:#fff;color:#111;border:2px solid #111;border-radius:16px;box-shadow:5px 5px 0 #111;padding:14px 14px 14px 16px;z-index:9999;font-family:Inter,Lexend,system-ui,sans-serif;display:none;animation:gtin .25s ease-out}'+
  '.gt-bar.on{display:block}'+
  '@keyframes gtin{from{transform:translateY(16px);opacity:0}to{transform:none;opacity:1}}'+
  '.gt-bar p{margin:0 28px 10px 0;font-size:14.5px;line-height:1.35}'+
  '.gt-bar p b{display:block;font-size:16px;margin-bottom:2px}'+
  '.gt-bar .go{display:block;width:100%;font:inherit;font-weight:800;font-size:16px;padding:12px;border:2px solid #111;border-radius:12px;background:#F5C518;color:#111;box-shadow:3px 3px 0 #111;cursor:pointer}'+
  '.gt-bar .go:active{transform:translate(2px,2px);box-shadow:1px 1px 0 #111}'+
  '.gt-bar .x{position:absolute;top:8px;right:10px;border:0;background:none;font-size:24px;line-height:1;cursor:pointer;color:#111}'+
  '.gt-toast{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);background:#111;color:#F5C518;font:700 14px Inter,Lexend,system-ui,sans-serif;padding:10px 16px;border-radius:30px;z-index:10000;box-shadow:3px 3px 0 #F5C518;white-space:nowrap}';
  var st=document.createElement('style'); st.textContent=css; document.head.appendChild(st);

  var bar=document.createElement('div'); bar.className='gt-bar'; bar.setAttribute('role','dialog'); bar.setAttribute('aria-live','polite');
  bar.innerHTML='<button type="button" class="x" aria-label="Close">×</button><p><b>Sent the message to Ma\'am? 💛</b><span></span></p><button type="button" class="go">Download my PDF ↓</button>';
  document.body.appendChild(bar);
  var barTxt=bar.querySelector('span');

  function showBar(p){
    barTxt.textContent='Tap below to download "'+p.title+'". Every free PDF is unlocked for you now.';
    bar.classList.add('on');
  }
  function hideBar(){ bar.classList.remove('on'); }
  bar.querySelector('.x').onclick=function(){ hideBar(); setPend(null); };
  bar.querySelector('.go').onclick=function(){
    var p=getPend(); hideBar(); setPend(null);
    if(p){ track('free_pdf_download', p.title, 'after WhatsApp'); download(p.href); toast('Downloading…'); }
  };

  function toast(t){
    var d=document.createElement('div'); d.className='gt-toast'; d.textContent=t;
    document.body.appendChild(d); setTimeout(function(){ d.remove(); },2600);
  }

  /* ---------- every gated Download link ---------- */
  document.addEventListener('click',function(e){
    var link=e.target.closest && e.target.closest('a[data-gate]');
    if(!link) return;
    e.preventDefault();
    var href=link.getAttribute('href');
    if(unlocked()){ hideBar(); setPend(null); track('free_pdf_download', title(link), 'direct'); download(href); toast('Downloading…'); return; }
    var p={href:href, title:title(link)};
    track('free_pdf_whatsapp', p.title, 'first tap'); unlock(); setPend(p); markWho();
    var url=waURL(p.title);
    var w=null; try{ w=window.open(url,'_blank'); }catch(err){}
    if(w){ try{ w.opener=null; }catch(err){} showBar(p); }
    else { location.href=url; }   // popup blocked: go to WhatsApp in this tab; the bar shows when they come back
  });

  /* When they come back from WhatsApp, offer the PDF they asked for */
  var p0=getPend(); if(p0 && unlocked()) showBar(p0);
  window.addEventListener('pageshow',function(){ var p=getPend(); if(p && unlocked()) showBar(p); });

  function markWho(){
    var on=unlocked();
    document.querySelectorAll('[data-gate-who]').forEach(function(el){
      el.textContent = on ? '✓ Unlocked. Every free PDF downloads straight away.'
                          : '📲 First tap opens WhatsApp with a message to Ma\'am. After that, every free PDF downloads straight away.';
    });
  }
  markWho();
})();
