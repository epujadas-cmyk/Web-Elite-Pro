(function(){
 var fan=document.getElementById('ep-fan');
 if(fan){
  fan.addEventListener('click',function(e){
   var touch=window.matchMedia('(hover:none)').matches;
   if(touch&&!fan.classList.contains('open')){e.preventDefault();fan.classList.add('open');}
  });
 }
 // Reseñas reales: agregar acá cuando lleguen por mail. Ej: {n:"Nombre",c:"Ciudad o empresa",t:"Texto de la reseña",s:5}
 var RESENAS=[];
 if(RESENAS.length){
  var esc=function(s){return String(s).replace(/[&<>"]/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
  var card=function(r){return '<div class="ep-rcard"><div class="st">'+'★'.repeat(r.s||5)+'</div><q>'+esc(r.t)+'</q><div class="who">'+esc(r.n)+' · '+esc(r.c)+'</div></div>'};
  var html=RESENAS.map(card).join('');
  document.getElementById('ep-track').innerHTML=html+html;
  document.getElementById('ep-lane').hidden=false;
 }
})();
