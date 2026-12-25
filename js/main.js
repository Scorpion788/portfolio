var $=function(s){return document.querySelector(s)},root=document.documentElement;
function setTheme(t){root.dataset.theme=t;$('#theme').textContent=t==='dark'?'Light mode':'Dark mode'}
var saved;try{saved=localStorage.getItem('theme')}catch(e){}
setTheme(saved||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light'));
$('#theme').onclick=function(){var t=root.dataset.theme==='dark'?'light':'dark';setTheme(t);try{localStorage.setItem('theme',t)}catch(e){}};
$('#menu').onclick=function(){this.setAttribute('aria-expanded',$('#nav').classList.toggle('open'))};
document.querySelectorAll('[data-f]').forEach(function(b){b.onclick=function(){
document.querySelectorAll('[data-f]').forEach(function(x){x.setAttribute('aria-pressed',x===b)});
document.querySelectorAll('article').forEach(function(a){a.hidden=b.dataset.f!=='all'&&a.dataset.cat!==b.dataset.f})}});
function openHash(){var el=location.hash&&document.getElementById(location.hash.slice(1));if(el){var d=el.querySelector('details');if(d)d.open=true}}
openHash();window.onhashchange=openHash;
window.addEventListener('scroll',function(){$('#top').hidden=scrollY<300});
$('#top').onclick=function(){scrollTo(0,0)};