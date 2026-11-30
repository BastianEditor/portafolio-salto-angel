(function(){
  /* ---------- filtros ---------- */
  var btns=document.querySelectorAll('.filters button');
  var cards=document.querySelectorAll('#grid .card');
  btns.forEach(function(b){
    b.addEventListener('click',function(){
      var f=b.dataset.f;
      btns.forEach(function(x){x.setAttribute('aria-pressed',String(x===b))});
      cards.forEach(function(c){c.hidden=!(f==='todos'||c.dataset.cat.split(' ').indexOf(f)>-1)});
    });
  });
  var cp=document.getElementById('copiar');
  if(cp)cp.addEventListener('click',function(){
    var t=document.getElementById('invite').textContent;
    function ok(){cp.textContent='Copiado'}
    function fallback(){var r=document.createRange();r.selectNodeContents(document.getElementById('invite'));var s=getSelection();s.removeAllRanges();s.addRange(r);cp.textContent='Selecciónalo y copia'}
    try{navigator.clipboard.writeText(t).then(ok,fallback)}catch(e){fallback()}
  });
})();

(function(){
  var b=document.querySelector('.menu-btn'),n=document.querySelector('.nav');
  if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',String(o))});
})();
