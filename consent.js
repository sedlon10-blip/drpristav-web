/* Dr. PřiStav: souhlas s cookies + Google Analytics 4 / Google Ads (Consent Mode v2) */
(function(){
  var GA='G-R53YVE6444', ADS='AW-7840219625', KEY='drpristav_cookie_consent';
  window.dataLayer=window.dataLayer||[];
  window.gtag=function(){dataLayer.push(arguments);};
  gtag('consent','default',{ad_storage:'denied',analytics_storage:'denied',ad_user_data:'denied',ad_personalization:'denied',wait_for_update:500});
  gtag('js',new Date());gtag('config',GA);gtag('config',ADS);
  var s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA;document.head.appendChild(s);

  function grant(){gtag('consent','update',{ad_storage:'granted',analytics_storage:'granted',ad_user_data:'granted',ad_personalization:'granted'});}
  var saved=null;try{saved=localStorage.getItem(KEY);}catch(e){}
  if(saved==='accepted')grant();

  var css='#cookie-bar{position:fixed;bottom:0;left:0;right:0;z-index:9999;background:rgba(20,22,22,.97);backdrop-filter:blur(8px);border-top:1px solid rgba(255,255,255,.08);padding:20px 48px;display:flex;align-items:center;justify-content:space-between;gap:24px;flex-wrap:wrap;transform:translateY(100%);transition:transform .4s ease;font-family:Barlow,Arial,sans-serif}'
  +'#cookie-bar.visible{transform:translateY(0)}#cookie-bar p{font-size:13px;line-height:1.6;color:#d8d5ce;flex:1;min-width:260px;max-width:680px;margin:0}#cookie-bar p a{color:#4F8A5E;text-decoration:underline}'
  +'.cookie-btns{display:flex;gap:12px;flex-shrink:0}.cookie-btns button{font-family:inherit;font-size:12px;font-weight:700;letter-spacing:.1em;text-transform:uppercase;padding:10px 22px;border-radius:3px;cursor:pointer}'
  +'#ck-acc{background:#3D6B4A;color:#fff;border:none}#ck-acc:hover{background:#4F8A5E}#ck-rej{background:transparent;color:#d8d5ce;border:1px solid rgba(255,255,255,.2)}#ck-rej:hover{border-color:rgba(255,255,255,.4)}'
  +'@media(min-width:601px){#cookie-bar{padding-right:280px}}'
  +'@media(max-width:600px){#cookie-bar{padding:16px 20px 76px}.cookie-btns{width:100%}.cookie-btns button{flex:1}}';

  function show(){
    var st=document.createElement('style');st.textContent=css;document.head.appendChild(st);
    var b=document.createElement('div');b.id='cookie-bar';b.setAttribute('role','dialog');b.setAttribute('aria-label','Souhlas s cookies');
    b.innerHTML='<p>Používáme cookies ke sledování návštěvnosti (Google Analytics) a vyhodnocení reklamních kampaní (Google Ads). Více v <a href="/zasady-cookies.html">zásadách cookies a ochrany osobních údajů</a>.</p><div class="cookie-btns"><button id="ck-rej" type="button">Odmítnout</button><button id="ck-acc" type="button">Přijmout vše</button></div>';
    document.body.appendChild(b);
    function done(v){try{localStorage.setItem(KEY,v);}catch(e){}b.classList.remove('visible');if(v==='accepted')grant();}
    document.getElementById('ck-acc').onclick=function(){done('accepted');};
    document.getElementById('ck-rej').onclick=function(){done('rejected');};
    setTimeout(function(){b.classList.add('visible');},300);
  }
  window.drpristavCookieSettings=function(){try{localStorage.removeItem(KEY);}catch(e){}location.reload();};
  if(!saved){ if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',show);else show(); }
})();
