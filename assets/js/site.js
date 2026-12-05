/* PRO TEC shared: mobile menu and custom cursor */
var mn=document.getElementById('mn');document.getElementById('bg').onclick=function(){mn.classList.toggle('open')};
mn.querySelectorAll('a').forEach(function(a){a.onclick=function(){mn.classList.remove('open')}});
(function(){
if(!window.matchMedia('(hover:hover) and (pointer:fine)').matches)return;
var dot=document.createElement('div'),ring=document.createElement('div');dot.className='cur-dot';ring.className='cur-ring';
document.body.appendChild(ring);document.body.appendChild(dot);
var mx=0,my=0,rx=0,ry=0,on=false,calm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
document.addEventListener('mousemove',function(e){mx=e.clientX;my=e.clientY;
 if(!on){on=true;rx=mx;ry=my;document.body.classList.add('cc','cur-on')}
 dot.style.transform='translate3d('+mx+'px,'+my+'px,0)';
 ring.classList.toggle('h',!!e.target.closest('a,button,summary,label,.pcard,.pc,.pj img,.pzoom,input,select,textarea'));});
document.addEventListener('mousedown',function(){ring.classList.add('d')});
document.addEventListener('mouseup',function(){ring.classList.remove('d')});
document.documentElement.addEventListener('mouseleave',function(){document.body.classList.remove('cur-on')});
document.documentElement.addEventListener('mouseenter',function(){if(on)document.body.classList.add('cur-on')});
(function loop(){rx+=(mx-rx)*(calm?1:.18);ry+=(my-ry)*(calm?1:.18);ring.style.transform='translate3d('+rx+'px,'+ry+'px,0)';requestAnimationFrame(loop)})();
})();

/* Recent projects on product pages: photos uploaded from the owner page */
(function(){
var R=document.getElementById('recent'),P=window.PROTEC;if(!R||!P)return;
function zoom(src,alt){var o=document.createElement('div'),im=document.createElement('img'),x=document.createElement('button');
 o.className='pzoom';o.setAttribute('role','dialog');o.setAttribute('aria-modal','true');im.src=src;im.alt=alt;x.type='button';x.setAttribute('aria-label','Close');x.textContent='\u00D7';
 function close(){o.remove();document.body.style.overflow='';document.removeEventListener('keydown',key)}
 function key(e){if(e.key==='Escape')close()}
 o.onclick=close;im.onclick=function(e){e.stopPropagation()};document.addEventListener('keydown',key);
 o.appendChild(im);o.appendChild(x);document.body.appendChild(o);document.body.style.overflow='hidden';x.focus()}
var sub=R.getAttribute('data-sub'),cat=R.getAttribute('data-cat'),G=R.querySelector('.g');
P.get('projects').then(function(d){
 var a=d?Object.keys(d).map(function(k){return d[k]}).filter(function(o){return sub?o.sub===sub:o.cat===cat}).sort(function(x,y){return(y.ts||0)-(x.ts||0)}):[];
 if(!a.length)return;
 var n=6,more=document.createElement('button');more.type='button';more.className='btn o';more.textContent='Show more';more.style.cssText='display:block;margin:24px auto 0';
 function draw(){G.innerHTML='';a.slice(0,n).forEach(function(o){var c=document.createElement('div');c.className='pj';
  c.innerHTML='<img loading="lazy" alt=""><div class="b"><h3></h3><p></p></div>';
  var i=c.querySelector('img');i.src='../assets/images/projects/'+o.file;i.alt=o.sub+' project by PRO TEC';i.onerror=function(){c.remove()};i.tabIndex=0;i.setAttribute('role','button');i.onclick=function(){zoom(i.src,i.alt)};i.onkeydown=function(e){if(e.key==='Enter')zoom(i.src,i.alt)};
  var h=c.querySelector('h3');if(sub)h.remove();else h.textContent=o.sub;
  var p=c.querySelector('p');if(o.remark)p.textContent=o.remark;else p.remove();
  if(!o.remark&&sub)c.querySelector('.b').remove();G.appendChild(c)});
  more.style.display=a.length>n?'block':'none'}
 more.onclick=function(){n+=6;draw()};G.parentNode.appendChild(more);draw();R.hidden=false}).catch(function(){})})();
