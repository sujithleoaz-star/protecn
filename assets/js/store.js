/* PRO TEC data layer: visitor tracking, feedback storage and owner login.
   Paste your Firebase details into CFG below (see FIREBASE_SETUP.md).
   Left empty = demo mode: data stays in this browser only. */
(function(){
var CFG={apiKey:'AIzaSyDIw67kY9xgCa6M0gtc0L_DBySHN5Qg20k',dbUrl:'https://protec-5003e-default-rtdb.asia-southeast1.firebasedatabase.app'};
var cloud=!!(CFG.apiKey&&CFG.dbUrl),base=CFG.dbUrl.replace(/\/$/,''),ss=sessionStorage,S=window.PROTEC={cloud:cloud};
var DEF={id:'Protec',pw:'Protec@123'};
function J(k,d){try{return JSON.parse(localStorage.getItem(k))||d}catch(e){return d}}
function seg(p){return p.split('/').filter(Boolean)}
function lget(p){var o=J('protec_db',{});seg(p).forEach(function(k){o=(o&&typeof o==='object')?o[k]:null});return o===undefined?null:o}
function lset(p,v){var t=J('protec_db',{}),k=seg(p),o=t,i;for(i=0;i<k.length-1;i++){if(!o[k[i]]||typeof o[k[i]]!=='object')o[k[i]]={};o=o[k[i]]}
 if(v===null)delete o[k[k.length-1]];else o[k[k.length-1]]=v;localStorage.setItem('protec_db',JSON.stringify(t))}
function saved(){try{return JSON.parse(ss.getItem('protec_tok'))}catch(e){return null}}
function keep(d,id){ss.setItem('protec_tok',JSON.stringify({t:d.idToken||d.id_token,r:d.refreshToken||d.refresh_token,x:Date.now()+(+(d.expiresIn||d.expires_in)||3600)*1000,id:id}))}
function tok(){var s=saved();if(!s)return Promise.resolve(null);if(Date.now()<s.x-60000)return Promise.resolve(s.t);
 return fetch('https://securetoken.googleapis.com/v1/token?key='+CFG.apiKey,{method:'POST',headers:{'Content-Type':'application/x-www-form-urlencoded'},body:'grant_type=refresh_token&refresh_token='+encodeURIComponent(s.r)}).then(function(r){return r.json()}).then(function(d){if(!d.id_token){ss.removeItem('protec_tok');return null}keep(d,s.id);return d.id_token})}
function rest(m,p,b,auth,ka){return(auth?tok():Promise.resolve(null)).then(function(t){return fetch(base+'/'+p+'.json'+(t?'?auth='+t:''),{method:m,body:b===undefined?undefined:JSON.stringify(b),keepalive:!!ka}).then(function(r){if(!r.ok)throw new Error('HTTP '+r.status);return r.json()})})}
S.get=function(p,a){return cloud?rest('GET',p,undefined,a):Promise.resolve(lget(p))};
S.set=function(p,v,a){return cloud?rest('PUT',p,v,a):(lset(p,v),Promise.resolve(v))};
S.del=function(p,a){return cloud?rest('DELETE',p,undefined,a):(lset(p,null),Promise.resolve())};
S.inc=function(p,n,ka){return cloud?rest('PUT',p,{'.sv':{increment:n}},false,ka):(lset(p,(+lget(p)||0)+n),Promise.resolve())};
/* owner login */
function mail(id){return id.toLowerCase()+'@protec-owner.com'}
function idp(ep,b){return fetch('https://identitytoolkit.googleapis.com/v1/accounts:'+ep+'?key='+CFG.apiKey,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(b)}).then(function(r){return r.json()}).then(function(d){if(d.error)throw new Error(d.error.message);return d})}
S.ok=function(){return !!saved()};
S.logout=function(){ss.removeItem('protec_tok')};
S.login=function(id,pw){
 if(!cloud){var c=J('protec_cred',DEF);if(id.toLowerCase()===c.id.toLowerCase()&&pw===c.pw){ss.setItem('protec_tok','{"local":1}');return Promise.resolve()}return Promise.reject(new Error('bad'))}
 return idp('signInWithPassword',{email:mail(id),password:pw,returnSecureToken:true}).then(function(d){keep(d,id)})};
S.change=function(cur,nid,npw){
 if(!cloud){var c=J('protec_cred',DEF);if(cur!==c.pw)return Promise.reject(new Error('bad'));localStorage.setItem('protec_cred',JSON.stringify({id:nid||c.id,pw:npw||c.pw}));return Promise.resolve()}
 var s=saved();return idp('signInWithPassword',{email:mail(s.id),password:cur,returnSecureToken:true}).then(function(d){var b={idToken:d.idToken,returnSecureToken:true};if(nid)b.email=mail(nid);if(npw)b.password=npw;return idp('update',b)}).then(function(d){keep(d,nid||s.id)})};
/* visitor tracking (not on the owner page) */
if(location.pathname.indexOf('owner')>-1)return;
try{if(!ss.getItem('pv')){ss.setItem('pv','1');S.inc('stats/visits',1).catch(function(){});
 if(!localStorage.getItem('pvid')){localStorage.setItem('pvid','1');S.inc('stats/visitors',1).catch(function(){})}}}catch(e){}
var acc=0,st=document.hidden?0:Date.now();
function flush(){if(st){acc+=Date.now()-st;st=Date.now()}var n=Math.floor(acc/1000);if(n>0){acc-=n*1000;S.inc('stats/seconds',Math.min(n,3600),true).catch(function(){})}}
document.addEventListener('visibilitychange',function(){if(document.hidden){flush();st=0}else st=Date.now()});
addEventListener('pagehide',flush);setInterval(flush,30000);
})();
