// ---------- Mobile menu ----------
function toggleMenu(){
  var links = document.getElementById('navLinks');
  var burger = document.getElementById('burger');
  var isOpen = links.classList.toggle('open');
  burger.classList.toggle('open');
  burger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
  burger.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
}
function closeMenu(){
  document.getElementById('navLinks').classList.remove('open');
  var burger = document.getElementById('burger');
  burger.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
  burger.setAttribute('aria-label', 'Open menu');
}

// ---------- WhatsApp contact modal ----------
var WHATSAPP_NUMBER = '66971482440'; // +66 97 148 2440

function openWa(){ document.getElementById('waModal').classList.add('open'); }
function closeWa(){ document.getElementById('waModal').classList.remove('open'); }
function sendWa(){
  var msg = document.getElementById('waMsg').value || '';
  var url = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg);
  window.open(url, '_blank', 'noopener');
}

// Close modal / menu on Escape
document.addEventListener('keydown', function(e){
  if(e.key === 'Escape'){ closeWa(); closeMenu(); }
});

// Optional: scroll-reveal for sections below the fold
document.addEventListener('DOMContentLoaded', function(){
  if (!('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function(entries){
    entries.forEach(function(en){
      if(en.isIntersecting){ en.target.classList.add('reveal','d1'); io.unobserve(en.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll('section .sec-head, .svc, .step, .vid, .founder-card').forEach(function(el){
    io.observe(el);
  });
});
