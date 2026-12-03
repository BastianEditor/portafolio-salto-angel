(function(){
  var b=document.querySelector('.menu-btn'),n=document.getElementById('nav');
  if(b&&n){
    b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',String(o));b.textContent=o?'Cerrar':'Menú'});
    document.addEventListener('keydown',function(ev){if(ev.key==='Escape'&&n.classList.contains('open')){n.classList.remove('open');b.setAttribute('aria-expanded','false');b.textContent='Menú';b.focus()}});
  }
  var cp=document.getElementById('copiar');
  if(cp)cp.addEventListener('click',function(){
    var t=cp.getAttribute('data-copy');
    function ok(){cp.textContent='¡Copiado!';setTimeout(function(){cp.textContent='Copiar número'},2000)}
    try{navigator.clipboard.writeText(t).then(ok,function(){cp.textContent=t})}catch(e){cp.textContent=t}
  });
  var f=document.getElementById('wa-form');
  if(f)f.addEventListener('submit',function(ev){
    ev.preventDefault();
    var d=new FormData(f),nom=(d.get('nombre')||'').trim(),err=document.getElementById('form-err');
    if(!nom){err.hidden=false;f.nombre.focus();return}
    err.hidden=true;
    var l=['Hola, soy '+nom+(d.get('empresa')?' ('+d.get('empresa').trim()+')':'')+'. Vi el portafolio de Salto Ángel.',
           'Necesito: '+d.get('tipo')+'.','Plazo: '+d.get('plazo')+'.'];
    var m=(d.get('mensaje')||'').trim(); if(m)l.push('','Detalles: '+m);
    window.open('https://wa.me/584141305627?text='+encodeURIComponent(l.join('\n')),'_blank','noopener');
  });

  /* briefing */
  var bf=document.getElementById('brief');
  if(bf){
    var KEY='sa-briefing',qs=[].slice.call(bf.querySelectorAll('.q')),secs=[].slice.call(bf.querySelectorAll('.bsec'));
    var ok=document.getElementById('brief-ok'),side=document.querySelector('.brief-side');
    function ins(q){return [].slice.call(q.querySelectorAll('input,select,textarea'))}
    function val(q){
      var i=ins(q);
      if(i[0]&&(i[0].type==='checkbox'||i[0].type==='radio'))return i.filter(function(x){return x.checked}).map(function(x){return x.value});
      return i[0]?i[0].value.trim():'';
    }
    function vacio(v){return Array.isArray(v)?!v.length:!v}
    function datos(){var d={};qs.forEach(function(q){d[q.getAttribute('data-n')]=val(q)});return d}
    function guardar(){try{localStorage.setItem(KEY,JSON.stringify(datos()))}catch(x){}}
    function cargar(){
      var d;try{d=JSON.parse(localStorage.getItem(KEY)||'null')}catch(x){}
      if(!d)return;
      qs.forEach(function(q){var v=d[q.getAttribute('data-n')];if(v==null)return;var i=ins(q);
        if(i[0].type==='checkbox'||i[0].type==='radio')i.forEach(function(x){x.checked=[].concat(v).indexOf(x.value)>-1});else i[0].value=v});
    }
    function avance(){
      var tot=qs.length,ll=0;
      secs.forEach(function(s){
        var q=[].slice.call(s.querySelectorAll('.q')),n=q.filter(function(x){return !vacio(val(x))}).length;ll+=n;
        var listo=n>0&&q.every(function(x){return !x.hasAttribute('data-r')||!vacio(val(x))});
        var a=document.querySelector('.bnav a[data-s="'+s.id+'"]');if(a)a.classList.toggle('done',listo);
      });
      var p=Math.round(ll/tot*100);
      document.getElementById('brief-bar').style.width=p+'%';
      document.getElementById('brief-pct').textContent=p+'% completado';
    }
    function texto(){
      var d=datos(),out=['Hola, te envío el briefing para mi web.'];
      secs.forEach(function(s){
        var l=[].slice.call(s.querySelectorAll('.q')).filter(function(q){return !vacio(d[q.getAttribute('data-n')])})
          .map(function(q){return q.getAttribute('data-l')+': '+[].concat(d[q.getAttribute('data-n')]).join(', ')});
        if(l.length)out.push('','*'+s.querySelector('h2').textContent+'*',l.join('\n'));
      });
      return out.join('\n');
    }
    function validar(){
      var primero=null;
      qs.forEach(function(q){
        var v=val(q),e=q.querySelector('.q-err'),mal=q.hasAttribute('data-r')&&vacio(v),msg='Este campo es obligatorio.';
        var t=ins(q)[0];
        if(!mal&&v&&t.type==='email'&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v)){mal=true;msg='Revisa el correo: parece incompleto.'}
        if(!mal&&v&&t.type==='url'&&!/^https?:\/\/\S+\.\S+/.test(v)){mal=true;msg='Escribe la dirección completa, empezando por https://'}
        q.classList.toggle('bad',mal);e.hidden=!mal;e.textContent=msg;
        if(mal&&!primero)primero=q;
      });
      document.getElementById('brief-err').hidden=!primero;
      if(primero){primero.scrollIntoView({block:'center'});ins(primero)[0].focus({preventScroll:true})}
      return !primero;
    }
    function copiar(){
      var m=[].slice.call(document.querySelectorAll('[data-bmsg]')),t=texto();
      function dice(s){m.forEach(function(x){x.textContent=s})}
      try{navigator.clipboard.writeText(t).then(function(){dice('Respuestas copiadas. Pégalas en WhatsApp o en un correo.')},function(){dice('Tu navegador no dejó copiar. Envía el formulario con el botón de WhatsApp.')})}
      catch(x){dice('Tu navegador no dejó copiar. Envía el formulario con el botón de WhatsApp.')}
    }
    function mostrar(fin){bf.hidden=fin;side.hidden=fin;ok.hidden=!fin;(fin?ok:bf).scrollIntoView({block:'start'});if(fin)ok.focus({preventScroll:true})}
    bf.addEventListener('input',function(ev){var q=ev.target.closest('.q');if(q&&q.classList.contains('bad')){q.classList.remove('bad');q.querySelector('.q-err').hidden=true}guardar();avance()});
    bf.addEventListener('change',function(){guardar();avance()});
    [].forEach.call(document.querySelectorAll('[data-bcopy]'),function(b){b.addEventListener('click',copiar)});
    bf.addEventListener('submit',function(ev){
      ev.preventDefault();
      if(!validar())return;
      var url='https://wa.me/584141305627?text='+encodeURIComponent(texto());
      document.getElementById('brief-wa').href=url;
      window.open(url,'_blank','noopener');
      mostrar(true);
    });
    document.getElementById('brief-edit').addEventListener('click',function(){mostrar(false)});
    document.getElementById('brief-reset').addEventListener('click',function(){
      try{localStorage.removeItem(KEY)}catch(x){}
      bf.reset();qs.forEach(function(q){q.classList.remove('bad');q.querySelector('.q-err').hidden=true});avance();mostrar(false);
    });
    cargar();avance();
  }
})();
