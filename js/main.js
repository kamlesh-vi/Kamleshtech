/* Shared behaviour: menu, year, tech marquee, tech grid, client logos */
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e}

(function(){
  /* mobile menu */
  var btn=document.getElementById('menuBtn'),nav=document.getElementById('mainNav');
  if(btn&&nav){
    btn.addEventListener('click',function(){var o=nav.classList.toggle('open');btn.setAttribute('aria-expanded',o)});
    nav.addEventListener('click',function(e){if(e.target.tagName==='A'){nav.classList.remove('open');btn.setAttribute('aria-expanded','false')}});
  }
  /* footer year */
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();

  /* numbers filled from the data lists */
  var st=document.getElementById('statTech');if(st)st.textContent=TECH.length;
  var sp=document.getElementById('statProjects');if(sp)sp.textContent=PROJECTS.length;

  /* scrolling technology strip */
  var tr=document.getElementById('track');
  if(tr)TECH.concat(TECH).forEach(function(t){tr.appendChild(el('span',null,t[0]))});

  /* technology grid */
  var sg=document.getElementById('stackGrid');
  if(sg)TECH.forEach(function(t){var d=el('div','tech');d.appendChild(el('b',null,t[0]));d.appendChild(el('span',null,t[1]));sg.appendChild(d)});

  /* client logos */
  var lg=document.getElementById('logos'),lr=document.getElementById('logoRow');
  if(lg&&lr&&LOGOS.length){
    LOGOS.forEach(function(l){var i=el('img');i.src=l.img;i.alt=l.name;i.loading='lazy';lr.appendChild(i)});
    lg.hidden=false;
  }
})();
