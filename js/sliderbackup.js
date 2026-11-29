/* Home hero slider: arrows, dots, swipe, keyboard, autoplay (pauses on hover/focus) */
(function(){
  var root=document.querySelector('[data-slider]');if(!root)return;
  var track=root.querySelector('.hs-track'),slides=track.children,n=slides.length;
  var dots=root.querySelector('.hs-dots'),prev=root.querySelector('.hs-btn.prev'),next=root.querySelector('.hs-btn.next');
  var cur=0,paused=false,timer=null,raf;
  for(var i=0;i<n;i++){(function(k){
    var d=el('button','hs-dot');d.type='button';d.setAttribute('role','tab');d.setAttribute('aria-label','Slide '+(k+1));
    d.addEventListener('click',function(){go(k)});dots.appendChild(d);
  })(i)}
  function mark(i){cur=i;Array.prototype.forEach.call(dots.children,function(d,k){d.setAttribute('aria-selected',k===i)})}
  function go(i){i=(i+n)%n;track.scrollTo({left:i*track.clientWidth,behavior:'smooth'});mark(i)}
  track.addEventListener('scroll',function(){cancelAnimationFrame(raf);raf=requestAnimationFrame(function(){mark(Math.round(track.scrollLeft/track.clientWidth))})});
  if(prev)prev.addEventListener('click',function(){go(cur-1)});
  if(next)next.addEventListener('click',function(){go(cur+1)});
  root.addEventListener('keydown',function(e){
    if(e.key==='ArrowRight'){e.preventDefault();go(cur+1)}
    if(e.key==='ArrowLeft'){e.preventDefault();go(cur-1)}
  });
  ['mouseenter','focusin','touchstart'].forEach(function(ev){root.addEventListener(ev,function(){paused=true})});
  ['mouseleave','focusout'].forEach(function(ev){root.addEventListener(ev,function(){paused=false})});
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce&&n>1)timer=setInterval(function(){if(!paused)go(cur+1)},6000);
  mark(0);
})();
