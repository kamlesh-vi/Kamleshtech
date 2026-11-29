/* Home hero slider: arrows, dots, swipe, keyboard, autoplay (pauses on hover/focus/touch) */
(function(){
  var root=document.querySelector('[data-slider]');if(!root)return;
  var track=root.querySelector('.hs-track'),slides=track.children,n=slides.length;
  var dots=root.querySelector('.hs-dots'),prev=root.querySelector('.hs-btn.prev'),next=root.querySelector('.hs-btn.next');
  var cur=0,paused=false,timer=null,raf,resumeT;
  /* use the shared el() helper from main.js if it exists, otherwise a tiny fallback */
  var mk=(typeof el==='function')?el:function(tag,cls){var e=document.createElement(tag);if(cls)e.className=cls;return e};

  for(var i=0;i<n;i++){(function(k){
    var d=mk('button','hs-dot');d.type='button';d.setAttribute('role','tab');d.setAttribute('aria-label','Slide '+(k+1));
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

  /* pause / resume autoplay */
  root.addEventListener('mouseenter',function(){paused=true});
  root.addEventListener('mouseleave',function(){paused=false});
  /* pause only for keyboard focus, so clicking an arrow with the mouse does not stop autoplay for good */
  root.addEventListener('focusin',function(e){paused=!!(e.target.matches&&e.target.matches(':focus-visible'))});
  root.addEventListener('focusout',function(){paused=false});
  /* touch: pause while the finger is down, resume 4 s after it lifts (was never resuming before) */
  root.addEventListener('touchstart',function(){clearTimeout(resumeT);paused=true},{passive:true});
  root.addEventListener('touchend',function(){clearTimeout(resumeT);resumeT=setTimeout(function(){paused=false},4000)},{passive:true});

  /* slide width changes on resize / rotate, so snap back to the current slide */
  window.addEventListener('resize',function(){track.scrollTo({left:cur*track.clientWidth,behavior:'auto'})});

  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(!reduce&&n>1)timer=setInterval(function(){if(!paused&&!document.hidden)go(cur+1)},6000);
  mark(0);
})();
