/* PRO TEC home page: hero slider, arrows and enquiry form */
var s=document.querySelectorAll('.slide'),i=0,tm;
function go(n){s[i].classList.remove('on');i=(n+s.length)%s.length;s[i].classList.add('on')}
function run(){clearInterval(tm);tm=setInterval(function(){go(i+1)},4500)}
run();
document.querySelector('.arw.prev').addEventListener('click',function(){go(i-1);run()});
document.querySelector('.arw.next').addEventListener('click',function(){go(i+1);run()});
document.getElementById('f').addEventListener('submit',function(e){e.preventDefault();var v=function(x){return document.getElementById(x).value.trim()};
var t='Hi PRO TEC, I would like a free site inspection.\nName: '+v('n')+'\nMobile: '+v('m')+'\nProduct: '+v('p')+(v('l')?'\nLocation: '+v('l'):'')+(v('t')?'\nMessage: '+v('t'):'');
window.open('https://wa.me/919344488088?text='+encodeURIComponent(t),'_blank','noopener')});

/* Feedback: saves for the owner dashboard and shows owner-approved comments */
(function(){
var P=window.PROTEC,T=document.querySelector('.fbt'),V=document.querySelector('.fbv');
function card(d){var c=document.createElement('div');c.className='fbc';var r=Math.max(1,Math.min(5,+d.rating||5));
 c.innerHTML='<div class="fbh"><span class="fba"></span><div><b></b><div class="st"></div></div></div><p></p>';
 c.querySelector('.fba').textContent=String(d.name||'?').charAt(0).toUpperCase();c.querySelector('b').textContent=d.name;
 c.querySelector('.st').textContent='\u2605'.repeat(r)+'\u2606'.repeat(5-r);c.querySelector('p').textContent='\u201C'+d.message+'\u201D';return c}
function fill(){document.querySelectorAll('.fbs').forEach(function(s){var o=[].slice.call(s.children),n=0;
 while(s.offsetHeight<V.clientHeight+40&&n++<20)o.forEach(function(c){s.appendChild(c.cloneNode(true))})})}
if(P&&T)P.get('public').then(function(d){var a=d?Object.keys(d).map(function(k){return d[k]}).sort(function(x,y){return(y.ts||0)-(x.ts||0)}):[];
 if(a.length){T.innerHTML='';[0,1].forEach(function(i){var s=document.createElement('div');s.className='fbs';if(i)s.setAttribute('aria-hidden','true');a.forEach(function(x){s.appendChild(card(x))});T.appendChild(s)})}}).catch(function(){}).then(fill);
else if(V)fill();
var F=document.getElementById('fbf');
F.addEventListener('submit',function(e){e.preventDefault();
 var g=function(x){return document.getElementById(x).value.trim()},r=document.querySelector('input[name="rating"]:checked'),
 d={name:g('fn').slice(0,80),email:g('fe').slice(0,120),rating:+r.value,message:g('fm').slice(0,600),ts:Date.now()},
 st=document.getElementById('fbs'),b=F.querySelector('button');
 if(!P.cloud)window.open('https://wa.me/919344488088?text='+encodeURIComponent('Hi PRO TEC, here is my feedback.\nName: '+d.name+'\nEmail: '+d.email+'\nRating: '+d.rating+'/5\nFeedback: '+d.message),'_blank','noopener');
 b.disabled=true;st.textContent='';
 P.get('meta/fbnext').then(function(n){n=+n||0;return P.set('feedback/s'+n,d).then(function(){return P.set('meta/fbnext',(n+1)%20)})})
 .then(function(){F.reset();st.textContent='Thank you! Your feedback has been sent.'})
 .catch(function(){st.textContent='Sorry, we could not send your feedback. Please try again.'})
 .then(function(){b.disabled=false})});
})();

