(function(){
var b=document.querySelector('.burger'),n=document.getElementById('nav');
if(b&&n)b.addEventListener('click',function(){var o=n.classList.toggle('open');b.setAttribute('aria-expanded',o?'true':'false');b.setAttribute('aria-label',o?'Close menu':'Open menu');});
function $(i){return document.getElementById(i);}
var f=$('cform');
if(f)f.addEventListener('submit',function(e){e.preventDefault();var fm=$('fm');
 if($('website').value)return;
 if(!f.checkValidity()){fm.hidden=false;fm.textContent='Please add your name, a valid email address and a message, and tick the agreement box.';return;}
 var body='Name: '+$('name').value+'\nEmail: '+$('email').value+'\nTopic: '+$('topic').value+'\n\n'+$('message').value;
 location.href='mailto:'+f.getAttribute('data-to')+'?subject='+encodeURIComponent(f.getAttribute('data-brand')+': '+$('topic').value)+'&body='+encodeURIComponent(body);
 fm.hidden=false;fm.textContent='Your email app should open with the message ready to send. If nothing happens, write to us directly at '+f.getAttribute('data-to')+'.';});
var c=$('cookie'),k=null;try{k=localStorage.getItem('ck_'+location.hostname);}catch(e){}
if(c&&!k)c.classList.add('show');
if(c)c.querySelectorAll('button').forEach(function(bt){bt.addEventListener('click',function(){try{localStorage.setItem('ck_'+location.hostname,bt.getAttribute('data-cookie'));}catch(e){}c.classList.remove('show');});});
var y=$('year');if(y)y.textContent=new Date().getFullYear();
})();
(function(){var d=document.documentElement,rm=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
[].forEach.call(document.querySelectorAll('.stg'),function(g){[].forEach.call(g.children,function(c,i){c.style.transitionDelay=(i*110)+'ms';});});
function cnt(el){var to=parseFloat(el.getAttribute('data-count')),dec=(el.getAttribute('data-count').split('.')[1]||'').length,t0=null,dur=1600;if(rm){el.textContent=to.toFixed(dec);return;}function f(t){if(!t0)t0=t;var p=Math.min(1,(t-t0)/dur),e=1-Math.pow(1-p,3);el.textContent=(to*e).toFixed(dec);if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
var els=[].slice.call(document.querySelectorAll('.rv,[data-count]'));
if(rm||!('IntersectionObserver' in window)){els.forEach(function(e){e.classList.add('in');if(e.hasAttribute('data-count'))e.textContent=e.getAttribute('data-count');});}
else{var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){var ts=(e.target.__rv||[]).concat(els.indexOf(e.target)>-1?[e.target]:[]);ts.forEach(function(t){t.classList.add('in');if(t.hasAttribute('data-count'))cnt(t);});io.unobserve(e.target);}});},{rootMargin:'0px 0px -6% 0px',threshold:.01});
 els.forEach(function(e){var o=e;if(e.classList.contains('rv-c')||e.classList.contains('rv-w')){o=e.parentElement;}if(o!==e){(o.__rv=o.__rv||[]).push(e);}io.observe(o);});
 setTimeout(function(){els.forEach(function(e){var r=e.getBoundingClientRect();if(r.top<innerHeight&&r.bottom>0)e.classList.add('in');});},1200);}
var px=[].slice.call(document.querySelectorAll('[data-px]')),pr=document.getElementById('prog'),tk=false;
function upd(){var h=innerHeight;if(!rm)px.forEach(function(el){var r=el.parentElement.getBoundingClientRect();if(r.bottom<0||r.top>h)return;var s=+el.getAttribute('data-px');el.style.transform='translate3d(0,'+((r.top+r.height/2-h/2)*s).toFixed(1)+'px,0) scale(1.14)';});
 if(pr){var m=d.scrollHeight-h;pr.style.width=(m>0?scrollY/m*100:0)+'%';}d.classList.toggle('scd',scrollY>60);tk=false;}
addEventListener('scroll',function(){if(!tk){requestAnimationFrame(upd);tk=true;}},{passive:true});addEventListener('resize',upd);upd();
[].forEach.call(document.querySelectorAll('.hs'),function(s){var down=false,x0=0,s0=0,mv=0;s.addEventListener('pointerdown',function(e){if(e.pointerType!=='mouse')return;down=true;mv=0;x0=e.clientX;s0=s.scrollLeft;s.classList.add('drag');});addEventListener('pointerup',function(){down=false;s.classList.remove('drag');});s.addEventListener('pointermove',function(e){if(!down)return;mv=Math.abs(e.clientX-x0);s.scrollLeft=s0-(e.clientX-x0);});s.addEventListener('click',function(e){if(mv>6){e.preventDefault();e.stopPropagation();}},true);});
})();
(function(){function $(i){return document.getElementById(i);}function pad(n){return ('0'+n).slice(-2);}
var N=5,ST=0;var MENU=[
 [['Amuse bouche','Beetroot and goat cheese bite',20],['Starter','Heirloom tomato with basil oil',60],['Soup','Chilled pea and mint velout&eacute;',80],['Palate cleanser','Lemon and thyme sorbet',40],['Main','Herb crusted lamb, spring vegetables',120],['Dessert','Strawberries, vanilla cream and shortbread',90],['Petit fours','Salted caramel truffles',20]],
 [['Amuse bouche','Smoked salmon on rye',20],['Starter','Scallop with cauliflower pur&eacute;e',60],['Soup','Light fish and saffron broth',80],['Palate cleanser','Grapefruit granita',40],['Main','Sea bass, beurre blanc and greens',120],['Dessert','Lemon tart with cr&egrave;me fra&icirc;che',90],['Petit fours','Coconut macaroons',20]],
 [['Amuse bouche','Whipped ricotta on toast',20],['Starter','Burrata with peach and herbs',60],['Soup','Roasted squash and sage soup',80],['Palate cleanser','Cucumber and mint granita',40],['Main','Wild mushroom risotto with parmesan',150],['Dessert','Dark chocolate mousse with berries',90],['Petit fours','Almond biscotti',20]],
 [['Amuse bouche','Gougères with gruy&egrave;re',20],['Starter','Chicken liver p&acirc;t&eacute; with toast',60],['Soup','French onion consomm&eacute;',80],['Palate cleanser','Apple sorbet',40],['Main','Beef fillet with gratin and jus',130],['Dessert','Cr&egrave;me br&ucirc;l&eacute;e',90],['Petit fours','Chocolate dipped orange peel',20]]];
var PICK={3:[1,4,5],5:[0,1,3,4,5],7:[0,1,2,3,4,5,6]},SN=['Seasonal tasting','From the sea','Garden tasting','Classic tasting'];
function mn(){var g=+$('mn-g').value;$('mn-gv').textContent=g;var M=MENU[ST],tot=0;$('mn-t').textContent=SN[ST]+', '+N+' courses';
 $('mn-l').innerHTML=PICK[N].map(function(i,k){tot+=M[i][2];return '<li style="animation-delay:'+(k*70)+'ms"><b>'+M[i][0]+'</b><span>'+M[i][1]+' &middot; '+M[i][2]+' g each, '+(M[i][2]*g/1000).toFixed(2).replace(/\.?0+$/,'')+' kg in all</span></li>';}).join('');
 $('mn-x').textContent='About '+tot+' g of food per guest across the menu. Allow '+(N*12)+' to '+(N*18)+' minutes of service.';}
function grp(id,fn,cb){[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(x){x.addEventListener('click',function(){fn(x.dataset.v);[].slice.call(document.querySelectorAll('#'+id+' button')).forEach(function(y){y.classList.toggle('on',y===x);});cb();});});}
if($('mn-g')){$('mn-g').addEventListener('input',mn);grp('mn-n',function(v){N=+v;},mn);grp('mn-s',function(v){ST=+v;},mn);mn();}
var MM=0;var PLAN=[
 [[-150,'Take the chicken out of the fridge to come to room temperature'],[-120,'Heat the oven to 200 &deg;C, season the chicken with butter, garlic and herbs'],[-105,'Chicken into the oven'],[-60,'Peel potatoes and prepare vegetables'],[-50,'Potatoes into the oven around the chicken'],[-30,'Check the chicken, baste and warm the plates'],[-15,'Rest the chicken under foil, make the gravy from the pan juices'],[-8,'Steam the green vegetables'],[-3,'Carve and plate'],[0,'Serve the main']],
 [[-240,'Brown the beef in batches and soften onions, carrots and garlic'],[-210,'Add stock and herbs, cover and braise at 150 &deg;C'],[-90,'Peel and boil potatoes for the mash'],[-60,'Check the braise and turn the meat'],[-30,'Mash the potatoes with butter and keep warm, warm the plates'],[-15,'Lift out the beef and reduce the sauce'],[-8,'Steam or saut&eacute; the greens'],[-3,'Plate with mash and sauce'],[0,'Serve the main']],
 [[-60,'Prepare the sauce and keep it warm'],[-45,'Boil new potatoes until just tender'],[-30,'Prepare greens and lemon, warm the plates'],[-20,'Take the salmon out of the fridge and pat the skin dry'],[-12,'Heat a heavy pan with a little oil'],[-10,'Sear the salmon skin side down without moving it'],[-5,'Turn the salmon, add butter and baste; cook the greens'],[-2,'Plate the potatoes, greens and salmon, spoon over the sauce'],[0,'Serve the main']],
 [[-60,'Soak and slice the mushrooms, chop onion and garlic, grate parmesan'],[-45,'Bring the stock to a gentle simmer'],[-35,'Saut&eacute; the mushrooms until golden, set aside'],[-30,'Soften the onion and toast the rice'],[-28,'Add stock a ladle at a time, stirring often'],[-8,'Stir in the mushrooms, warm the plates'],[-3,'Rest the risotto with butter and parmesan'],[-1,'Spoon onto warm plates and finish with herbs'],[0,'Serve the main']]];
function tm(){var v=($('tm-t').value||'20:00').split(':'),base=(+v[0])*60+(+v[1]);$('tm-l').innerHTML=PLAN[MM].map(function(s,k){var t=((base+s[0])%1440+1440)%1440;return '<li class="'+(s[0]===0?'sv':'')+'" style="animation-delay:'+(k*50)+'ms"><time>'+pad(Math.floor(t/60))+':'+pad(t%60)+'</time><span>'+s[1]+'</span></li>';}).join('');}
if($('tm-t')){$('tm-t').addEventListener('input',tm);$('tm-t').addEventListener('change',tm);grp('tm-m',function(v){MM=+v;},tm);tm();}
})();
