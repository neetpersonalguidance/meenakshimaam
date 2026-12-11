/* Google Analytics 4 for NEET Guidance by Meenakshi Ma'am.
   Counts page visits, free PDF downloads and WhatsApp button taps.
   Paste the Measurement ID (starts with G-) below. Empty = nothing is loaded. */
(function(){
  var GA_ID = 'G-78WT64N02W';
  window.ngTrack = function(){};
  if(!/^G-[A-Z0-9]+$/.test(GA_ID)) return;

  var s=document.createElement('script'); s.async=true;
  s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag(){ dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_ID);

  // name: event name; p: details shown in Analytics reports
  window.ngTrack = function(name, p){ try{ gtag('event', name, p||{}); }catch(e){} };

  function label(a){ return (a.getAttribute('data-title') || a.textContent || '').replace(/\s+/g,' ').trim().slice(0,90); }
  function where(){ var p=location.pathname.replace(/^\/meenakshimaam/,''); return p || '/'; }

  // WhatsApp buttons and ₹490 order buttons anywhere on the site
  document.addEventListener('click', function(e){
    var a = e.target.closest && e.target.closest('a[href]');
    if(!a) return;
    var h = a.href || '';
    if(/wa\.me|whatsapp\.com/.test(h)){
      var order = /buy%20the%20NEET%20study%20material|buy the NEET study material/i.test(h);
      window.ngTrack(order ? 'notes_order_whatsapp' : 'whatsapp_click', {button: label(a), page: where()});
    } else if(/^tel:/.test(h)){
      window.ngTrack('call_click', {button: label(a), page: where()});
    }
  }, true);
})();
