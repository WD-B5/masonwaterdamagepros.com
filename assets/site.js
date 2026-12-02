(function(){var b=document.getElementById('menubtn'),m=document.getElementById('mobmenu');if(!b||!m)return;
b.addEventListener('click',function(){var o=m.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');b.innerHTML=o?'&times;':'&#9776;';});
window.addEventListener('resize',function(){if(window.innerWidth>900&&m.classList.contains('open')){m.classList.remove('open');b.setAttribute('aria-expanded','false');b.innerHTML='&#9776;';}});})();
