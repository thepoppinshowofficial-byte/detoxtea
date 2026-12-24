(function(){
  const key = 'everyday_product_notes_cookie_consent_v1';
  const backdrop = document.getElementById('cookieBackdrop');
  const accept = document.getElementById('cookieAccept');
  const reject = document.getElementById('cookieReject');
  function setChoice(choice){
    try { localStorage.setItem(key, JSON.stringify({choice, savedAt:new Date().toISOString()})); } catch(e) {}
    backdrop.hidden = true;
    document.dispatchEvent(new CustomEvent('cookieConsentChanged',{detail:{choice}}));
  }
  let saved = null;
  try { saved = JSON.parse(localStorage.getItem(key) || 'null'); } catch(e) {}
  if(!saved || !['accepted','rejected'].includes(saved.choice)){ backdrop.hidden = false; }
  accept.addEventListener('click',()=>setChoice('accepted'));
  reject.addEventListener('click',()=>setChoice('rejected'));
  // Do not load optional analytics/advertising tags until the visitor's
  // choice has been applied. Connect consent-aware scripts before deployment.
})();