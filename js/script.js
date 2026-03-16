/* Mairie de Rouvignies — script.js */

/* SLIDESHOW */
(function(){
  var idx=0,timer=null,slides,dots;
  function init(){
    slides=document.querySelectorAll('.slide');
    dots=document.querySelectorAll('.dot');
    if(!slides.length)return;
    goTo(0);startAuto();
  }
  function goTo(n){
    idx=((n%slides.length)+slides.length)%slides.length;
    slides.forEach(function(s){s.classList.remove('active');});
    dots.forEach(function(d){d.classList.remove('active');});
    slides[idx].classList.add('active');
    if(dots[idx])dots[idx].classList.add('active');
  }
  function startAuto(){stopAuto();timer=setTimeout(function tick(){goTo(idx+1);timer=setTimeout(tick,5500);},5500);}
  function stopAuto(){if(timer){clearTimeout(timer);timer=null;}}
  window.currentSlide=function(n){stopAuto();goTo(n-1);startAuto();};
  window.changeSlide=function(d){stopAuto();goTo(idx+d);startAuto();};
  document.addEventListener('DOMContentLoaded',init);
})();

/* NAV ACTIVE */
document.addEventListener('DOMContentLoaded',function(){
  var p=window.location.pathname.split('/').pop()||'index.html';
  document.querySelectorAll('.main-nav a,.submenu a').forEach(function(l){
    var h=(l.getAttribute('href')||'').split('/').pop();
    if(h===p||(p===''&&h==='index.html'))l.classList.add('active');
  });
});

/* MENU MOBILE */
document.addEventListener('DOMContentLoaded',function(){
  var toggle=document.querySelector('.menu-toggle');
  var nav=document.querySelector('.main-nav');
  if(!toggle||!nav)return;
  toggle.addEventListener('click',function(){
    var open=nav.classList.toggle('open');
    toggle.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',open);
  });
  document.querySelectorAll('.dropdown > a').forEach(function(link){
    link.addEventListener('click',function(e){
      if(window.innerWidth<=768){
        e.preventDefault();
        var parent=this.closest('.dropdown');
        var isOpen=parent.classList.contains('open');
        document.querySelectorAll('.dropdown').forEach(function(d){d.classList.remove('open');});
        if(!isOpen)parent.classList.add('open');
      }
    });
  });
  document.addEventListener('click',function(e){
    if(!e.target.closest('nav')&&!e.target.closest('.menu-toggle')){
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
    }
  });
  window.addEventListener('resize',function(){
    if(window.innerWidth>768){
      nav.classList.remove('open');
      toggle.classList.remove('open');
      toggle.setAttribute('aria-expanded','false');
    }
  });
});

/* CONTACT */
window.submitContact=function(e){
  if(e)e.preventDefault();
  var n=document.getElementById('nom'),em=document.getElementById('email'),m=document.getElementById('message');
  if(!n||!n.value.trim()){alert('Veuillez saisir votre nom.');return false;}
  if(!em||!em.value.trim()||!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(em.value)){alert('Adresse e-mail invalide.');return false;}
  if(!m||!m.value.trim()){alert('Veuillez ecrire votre message.');return false;}
  alert('Merci pour votre message ! Nous vous repondrons rapidement.');
  var f=document.querySelector('form');if(f)f.reset();
  return false;
};
