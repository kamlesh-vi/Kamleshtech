/* Projects page: cards with preview images and technology filter */
(function(){
  var filterBox=document.getElementById('projFilters'),grid=document.getElementById('projGrid');
  if(!filterBox||!grid)return;

  var LAYOUTS=[
    '<rect x="40" y="62" width="120" height="12" rx="6" class="f-ink"/><rect x="40" y="82" width="160" height="8" rx="4" class="f-l"/><rect x="40" y="98" width="84" height="20" rx="6" class="f-a"/><rect x="214" y="60" width="66" height="60" rx="8" class="f-tint2"/>',
    '<rect x="40" y="62" width="70" height="58" rx="8" class="f-tint2"/><rect x="125" y="62" width="70" height="58" rx="8" class="f-tint"/><rect x="210" y="62" width="70" height="58" rx="8" class="f-tint2"/><rect x="48" y="72" width="30" height="6" rx="3" class="f-ink"/><rect x="133" y="72" width="30" height="6" rx="3" class="f-ink"/><rect x="218" y="72" width="30" height="6" rx="3" class="f-ink"/>',
    '<rect x="44" y="96" width="22" height="24" rx="4" class="f-tint2"/><rect x="74" y="84" width="22" height="36" rx="4" class="f-tint2"/><rect x="104" y="70" width="22" height="50" rx="4" class="f-tint2"/><rect x="134" y="58" width="22" height="62" rx="4" class="f-a"/><path d="M48 90l30-12 30-14 40-8" class="st-a" style="stroke:var(--signal)"/><rect x="190" y="62" width="90" height="10" rx="5" class="f-ink"/><rect x="190" y="80" width="70" height="7" rx="3.5" class="f-l"/><rect x="190" y="94" width="80" height="7" rx="3.5" class="f-l"/>'
  ];
  function thumb(i){
    return '<svg class="thumb" viewBox="0 0 320 150" aria-hidden="true"><rect width="320" height="150" class="t-bg'+(i%2)+'"/><rect x="24" y="20" width="272" height="116" rx="10" class="f-s st-l"/><path d="M24 44h272" class="st-l"/><circle cx="38" cy="32" r="4" class="f-sig"/><circle cx="52" cy="32" r="4" class="f-a"/>'+LAYOUTS[i%3]+'</svg>';
  }

  var active='All',all=['All'];
  PROJECTS.forEach(function(p){p.tech.forEach(function(t){if(all.indexOf(t)<0)all.push(t)})});

  PROJECTS.forEach(function(p,i){
    var c=el('article','card proj');
    if(p.img){var im=el('img','thumb thumb-img');im.src=p.img;im.alt=p.title+' screenshot';im.loading='lazy';c.appendChild(im)}
    else{c.insertAdjacentHTML('afterbegin',thumb(i))}
    c.appendChild(el('span','mono kind',p.kind));
    c.appendChild(el('h3',null,p.title));
    c.appendChild(el('p',null,p.text));
    var m=el('div','meta');p.tech.forEach(function(t){m.appendChild(el('span','tagpill',t))});
    c.appendChild(m);c._tech=p.tech;grid.appendChild(c);
  });

  all.forEach(function(t){
    var b=el('button','chip',t);b.type='button';b.setAttribute('aria-pressed',t===active);
    b.addEventListener('click',function(){
      active=t;
      Array.prototype.forEach.call(filterBox.children,function(x){x.setAttribute('aria-pressed',x.textContent===t)});
      Array.prototype.forEach.call(grid.children,function(c){c.hidden=!(t==='All'||c._tech.indexOf(t)>-1)});
    });
    filterBox.appendChild(b);
  });
})();
