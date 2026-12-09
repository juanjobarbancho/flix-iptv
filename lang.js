// Elige español o inglés según el navegador (o ?lang=es / ?lang=en)
(function(){
  var q=new URLSearchParams(location.search).get('lang');
  var l=q||((navigator.language||'es').toLowerCase().startsWith('es')?'es':'en');
  document.documentElement.dataset.lang=l; document.documentElement.lang=l;
  document.addEventListener('DOMContentLoaded',function(){
    document.querySelectorAll('.lang a').forEach(function(a){ if(a.dataset.l===l) a.setAttribute('aria-current','true'); });
  });
})();
